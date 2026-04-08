# Setup Instructions

Follow these instructions to run the AdMitra AI application locally.

## Prerequisites
- Node.js (v18+)
- NPM or Yarn
- Access to Ringg AI and Google Gemini API keys

## 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
*Edit the `.env` file and configure your API keys:*
- `RINGG_API_KEY`
- `RINGG_AGENT_ID`
- `PORT=5000`

*Run the backend:*
```bash
npm start
```

## 2. Frontend Setup
```bash
cd frontend
npm install
```

*Run the frontend:*
```bash
npm run dev
```

## 3. Accessing the App
Open your browser and navigate to `http://localhost:5173`. The dashboard will automatically connect to the backend on port 5000.
