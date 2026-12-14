import Link from "next/link";
import { BOXES } from "@/lib/leitner";

const tile = "flex min-h-20 flex-col items-center justify-center rounded-lg border px-2 py-3";

export function BoxShelf({ deckId, counts }: { deckId: string; counts: Record<number, number> }) {
  return (
    <ul className="grid grid-cols-5 gap-2">
      {BOXES.map((b) => (
        <li key={b}>
          {counts[b] > 0 ? (
            <Link
              href={`/decks/${deckId}/study?box=${b}`}
              aria-label={`Study box ${b}, ${counts[b]} cards`}
              className={`${tile} border-accent bg-accent-soft hover:bg-accent hover:text-on-accent`}
            >
              <span className="font-serif text-3xl font-semibold leading-none">{counts[b]}</span>
              <span className="mt-1 text-sm">Box {b}</span>
            </Link>
          ) : (
            <div aria-label={`Box ${b}, empty`} className={`${tile} border-line text-ink-soft`}>
              <span className="font-serif text-3xl leading-none">0</span>
              <span className="mt-1 text-sm">Box {b}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
