type SectionTitleProps = {
  children: string;
};

export default function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h2 className="text-xl font-semibold text-zinc-950">
      {children}
      <span className="text-orange-500">.</span>
    </h2>
  );
}