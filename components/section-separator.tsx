export default function SectionSeparator() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <div className="h-px flex-1 bg-linear-to-r from-transparent via-zinc-300 to-orange-200" />
      <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
      <div className="h-px flex-1 bg-linear-to-l from-transparent via-zinc-300 to-orange-200" />
    </div>
  );
}