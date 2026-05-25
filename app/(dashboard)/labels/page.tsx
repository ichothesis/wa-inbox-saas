import { LabelChip } from "@/components/LabelChip";
import { listLabels } from "@/lib/data";

export default function LabelsPage() {
  const labels = listLabels();
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-8 py-5">
        <h1 className="text-lg font-semibold tracking-tight">Labels</h1>
        <p className="text-sm text-slate-500">
          Tag conversations so they stay organized.
        </p>
      </header>
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {labels.map((l) => (
            <div
              key={l.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3"
            >
              <LabelChip label={l} size="md" />
              <button
                type="button"
                className="text-xs text-slate-500 hover:text-slate-700"
              >
                Edit
              </button>
            </div>
          ))}
          <button
            type="button"
            className="flex items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-500 hover:border-slate-300 hover:text-slate-700"
          >
            + New label
          </button>
        </div>
      </div>
    </div>
  );
}
