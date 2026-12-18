export type Word = string | { t: string; c: true };
type Props = { lines: Word[][]; className?: string; label: string; as?: 'h2' | 'h3'; handSize?: number; clearance?: number };

/** A headline set line by line. (handSize / clearance are accepted but unused, so call sites need no change.) */
export default function PointerHeading({ lines, className = '', label, as: Tag = 'h2' }: Props) {
  let key = 0;
  return (
    <Tag className={`relative ${className}`} aria-label={label}>
      {lines.map((line, li) => (
        <span className="block sm:whitespace-nowrap" key={li} aria-hidden="true">
          {line.map((w) => {
            const text = typeof w === 'string' ? w : w.t;
            const coral = typeof w !== 'string';
            return <span key={key++}><span className={`inline-block ${coral ? 'text-accent' : ''}`}>{text}</span>{' '}</span>;
          })}
        </span>
      ))}
    </Tag>
  );
}
