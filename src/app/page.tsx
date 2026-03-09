"use client";

import { useEffect, useState } from "react";

interface Stats {
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  cleaningRooms: number;
  activeGuests: number;
  pendingRequests: number;
  totalRequests: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  const fetchStats = () => {
    fetch("/api/dashboard")
      .then((r) => r.json())
      .then(setStats);
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!stats) {
    return <div className="text-gray-400">Loading dashboard...</div>;
  }

  const cards = [
    { label: "Total Rooms", value: stats.totalRooms, icon: "🏨", color: "bg-blue-50 border-blue-200 text-blue-700" },
    { label: "Occupied", value: stats.occupiedRooms, icon: "🔵", color: "bg-indigo-50 border-indigo-200 text-indigo-700" },
    { label: "Available", value: stats.availableRooms, icon: "🟢", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
    { label: "Cleaning", value: stats.cleaningRooms, icon: "🟡", color: "bg-amber-50 border-amber-200 text-amber-700" },
    { label: "Active Guests", value: stats.activeGuests, icon: "👥", color: "bg-purple-50 border-purple-200 text-purple-700" },
    { label: "Pending Requests", value: stats.pendingRequests, icon: "⏳", color: "bg-red-50 border-red-200 text-red-700" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Country Inn & Suites by Radisson, Manipal</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`rounded-xl border-2 p-5 ${card.color}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium opacity-80">{card.label}</div>
                <div className="text-3xl font-bold mt-1">{card.value}</div>
              </div>
              <div className="text-3xl">{card.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Room Occupancy</h2>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${(stats.occupiedRooms / stats.totalRooms) * 100}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 mt-2">
          {stats.occupiedRooms} of {stats.totalRooms} rooms occupied ({Math.round((stats.occupiedRooms / stats.totalRooms) * 100)}%)
        </p>
      </div>

      <div className="mt-6 bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Quick Actions</h2>
        <div className="flex flex-wrap gap-3 mt-3">
          <a href="/guests" className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
            + Check In Guest
          </a>
          <a href="/rooms" className="bg-gray-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition">
            View Rooms
          </a>
          <a href="/services" className="bg-amber-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition">
            Service Requests
          </a>
        </div>
      </div>
    </div>
  );
}
