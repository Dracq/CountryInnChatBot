"use client";

import { useEffect, useState } from "react";
import ServiceRequestList from "@/components/ServiceRequestList";
import { ServiceRequest } from "@/lib/types";

export default function ServicesPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [filter, setFilter] = useState<"all" | ServiceRequest["status"]>("all");

  const fetchRequests = () => {
    fetch("/api/services").then((r) => r.json()).then(setRequests);
  };

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = async (id: string, status: ServiceRequest["status"]) => {
    await fetch("/api/services", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchRequests();
  };

  const filtered = filter === "all" ? requests : requests.filter((r) => r.status === filter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Service Requests</h1>
        <p className="text-sm text-gray-500 mt-1">{requests.filter((r) => r.status === "pending").length} pending requests</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {(["all", "pending", "in-progress", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition cursor-pointer ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f === "all" ? "All" : f} {f !== "all" && `(${requests.filter((r) => r.status === f).length})`}
          </button>
        ))}
      </div>

      <ServiceRequestList requests={filtered} onUpdateStatus={handleUpdateStatus} />
    </div>
  );
}
