export interface Guest {
  id: string;
  name: string;
  phone: string;
  roomNumber: number;
  checkInTime: string;
  checkOutTime?: string;
  status: "checked-in" | "checked-out";
  rating?: number;
}

export interface Room {
  number: number;
  status: "available" | "occupied" | "cleaning";
  guestId?: string;
}

export interface ServiceRequest {
  id: string;
  guestId: string;
  roomNumber: number;
  type: string;
  status: "pending" | "in-progress" | "completed";
  time: string;
}

export interface ChatMessage {
  id: string;
  guestId: string;
  message: string;
  sender: "guest" | "bot" | "reception";
  time: string;
}
