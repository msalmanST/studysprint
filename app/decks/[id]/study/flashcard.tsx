const face =
  "flex min-h-[18rem] flex-col justify-center rounded-2xl border p-6 shadow-[0_2px_0_var(--color-line)] sm:min-h-[22rem] sm:p-10";

type Props = { front: string; back: string; box: number; revealed: boolean };

/** Two faces share one grid cell, so the card is as tall as its longer side. */
export function Flashcard({ front, back, box, revealed }: Props) {
  return (
    <div className="flip">
      <div className="flip-inner" data-revealed={revealed}>
        <div className={`flip-face ${face} border-line bg-sheet`} aria-hidden={revealed}>
          <p className="mb-4 text-sm text-ink-soft">Question · Box {box}</p>
          <p className="font-serif text-3xl leading-snug sm:text-4xl">{front}</p>
        </div>
        <div className={`flip-face flip-back ${face} border-accent bg-accent-soft`} aria-hidden={!revealed}>
          <p className="mb-4 text-sm text-ink-soft">Answer</p>
          <p className="font-serif text-3xl leading-snug sm:text-4xl">{back}</p>
        </div>
      </div>
    </div>
  );
}
