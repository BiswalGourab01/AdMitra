require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(cors());
app.use(express.json());

// Initialize dummy DB if not exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({
    users: [{ email: "admin@admitra.ai", password: "password", name: "Alex Rivera" }],
    leads: [
      { id: 'AS', name: 'Aryan Sharma', email: 'asharma@example.com', phone: '+91 98765 43210', city: 'Mumbai', course: 'B.Tech AI & DS', status: 'HOT', score: 98 },
      { id: 'PK', name: 'Priya Kapoor', email: 'priya.k@domain.io', phone: '+91 88234 11223', city: 'Bangalore', course: 'MBA Finance', status: 'INTERESTED', score: 74 }
    ],
    calls: [],
    appointments: [
      { time: '10:00 AM', name: 'Neha Gupta', type: 'Virtual Counseling', mode: 'Video', status: 'completed' },
      { time: '11:30 AM', name: 'Rahul Varma', type: 'Campus Tour', mode: 'In-Person', status: 'upcoming' },
      { time: '02:00 PM', name: 'Aryan Sharma', type: 'Scholarship Interview', mode: 'Video', status: 'upcoming' },
      { time: '04:15 PM', name: 'Priya Kapoor', type: 'Document Verification', mode: 'In-Person', status: 'upcoming' }
    ]
  }));
}

const getDB = () => JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
const saveDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

// Auth Endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const db = getDB();
  const user = db.users.find(u => u.email === email && u.password === password);
  
  if (user) {
    res.json({ success: true, user: { name: user.name, email: user.email } });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

// Leads Endpoints
app.get('/api/leads', (req, res) => {
  const db = getDB();
  res.json(db.leads);
});

app.post('/api/leads', (req, res) => {
  const db = getDB();
  const newLead = { id: Math.random().toString(36).substr(2, 5).toUpperCase(), ...req.body };
  db.leads.push(newLead);
  saveDB(db);
  res.json({ success: true, lead: newLead });
});

// Appointments Endpoints
app.get('/api/appointments', (req, res) => {
  const db = getDB();
  res.json(db.appointments || []);
});

app.post('/api/appointments', (req, res) => {
  const db = getDB();
  if (!db.appointments) db.appointments = [];
  const newAppt = { ...req.body, status: 'upcoming' };
  db.appointments.push(newAppt);
  saveDB(db);
  res.json({ success: true, appointment: newAppt });
});

// AI Chat Endpoint for Voice Agent
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  const apiKey = process.env.GEMINI_API_KEY || "dummy_key";
  
  const systemInstruction = `You are AdMitra AI, an intelligent admission counselor. 
Your goal is to have a natural conversation with a prospective student. 
Try to naturally gather their details: Name, Email, Phone number, City, and Course of Interest (B.Tech AI, MBA Fin, Design, Data Sci, BCA).
If they ask questions, use this knowledge:
- B.Tech fee: ~2.5 Lakhs/year.
- Scholarships: up to 50% based on 12th merit.
- Placements: 100% record (Google, Amazon, Microsoft).
- Campus: AC Hostels, Wi-Fi, 24/7 library.
Keep responses short, conversational, and friendly as this is a voice call.`;

  try {
    // If we have a dummy key, just simulate an AI response
    if (apiKey === "dummy_key") {
      const userText = messages[messages.length - 1].text.toLowerCase();
      let responseText = "I see. Our counseling team can definitely help you with that process.";
      
      // Fallback intent matching if no real key
      if (userText.includes('fee') || userText.includes('cost') || userText.includes('price')) {
        responseText = "Our B.Tech program fee is approximately 2.5 Lakhs per year, but we offer easy EMIs and education loans.";
      } else if (userText.includes('scholarship') || userText.includes('discount')) {
        responseText = "Yes! We offer up to a 50% scholarship based on your high school merit. We can evaluate your percentage to confirm.";
      } else if (userText.includes('placement') || userText.includes('job') || userText.includes('career')) {
        responseText = "We have a 100% placement record for the last three years, with top recruiters like Google, Amazon, and Microsoft.";
      } else if (userText.includes('hostel') || userText.includes('campus') || userText.includes('accommodation')) {
        responseText = "Our campus provides premium AC hostel accommodations, high-speed Wi-Fi, and 24/7 library access.";
      } else if (userText.includes('hello') || userText.includes('hi')) {
        responseText = "Hello! May I know your name and which course you're interested in?";
      }

      return res.json({ success: true, text: responseText });
    }

    // Call Gemini API via fetch
    const formattedMessages = messages.map(m => ({
      role: m.role === 'AI' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }));

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: formattedMessages
      })
    });

    const data = await response.json();
    if (data.error) {
      throw new Error(data.error.message);
    }
    const aiText = data.candidates[0].content.parts[0].text;
    res.json({ success: true, text: aiText });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ success: false, text: "I'm having a little trouble connecting to my brain right now. Can we try that again?" });
  }
});

// --- RINGG AI INTEGRATION ---

// 1. Trigger Outbound Call Campaign via Ringg
app.post('/api/ringg/start-call', async (req, res) => {
  let { phone, name, email, leadId } = req.body;
  
  // Format phone to E.164
  phone = phone.replace(/[^0-9+]/g, '');
  if (phone.length === 10) phone = '+91' + phone;

  const ringgApiKey = process.env.RINGG_API_KEY || "dummy_ringg_key";
  const agentId = process.env.RINGG_AGENT_ID || "admitra_counselor_1";

  const db = getDB();
  const newCall = {
    id: 'CALL_' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    student_id: leadId || null,
    name: name,
    phone: phone,
    call_type: 'outbound',
    status: 'in-progress',
    created_at: new Date().toISOString()
  };
  if (!db.calls) db.calls = [];
  db.calls.push(newCall);
  saveDB(db);

  if (ringgApiKey === "dummy_ringg_key") {
    console.log(`[SIMULATION] Triggered Ringg AI outbound call to ${phone} for lead ${name || leadId}`);
    return res.json({ success: true, message: "Simulated Ringg outbound call started.", callId: newCall.id });
  }

// Real Ringg API Implementation
  try {
    const response = await fetch('https://prod-api.ringg.ai/ca/api/v0/calling/outbound/individual', {
      method: 'POST',
      headers: { 'X-API-KEY': ringgApiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
         name: name || "Student",
         mobile_number: phone,
         agent_id: agentId,
         from_number_id: "+912268095634",
         custom_args_values: { lead_id: String(leadId) }
      })
    });
    const data = await response.json();
    
    if (!response.ok) {
       console.error("Ringg AI API Error:", data);
       return res.status(500).json({ success: false, message: data.message || "Failed to hit Ringg API", error: data });
    }
    
    return res.json({ success: true, message: `Ringg call initiated for ${phone}`, callId: newCall.id, data });
  } catch(err) {
    console.error("Backend Error contacting Ringg:", err.message);
    res.status(500).json({ success: false, error: `Failed to reach Ringg API internally: ${err.message}` });
  }
});

// 2. Start Web Call (Voice Experience UI Inbound equivalent)
app.post('/api/ringg/start-webcall', async (req, res) => {
   // Generates internet webcall token for frontend 'Talk to AI' button
   res.json({ success: true, message: "Webcall started", webCallToken: "dummy_token" });
});

// 3. Ringg AI Webhook for End of Call processing
app.post('/api/ringg/webhook', async (req, res) => {
   const { phone_number, transcript, summary, call_status, duration, intent } = req.body;

   console.log(`[Ringg Webhook] Received call data for ${phone_number}`);
   const db = getDB();
   
   // Find attached lead
   let lead = db.leads.find(l => l.phone === phone_number);
   
   // 1. Data Extraction Logic (Simulation/Basic Logic)
   // Normally we would invoke Gemini/OpenAI here with the transcript to extract fields
   // Alternatively, Ringg AI might send extracted variables directly in the webhook payload!
   
   // Mocking data extraction for demonstration:
   const extractedCourse = "B.Tech AI"; 
   const extractedLevel = "12th";
   const extractedInterest = transcript && transcript.toLowerCase().includes('not interested') ? 'cold' : 
                             transcript && transcript.toLowerCase().includes('fees') ? 'warm' : 'hot';
   
   // Create or update lead
   let newStatus = extractedInterest === 'hot' ? 'HOT' : extractedInterest === 'cold' ? 'COLD' : 'INTERESTED';
   if (lead) {
      lead.course = extractedCourse;
      lead.status = newStatus;
   } else {
      lead = {
         id: Math.random().toString(36).substr(2, 5).toUpperCase(),
         name: "New Student",
         phone: phone_number,
         city: "Unknown",
         course: extractedCourse,
         status: newStatus,
         score: extractedInterest === 'hot' ? 90 : 50
      };
      db.leads.push(lead);
   }

   // Update Call Record
   let callLog = db.calls.find(c => c.phone === phone_number && c.status === 'in-progress');
   if (callLog) {
      callLog.status = call_status || 'completed';
      callLog.transcript = transcript || "AI: Hello?\nStudent: Hello, yes I am interested.\nAI: Great!";
      callLog.summary = summary || "Student showed strong interest in admission.";
      callLog.sentiment = newStatus === 'HOT' ? 'Positive' : newStatus === 'COLD' ? 'Negative' : 'Neutral';
      callLog.duration = duration || '03:12';
   } else {
      // Must be inbound call
      db.calls.push({
         id: 'CALL_' + Math.random().toString(36).substr(2, 6).toUpperCase(),
         student_id: lead.id,
         name: lead.name,
         phone: phone_number,
         call_type: 'inbound',
         status: call_status || 'completed',
         sentiment: newStatus === 'HOT' ? 'Positive' : newStatus === 'COLD' ? 'Negative' : 'Neutral',
         transcript: transcript || "AI: Thanks for calling AdMitra.\nStudent: Tell me about fees.",
         summary: summary || "Inbound inquiry about course and fees.",
         duration: duration || '02:05',
         created_at: new Date().toISOString()
      });
   }

   // Optional Appointment Creation based on intent
   if (intent === 'callback' || (transcript && transcript.toLowerCase().includes('call me back'))) {
      if (!db.appointments) db.appointments = [];
      db.appointments.push({
         id: Math.random().toString(36).substr(2, 6),
         student_id: lead.id,
         name: lead.name,
         time: new Date(Date.now() + 86400000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
         type: 'Follow-up Request',
         mode: 'Phone',
         status: 'upcoming'
      });
   }

   saveDB(db);
   res.json({ success: true, message: "Webhook processed, DB updated." });
});

// GET Dashboard Stats
app.get('/api/dashboard/stats', (req, res) => {
   const db = getDB();
   const totalCalls = (db.calls || []).length;
   const hotLeads = (db.leads || []).filter(l => l.status === 'HOT').length;
   const warmLeads = (db.leads || []).filter(l => l.status === 'INTERESTED').length;
   const coldLeads = (db.leads || []).filter(l => l.status === 'COLD').length;
   const totalStudents = (db.leads || []).length;
   
   res.json({ totalCalls, hotLeads, warmLeads, coldLeads, totalStudents });
});

// Call History Database Fetch
app.get('/api/calls/history', (req, res) => {
  const db = getDB();
  res.json(db.calls || []);
});

app.listen(PORT, () => {
  console.log(`[AdMitra AI] Backend running on port ${PORT}`);
});
