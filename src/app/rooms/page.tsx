"use client";

import { useEffect, useState } from "react";
import RoomCard from "@/components/RoomCard";
import { Room, Guest } from "@/lib/types";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const fetchData = () => {
    fetch("/api/rooms").then((r) => r.json()).then(setRooms);
    fetch("/api/guests").then((r) => r.json()).then(setGuests);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const getGuestForRoom = (roomNumber: number) =>
    guests.find((g) => g.roomNumber === roomNumber && g.status === "checked-in");

  const handleRoomStatusChange = async (roomNumber: number, status: Room["status"]) => {
    await fetch("/api/rooms", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomNumber, status }),
    });
    fetchData();
    setSelectedRoom(null);
  };

  const selectedGuest = selectedRoom ? getGuestForRoom(selectedRoom.number) : null;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Room Management</h1>
        <p className="text-sm text-gray-500 mt-1">Click a room to view details</p>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-6 text-sm">
        <span className="flex items-center gap-1">🟢 Available</span>
        <span className="flex items-center gap-1">🔵 Occupied</span>
        <span className="flex items-center gap-1">🟡 Cleaning</span>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {rooms.map((room) => (
          <RoomCard
            key={room.number}
            room={room}
            guestName={getGuestForRoom(room.number)?.name}
            onClick={() => setSelectedRoom(room)}
          />
        ))}
      </div>

      {/* Room Detail Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setSelectedRoom(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800">Room {selectedRoom.number}</h3>
            <p className="text-sm text-gray-500 capitalize mt-1">Status: {selectedRoom.status}</p>

            {selectedGuest && (
              <div className="mt-4 bg-blue-50 rounded-lg p-4">
                <p className="font-semibold text-blue-800">👤 {selectedGuest.name}</p>
                <p className="text-sm text-blue-600">📞 {selectedGuest.phone}</p>
                <p className="text-xs text-blue-500 mt-1">
                  Checked in: {new Date(selectedGuest.checkInTime).toLocaleString()}
                </p>
              </div>
            )}

            <div className="mt-5 space-y-2">
              <p className="text-sm font-medium text-gray-600">Change Status:</p>
              <div className="flex gap-2">
                {(["available", "cleaning"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => handleRoomStatusChange(selectedRoom.number, status)}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 capitalize transition cursor-pointer"
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedRoom(null)}
              className="mt-5 w-full py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-900 transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
