import { Card as DesignSystemCard } from "design-system";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export function Card({
  children,
  className = "",
}: Readonly<{
  children: ReactNode;
  className?: string;
}>) {
  return <DesignSystemCard className={`panel-lift ${className}`}>{children}</DesignSystemCard>;
}

export function KpiCard({
  label,
  value,
  hint,
  href,
}: Readonly<{
  label: string;
  value: string | number;
  hint?: string;
  href?: string;
}>) {
  const body = (
    <>
      <span className="mb-3 block h-1 w-10 bg-accent" aria-hidden />
      <p className="ds-kpi__label">{label}</p>
      <p className="ds-kpi__value tabular-nums">{value}</p>
      {hint ? <p className="ds-kpi__hint">{hint}</p> : null}
    </>
  );
  if (!href) return <Card>{body}</Card>;
  return (
    <Link
      href={href}
      className="ds-card panel-lift block transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {body}
    </Link>
  );
}
