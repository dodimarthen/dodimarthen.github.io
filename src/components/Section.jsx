export default function Section({ id, label, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-neutral-900/10 py-24 dark:border-white/10 md:py-32">
      <p className="mb-12 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-white/50">
        {label}
      </p>
      {children}
    </section>
  )
}

// Judul besar: [teks biasa, teks miring, teks biasa]
export function Title({ parts }) {
  const [before, italic, after] = parts
  return (
    <h2 className="font-serif text-5xl leading-tight sm:text-6xl">
      {before}
      <em>{italic}</em>
      {after}
    </h2>
  )
}