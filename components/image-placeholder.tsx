import { cn } from "@/lib/utils";

export function ImagePlaceholder({
  src,
  alt,
  aspectRatio = "16/9",
  className,
}: {
  src?: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={cn("overflow-hidden rounded-sm", className)}>
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-sm border border-dashed border-hairline bg-paper-alt text-ink-soft",
        className,
      )}
      style={{ aspectRatio }}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-hairline"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
        <span className="label-mono text-[10px]">{alt}</span>
      </div>
    </div>
  );
}
