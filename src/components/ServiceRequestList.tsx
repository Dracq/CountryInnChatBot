"use client";

import { ServiceRequest } from "@/lib/types";

interface ServiceRequestListProps {
  requests: ServiceRequest[];
  onUpdateStatus: (id: string, status: ServiceRequest["status"]) => void;
}

const statusBadge: Record<ServiceRequest["status"], string> = {
  pending: "bg-red-100 text-red-700",
  "in-progress": "bg-yellow-100 text-yellow-700",
  completed: "bg-green-100 text-green-700",
};

export default function ServiceRequestList({ requests, onUpdateStatus }: ServiceRequestListProps) {
  if (requests.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">No service requests yet.</div>
    );
  }

  return (
    <div className="space-y-3">
      {requests.map((sr) => (
        <div
          key={sr.id}
          className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between shadow-sm"
        >
          <div>
            <div className="font-semibold text-gray-800">{sr.type}</div>
            <div className="text-xs text-gray-500">
              Room {sr.roomNumber} • {new Date(sr.time).toLocaleString()}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge[sr.status]}`}>
              {sr.status}
            </span>
            {sr.status !== "completed" && (
              <select
                value={sr.status}
                onChange={(e) => onUpdateStatus(sr.id, e.target.value as ServiceRequest["status"])}
                className="text-xs border rounded px-2 py-1 bg-gray-50"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
