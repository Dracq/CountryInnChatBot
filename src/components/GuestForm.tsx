"use client";

import { useState } from "react";
import { Room } from "@/lib/types";

interface GuestFormProps {
  rooms: Room[];
  onSubmit: (data: { name: string; phone: string; roomNumber: number }) => void;
  onCancel: () => void;
}

export default function GuestForm({ rooms, onSubmit, onCancel }: GuestFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [roomNumber, setRoomNumber] = useState<number>(0);

  const availableRooms = rooms.filter((r) => r.status === "available");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !roomNumber) return;
    onSubmit({ name, phone, roomNumber });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 shadow-lg max-w-md space-y-4">
      <h3 className="text-lg font-bold text-gray-800">Guest Check-In</h3>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Guest Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter guest name"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="+91 XXXXXXXXXX"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Assign Room</label>
        {availableRooms.length === 0 ? (
          <p className="text-red-500 text-sm">No rooms available</p>
        ) : (
          <select
            value={roomNumber}
            onChange={(e) => setRoomNumber(Number(e.target.value))}
            required
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={0}>Select a room</option>
            {availableRooms.map((r) => (
              <option key={r.number} value={r.number}>
                Room {r.number}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={!name || !phone || !roomNumber}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
        >
          Check In
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
