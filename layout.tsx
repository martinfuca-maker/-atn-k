import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Šatník", description: "Tvůj osobní AI stylista." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="cs"><body>{children}</body></html>;
}