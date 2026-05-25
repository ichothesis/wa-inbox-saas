import { Sidebar } from "@/components/Sidebar";
import { getCurrentStaff } from "@/lib/data";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const me = getCurrentStaff();
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar staffName={me.name} staffColor={me.avatarColor} />
      <div className="flex min-w-0 flex-1">{children}</div>
    </div>
  );
}
