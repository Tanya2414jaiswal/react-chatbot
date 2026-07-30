import { useState, useEffect, useRef } from "react";
import "./App.css";

function getTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function App() {
  const [message, setMessage] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      text: "Hello! 👋 Welcome to ChatApp.",
      sender: "bot",
      time: getTime(),
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    if(endRef.current) {
       endRef.current.scrollIntoView({
        behavior:"smooth",
        block:"end",
      });
    }
  }, [messages]);
    

  const replies = {
    hi: "Hello! 👋",
    hello: "Hello! 👋",
    "how are you": "I'm doing great! 😊",
    bye: "Goodbye! Have a nice day 👋",
    thanks: "You're welcome 😊",
    "thank you": "You're welcome 😊",
    "good morning": "Good Morning 🌞",
    "good night": "Good Night 🌙",
    react: "React is a JavaScript library for building user interfaces.",
    html: "HTML is used to create web pages.",
    css: "CSS is used for styling web pages.",
    javascript: "JavaScript makes websites interactive.",
    "what is your name": "I'm ChatBot 🤖",
    "who made you": "I was created using React.js ❤️",
    help: "Try: hi, hello, react, html, css, javascript, bye, thanks.",
  };

  const sendMessage = () => {
    if (message.trim() === "") return;

    const userText = message.trim();

    setMessages((prev) => [
      ...prev,
      {
        text: userText,
        sender: "user",
        time: getTime(),
      },
    ]);

    setMessage("");
    setTyping(true);

    setTimeout(() => {
      const key = userText.toLowerCase();

      const botReply =
        replies[key] ||
        "Sorry, I don't understand. 😔";

      setTyping(false);

      setMessages((prev) => [
        ...prev,
        {
          text: botReply,
          sender: "bot",
          time: getTime(),
        },
      ]);
    }, 800);
  };

  return (
    <div className="container">

      {/* Sidebar */}
      <div className="sidebar">

        <div className="profile">
          <div className="avatar">🤖</div>

          <div>
            <h2>ChatBot</h2>
            <p className="online">🟢 Online</p>
          </div>
        </div>

        <input
          className="search"
          type="text"
          placeholder="Search chats..."
        />

        <div className="chat-list">
          <div className="chat-item active">
            🤖 ChatBot
          </div>
        </div>

      </div>

      {/* Chat Section */}
      <div className="chat-section">

        <div className="chat-header">
          <div>
            <h2>🤖 ChatBot</h2>
            <p>🟢 Online</p>
          </div>
        </div>

        <div className="chat-box">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${
                msg.sender === "user" ? "user" : "bot"
              }`}
            >
              <p>{msg.text}</p>

              <span className="time">
                {msg.time}
              </span>
            </div>
          ))}

          {typing && (
            <div className="typing">
              🤖 Typing...
            </div>
          )}

          <div ref={endRef}></div>

        </div>

        <div className="input-area">

          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button onClick={sendMessage}>
            ➤
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;