import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      {/* suppressHydrationWarning: ignore attributes browser extensions (like Grammarly) add to <body> */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
