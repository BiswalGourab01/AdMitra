<div align="center">
  
  # 🗣️ AdMitra AI

  **Fully Autonomous AI Voice Counseling & Admission Outreach Platform**

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
  [![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
  [![React](https://img.shields.io/badge/React-Vite-61dafb.svg)](https://reactjs.org/)

</div>

---

## 🚀 Pitch
A unified, intelligent voice-agent SaaS platform that handles end-to-end student admission counseling via autonomous telephone outreach, capturing data, intent, and sentiment without human intervention.

## 💡 The Problem
University and college admissions teams are overwhelmed by thousands of leads. Following up manually via human counselors is incredibly inefficient, expensive, and leads to delayed responses. Basic chat-bots lack the persuasive and empathetic touch of a real voice.

## 🎯 The Solution
AdMitra AI replaces repetitive human cold-calling. Our platform utilizes state-of-the-art Voice AI integrated with an admissions CRM. It dials prospects, engages them in a natural dialogue to answer fee/course queries, identifies their intent, and logs their status directly to the CRM—faster and cheaper than a human team.

## ✨ Key Features
- **Outbound Voice Engine**: Trigger autonomous voice calls to thousands of leads.
- **Intelligent LLM Memory**: The agent understands scholarships, campus details, and fee structures contextually.
- **Zero-Touch Data Entry**: Webhooks automatically extract intent, summarize the call, and classify the lead as HOT or COLD.
- **Real-Time CRM Dashboard**: Track call status, appointment bookings, and lead quality in a stunning UI.

## 🏗️ Architecture Stack
- **Frontend**: React + Vite (Framer Motion, Lucide Icons)
- **Backend**: Node.js + Express
- **Voice Provider**: Ringg AI `/outbound/individual` triggers
- **Intelligence**: Google Gemini AI (Agentic Logic Routing)

## 📂 Folder Structure
```tree
c:/HackForge 2.O/
├── frontend/             # React Vite Application
│   ├── src/              # UI Components, Pages, Assets
│   └── package.json    
├── backend/              # Node.js REST API
│   ├── index.js          # Main Express Server & Webhooks
│   └── .env.example      # Secrets template
├── docs/                 # Architecture, API flows, & Workflow
└── README.md
```

## 🛠️ How to run locally
Please visit our detailed [Setup Guide](docs/SETUP.md).

1. Clone repo and run `npm install` in both `frontend/` and `backend/` directories.
2. Populate the `.env` file in the backend.
3. Start the backend (`npm start`) on port 5000.
4. Start the frontend (`npm run dev`) on port 5173.

## 🏆 Why this project wins Hackathons
**Innovation**: Goes beyond standard generic CRUD apps by fully integrating real-world telephony systems with generative AI.
**Scalability**: Built with a decoupled microservice-ready backend.
**Real-World Impact**: Direct commercial utility for EdTechs and universities globally. Can save thousands of hours in human capital.

> *Designed to impress. Built to scale.*
