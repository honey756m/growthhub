"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    const variants = {
      primary: "bg-brand-600 text-white hover:bg-brand-500 transition-all shadow-lg shadow-brand-600/20",
      secondary: "bg-brand-50 text-brand-900 hover:bg-brand-100 transition-all",
      outline: "border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white transition-all",
      ghost: "text-brand-600 hover:bg-brand-50 transition-all",
      destructive: "bg-red-500 text-white hover:bg-red-600 transition-all",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-6 py-2.5 text-base",
      lg: "px-8 py-3 text-lg",
    };

    const classes = cn(
      "inline-flex items-center justify-center rounded-xl font-medium disabled:opacity-50 disabled:pointer-events-none transition-transform active:scale-95",
      variants[variant],
      sizes[size],
      className,
    );

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string }>;
      return React.cloneElement(child, {
        className: cn(classes, child.props?.className),
        ref,
      });
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
