import { cn } from "@/lib/utils";

/*
 * Compact phone-frame mockup for short-form (Reels/Shorts) video.
 * Rounded outer shell, thin bezel border, dynamic-island notch;
 * children (the video) fill the inner 9:16 screen with object-cover.
 */
export function PhoneFrame({
  children,
  className,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[240px] overflow-hidden rounded-[2.5rem] border-[3px] border-frame bg-background p-1.5",
        className
      )}
      {...rest}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-frame/40">
        {children}
        {/* Dynamic island — always black, it sits over the video like real hardware */}
        <div
          aria-hidden
          className="absolute top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}