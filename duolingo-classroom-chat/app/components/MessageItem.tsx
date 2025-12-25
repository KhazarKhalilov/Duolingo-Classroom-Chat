import type { ChatMessage } from "@/app/types/message";

export default function MessageItem({
  message,
}: {
  message: ChatMessage;
}) {
  const isTeacher = message.role === "teacher";

  return (
    <div className={`msg ${isTeacher ? "msg--teacher" : "msg--student"}`}>
      <div className="msg__meta">
        <span className="badge">
          {isTeacher ? "Teacher" : "Student"}
        </span>
        <span className="time">
          {new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      <div className="msg__text">{message.text}</div>
    </div>
  );
}
