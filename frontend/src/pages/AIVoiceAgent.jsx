import React, { useState, useEffect, useRef } from 'react';
import { Mic2, PhoneOff, Send, Loader, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ELEVEN_LABS_API_KEY = "sk_ca5d86951e603a627ba8ec1a764c609615f8767cdab2d689";
const VOICE_ID = "21m00Tcm4TlvDq8ikWAM"; // Rachel Voice

const initialMessages = [
  { role: 'AI', text: "Hello! I am AdMitra AI, your intelligent admission counselor. How can I assist you today?" }
];

const AIVoiceAgent = () => {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const audioRef = useRef(null);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSpeaking, isListening]);

  // Setup initial Speech Recognition object
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
    }
  }, []);

  const speakText = async (text) => {
    setIsSpeaking(true);
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': ELEVEN_LABS_API_KEY
        },
        body: JSON.stringify({
          text: text,
          model_id: "eleven_turbo_v2_5",
          voice_settings: { stability: 0.5, similarity_boost: 0.5 }
        })
      });

      if (!response.ok) throw new Error("API failed");

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.volume = 1.0;
        
        try {
            await audioRef.current.play();
        } catch (playError) {
            console.error("Audio playback blocked by Browser:", playError);
            alert("Your browser blocked the AI audio from playing automatically! Please interact with the page more or check your browser Autoplay settings. Error: " + playError.message);
        }
        
        audioRef.current.onended = () => {
          setIsSpeaking(false);
        };
      }
    } catch (error) {
      console.error("ElevenLabs Error:", error);
      setIsSpeaking(false);
    }
  };

  const handleUserMessage = async (text) => {
    if (!text.trim() || !isActive) return;

    const lowerText = text.toLowerCase();
    const newMsgs = [...messages, { role: 'User', text: text }];
    setMessages(newMsgs);
    setInputText("");

    try {
      // Connect AI with backend using dynamic hostname so mobile devices can access it over Wi-Fi
      const response = await fetch(`http://${window.location.hostname}:5000/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: newMsgs })
      });
      
      const data = await response.json();
      if (data.success) {
        setMessages(msgs => [...msgs, { role: 'AI', text: data.text }]);
        speakText(data.text);
      } else {
         throw new Error("Backend response error");
      }
    } catch (error) {
       console.error("Failed to connect to backend:", error);
       const fallbackResponse = "I'm having a little trouble connecting to my brain right now. Can we try that again?";
       setMessages(msgs => [...msgs, { role: 'AI', text: fallbackResponse }]);
       speakText(fallbackResponse);
    }
  };

  // Bind the recognition events carefully AFTER handleUserMessage is defined
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (isActive) {
          handleUserMessage(transcript);
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [handleUserMessage, isActive]);

  // Make AI Listen when Active, but pause when AI is speaking (Restart loop)
  useEffect(() => {
    let timeout;
    if (isActive && !isSpeaking && !isListening && recognitionRef.current) {
      timeout = setTimeout(() => {
        try {
          recognitionRef.current.start();
          setIsListening(true);
        } catch (e) {
          console.warn("Mic start error", e);
        }
      }, 300); // slight delay to prevent crash on rapid restart
    } else if ((!isActive || isSpeaking) && recognitionRef.current) {
      if (isListening) {
        recognitionRef.current.stop();
        setIsListening(false);
      }
    }
    return () => clearTimeout(timeout);
  }, [isActive, isSpeaking, isListening]);

  const handleStartCall = () => {
    setIsActive(true);
    speakText(messages[0].text); // Speak the greeting
  };

  const handleEndCall = () => {
    setIsActive(false);
    setIsSpeaking(false);
    setIsListening(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleUserMessage(inputText);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '30px', height: '80vh' }}>
      
      {/* Agent Controls */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card-3d" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>Live Voice Intercom</h2>
        
        <div style={{
          position: 'relative',
          width: '180px', height: '180px', 
          borderRadius: '50%', 
          backgroundColor: isActive ? 'var(--secondary-color)' : '#E4EBF1',
          boxShadow: isActive ? (isSpeaking ? '0 0 40px var(--secondary-color), 0 10px 0 #3BA59D' : '0 10px 0 #3BA59D') : '0 10px 0 #CBD5E1',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s',
          transform: isActive ? 'scale(1.1) translateY(-10px)' : 'scale(1)',
          animation: isActive && (isSpeaking || isListening) ? 'float 2s infinite' : 'none'
        }}>
          {isSpeaking && (
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }} 
              style={{ position: 'absolute', width: '100%', height: '100%', border: '4px solid white', borderRadius: '50%', opacity: 0.5 }}
            />
          )}
          {isListening && !isSpeaking && (
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }} 
              transition={{ repeat: Infinity, duration: 2 }} 
              style={{ position: 'absolute', width: '100%', height: '100%', border: '4px dashed white', borderRadius: '50%', opacity: 0.8 }}
            />
          )}
          {isActive ? <Mic2 size={70} color="white" /> : <PhoneOff size={70} color="#6B7280" />}
        </div>
        
        <div style={{ marginTop: '20px', fontWeight: 'bold', color: isActive ? 'var(--secondary-color)' : '#6B7280', fontSize: '1.2rem', textAlign: 'center', height: '30px' }}>
          {isActive ? (isSpeaking ? 'AI is speaking...' : (isListening ? 'Listening to your microphone...' : 'Processing...')) : 'Agent is offline'}
        </div>

        <button 
          className="btn-3d w-full" 
          style={{ marginTop: '40px', backgroundColor: isActive ? 'var(--primary-color)' : 'var(--accent-color)', boxShadow: isActive ? '0 6px 0 #C94C4C' : '0 6px 0 #D4AE00', color: isActive ? 'white' : 'var(--text-dark)', padding: '16px', fontSize: '1.2rem' }}
          onClick={isActive ? handleEndCall : handleStartCall}
        >
          {isActive ? 'End Call' : 'Start Agent'}
        </button>
      </motion.div>

      {/* Live Conversation Chat */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card-3d" style={{ display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)', borderBottom: '2px solid #E4EBF1', paddingBottom: '16px' }}>Real-time Transcript</h2>
        
        <div style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: '16px', padding: '24px', boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                style={{ 
                  background: msg.role === 'AI' ? 'white' : 'var(--primary-color)', 
                  color: msg.role === 'AI' ? 'var(--text-dark)' : 'white', 
                  padding: '16px 20px', 
                  borderRadius: msg.role === 'AI' ? '0 16px 16px 16px' : '16px 0 16px 16px', 
                  alignSelf: msg.role === 'AI' ? 'flex-start' : 'flex-end', 
                  border: msg.role === 'AI' ? '2px solid #E4EBF1' : '2px solid #C94C4C', 
                  boxShadow: msg.role === 'AI' ? '0 6px 0 #E4EBF1' : '0 6px 0 #C94C4C', 
                  maxWidth: '80%',
                  fontWeight: '700',
                  lineHeight: '1.5'
                }}
              >
                <div style={{ fontSize: '0.8rem', opacity: 0.7, marginBottom: '4px', textAlign: msg.role === 'AI' ? 'left' : 'right' }}>
                  {msg.role === 'AI' ? 'AdMitra AI' : 'You (Student)'}
                </div>
                {msg.text}
              </motion.div>
            ))}
            
            {isActive && isListening && !isSpeaking && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ alignSelf: 'flex-end', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', color: '#6B7280', fontWeight: 'bold' }}>
                <Mic size={16} className="animate-pulse" color="var(--primary-color)" /> Listening to you...
              </motion.div>
            )}

            {isActive && !isSpeaking && !isListening && (messages[messages.length-1].role === 'User') && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '8px', padding: '16px', color: '#6B7280', fontWeight: 'bold' }}>
                <Loader size={20} className="animate-spin" /> AI is thinking...
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </AnimatePresence>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <input 
            type="text" 
            placeholder={isActive ? "Or type your reply here..." : "Start the agent to voice chat or type..."}
            className="input-3d" 
            style={{ flex: 1, padding: '16px', fontSize: '1rem' }}
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            disabled={!isActive}
          />
          <button 
            type="submit" 
            className="btn-3d" 
            style={{ padding: '16px 24px', backgroundColor: 'var(--secondary-color)', boxShadow: '0 6px 0 #3BA59D', opacity: !isActive || !inputText ? 0.5 : 1, cursor: (!isActive || !inputText) ? 'not-allowed' : 'pointer' }}
            disabled={!isActive || !inputText}
          >
            <Send size={24} />
          </button>
        </form>
      </motion.div>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} style={{ display: 'none' }} />
    </div>
  );
};

export default AIVoiceAgent;
