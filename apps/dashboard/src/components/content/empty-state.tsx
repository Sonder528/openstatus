import { Button } from "@openstatus/ui/components/ui/button";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function EmptyStateContainer({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex h-full flex-col items-center justify-center gap-3 rounded-lg border border-border border-dashed p-8",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function EmptyStateIcon({
  icon: Icon,
  className,
  ...props
}: {
  icon: LucideIcon;
} & React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground",
        className,
      )}
      {...props}
    >
      <Icon className="size-6" />
    </div>
  );
}

export function EmptyStateTitle({
  children,
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-base font-semibold text-foreground", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function EmptyStateDescription({
  children,
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-center text-sm text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function EmptyStateActions({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-2 pt-2",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function EmptyStateAction({
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button size="sm" {...props}>
      {children}
    </Button>
  );
}
