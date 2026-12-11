import Image from "next/image"
import { cn } from "@/lib/utils"

const LOGO_BLACK = { src: "/logo/moh-production-logo-black.png", width: 2048, height: 226 }
const LOGO_WHITE = { src: "/logo/moh-production-logo-white.png", width: 2043, height: 236 }

type LogoProps = {
  className?: string
  priority?: boolean
}

// Both variants are rendered and toggled via the `.dark` class set by next-themes,
// so the correct logo shows on first paint without a hydration flash.
export default function Logo({ className, priority = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src={LOGO_BLACK.src}
        width={LOGO_BLACK.width}
        height={LOGO_BLACK.height}
        alt="MOH Production - Art in one click"
        priority={priority}
        draggable={false}
        unoptimized
        className="block h-full w-auto select-none [.dark_&]:hidden"
      />
      <Image
        src={LOGO_WHITE.src}
        width={LOGO_WHITE.width}
        height={LOGO_WHITE.height}
        alt="MOH Production - Art in one click"
        priority={priority}
        draggable={false}
        unoptimized
        className="hidden h-full w-auto select-none [.dark_&]:block"
      />
    </span>
  )
}
