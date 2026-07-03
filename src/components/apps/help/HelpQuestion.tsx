export default function HelpQuestion({ label, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left px-5 py-2 text-xs transition-all duration-150
        relative
        ${active ? "bg-[#00ff66]/20 pl-6" : "hover:bg-[#00ff66]/10"}
      `}
    >
      {active && (
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[#00ff66]">
          ▶
        </span>
      )}
      {label}
    </button>
  );
}