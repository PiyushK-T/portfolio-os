import { useEffect, useMemo, useState } from "react";
import { faq } from "../../../data/faq";
import type { FAQItem } from "../../../data/faq";
import { useWindowStore } from "../../../store/useWindowStore";
import HelpCategory from "./HelpCategory";
import HelpQuestion from "./HelpQuestion";

export default function HelpCenter() {
  const openWindow = useWindowStore((s) => s.openWindow);

  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return faq;

    return faq
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          const questionMatch = item.question.toLowerCase().includes(q);

          const answerMatch =
            item.action.type === "text"
              ? item.action.answer.toLowerCase().includes(q)
              : false;

          return questionMatch || answerMatch;
        }),
      }))
      .filter((c) => c.items.length > 0);
  }, [search]);

  const flatItems = useMemo(() => {
    return filtered.flatMap((c) => c.items);
  }, [filtered]);

  const [index, setIndex] = useState(0);

  const selected: FAQItem = flatItems[index] ?? faq[0].items[0];

  useEffect(() => {
    setIndex(0);
  }, [search]);

  function handleSelect(item: FAQItem) {
    switch (item.action.type) {
      case "link":
        window.open(item.action.url, "_blank");
        break;

      case "pdf":
        openWindow("pdf", "Resume.pdf", item.action.file);
        break;

      case "window":
        openWindow(item.action.window as any, "Files");
        break;
    }
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowDown") {
      setIndex((i) => Math.min(i + 1, flatItems.length - 1));
    }

    if (e.key === "ArrowUp") {
      setIndex((i) => Math.max(i - 1, 0));
    }

    if (e.key === "Enter") {
      handleSelect(flatItems[index]);
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flatItems, index]);

  return (
    <div className="flex flex-col h-full text-[#00ff66]" style={{ fontFamily: '"HomeVideo", monospace' }}>
      
      {/* SEARCH */}
      <div className="border-b border-[#00ff66]/30 p-3">
        <input
          autoFocus
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Type a question..."
          className="w-full bg-black border border-[#00ff66]/30 px-3 py-2 outline-none text-xs"
        />
      </div>

      <div className="flex flex-1 overflow-hidden">

        {/* LEFT LIST */}
        <div className="w-[300px] border-r border-[#00ff66]/30 overflow-y-auto hide-scrollbar bg-black/40">
          {filtered.map((category) => (
            <HelpCategory key={category.category} title={category.category}>
              {category.items.map((item) => {
                const globalIndex = flatItems.indexOf(item);

                return (
                  <HelpQuestion
                    key={item.question}
                    label={item.question}
                    active={globalIndex === index}
                    onClick={() => {
                      setIndex(globalIndex);
                      handleSelect(item);
                    }}
                  />
                );
              })}
            </HelpCategory>
          ))}
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 p-6 overflow-y-auto hide-scrollbar">

          <h2 className="text-lg mb-5">{selected.question}</h2>

          {selected.action.type === "text" && (
            <div className="whitespace-pre-wrap text-xs opacity-90 leading-7">
              {selected.action.answer}
            </div>
          )}

          {selected.action.type === "link" && (() => {
            const action = selected.action;

            return (
                <button
                onClick={() => window.open(action.url, "_blank")}
                className="border border-[#00ff66]/40 px-4 py-2 hover:bg-[#00ff66]/10"
                >
                Open Link
                </button>
            );
            })()}
{selected.action.type === "pdf" && (() => {
  const action = selected.action;

  return (
    <button
      onClick={() =>
        openWindow("pdf", "Resume.pdf", action.file)
      }
      className="border border-[#00ff66]/40 px-4 py-2 hover:bg-[#00ff66]/10"
    >
      Open Resume
    </button>
  );
})()}

{selected.action.type === "window" && (() => {
  const action = selected.action;

  return (
    <button
      onClick={() =>
        openWindow(action.window as any, "Files")
      }
      className="border border-[#00ff66]/40 px-4 py-2 hover:bg-[#00ff66]/10"
    >
      Open
    </button>
  );
})()}

        </div>
      </div>
    </div>
  );
}