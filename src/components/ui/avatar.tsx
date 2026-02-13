import * as React from "react";
import { Avatar as ShadAvatar, AvatarFallback as ShadFallback, AvatarImage as ShadImage } from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";

export const Avatar = React.forwardRef<
  React.ElementRef<typeof ShadAvatar>,
  React.ComponentPropsWithoutRef<typeof ShadAvatar>
>(({ className, ...props }, ref) => (
  <ShadAvatar ref={ref} className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)} {...props} />
));
Avatar.displayName = "Avatar";

export const AvatarImage = React.forwardRef<
  React.ElementRef<typeof ShadImage>,
  React.ComponentPropsWithoutRef<typeof ShadImage>
>(({ className, ...props }, ref) => (
  <ShadImage ref={ref} className={cn("aspect-square h-full w-full")} {...props} />
));
AvatarImage.displayName = "AvatarImage";

export const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof ShadFallback>,
  React.ComponentPropsWithoutRef<typeof ShadFallback>
>(({ className, ...props }, ref) => (
  <ShadFallback
    ref={ref}
    className={cn("flex h-full w-full items-center justify-center rounded-full bg-muted", className)}
    {...props}
  />
));
AvatarFallback.displayName = "AvatarFallback";
