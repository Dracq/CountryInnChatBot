export interface BotResponse {
  text: string;
  createServiceRequest?: string;
}

const WELCOME_MESSAGE = `🏨 Welcome to Country Inn & Suites Manipal!

I'm your digital concierge. Reply with a number:

1️⃣ Hotel Services
2️⃣ Places to Visit
3️⃣ Car Rental
4️⃣ Surfing & Kayaking
5️⃣ Contact Reception`;

const HOTEL_SERVICES = `🛎️ Hotel Services:

1.1 🍽️ Room Service
1.2 👔 Laundry
1.3 🧹 Housekeeping
1.4 🛁 Extra Towels

Reply with a number (e.g. 1.1) to request a service.`;

const PLACES_TO_VISIT = `📍 Places to Visit near Manipal/Udupi:

🏖️ Malpe Beach — 8 km
🏝️ St Mary's Island — 10 km (boat from Malpe)
🛕 Udupi Sri Krishna Temple — 6 km
🏠 Kapu Lighthouse — 30 km
🌄 Manipal End Point — 3 km

Would you like directions? Reply "directions" or go back with "menu".`;

const CAR_RENTAL = `🚗 Car Rental Options:

🚙 Sedan (Swift Dzire) — ₹2,500/day
🚘 SUV (Innova) — ₹4,000/day
🛺 Auto Rickshaw — ₹150/trip (within city)

Contact front desk to book. Reply "menu" for main menu.`;

const SURFING_KAYAKING = `🏄 Surfing & Kayaking:

🌊 Surfing at Mantra Surf Club (Mulki) — 35 km
🛶 Kayaking at Swarna River — 12 km
🏄‍♂️ Paddleboarding at Malpe — 8 km

Packages start from ₹1,500/person.
Reply "menu" for main menu.`;

const DAILY_RECOMMENDATION = `✨ Today's Recommendations:

🌅 Best sunset spot: Kapu Beach Lighthouse
🏖️ Popular beach: Malpe Beach
🛕 Temple visit: Udupi Sri Krishna Temple (evening aarti at 7:30 PM)

Reply "menu" for main menu.`;

export function getBotResponse(message: string): BotResponse {
  const msg = message.trim().toLowerCase();

  if (msg === "hi" || msg === "hello" || msg === "hey" || msg === "menu" || msg === "start") {
    return { text: WELCOME_MESSAGE };
  }

  if (msg === "1") {
    return { text: HOTEL_SERVICES };
  }

  if (msg === "1.1") {
    return {
      text: "🍽️ Room Service request noted! Our team will contact you shortly to take your order.",
      createServiceRequest: "Room Service",
    };
  }

  if (msg === "1.2") {
    return {
      text: "👔 Laundry pickup request created! Our staff will collect your laundry within 30 minutes.",
      createServiceRequest: "Laundry",
    };
  }

  if (msg === "1.3") {
    return {
      text: "🧹 Housekeeping request created! Our team will be at your room shortly.",
      createServiceRequest: "Housekeeping",
    };
  }

  if (msg === "1.4") {
    return {
      text: "🛁 Extra Towels request created! We'll deliver them within 15 minutes.",
      createServiceRequest: "Extra Towels",
    };
  }

  if (msg === "2") {
    return { text: PLACES_TO_VISIT };
  }

  if (msg === "3") {
    return { text: CAR_RENTAL };
  }

  if (msg === "4") {
    return { text: SURFING_KAYAKING };
  }

  if (msg === "5") {
    return { text: "📞 Connecting you with reception... A staff member will respond shortly." };
  }

  if (msg === "recommend" || msg === "suggestion" || msg === "tips") {
    return { text: DAILY_RECOMMENDATION };
  }

  if (msg === "directions") {
    return { text: "📍 Please ask at the front desk and we'll arrange a guide or provide a map. Reply \"menu\" for main menu." };
  }

  if (["1", "2", "3", "4", "5"].includes(msg)) {
    return { text: "⭐ Thank you for your rating! We appreciate your feedback. Have a wonderful stay!" };
  }

  if (msg === "thank you" || msg === "thanks") {
    return { text: "😊 You're welcome! Reply \"menu\" anytime you need assistance." };
  }

  return { text: "🙏 Reception will assist you shortly. Reply \"menu\" to see available options." };
}

export function getWelcomeMessage(): string {
  return WELCOME_MESSAGE;
}
