import type { Metadata } from "next"
import "@/src/styles/globals.css"

export const metadata: Metadata = {
  title: "TalentBridge – Modern Hiring Platform",
  description: "Connect top talent with great companies",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
