export type StaffRole = "admin" | "manager" | "agent";

export type Staff = {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  avatarColor: string;
};

export type Label = {
  id: string;
  name: string;
  color: string;
};

export type ConversationStatus = "open" | "pending" | "resolved";

export type Contact = {
  id: string;
  name: string;
  phone: string;
  avatarColor: string;
  notes?: string;
  lifetimeValue?: number;
  firstSeenAt: string;
  tags: string[];
};

export type MessageDirection = "inbound" | "outbound";
export type MessageStatus = "sending" | "sent" | "delivered" | "read" | "failed";
export type MessageKind = "text" | "image" | "document" | "system";

export type Message = {
  id: string;
  conversationId: string;
  direction: MessageDirection;
  kind: MessageKind;
  body: string;
  status: MessageStatus;
  sentAt: string;
  authorStaffId?: string;
};

export type Conversation = {
  id: string;
  contactId: string;
  assignedStaffId: string | null;
  status: ConversationStatus;
  labelIds: string[];
  unreadCount: number;
  lastMessagePreview: string;
  lastMessageAt: string;
};

export type ConversationWithContact = Conversation & {
  contact: Contact;
  assignedStaff: Staff | null;
  labels: Label[];
};

export type InboxFilter =
  | "all"
  | "unassigned"
  | "mine"
  | "open"
  | "pending"
  | "resolved";
