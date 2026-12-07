export function ArrowIcon({ className: e = ``, dir: t = `ne` }) {
  let n = {
    ne: 0,
    e: 45,
    s: 135,
    w: -135,
  }[t];
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`inline-block h-[0.7em] w-[0.7em] ${e}`}
      style={{
        transform: `rotate(${n}deg)`,
      }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path d="M3 13 13 3M5 3h8v8" />
    </svg>
  );
}
