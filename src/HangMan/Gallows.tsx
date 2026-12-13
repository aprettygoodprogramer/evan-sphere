// Six corners of an icosahedron seen face-on, for a head that matches the ball
const HEAD = { x: 150, y: 70, r: 24 };
const ring = (radius: number, offset: number, count: number) =>
  Array.from({ length: count }, (_, i) => {
    const angle = ((offset + (360 / count) * i) * Math.PI) / 180;
    return [HEAD.x + radius * Math.sin(angle), HEAD.y - radius * Math.cos(angle)];
  });

const outer = ring(HEAD.r, 0, 6);
const inner = ring(HEAD.r * 0.62, 0, 3);

const toPath = (points: number[][]) =>
  `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

// Each inner corner joins the outer corner it points at and that one's neighbours
const spokes = inner
  .flatMap(([x, y], i) =>
    [-1, 0, 1].map((step) => {
      const [ox, oy] = outer[(i * 2 + step + 6) % 6];
      return `M${x.toFixed(1)} ${y.toFixed(1)}L${ox.toFixed(1)} ${oy.toFixed(1)}`;
    })
  )
  .join("");

// One part per wrong guess, in the order they appear
const parts = [
  toPath(outer) + toPath(inner) + spokes,
  "M150 94V168",
  "M150 112L122 142M150 112L178 142",
  "M150 168L126 212",
  "M150 168L174 212",
];

export const MAX_WRONG_GUESSES = parts.length;

export default function Gallows({ wrongGuesses }: { wrongGuesses: number }) {
  return (
    <svg
      className="gallows"
      viewBox="0 0 200 260"
      role="img"
      aria-label={`${wrongGuesses} of ${MAX_WRONG_GUESSES} wrong guesses`}
    >
      <path d="M10 250H110M50 250V20H150V46M50 60L90 20" />
      {parts.slice(0, wrongGuesses).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
