const NODES = [
  { x: 24, y: 22 },
  { x: 86, y: 12 },
  { x: 148, y: 26 },
  { x: 34, y: 74 },
  { x: 92, y: 50 },
  { x: 140, y: 80 },
] as const;

/** Pairs of NODES indices; data flows from the first to the second. */
const EDGES = [[0, 1], [1, 2], [0, 4], [3, 4], [4, 2], [5, 4], [3, 0], [2, 5]] as const;

/** Decorative: domains exchanging data products across a mesh. Pure CSS motion. */
export function DataMesh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 172 92" className={className} fill="none" aria-hidden="true">
      {EDGES.map(([a, b], i) => {
        const line = { x1: NODES[a].x, y1: NODES[a].y, x2: NODES[b].x, y2: NODES[b].y };
        return (
          <g key={i}>
            <line {...line} stroke="var(--line-strong)" />
            <line
              {...line}
              className="mesh-flow"
              stroke="var(--accent)"
              strokeWidth={2}
              strokeLinecap="round"
              style={{ animationDelay: `${i * -0.35}s` }}
            />
          </g>
        );
      })}
      {NODES.map(({ x, y }, i) => (
        <g key={i}>
          <circle className="mesh-node" cx={x} cy={y} r={9} fill="var(--accent)" style={{ animationDelay: `${i * -0.6}s` }} />
          <circle cx={x} cy={y} r={i === 4 ? 7 : 5} fill="var(--bg-soft)" stroke="var(--accent)" strokeWidth={1.5} />
          <circle cx={x} cy={y} r={i === 4 ? 3 : 2} fill="var(--accent)" />
        </g>
      ))}
    </svg>
  );
}
