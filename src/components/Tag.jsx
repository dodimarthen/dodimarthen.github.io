// Label kecil (layanan, skill, teknologi) dengan efek hover warna terbalik
export default function Tag({ children, as: Comp = 'span' }) {
  return (
    <Comp className="inline-block cursor-default rounded bg-neutral-900/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-700 transition duration-200 hover:bg-neutral-900 hover:text-white hover:shadow-md motion-safe:hover:-translate-y-0.5 dark:bg-white/10 dark:text-white/80 dark:hover:bg-white dark:hover:text-neutral-900">
      {children}
    </Comp>
  )
}