# Voice AI Workflow

AdMitra AI utilizes advanced voice abstraction to handle natural human-like counseling conversations.

## 1. Context Injection
When a call is initiated, the system injects custom variables (like `lead_id` and `name`) into the prompt payload. The Voice Agent is primed with specific university context:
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
