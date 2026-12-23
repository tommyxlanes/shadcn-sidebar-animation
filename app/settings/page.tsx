import { AppSidebar } from "@/components/app-sidebar"
import { AnimationSettings } from "@/components/animation-settings"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

export const metadata = { title: "Settings | Acme Inc." }

export default function SettingsPage() {
  return (
    <SidebarProvider style={{ "--sidebar-width": "18rem" } as React.CSSProperties}>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <header className="flex h-12 items-center gap-3 border-b px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="data-[orientation=vertical]:h-4" />
          <h1 className="font-medium">Settings</h1>
        </header>
        <section className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 md:px-8 md:py-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Appearance</h2>
            <p className="mt-1 text-sm text-muted-foreground">Your preferences are saved automatically in this browser.</p>
          </div>
          <AnimationSettings />
        </section>
      </SidebarInset>
    </SidebarProvider>
  )
}
