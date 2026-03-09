"use client";

import { useEffect, useState } from "react";
import GuestForm from "@/components/GuestForm";
import { Guest, Room } from "@/lib/types";

export default function GuestsPage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [checkoutRating, setCheckoutRating] = useState<Record<string, number>>({});

  const fetchData = () => {
    fetch("/api/guests").then((r) => r.json()).then(setGuests);
    fetch("/api/rooms").then((r) => r.json()).then(setRooms);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCheckIn = async (data: { name: string; phone: string; roomNumber: number }) => {
    await fetch("/api/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchData();
  };

  const handleCheckOut = async (guestId: string) => {
    const rating = checkoutRating[guestId];
    await fetch("/api/guests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guestId, rating }),
    });
    fetchData();
  };

  const activeGuests = guests.filter((g) => g.status === "checked-in");
  const pastGuests = guests.filter((g) => g.status === "checked-out");

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Guest Management</h1>
          <p className="text-sm text-gray-500 mt-1">{activeGuests.length} active guests</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition cursor-pointer"
        >
          {showForm ? "Cancel" : "+ Check In Guest"}
        </button>
      </div>

      {showForm && (
        <div className="mb-8">
          <GuestForm rooms={rooms} onSubmit={handleCheckIn} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {/* Active Guests */}
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Active Guests</h2>
      {activeGuests.length === 0 ? (
        <p className="text-gray-400 text-sm mb-8">No active guests.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {activeGuests.map((guest) => (
            <div key={guest.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">👤 {guest.name}</h3>
                  <p className="text-sm text-gray-500">📞 {guest.phone}</p>
                  <p className="text-sm text-gray-500">🏨 Room {guest.roomNumber}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Since: {new Date(guest.checkInTime).toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <a
                    href={`/chat?guestId=${guest.id}`}
                    className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium hover:bg-green-200 transition"
                  >
                    💬 Chat
                  </a>
                  <div className="flex items-center gap-1">
                    <select
                      value={checkoutRating[guest.id] || ""}
                      onChange={(e) =>
                        setCheckoutRating({ ...checkoutRating, [guest.id]: Number(e.target.value) })
                      }
                      className="text-xs border rounded px-2 py-1"
                    >
                      <option value="">Rate</option>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {"⭐".repeat(n)}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleCheckOut(guest.id)}
                      className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium hover:bg-red-200 transition cursor-pointer"
                    >
                      Check Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Past Guests */}
      {pastGuests.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Past Guests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastGuests.map((guest) => (
              <div key={guest.id} className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-600">👤 {guest.name}</h3>
                <p className="text-sm text-gray-400">Room {guest.roomNumber}</p>
                <p className="text-xs text-gray-400">
                  {new Date(guest.checkInTime).toLocaleDateString()} – {guest.checkOutTime ? new Date(guest.checkOutTime).toLocaleDateString() : "N/A"}
                </p>
                {guest.rating && (
                  <p className="text-sm mt-1">{"⭐".repeat(guest.rating)} ({guest.rating}/5)</p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
