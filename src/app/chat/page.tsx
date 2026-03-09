"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ChatWindow from "@/components/ChatWindow";
import { Guest, ChatMessage } from "@/lib/types";

function ChatContent() {
  const searchParams = useSearchParams();
  const preselectedGuestId = searchParams.get("guestId");

  const [guests, setGuests] = useState<Guest[]>([]);
  const [selectedGuestId, setSelectedGuestId] = useState<string | null>(preselectedGuestId);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    fetch("/api/guests")
      .then((r) => r.json())
      .then((data: Guest[]) => {
        const active = data.filter((g) => g.status === "checked-in");
        setGuests(active);
        if (preselectedGuestId) {
          setSelectedGuestId(preselectedGuestId);
        } else if (active.length > 0 && !selectedGuestId) {
          setSelectedGuestId(active[0].id);
        }
      });
  }, []);

  useEffect(() => {
    if (!selectedGuestId) return;
    const fetchMessages = () => {
      fetch(`/api/chat?guestId=${encodeURIComponent(selectedGuestId)}`)
        .then((r) => r.json())
        .then(setMessages);
    };
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [selectedGuestId]);

  const handleSendMessage = async (message: string) => {
    if (!selectedGuestId) return;
    await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guestId: selectedGuestId, message }),
    });

    // Refresh messages
    const res = await fetch(`/api/chat?guestId=${encodeURIComponent(selectedGuestId)}`);
    setMessages(await res.json());
  };

  const selectedGuest = guests.find((g) => g.id === selectedGuestId);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Chat Simulation</h1>
        <p className="text-sm text-gray-500 mt-1">Simulated WhatsApp concierge chat</p>
      </div>

      {guests.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">💬</div>
          <h3 className="text-lg font-semibold text-gray-600">No Active Guests</h3>
          <p className="text-sm text-gray-400 mt-2">
            Check in a guest first to start a chat simulation.
          </p>
          <a
            href="/guests"
            className="inline-block mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            Go to Guest Check-In
          </a>
        </div>
      ) : (
        <div className="flex gap-6">
          {/* Guest List */}
          <div className="w-56 space-y-2">
            <p className="text-sm font-semibold text-gray-600 mb-3">Select Guest</p>
            {guests.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedGuestId(g.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm transition cursor-pointer ${
                  selectedGuestId === g.id
                    ? "bg-[#075e54] text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="font-medium">👤 {g.name}</div>
                <div className="text-xs opacity-70">Room {g.roomNumber}</div>
              </button>
            ))}
          </div>

          {/* Chat Window */}
          <div className="flex-1">
            {selectedGuest ? (
              <ChatWindow
                guestId={selectedGuest.id}
                guestName={selectedGuest.name}
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            ) : (
              <p className="text-gray-400 text-sm">Select a guest to view chat.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="text-gray-400">Loading chat...</div>}>
      <ChatContent />
    </Suspense>
  );
}
