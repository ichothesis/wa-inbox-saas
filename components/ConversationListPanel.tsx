"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { Avatar } from "./Avatar";
import { LabelChip } from "./LabelChip";
import { SearchIcon } from "./Icons";
import { formatRelativeTime } from "@/lib/format";
import type {
  ConversationWithContact,
  InboxFilter,
} from "@/lib/types";

type FilterCount = Record<InboxFilter, number>;

type Props = {
  conversations: ConversationWithContact[];
  counts: FilterCount;
  currentStaffId: string;
};

const filters: { id: InboxFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mine", label: "Mine" },
  { id: "unassigned", label: "Unassigned" },
  { id: "pending", label: "Pending" },
  { id: "resolved", label: "Resolved" },
];

export function ConversationListPanel({
  conversations,
  counts,
  currentStaffId,
}: Props) {
  const pathname = usePathname();
  const [filter, setFilter] = useState<InboxFilter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const byFilter = conversations.filter((c) => {
      switch (filter) {
        case "unassigned":
          return c.assignedStaffId === null;
        case "mine":
          return c.assignedStaffId === currentStaffId;
        case "open":
          return c.status === "open";
        case "pending":
          return c.status === "pending";
        case "resolved":
          return c.status === "resolved";
        case "all":
        default:
          return true;
      }
    });
    const q = query.trim().toLowerCase();
    if (!q) return byFilter;
    return byFilter.filter(
      (c) =>
        c.contact.name.toLowerCase().includes(q) ||
        c.contact.phone.toLowerCase().includes(q) ||
        c.lastMessagePreview.toLowerCase().includes(q),
    );
  }, [conversations, filter, query, currentStaffId]);

  return (
    <aside className="flex w-[360px] shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 pt-4 pb-3">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold tracking-tight">Inbox</h1>
          <span className="text-xs text-slate-500">
            {counts.all} total · {counts.unassigned} unassigned
          </span>
        </div>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, message"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:outline-none"
          />
        </div>
      </div>
      <div className="scrollbar-none flex gap-1 overflow-x-auto border-b border-slate-200 px-3 py-2">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                active
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f.label}
              <span
                className={`rounded-full px-1.5 text-[10px] ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-white text-slate-500"
                }`}
              >
                {counts[f.id]}
              </span>
            </button>
          );
        })}
      </div>
      <ul className="flex-1 overflow-y-auto">
        {visible.length === 0 ? (
          <li className="flex h-32 items-center justify-center text-sm text-slate-400">
            No conversations match.
          </li>
        ) : (
          visible.map((c) => {
            const href = `/inbox/${c.id}`;
            const active = pathname === href;
            return (
              <li key={c.id}>
                <Link
                  href={href}
                  className={`flex gap-3 border-b border-slate-100 px-4 py-3 transition ${
                    active
                      ? "bg-slate-100"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <Avatar
                    name={c.contact.name}
                    color={c.contact.avatarColor}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-slate-900">
                        {c.contact.name}
                      </span>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {formatRelativeTime(c.lastMessageAt)}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm text-slate-500">
                      {c.lastMessagePreview}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 flex-wrap items-center gap-1">
                        {c.labels.slice(0, 2).map((l) => (
                          <LabelChip key={l.id} label={l} />
                        ))}
                        {c.assignedStaff ? (
                          <span className="text-[10px] text-slate-400">
                            · {c.assignedStaff.name}
                          </span>
                        ) : (
                          <span className="text-[10px] font-medium text-amber-600">
                            · Unassigned
                          </span>
                        )}
                      </div>
                      {c.unreadCount > 0 && (
                        <span
                          className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold text-white"
                          style={{ backgroundColor: "#25D366" }}
                        >
                          {c.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })
        )}
      </ul>
    </aside>
  );
}
