import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";
import { cn } from "../utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "success" | "ghost";
  haptic?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      haptic = false,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (haptic) {
        if (props.disabled) {
          // Do nothing
        } else if (variant === "danger") {
          import("../utils").then(({ triggerHaptic }) =>
            triggerHaptic("error"),
          );
        } else {
          import("../utils").then(({ triggerHaptic }) =>
            triggerHaptic("success"),
          );
        }
      }
      onClick?.(e);
    };

    const variants = {
      primary: "btn-primary",
      secondary: "btn-secondary",
      danger: "btn-danger",
      success: "btn-success",
      ghost: "btn-ghost",
    };

    return (
      <button
        ref={ref}
        className={cn("btn", variants[variant], className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
