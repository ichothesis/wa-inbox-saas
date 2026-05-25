import { ChatBubbleIcon } from "@/components/Icons";

export default function InboxIndexPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-slate-50 px-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
        <ChatBubbleIcon className="h-7 w-7" />
      </div>
      <h2 className="mt-5 text-base font-semibold text-slate-900">
        Pick a conversation
      </h2>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        Select a chat on the left to read messages, reply, assign teammates,
        and apply labels.
      </p>
    </div>
  );
}
