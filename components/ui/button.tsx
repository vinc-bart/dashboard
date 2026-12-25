import { Button as DesignSystemButton } from "design-system";
import { Link } from "@/i18n/navigation";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "sm";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  children: ReactNode;
};

function buttonClassName(variant: ButtonVariant, size: ButtonSize, className: string) {
  return ["ds-button", `ds-button--${variant}`, `ds-button--${size}`, "shrink-0", "whitespace-nowrap", className]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  className = "",
  children,
  type = "button",
  ...props
}: Props) {
  if (href) {
    return (
      <Link href={href} className={buttonClassName(variant, size, className)}>
        {children}
      </Link>
    );
  }
  return (
    <DesignSystemButton
      variant={variant}
      size={size}
      className={className}
      type={type}
      {...props}
    >
      {children}
    </DesignSystemButton>
  );
}
