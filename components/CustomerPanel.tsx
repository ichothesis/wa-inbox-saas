import { Avatar } from "./Avatar";
import { LabelChip } from "./LabelChip";
import { formatCurrencyIDR } from "@/lib/format";
import type { ConversationWithContact } from "@/lib/types";

type Props = {
  conversation: ConversationWithContact;
};

export function CustomerPanel({ conversation }: Props) {
  const { contact, labels: convoLabels, assignedStaff } = conversation;
  return (
    <aside className="hidden w-[300px] shrink-0 flex-col gap-5 overflow-y-auto border-l border-slate-200 bg-white px-5 py-6 xl:flex">
      <div className="flex flex-col items-center text-center">
        <Avatar
          name={contact.name}
          color={contact.avatarColor}
          size="lg"
        />
        <h3 className="mt-3 text-sm font-semibold text-slate-900">
          {contact.name}
        </h3>
        <p className="text-xs text-slate-500">{contact.phone}</p>
      </div>

      <Section title="Tags">
        {convoLabels.length === 0 ? (
          <Empty>No labels yet</Empty>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {convoLabels.map((l) => (
              <LabelChip key={l.id} label={l} size="md" />
            ))}
          </div>
        )}
      </Section>

      <Section title="Assigned to">
        {assignedStaff ? (
          <div className="flex items-center gap-2">
            <Avatar
              name={assignedStaff.name}
              color={assignedStaff.avatarColor}
              size="sm"
            />
            <div>
              <div className="text-sm font-medium text-slate-900">
                {assignedStaff.name}
              </div>
              <div className="text-[11px] text-slate-500 capitalize">
                {assignedStaff.role}
              </div>
            </div>
          </div>
        ) : (
          <Empty>Unassigned</Empty>
        )}
      </Section>

      <Section title="Customer">
        <Row label="First seen">
          {new Date(contact.firstSeenAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </Row>
        {contact.lifetimeValue !== undefined && (
          <Row label="Lifetime value">
            {formatCurrencyIDR(contact.lifetimeValue)}
          </Row>
        )}
        {contact.tags.length > 0 && (
          <Row label="Tags">{contact.tags.join(", ")}</Row>
        )}
      </Section>

      {contact.notes && (
        <Section title="Notes">
          <p className="text-sm leading-relaxed text-slate-600">
            {contact.notes}
          </p>
        </Section>
      )}
    </aside>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
        {title}
      </h4>
      {children}
    </div>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-right text-slate-900">{children}</span>
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-slate-400">{children}</p>;
}
