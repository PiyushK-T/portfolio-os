type Props = {
  title: string;
  children: React.ReactNode;
};

export default function HelpCategory({ title, children }: Props) {
  return (
    <div className="mb-3">
      <div className="px-3 py-2 text-[10px] uppercase opacity-40 tracking-widest">
        {title}
      </div>
      {children}
    </div>
  );
}