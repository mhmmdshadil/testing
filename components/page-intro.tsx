export function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="wrap pt-16 md:pt-24">
      <h1 className="page-title rise max-w-[18ch]">{title}</h1>
      {children && <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">{children}</p>}
    </header>
  );
}
