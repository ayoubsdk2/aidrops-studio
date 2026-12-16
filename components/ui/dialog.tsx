"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogTitle = DialogPrimitive.Title;
const DialogDescription = DialogPrimitive.Description;
const DialogClose = DialogPrimitive.Close;

function DialogContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl"
      />

      <DialogPrimitive.Content
        className={cn(
          "fixed top-1/2 left-1/2 z-[101]",
          "w-[calc(100%-24px)] max-w-5xl",
          "-translate-x-1/2 -translate-y-1/2",
          "rounded-3xl border border-white/10",
          "bg-[#0b0b0e] shadow-2xl",
          "outline-none",
          className
        )}
        {...props}
      >
        {children}

        <DialogPrimitive.Close
          aria-label="Close dialog"
          className="media-control absolute right-4 top-4 z-30"
        >
          <X size={18} />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogContent,
  DialogClose,
};
