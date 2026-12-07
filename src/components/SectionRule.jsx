import { Reveal } from "./Reveal";

export function SectionRule({ index: e, label: t, aside: n }) {
  return (
    <Reveal y={0} className="frame">
      <div className="grid grid-cols-12 items-end gap-x-4 border-t border-fg pt-3 md:gap-x-6">
        <span className="eyebrow col-span-3 md:col-span-2">
          {`§ `}
          {e}
        </span>
        <span className="eyebrow col-span-6 md:col-span-7">{t}</span>
        {n && (
          <span className="eyebrow col-span-3 text-right text-mute">{n}</span>
        )}
      </div>
    </Reveal>
  );
}
