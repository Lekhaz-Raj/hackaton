import { useState } from "react";
import { motion } from "framer-motion";

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! I'm your career assistant. Ask me anything about careers or counselling. (Backend integration coming soon!)",
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessages = [
      ...messages,
      { from: "user", text: input.trim() },
      {
        from: "bot",
        text:
          "Thanks for your question! In the final version, I'll use AI from the backend to give you a smart answer. For now, this is a demo for the hackathon.",
      },
    ];
    setMessages(newMessages);
    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="ai-chat-button"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        💬
      </motion.button>

      {/* Chat Window */}
      {open && (
        <motion.div
          className="ai-chat-window"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="ai-chat-header">
            <span>AI Career Assistant</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === "user" ? "ai-chat-msg user" : "ai-chat-msg bot"
                }
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="ai-chat-input">
            <input
              type="text"
              placeholder="Ask about careers..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </motion.div>
      )}
    </>
  );
}
