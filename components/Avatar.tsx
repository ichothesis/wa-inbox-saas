import { initials } from "@/lib/format";

type Props = {
  name: string;
  color: string;
  size?: "sm" | "md" | "lg";
  ring?: boolean;
};

const sizeMap = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
} as const;

export function Avatar({ name, color, size = "md", ring }: Props) {
  return (
    <div
      className={`${sizeMap[size]} flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${
        ring ? "ring-2 ring-white" : ""
      }`}
      style={{ backgroundColor: color }}
      aria-label={name}
    >
      {initials(name)}
    </div>
  );
}
