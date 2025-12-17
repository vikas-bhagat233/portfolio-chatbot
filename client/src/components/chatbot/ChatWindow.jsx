import { useEffect, useRef, useState } from "react";
import Message from "./Message";
import QuickReplies from "./QuickReplies";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [theme, setTheme] = useState("dark");
  const listRef = useRef(null);

  const sendMessage = async (text) => {
    const trimmed = (text ?? "").trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { sender: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: trimmed })
    });

    try {
      const data = await res.json();
      const reply = data?.reply || data?.error || "Sorry, I couldn't respond right now.";
      setMessages(prev => [...prev, { sender: "bot", text: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { sender: "bot", text: "Sorry, something went wrong." }]);
    } finally {
      setTyping(false);
    }
  };

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      {!isOpen && (
        <button className="chat-fab" aria-label="Open chat" onClick={() => setIsOpen(true)}>
          💬
        </button>
      )}
      {isOpen && (
        <div className="chatbox" role="dialog" aria-label="Chat window">
          <div className="chat-header">
            <div className="chat-title">
              <span className="pulse" /> Portfolio Assistant
            </div>
            <div className="header-actions">
              <button className="header-btn" aria-label="Toggle theme" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>{theme === "dark" ? "☀️" : "🌙"}</button>
              <button className="header-btn" aria-label="Minimize chat" onClick={() => setIsOpen(false)}>–</button>
            </div>
          </div>
          <div className="messages" ref={listRef}>
            {messages.map((m, i) => <Message key={i} {...m} animate />)}
            {typing && (
              <div className="message bot typing">
                <span className="dot" /><span className="dot" /><span className="dot" />
              </div>
            )}
          </div>
          <div className="quick-replies">
            <QuickReplies onSelect={sendMessage} />
          </div>
          <div className="input-row">
            <input
              className="chat-input"
              placeholder="Type a message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage(input)}
              disabled={typing}
              aria-label="Message input"
            />
            <button className="send-btn icon" onClick={() => sendMessage(input)} disabled={typing} aria-label="Send message">➤</button>
          </div>
        </div>
      )}
    </>
  );
}
