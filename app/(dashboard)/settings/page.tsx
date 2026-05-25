import { Avatar } from "@/components/Avatar";
import { listStaff } from "@/lib/data";

export default function SettingsPage() {
  const team = listStaff();
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-8 py-5">
        <h1 className="text-lg font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500">
          Workspace, team, and WhatsApp connection.
        </p>
      </header>
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          <Card title="WhatsApp connection">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-slate-900">
                  Not connected
                </div>
                <p className="text-xs text-slate-500">
                  Connect your WhatsApp Business account via the Meta Cloud
                  API to start receiving messages.
                </p>
              </div>
              <button
                type="button"
                className="rounded-md bg-emerald-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-600"
              >
                Connect
              </button>
            </div>
          </Card>

          <Card title="Team">
            <ul className="divide-y divide-slate-100">
              {team.map((s) => (
                <li key={s.id} className="flex items-center gap-3 py-3">
                  <Avatar name={s.name} color={s.avatarColor} size="sm" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">
                      {s.name}
                    </div>
                    <div className="text-xs text-slate-500">{s.email}</div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 capitalize">
                    {s.role}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <header className="border-b border-slate-100 px-5 py-3 text-sm font-semibold text-slate-900">
        {title}
      </header>
      <div className="px-5 py-4">{children}</div>
    </section>
  );
}
