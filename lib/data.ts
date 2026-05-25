import {
  CURRENT_STAFF_ID,
  contacts,
  conversations,
  labels,
  messages,
  staff,
} from "./mock-data";
import type {
  Contact,
  Conversation,
  ConversationWithContact,
  InboxFilter,
  Label,
  Message,
  Staff,
} from "./types";

export function getCurrentStaff(): Staff {
  const me = staff.find((s) => s.id === CURRENT_STAFF_ID);
  if (!me) throw new Error("Current staff not seeded");
  return me;
}

export function listStaff(): Staff[] {
  return staff;
}

export function listLabels(): Label[] {
  return labels;
}

function hydrate(c: Conversation): ConversationWithContact {
  const contact = contacts.find((ct) => ct.id === c.contactId);
  if (!contact) throw new Error(`Missing contact ${c.contactId}`);
  return {
    ...c,
    contact,
    assignedStaff: c.assignedStaffId
      ? (staff.find((s) => s.id === c.assignedStaffId) ?? null)
      : null,
    labels: c.labelIds
      .map((id) => labels.find((l) => l.id === id))
      .filter((l): l is Label => Boolean(l)),
  };
}

export function listConversations(
  filter: InboxFilter = "all",
): ConversationWithContact[] {
  const me = getCurrentStaff();
  const filtered = conversations.filter((c) => {
    switch (filter) {
      case "unassigned":
        return c.assignedStaffId === null;
      case "mine":
        return c.assignedStaffId === me.id;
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
  return filtered
    .map(hydrate)
    .sort(
      (a, b) =>
        new Date(b.lastMessageAt).getTime() -
        new Date(a.lastMessageAt).getTime(),
    );
}

export function getConversation(
  id: string,
): ConversationWithContact | undefined {
  const c = conversations.find((c) => c.id === id);
  return c ? hydrate(c) : undefined;
}

export function listMessages(conversationId: string): Message[] {
  return messages
    .filter((m) => m.conversationId === conversationId)
    .sort(
      (a, b) =>
        new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime(),
    );
}

export function listContacts(): Contact[] {
  return contacts;
}

export function countByFilter(): Record<InboxFilter, number> {
  const me = getCurrentStaff();
  return {
    all: conversations.length,
    unassigned: conversations.filter((c) => c.assignedStaffId === null).length,
    mine: conversations.filter((c) => c.assignedStaffId === me.id).length,
    open: conversations.filter((c) => c.status === "open").length,
    pending: conversations.filter((c) => c.status === "pending").length,
    resolved: conversations.filter((c) => c.status === "resolved").length,
  };
}
