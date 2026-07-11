import { useState, useEffect, useRef } from "react";

const TIMEOUT_SECONDS = 120;

const T = {
  en: {
    subtitle: "Medical Intake",
    placeholder: "Type your response here...",
    send: "Send",
    timeoutWarning: "Session will reset in 30 seconds due to inactivity.",
    timedOut: "Your session timed out. Please check in again.",
  },
  es: {
    subtitle: "Evaluación Médica",
    placeholder: "Escriba su respuesta aquí...",
    send: "Enviar",
    timeoutWarning: "La sesión se reiniciará en 30 segundos por inactividad.",
    timedOut: "Su sesión expiró. Por favor regístrese de nuevo.",
  },
};

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function IntakeChat({ language, patient, onComplete, onTimeout }) {
  const t = T[language];
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMEOUT_SECONDS);
  const [showWarning, setShowWarning] = useState(false);
  const messagesEndRef = useRef(null);
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);
  const initializedRef = useRef(false);

  function resetTimer() {
    setTimeLeft(TIMEOUT_SECONDS);
    setShowWarning(false);
    clearTimeout(timeoutRef.current);
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 31) setShowWarning(true);
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    timeoutRef.current = setTimeout(() => {
      onTimeout();
    }, TIMEOUT_SECONDS * 1000);
  }

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    sendMessage([]);
    resetTimer();
    return () => {
      clearTimeout(timeoutRef.current);
      clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(currentMessages) {
    setLoading(true);
    try {
      const res = await fetch("/api/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_id: patient.id,
          messages: currentMessages,
          language,
        }),
      });
      const data = await res.json();
      const aiMessage = {
        role: "assistant",
        content: data.response,
        time: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      if (data.is_complete) {
        clearTimeout(timeoutRef.current);
        clearInterval(intervalRef.current);
        setTimeout(() => onComplete(data.summary), 1200);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I'm sorry, something went wrong. Please try again.", time: new Date() },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSend() {
    if (!input.trim() || loading) return;
    resetTimer();
    const userMessage = { role: "user", content: input.trim(), time: new Date() };
    const updatedMessages = [...messages, userMessage].map((m) => ({
      role: m.role,
      content: m.content,
    }));
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    await sendMessage(updatedMessages);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    resetTimer();
  }

  const progress = ((TIMEOUT_SECONDS - timeLeft) / TIMEOUT_SECONDS) * 100;

  return (
    <div className="screen" style={{ alignItems: "stretch", padding: "0" }}>
      <div style={{ maxWidth: "640px", margin: "0 auto", width: "100%", flex: 1, display: "flex", flexDirection: "column", padding: "24px 16px" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "white", borderRadius: "16px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", overflow: "hidden" }}>
          <div className="chat-header">
            <div>
              <div className="patient-name">{patient.name}</div>
              <div className="chat-subtitle">{t.subtitle}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ fontSize: "12px", opacity: 0.7 }}>
                {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
              </div>
              <button
                onClick={onTimeout}
                style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "white", borderRadius: "6px", padding: "4px 10px", fontSize: "12px", cursor: "pointer" }}
              >
                Exit
              </button>
            </div>
          </div>

          <div className="timeout-bar">
            <div
              className="timeout-bar-fill"
              style={{ width: `${100 - progress}%` }}
            />
          </div>

          <div className="messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.role === "assistant" ? "ai" : "patient"}`}>
                <div className="message-bubble">{msg.content}</div>
                <div className="message-time">{formatTime(msg.time)}</div>
              </div>
            ))}
            {loading && (
              <div className="message ai">
                <div className="typing-indicator">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {showWarning && (
            <div className="timeout-warning">{t.timeoutWarning}</div>
          )}

          <div className="chat-input-area">
            <textarea
              className="chat-input"
              rows={1}
              placeholder={t.placeholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              className="send-btn"
              onClick={handleSend}
              disabled={loading || !input.trim()}
            >
              {t.send}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
