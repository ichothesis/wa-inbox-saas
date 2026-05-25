import { notFound } from "next/navigation";
import { CustomerPanel } from "@/components/CustomerPanel";
import { Composer } from "@/components/Composer";
import { MessageBubble } from "@/components/MessageBubble";
import { ThreadHeader } from "@/components/ThreadHeader";
import { getConversation, listMessages, listStaff } from "@/lib/data";
import { formatDayHeader } from "@/lib/format";
import type { Message } from "@/lib/types";

export default async function ConversationPage(
  props: PageProps<"/inbox/[id]">,
) {
  const { id } = await props.params;
  const conversation = getConversation(id);
  if (!conversation) notFound();

  const messages = listMessages(id);
  const staff = listStaff();
  const staffById = new Map(staff.map((s) => [s.id, s]));

  return (
    <div className="flex h-full min-w-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col">
        <ThreadHeader conversation={conversation} />
        <div
          className="flex-1 overflow-y-auto px-4 py-4 sm:px-8"
          style={{
            backgroundColor: "#f5f0e8",
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        >
          <MessageStream messages={messages} staffById={staffById} />
        </div>
        <Composer contactName={conversation.contact.name} />
      </div>
      <CustomerPanel conversation={conversation} />
    </div>
  );
}

function MessageStream({
  messages,
  staffById,
}: {
  messages: Message[];
  staffById: Map<string, ReturnType<typeof listStaff>[number]>;
}) {
  if (messages.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        No messages yet.
      </div>
    );
  }

  const grouped: { day: string; items: Message[] }[] = [];
  for (const m of messages) {
    const day = formatDayHeader(m.sentAt);
    const last = grouped[grouped.length - 1];
    if (last && last.day === day) last.items.push(m);
    else grouped.push({ day, items: [m] });
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-2">
      {grouped.map((group) => (
        <div key={group.day} className="flex flex-col gap-2">
          <div className="my-1 flex justify-center">
            <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-600 shadow-sm">
              {group.day}
            </span>
          </div>
          {group.items.map((m) => (
            <MessageBubble
              key={m.id}
              message={m}
              author={m.authorStaffId ? staffById.get(m.authorStaffId) : null}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
