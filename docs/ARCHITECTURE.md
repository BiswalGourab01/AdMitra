# Architecture Overview

AdMitra AI is built using a modern, scalable MERN-style architecture (MongoDB/JSON, Express, React, Node.js) integrated seamlessly with third-party Voice API services.

## Client-Side (Frontend)
- **Framework**: React with Vite for blazing-fast builds.
- **Styling**: Vanilla CSS with modern glassmorphism UI elements.
- **State Management**: React Hooks (useState, useEffect).
- **Functionality**: Real-time lead dashboard, webhook event listeners, direct calling execution via backend triggers.

## Server-Side (Backend)
- **Framework**: Node.js & Express.js.
- **Database**: Local JSON persistence (easily swappable to MongoDB/PostgreSQL).
- **Interfacing**: Direct HTTP fetches to internal routes, LLMs, and voice infrastructure APIs.
- **Core Abstractions**:
  - `/api/chat`: Inbound text/voice chat using Gemini AI.
  - `/api/ringg/start-call`: Initiates an outbound interactive voice call using Ringg AI.
  - `/api/ringg/webhook`: Receives completed call telemetry to append sentiment, summary, and duration back to lead data.

## Third-Party Integrations
- **Ringg AI**: Enterprise-grade voice telephony and vocal agent synthesis.
- **Google Gemini AI**: Contextual routing, natural language understanding, and dynamic conversational flows.
