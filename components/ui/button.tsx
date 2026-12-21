import { Button as DesignSystemButton } from "design-system";
import { Link } from "@/i18n/navigation";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = ["primary", "secondary", "ghost"] as const;
const sizes = ["md", "sm"] as const;

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  variant?: (typeof variants)[number];
  size?: (typeof sizes)[number];
  href?: string;
  className?: string;
  children: ReactNode;
};

function buttonClassName(
  variant: (typeof variants)[number],
  size: (typeof sizes)[number],
  className: string,
) {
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
