"use client"

import * as React from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { Switch } from "radix-ui"
import { toast } from "sonner"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction } from "@/components/ui/card"

const options = [
  { name: "New Year", src: "/2027-snow-globe.svg", width: 324, height: 248 },
  { name: "Snowfall", src: "/snowfall.svg", width: 324, height: 248 },
  { name: "Starlight", src: "/starlight.svg", width: 324, height: 248 },
  { name: "Horse Fan", src: "/horse-fan.svg", width: 1440, height: 940 },
]
const hiddenKey = "sidebar:2027-globe-dismissed"
const choiceKey = "sidebar:animation"
type Preference = { enabled: boolean; src: string }
const Context = React.createContext<{
  pref: Preference
  ready: boolean
  update: (patch: Partial<Preference>) => void
} | null>(null)

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [pref, setPref] = React.useState({ enabled: true, src: options[0].src })
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(choiceKey)
      setPref({
        enabled: localStorage.getItem(hiddenKey) !== "1",
        src: options.find(o => o.src === saved)?.src ?? options[0].src,
      })
    } catch { /* Keep the default when storage is unavailable. */ }
    setReady(true)
  }, [])

  function update(patch: Partial<Preference>) {
    setPref(previous => ({ ...previous, ...patch }))
    try {
      if (patch.src) localStorage.setItem(choiceKey, patch.src)
      if (patch.enabled !== undefined) localStorage.setItem(hiddenKey, patch.enabled ? "0" : "1")
    } catch {
      toast("This change will only last until you reload.")
    }
  }

  return <Context.Provider value={{ pref, ready, update }}>{children}</Context.Provider>
}

export function SidebarAnimation() {
  const { pref, ready, update } = React.useContext(Context)!
  if (!ready || !pref.enabled) return null
  const selected = options.find(o => o.src === pref.src) ?? options[0]
  return (
    <div className="group/globe relative mx-auto w-[min(11rem,24svh)]">
      <Image src={pref.src} alt={selected.name}
        width={selected.width} height={selected.height} unoptimized className="h-auto w-full" />
      <button type="button" aria-label="Dismiss sidebar animation" title="Dismiss sidebar animation"
        className="absolute top-0 right-0 grid size-8 place-items-center rounded-full border bg-background text-muted-foreground shadow-sm transition-opacity hover:text-foreground focus-visible:ring-2 [@media(hover:hover)]:opacity-0 group-hover/globe:opacity-100 focus-visible:opacity-100"
        onClick={() => {
          update({ enabled: false })
          toast("Animation hidden", { action: { label: "Undo", onClick: () => update({ enabled: true }) } })
        }}>
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}

export function AnimationSettings() {
  const { pref, ready, update } = React.useContext(Context)!
  return (
    <Card>
      <CardHeader>
        <CardTitle><label htmlFor="show-animation">Sidebar animation</label></CardTitle>
        <CardDescription>Show an animation above your account menu.</CardDescription>
        <CardAction>
          <Switch.Root id="show-animation" disabled={!ready} checked={ready && pref.enabled}
            onCheckedChange={enabled => update({ enabled })}
            className="flex h-6 w-11 cursor-pointer items-center rounded-full bg-slate-300 p-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 data-[state=checked]:bg-primary">
            <Switch.Thumb className="size-5 rounded-full bg-white shadow-sm transition-transform data-[state=checked]:translate-x-5" />
          </Switch.Root>
        </CardAction>
      </CardHeader>
      {ready && pref.enabled && (
        <CardContent>
          <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <legend className="sr-only">Choose an animation</legend>
            {options.map(o => (
              <label key={o.src} className="flex cursor-pointer flex-col items-center gap-4 rounded-xl border bg-muted/30 p-4 hover:bg-muted has-checked:border-primary has-checked:bg-blue-50/60 has-focus-visible:ring-2">
                <Image src={o.src} width={o.width} height={o.height} unoptimized alt="" className="h-24 w-full max-w-40 object-contain" />
                <span className="flex items-center gap-2 text-sm font-medium">
                  <input type="radio" name="animation" value={o.src} checked={pref.src === o.src}
                    onChange={() => update({ src: o.src })} className="size-4 accent-primary" />
                  {o.name}
                </span>
              </label>
            ))}
          </fieldset>
        </CardContent>
      )}
    </Card>
  )
}
