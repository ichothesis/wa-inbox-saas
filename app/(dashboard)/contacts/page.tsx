import { Avatar } from "@/components/Avatar";
import { formatCurrencyIDR } from "@/lib/format";
import { listContacts } from "@/lib/data";

export default function ContactsPage() {
  const contacts = listContacts();
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-8 py-5">
        <h1 className="text-lg font-semibold tracking-tight">Contacts</h1>
        <p className="text-sm text-slate-500">
          {contacts.length} customers across all conversations.
        </p>
      </header>
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Tags</th>
                <th className="px-4 py-3 font-medium text-right">Lifetime</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c) => (
                <tr
                  key={c.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={c.name}
                        color={c.avatarColor}
                        size="sm"
                      />
                      <div>
                        <div className="font-medium text-slate-900">
                          {c.name}
                        </div>
                        {c.notes && (
                          <div className="line-clamp-1 text-xs text-slate-500">
                            {c.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{c.phone}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {c.tags.length > 0 ? c.tags.join(", ") : "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-900">
                    {c.lifetimeValue
                      ? formatCurrencyIDR(c.lifetimeValue)
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
