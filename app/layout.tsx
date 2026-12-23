import { AnimationProvider } from "@/components/animation-settings"
import { GeistSans } from "geist/font/sans"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

export const metadata = { title: "Dashboard | Acme Inc." }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="font-sans antialiased"><AnimationProvider>{children}<Toaster /></AnimationProvider></body>
    </html>
  )
}
