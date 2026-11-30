import Link from "next/link";

export const PHONE = "(561) 283-7648";
export const TEL = "tel:+15612837648";

export default function SiteHeader() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2">
          <svg viewBox="0 0 720 720" className="h-8 w-8 shrink-0" aria-hidden="true">
            <rect width="720" height="720" rx="140" fill="#166534" />
            <g fill="#fff">
              <polygon points="360,150 250,300 470,300" />
              <polygon points="360,230 210,390 510,390" />
              <polygon points="360,310 170,480 550,480" />
              <rect x="332" y="480" width="56" height="65" />
              <rect x="150" y="545" width="420" height="20" rx="10" />
            </g>
          </svg>
          <span className="text-lg font-bold tracking-tight">
            BeTheNext<span className="text-green-800">Owner</span>
          </span>
        </Link>
        <nav className="flex items-center gap-3 sm:gap-6">
          <Link href="/land" className="whitespace-nowrap font-semibold text-stone-700 hover:text-green-800">
            <span className="sm:hidden">Buy land</span>
            <span className="hidden sm:inline">Land for sale</span>
          </Link>
          <a href={TEL} className="whitespace-nowrap font-semibold text-green-800">
            <span className="hidden sm:inline">Call </span>{PHONE}
          </a>
        </nav>
      </div>
    </header>
  );
}
