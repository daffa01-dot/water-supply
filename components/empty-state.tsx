export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="rounded-xl border border-dashed border-[#d0d5dd] bg-white p-10 text-center"><p className="font-semibold">{title}</p><p className="mt-1 text-sm text-[#667085]">{description}</p></div>;
}
