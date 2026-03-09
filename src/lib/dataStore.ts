import { Guest, Room, ServiceRequest, ChatMessage } from "./types";

// In-memory data store — resets on server restart (fine for prototype)
const rooms: Room[] = [
  { number: 101, status: "available" },
  { number: 102, status: "available" },
  { number: 103, status: "available" },
  { number: 104, status: "available" },
  { number: 105, status: "available" },
  { number: 106, status: "available" },
  { number: 107, status: "available" },
  { number: 108, status: "available" },
  { number: 109, status: "available" },
  { number: 110, status: "available" },
];

const guests: Guest[] = [];
const serviceRequests: ServiceRequest[] = [];
const chatMessages: ChatMessage[] = [];

let nextId = 1;
function generateId(): string {
  return `id_${nextId++}_${Date.now()}`;
}

// ---- Rooms ----
export function getRooms(): Room[] {
  return rooms;
}

export function getRoom(number: number): Room | undefined {
  return rooms.find((r) => r.number === number);
}

export function updateRoomStatus(number: number, status: Room["status"]): Room | undefined {
  const room = rooms.find((r) => r.number === number);
  if (room) {
    room.status = status;
    if (status === "available") {
      room.guestId = undefined;
    }
  }
  return room;
}

// ---- Guests ----
export function getGuests(): Guest[] {
  return guests;
}

export function getGuest(id: string): Guest | undefined {
  return guests.find((g) => g.id === id);
}

export function getGuestByRoom(roomNumber: number): Guest | undefined {
  return guests.find((g) => g.roomNumber === roomNumber && g.status === "checked-in");
}

export function getGuestByPhone(phone: string): Guest | undefined {
  // Normalize: strip spaces/dashes, match last 10 digits
  const normalize = (p: string) => p.replace(/[\s\-()]/g, "").slice(-10);
  return guests.find(
    (g) => g.status === "checked-in" && normalize(g.phone) === normalize(phone)
  );
}

export function checkInGuest(name: string, phone: string, roomNumber: number): Guest | null {
  const room = rooms.find((r) => r.number === roomNumber);
  if (!room || room.status !== "available") return null;

  const guest: Guest = {
    id: generateId(),
    name,
    phone,
    roomNumber,
    checkInTime: new Date().toISOString(),
    status: "checked-in",
  };

  guests.push(guest);
  room.status = "occupied";
  room.guestId = guest.id;

  return guest;
}

export function checkOutGuest(guestId: string, rating?: number): Guest | null {
  const guest = guests.find((g) => g.id === guestId);
  if (!guest || guest.status !== "checked-in") return null;

  guest.status = "checked-out";
  guest.checkOutTime = new Date().toISOString();
  if (rating) guest.rating = rating;

  const room = rooms.find((r) => r.number === guest.roomNumber);
  if (room) {
    room.status = "cleaning";
    room.guestId = undefined;
  }

  return guest;
}

// ---- Service Requests ----
export function getServiceRequests(): ServiceRequest[] {
  return serviceRequests;
}

export function createServiceRequest(guestId: string, roomNumber: number, type: string): ServiceRequest {
  const sr: ServiceRequest = {
    id: generateId(),
    guestId,
    roomNumber,
    type,
    status: "pending",
    time: new Date().toISOString(),
  };
  serviceRequests.push(sr);
  return sr;
}

export function updateServiceRequestStatus(
  id: string,
  status: ServiceRequest["status"]
): ServiceRequest | undefined {
  const sr = serviceRequests.find((s) => s.id === id);
  if (sr) sr.status = status;
  return sr;
}

// ---- Chat Messages ----
export function getChatMessages(guestId?: string): ChatMessage[] {
  if (guestId) return chatMessages.filter((m) => m.guestId === guestId);
  return chatMessages;
}

export function addChatMessage(
  guestId: string,
  message: string,
  sender: ChatMessage["sender"]
): ChatMessage {
  const msg: ChatMessage = {
    id: generateId(),
    guestId,
    message,
    sender,
    time: new Date().toISOString(),
  };
  chatMessages.push(msg);
  return msg;
}

// ---- Dashboard Stats ----
export function getDashboardStats() {
  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status === "occupied").length;
  const availableRooms = rooms.filter((r) => r.status === "available").length;
  const cleaningRooms = rooms.filter((r) => r.status === "cleaning").length;
  const activeGuests = guests.filter((g) => g.status === "checked-in").length;
  const pendingRequests = serviceRequests.filter((s) => s.status === "pending").length;
  const totalRequests = serviceRequests.length;

  return {
    totalRooms,
    occupiedRooms,
    availableRooms,
    cleaningRooms,
    activeGuests,
    pendingRequests,
    totalRequests,
  };
}
