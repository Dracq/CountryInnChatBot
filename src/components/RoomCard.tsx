"use client";

import { Room } from "@/lib/types";

const statusColors: Record<Room["status"], string> = {
  available: "bg-emerald-100 border-emerald-400 text-emerald-800",
  occupied: "bg-blue-100 border-blue-400 text-blue-800",
  cleaning: "bg-amber-100 border-amber-400 text-amber-800",
};

const statusIcons: Record<Room["status"], string> = {
  available: "🟢",
  occupied: "🔵",
  cleaning: "🟡",
};

interface RoomCardProps {
  room: Room;
  guestName?: string;
  onClick?: () => void;
}

export default function RoomCard({ room, guestName, onClick }: RoomCardProps) {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-xl border-2 p-4 transition-all hover:shadow-lg hover:scale-105 cursor-pointer ${statusColors[room.status]}`}
    >
      <div className="text-2xl font-bold">{room.number}</div>
      <div className="mt-1 flex items-center gap-1 text-sm font-medium capitalize">
        {statusIcons[room.status]} {room.status}
      </div>
      {guestName && (
        <div className="mt-2 text-xs font-medium truncate">👤 {guestName}</div>
      )}
    </button>
  );
}
