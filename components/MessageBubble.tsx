import { formatMessageTime } from "@/lib/format";
import type { Message, Staff } from "@/lib/types";
import { CheckIcon, DoubleCheckIcon, ClockIcon } from "./Icons";

type Props = {
  message: Message;
  author?: Staff | null;
};

function StatusGlyph({ status }: { status: Message["status"] }) {
  if (status === "sending")
    return <ClockIcon className="h-3 w-3 text-emerald-700/60" />;
  if (status === "sent")
    return <CheckIcon className="h-3 w-3 text-emerald-700/60" />;
  if (status === "delivered")
    return <DoubleCheckIcon className="h-3 w-3 text-emerald-700/60" />;
  if (status === "read")
    return <DoubleCheckIcon className="h-3 w-3 text-sky-500" />;
  if (status === "failed")
    return <span className="text-[10px] font-semibold text-red-500">!</span>;
  return null;
}

export function MessageBubble({ message, author }: Props) {
  const isOutbound = message.direction === "outbound";

  if (message.kind === "system") {
    return (
      <div className="flex justify-center py-1">
        <span className="rounded-full bg-slate-200/70 px-3 py-1 text-[11px] text-slate-600">
          {message.body}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex w-full ${isOutbound ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm shadow-sm ${
          isOutbound
            ? "rounded-br-md bg-emerald-100 text-slate-900"
            : "rounded-bl-md bg-white text-slate-900 ring-1 ring-slate-200/70"
        }`}
      >
        {isOutbound && author && (
          <div className="mb-0.5 text-[11px] font-medium text-emerald-700">
            {author.name}
          </div>
        )}
        {message.kind === "image" ? (
          <div className="mb-1 flex h-32 w-48 items-center justify-center rounded-md bg-slate-200 text-xs text-slate-500">
            {message.body}
          </div>
        ) : (
          <p className="whitespace-pre-wrap break-words">{message.body}</p>
        )}
        <div
          className={`mt-1 flex items-center gap-1 ${
            isOutbound ? "justify-end" : "justify-start"
          }`}
        >
          <span className="text-[10px] text-slate-500">
            {formatMessageTime(message.sentAt)}
          </span>
          {isOutbound && <StatusGlyph status={message.status} />}
        </div>
      </div>
    </div>
  );
}
