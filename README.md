# 🏨 Country Inn & Suites — WhatsApp Concierge Chatbot

A simulated WhatsApp concierge chatbot prototype for **Country Inn & Suites by Radisson, Manipal** — a 4-star hotel with **10 rooms**.

Built with Next.js 16, React, TailwindCSS, and in-memory data store. Deploys free on Vercel.

## Features

- **Dashboard** — Room occupancy, active guests, pending service requests at a glance
- **Room Management** — Visual grid of 10 rooms (101–110) with status (Available / Occupied / Cleaning)
- **Guest Check-In / Check-Out** — Register guests, assign rooms, collect rating on checkout
- **WhatsApp Chat Simulation** — Chat UI styled like WhatsApp with automated concierge bot responses
- **Service Requests** — Guests can request Room Service, Laundry, Housekeeping, Extra Towels; admin can update status
- **Bot Logic** — Predefined menu: Hotel Services, Places to Visit, Car Rental, Surfing & Kayaking, Contact Reception

## Run Locally

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

## Deploy on Vercel

```bash
npm i -g vercel    # install Vercel CLI (once)
vercel             # follow prompts to deploy
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new).

> **Note:** The in-memory data store resets on each serverless cold start. This is fine for a demo prototype.

## Project Structure

```
src/
├── app/
│   ├── page.tsx            # Dashboard
│   ├── layout.tsx          # Root layout with sidebar
│   ├── globals.css         # Tailwind imports
│   ├── rooms/page.tsx      # Room grid management
│   ├── guests/page.tsx     # Guest check-in / check-out
│   ├── services/page.tsx   # Service request management
│   ├── chat/page.tsx       # WhatsApp chat simulation
│   └── api/
│       ├── dashboard/      # GET stats
│       ├── rooms/          # GET rooms, PATCH status
│       ├── guests/         # GET guests, POST check-in, PATCH check-out
│       ├── services/       # GET/POST/PATCH service requests
│       └── chat/           # GET messages, POST send message
├── components/
│   ├── Sidebar.tsx
│   ├── RoomCard.tsx
│   ├── ChatWindow.tsx
│   ├── ServiceRequestList.tsx
│   └── GuestForm.tsx
└── lib/
    ├── types.ts            # TypeScript interfaces
    ├── botLogic.ts         # Chatbot response engine
    └── dataStore.ts        # In-memory data store
```
