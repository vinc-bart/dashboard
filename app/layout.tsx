import type { ReactNode } from "react";
import "design-system/styles.css";
import "./globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
