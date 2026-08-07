import { BottomNav } from '@/components/bottom-nav'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-dvh max-w-2xl border-border sm:border-x">
      <main className="pb-20">{children}</main>
      <BottomNav />
    </div>
  )
}
