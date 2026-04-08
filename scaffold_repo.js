const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const docsDir = path.join(rootDir, 'docs');
const githubDir = path.join(rootDir, '.github');
const issueTemplateDir = path.join(githubDir, 'ISSUE_TEMPLATE');

// Ensure directories exist
[docsDir, githubDir, issueTemplateDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const files = {
  '.gitignore': `node_modules/
.env
dist/
build/
.DS_Store
database.json
*.log
`,
  'backend/.env.example': `PORT=5000
RINGG_API_KEY=your_ringg_api_key_here
RINGG_AGENT_ID=your_ringg_agent_id_here
GEMINI_API_KEY=your_gemini_api_key_here
`,
  'LICENSE': `MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,
  'CONTRIBUTING.md': `# Contributing Setup

1. Fork the repo.
2. Create your feature branch (\`git checkout -b feature/amazing-feature\`).
3. Commit your changes (\`git commit -m 'feat: Add amazing feature'\`).
4. Push to the branch (\`git push origin feature/amazing-feature\`).
5. Open a Pull Request.

Please follow our coding conventions and write clear commit messages.
`,
  'CODE_OF_CONDUCT.md': `# Code of Conduct
Please be respectful and constructive in all communication regarding this project. Harrassment or abuse will not be tolerated.
`,
  '.github/PULL_REQUEST_TEMPLATE.md': `## Description
Provide a brief overview of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Checklist
- [ ] Code follows existing style
- [ ] Passed local testing
`,
  '.github/ISSUE_TEMPLATE/bug_report.md': `---
name: Bug Report
about: Create a report to help us improve
title: '[BUG] '
labels: bug
assignees: ''

---

**Describe the bug**
A clear and concise description of what the bug is.

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.
`,
  '.github/ISSUE_TEMPLATE/feature_request.md': `---
name: Feature Request
about: Suggest an idea for this project
title: '[FEAT] '
labels: enhancement
assignees: ''

---

**Is your feature request related to a problem?**
A clear description of what the problem is.

**Describe the solution you'd like**
A clear description of what you want to happen.
`,
  'docs/ARCHITECTURE.md': `# Architecture Overview

AdMitra AI is built using a modern, scalable MERN-style architecture (MongoDB/JSON, Express, React, Node.js) integrated seamlessly with third-party Voice API services.

## Client-Side (Frontend)
- **Framework**: React with Vite for blazing-fast builds.
- **Styling**: Vanilla CSS with modern glassmorphism UI elements.
- **State Management**: React Hooks (useState, useEffect).
- **Functionality**: Reat-time lead dashboard, webhook event listeners, direct calling execution via backend triggers.

## Server-Side (Backend)
- **Framework**: Node.js & Express.js.
- **Database**: Local JSON persistence (easily swappable to MongoDB/PostgreSQL).
- **Interfacing**: Direct HTTP fetches to internal routes, LLMs, and voice infrastructure APIs.
- **Core Abstractions**:
  - \`/api/chat\`: Inbound text/voice chat using Gemini AI.
  - \`/api/ringg/start-call\`: Initiates an outbound interactive voice call using Ringg AI.
  - \`/api/ringg/webhook\`: Receives completed call telemetry to append sentiment, summary, and duration back to lead data.

## Third-Party Integrations
- **Ringg AI**: Enterprise-grade voice telephony and vocal agent synthesis.
- **Google Gemini AI**: Contextual routing, natural language understanding, and dynamic conversational flows.
`,
  'docs/API_FLOW.md': `# API Flow Explanation

This documentation explains how data traverses the AdMitra system.

## 1. Outbound Call Flow
1. **Trigger**: An admissions officer clicks "AI Call" in the React dashboard.
2. **Request**: \`POST /api/ringg/start-call\` is sent to the Express backend with Lead details.
3. **External Sync**: The Backend fires a \`POST\` to the Ringg AI \`calling/outbound/individual\` API using the \`RINGG_AGENT_ID\` and \`from_number_id\`.
4. **Execution**: Ringg dials the prospect's real-world mobile number.

## 2. Inbound Data Webhook Flow
1. **Trigger**: An AI voice call completes (either outbound or inbound).
2. **Request**: Ringg AI fires an automated webhook payload to \`/api/ringg/webhook\`.
3. **Processing**: Backend parses the transcript, runs secondary intent-classification, extracts actionable signals (e.g. course interest: "warm"), and logs duration.
4. **Persistence**: Call data is serialized into \`database.json\` and the status of the lead is upgraded (e.g., to "HOT").
`,
  'docs/VOICE_WORKFLOW.md': `# Voice AI Workflow

AdMitra AI utilizes advanced voice abstraction to handle natural human-like counseling conversations.

## 1. Context Injection
When a call is initiated, the system injects custom variables (like \`lead_id\` and \`name\`) into the prompt payload. The Voice Agent is primed with specific university context:
* Fee structures
* Scholarship eligibility rules
* Placement records

## 2. Real-Time Speech Processing
- **STT (Speech-to-Text)**: The student's vocal response is transcribed instantly by Ringg AI.
- **LLM Reasoning**: Core logic validates the intent behind the query (e.g., asking about scholarships vs. requesting a callback).
- **TTS (Text-to-Speech)**: The engine generates a natural human-sounding response.

## 3. Post-Call Telemetry
Every conversation yields a structured dataset:
- Sentiment extraction (Positive, Neutral, Negative)
- Actionable summaries (e.g., "Student is interested but concerned about fees")
- Automated status upgrades without human intervention.
`,
  'docs/SETUP.md': `# Setup Instructions

Follow these instructions to run the AdMitra AI application locally.

## Prerequisites
- Node.js (v18+)
- NPM or Yarn
- Access to Ringg AI and Google Gemini API keys

## 1. Backend Setup
\`\`\`bash
cd backend
npm install
cp .env.example .env
\`\`\`
*Edit the \`.env\` file and configure your API keys:*
- \`RINGG_API_KEY\`
- \`RINGG_AGENT_ID\`
- \`PORT=5000\`

*Run the backend:*
\`\`\`bash
npm start
\`\`\`

## 2. Frontend Setup
\`\`\`bash
cd frontend
npm install
\`\`\`

*Run the frontend:*
\`\`\`bash
npm run dev
\`\`\`

## 3. Accessing the App
Open your browser and navigate to \`http://localhost:5173\`. The dashboard will automatically connect to the backend on port 5000.
`,
  'docs/FUTURE_SCOPE.md': `# Future Scope

Although AdMitra AI is a highly functional prototype, there is massive room for enterprise-scale expansion:

## 1. Database Migration
Transition from the local JSON store to a fully managed relational database (e.g., PostgreSQL) using Prisma ORM for type safety and advanced relational querying.

## 2. Multi-Channel Outreach
Extend the AI agent's capabilities from Voice to multi-modal channels:
- WhatsApp automated follow-ups.
- Email drip campaigns based on webhook sentiment analysis.

## 3. Analytics & Conversational Insights
Implement a BI reporting layer in the frontend to visualize:
- Call drop-off rates.
- Frequently asked questions mapped via NLP cluster analysis.
- Conversion rate optimization metrics.

## 4. Multi-Tenant University Support
Enable a SaaS model where different university departments can securely log in to distinct workspaces, manage their own specific AI context prompts, and upload custom knowledge bases (RAG integration).
`,
  'README.md': \`<div align="center">
  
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
AdMitra AI replaces repetitive human cold-calling. Our platform utilizes state-of-the-art Voice AI (Ringg) integrated with an admissions CRM. It dials prospects, engages them in a natural dialogue to answer fee/course queries, identifies their intent, and logs their status directly to the CRM—faster and cheaper than a human team.

## ✨ Key Features
- **Outbound Voice Engine**: Trigger autonomous voice calls to thousands of leads.
- **Intelligent LLM Memory**: The agent understands scholarships, campus details, and fee structures contextually.
- **Zero-Touch Data Entry**: Webhooks automatically extract intent, summarize the call, and classify the lead as HOT or COLD.
- **Real-Time CRM Dashboard**: Track call status, appointment bookings, and lead quality in a stunning UI.

## 🏗️ Architecture Stack
- **Frontend**: React + Vite (Framer Motion, Lucide Icons)
- **Backend**: Node.js + Express
- **Voice Provider**: Ringg AI \`/outbound/individual\` triggers
- **Intelligence**: Google Gemini AI (Agentic Logic Routing)

## 📂 Folder Structure
\`\`\`tree
c:/HackForge 2.O/
├── frontend/             # React Vite Application
│   ├── src/              # UI Components, Pages, Assets
│   └── package.json    
├── backend/              # Node.js REST API
│   ├── index.js          # Main Express Server & Webhooks
│   └── .env.example      # Secrets template
├── docs/                 # Architecture, API flows, & Workflow
└── README.md
\`\`\`

## 🛠️ How to run locally
Please visit our detailed [Setup Guide](docs/SETUP.md).

1. Clone repo and run \`npm install\` in both \`frontend/\` and \`backend/\` directories.
2. Populate the \`.env\` file in the backend.
3. Start the backend (\`npm start\`) on port 5000.
4. Start the frontend (\`npm run dev\`) on port 5173.

## 🏆 Why this project wins Hackathons
**Innovation**: Goes beyond standard generic CRUD apps by fully integrating real-world telephony systems with generative AI.
**Scalability**: Built with a decoupled microservice-ready backend.
**Real-World Impact**: Direct commercial utility for EdTechs and universities globally. Can save thousands of hours in human capital.

> *Designed to impress. Built to scale.*

---
\`
};

for (const [relativePath, content] of Object.entries(files)) {
  const fullPath = path.join(rootDir, relativePath);
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Created:', fullPath);
}
console.log('Scaffolding complete!');
