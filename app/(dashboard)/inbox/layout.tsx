import { ConversationListPanel } from "@/components/ConversationListPanel";
import {
  countByFilter,
  getCurrentStaff,
  listConversations,
} from "@/lib/data";

export default function InboxLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const conversations = listConversations("all");
  const counts = countByFilter();
  const me = getCurrentStaff();

  return (
    <div className="flex min-w-0 flex-1">
      <ConversationListPanel
        conversations={conversations}
        counts={counts}
        currentStaffId={me.id}
      />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
