import { useEffect, useRef, useState } from "react";
import { HiChatAlt2 } from "react-icons/hi";
import { IoMdSend } from "react-icons/io";
import "./App.css";

const MAX_CHARS = 500;

const NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "ai", label: "AI Assist", active: true },
  { id: "aanbieders", label: "Aanbieders" },
  { id: "over", label: "Over" },
];

const DEMO_AI_REPLY =
  "Bedankt voor uw bericht. Dit is een automatisch demo-antwoord later kunt u hier echte zorgaanbevelingen tonen.";

export default function App() {
  const [messages, setMessages] = useState(() => [
    { id: "welcome", role: "assistant", welcome: true },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const trimmed = inputText.trim();
  const canSend = trimmed.length > 0 && inputText.length <= MAX_CHARS;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!canSend) return;

    setMessages((prev) => {
      const t = Date.now();
      return [
        ...prev,
        { id: `user-${t}`, role: "user", text: trimmed },
        { id: `ai-${t}`, role: "assistant", text: DEMO_AI_REPLY },
      ];
    });
    setInputText("");
  }

  return (
    <div className="app-page">
      <div className="dashboard-card">
        <header className="site-header">
          <div className="site-header-branding">
            <h1 className="site-header-title">Jeugdhulp Capelle</h1>
            <p className="site-header-tagline">Zorgaanbieders Dashboard</p>
          </div>
          <nav className="site-header-nav" aria-label="Hoofdnavigatie">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  item.active
                    ? "site-header-nav-button site-header-nav-button--current"
                    : "site-header-nav-button"
                }
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="chat-section">
          <div className="chat-section-header">
            <h2 className="chat-section-title">AI Zorgassist</h2>
            <p className="chat-section-description">
              Stel uw vraag en krijg persoonlijke aanbevelingen voor
              zorgaanbieders
            </p>
          </div>

          <div className="chat-messages-area">
            <div className="chat-messages-list">
              {messages.map((message) => {
                if (message.role === "user") {
                  return (
                    <div
                      key={message.id}
                      className="chat-message chat-message--user"
                    >
                      <div className="chat-message-bubble chat-message-bubble--user">
                        <p>{message.text}</p>
                      </div>
                    </div>
                  );
                }

                if (message.welcome) {
                  return (
                    <div
                      key={message.id}
                      className="chat-message chat-message--assistant"
                    >
                      <div className="chat-message-avatar" aria-hidden="true">
                        <HiChatAlt2 size={22} aria-hidden />
                      </div>
                      <div className="chat-message-bubble">
                        <p>
                          Hallo! Ik ben uw AI zorgassist. Ik kan u helpen de
                          beste zorgaanbieder te vinden voor uw specifieke
                          situatie.
                        </p>
                        <p>Stel bijvoorbeeld vragen als:</p>
                        <ul>
                          <li>
                            &quot;Welke zorgaanbieder past het best voor iemand
                            met ADHD?&quot;
                          </li>
                          <li>
                            &quot;Ik zoek hulp voor een kind van 8 jaar met
                            autisme&quot;
                          </li>
                          <li>
                            &quot;Wie kan helpen met angststoornissen in
                            Capelle?&quot;
                          </li>
                        </ul>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={message.id}
                    className="chat-message chat-message--assistant"
                  >
                    <div className="chat-message-avatar" aria-hidden="true">
                      <HiChatAlt2 size={22} aria-hidden />
                    </div>
                    <div className="chat-message-bubble">
                      <p>{message.text}</p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} aria-hidden="true" />
            </div>
          </div>

          <form className="chat-input-area" onSubmit={handleSubmit}>
            <div className="chat-input-row">
              <textarea
                id="chat-input"
                className="chat-input-field"
                aria-label="Uw vraag"
                placeholder="Type uw vraag hier..."
                rows={3}
                maxLength={MAX_CHARS}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button
                type="submit"
                className="chat-send-button"
                disabled={!canSend}
                aria-label="Verstuur bericht"
              >
                <IoMdSend size={22} aria-hidden />
              </button>
            </div>
            <p className="chat-character-count" aria-live="polite">
              {inputText.length}/{MAX_CHARS} karakters
            </p>
          </form>
        </main>
      </div>
    </div>
  );
}
