export default function SectionLabel({
  index,
  title,
  id,
}: {
  index: string;
  title: string;
  id: string;
}) {
  return (
    <div id={id} className="flex items-center gap-3 mb-10 scroll-mt-24">
      <span className="font-mono text-xs text-accent">{index}</span>
      <span className="h-px flex-1 max-w-[32px] bg-line" />
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
        {title}
      </h2>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
