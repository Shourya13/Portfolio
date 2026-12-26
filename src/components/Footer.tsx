import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="relative z-[1] border-t border-line bg-bg py-8 text-sm text-muted">
      <div className="mx-auto w-[min(100%-2.5rem,1160px)]">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  )
}
