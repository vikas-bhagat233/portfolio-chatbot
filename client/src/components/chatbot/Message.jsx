import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Message({ sender, text, avatarUrl, initials, animate }) {
  const Avatar = () => (
    <div className="avatar">
      {avatarUrl ? (
        <img src={avatarUrl} alt={sender === "bot" ? "Bot" : "You"} />
      ) : (
        <span>{initials || (sender === "bot" ? "🤖" : "🧑")}</span>
      )}
    </div>
  );

  return (
    <div className={`message-row ${sender}`}>
      {sender === "bot" && <Avatar />}
      <div className={`message ${sender} ${animate ? "enter" : ""}`}>
        {sender === "bot" ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
        ) : (
          text
        )}
      </div>
      {sender === "user" && <Avatar />}
    </div>
  );
}
