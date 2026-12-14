import Image from 'next/image'

export function ProfileCardFrame() {
  return (
    <figure
      className="group mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-border/80 bg-card/85 p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-neutral-400 hover:shadow-[0_18px_40px_rgba(17,24,39,0.10)] sm:max-w-[350px]"
      data-testid="profile-card-frame"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-secondary">
        <Image
          alt="Foto Profil M Rizqy Almadani"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          fill
          sizes="(max-width: 640px) 320px, 350px"
          src="/rizqy-profile.jpg"
        />
      </div>

      <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 py-1 text-[11px] font-medium tracking-wider text-muted-foreground">
        <div className="flex items-center gap-1.5 rounded-md border border-border bg-white px-2 py-1">
          <svg aria-hidden="true" className="h-3 w-3 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>BANDUNG, ID</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-neutral-700">AVAILABLE</span>
        </div>
      </figcaption>
    </figure>
  )
}
