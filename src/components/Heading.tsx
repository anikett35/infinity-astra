export default function Heading({ title, note }: { title: string; note: string }) {
  return (
    <div className="text-center">
      <h2 className="h2">{title}</h2>
      <p className="mx-auto mt-3 max-w-[34rem] text-balance text-[1rem] leading-6 text-slate">{note}</p>
    </div>
  );
}
