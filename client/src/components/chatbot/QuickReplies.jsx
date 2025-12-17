export default function QuickReplies({ onSelect }) {
  const replies = [
    "What skills do you have?",
    "What projects have you done?",
    "How can I contact you?"
  ];

  return (
    <div className="quick-replies">
      {replies.map((r, i) => (
        <button type="button" key={i} onClick={() => onSelect(r)}>{r}</button>
      ))}
    </div>
  );
}
