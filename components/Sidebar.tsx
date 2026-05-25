"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar } from "./Avatar";
import {
  ContactsIcon,
  InboxIcon,
  LabelIcon,
  SettingsIcon,
} from "./Icons";

type NavItem = {
  href: string;
  label: string;
  icon: (p: { className?: string }) => React.ReactNode;
};

const items: NavItem[] = [
  { href: "/inbox", label: "Inbox", icon: InboxIcon },
  { href: "/contacts", label: "Contacts", icon: ContactsIcon },
  { href: "/labels", label: "Labels", icon: LabelIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

type Props = {
  staffName: string;
  staffColor: string;
};

export function Sidebar({ staffName, staffColor }: Props) {
  const pathname = usePathname();

  return (
    <nav className="flex h-full w-16 shrink-0 flex-col items-center justify-between border-r border-slate-200 bg-white py-4">
      <div className="flex flex-col items-center gap-1">
        <div
          className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg text-white shadow-sm"
          style={{ backgroundColor: "#25D366" }}
          aria-label="WhatsApp Shared Inbox"
          title="WhatsApp Shared Inbox"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5zm5.4 13.6c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.7-2.7-1.1-4.4-3.9-4.6-4.1-.1-.2-1-1.4-1-2.6 0-1.3.7-1.9.9-2.1.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.3.4-.4.5c-.2.2-.3.4-.1.7.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.5 2.9 1.7.3.1.5.1.7-.1l.8-.9c.2-.3.5-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z" />
          </svg>
        </div>
        {items.map((item) => {
          const active =
            item.href === "/inbox"
              ? pathname === "/inbox" || pathname.startsWith("/inbox/")
              : pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-lg transition ${
                active
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="sr-only">{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="flex flex-col items-center gap-2">
        <Avatar name={staffName} color={staffColor} size="sm" />
      </div>
    </nav>
  );
}
