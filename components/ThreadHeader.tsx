import { Avatar } from "./Avatar";
import { LabelChip } from "./LabelChip";
import { MoreIcon } from "./Icons";
import type { ConversationWithContact } from "@/lib/types";

type Props = {
  conversation: ConversationWithContact;
};

const statusStyles: Record<
  ConversationWithContact["status"],
  { bg: string; text: string; label: string }
> = {
  open: { bg: "bg-emerald-50", text: "text-emerald-700", label: "Open" },
  pending: { bg: "bg-amber-50", text: "text-amber-700", label: "Pending" },
  resolved: { bg: "bg-slate-100", text: "text-slate-600", label: "Resolved" },
};

export function ThreadHeader({ conversation }: Props) {
  const status = statusStyles[conversation.status];
  return (
    <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-5 py-3">
      <Avatar
        name={conversation.contact.name}
        color={conversation.contact.avatarColor}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="truncate text-base font-semibold text-slate-900">
            {conversation.contact.name}
          </h2>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${status.bg} ${status.text}`}
          >
            {status.label}
          </span>
        </div>
        <p className="truncate text-xs text-slate-500">
          {conversation.contact.phone}
        </p>
      </div>
      <div className="hidden items-center gap-1.5 md:flex">
        {conversation.labels.map((l) => (
          <LabelChip key={l.id} label={l} size="md" />
        ))}
      </div>
      <div className="ml-2 flex items-center gap-2">
        <button
          type="button"
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          {conversation.assignedStaff
            ? `Assigned: ${conversation.assignedStaff.name}`
            : "Assign"}
        </button>
        <button
          type="button"
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Add label
        </button>
        <button
          type="button"
          title="More"
          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        >
          <MoreIcon className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
