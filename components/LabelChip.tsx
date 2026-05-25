import type { Label } from "@/lib/types";

type Props = {
  label: Label;
  size?: "sm" | "md";
};

export function LabelChip({ label, size = "sm" }: Props) {
  const sizing =
    size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${sizing}`}
      style={{
        backgroundColor: `${label.color}1a`,
        color: label.color,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: label.color }}
      />
      {label.name}
    </span>
  );
}
