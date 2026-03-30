"use client";

import { cn } from "@/lib/utils";

type LibraryButtonProps = {
  onClick: () => void;
  variant: "add" | "remove" | "edit";
  children: React.ReactNode;
};

export default function LibraryButton({
  onClick,
  variant,
  children,
}: LibraryButtonProps) {
  const baseStyle =
    "px-4 py-2 rounded-md text-white font-medium transition cursor-pointer";

  const variantStyle =
    variant === "add"
      ? "bg-blue-600 hover:bg-blue-700"
      : variant === "remove"
      ? "bg-red-600 hover:bg-red-700"
      : "bg-amber-600 hover:bg-amber-700";

  return (
    <button
      onClick={onClick}
      className={cn(baseStyle, variantStyle)}
    >
      {children}
    </button>
  );
}
