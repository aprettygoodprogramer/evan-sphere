import { useState, useCallback } from "react";
import Grid from "./Grid";
import Page from "../components/Page";
import "./pathfinding.css";

type Mode = "wall" | "erase" | "start" | "goal";

const CELL_SIZE = 20; // px
const MAX_COLS = 60;
const PAGE_GUTTER = 48; // px, both sides of the page together

const modes: { id: Mode; label: string }[] = [
  { id: "wall", label: "Draw walls" },
  { id: "erase", label: "Erase walls" },
  { id: "start", label: "Place start" },
  { id: "goal", label: "Place goal" },
];

// As many columns as the screen has room for, and fewer rows on phones so
// there's still page left to scroll by
const fitGrid = () => {
  const cols = Math.floor((window.innerWidth - PAGE_GUTTER) / CELL_SIZE);
  return { COLS: Math.min(MAX_COLS, cols), ROWS: cols < 30 ? 20 : 30 };
};

const DrawingGrid: React.FC = () => {
  const [{ ROWS, COLS }] = useState(fitGrid);
  const [walls, setWalls] = useState<Set<string>>(new Set());
  const [start, setStart] = useState<{ r: number; c: number } | null>(null);
  const [goal, setGoal] = useState<{ r: number; c: number } | null>(null);
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [path, setPath] = useState<Set<string>>(new Set());
  const [mode, setMode] = useState<Mode>("wall");
  const [drawing, setDrawing] = useState(false);
  const [message, setMessage] = useState("");

  const keyOf = (r: number, c: number) => `${r},${c}`;

  const toggleWall = useCallback((r: number, c: number) => {
    const k = keyOf(r, c);
    setWalls((prev) => {
      const next = new Set(prev);
      next.has(k) ? next.delete(k) : next.add(k);
      return next;
    });
  }, []);

  const removeWall = useCallback((r: number, c: number) => {
    const k = keyOf(r, c);
    setWalls((prev) => {
      if (!prev.has(k)) return prev;
      const next = new Set(prev);
      next.delete(k);
      return next;
    });
  }, []);

  const handleCellDown = useCallback(
    (r: number, c: number) => {
      setDrawing(true);
      const k = keyOf(r, c);
      if (mode === "wall") toggleWall(r, c);
      else if (mode === "erase") removeWall(r, c);
      else if (mode === "start") {
        setStart({ r, c });
        setWalls((p) => {
          const n = new Set(p);
          n.delete(k);
          return n;
        });
      } else {
        setGoal({ r, c });
        setWalls((p) => {
          const n = new Set(p);
          n.delete(k);
          return n;
        });
      }
    },
    [mode, toggleWall, removeWall]
  );

  const handleCellEnter = useCallback(
    (r: number, c: number) => {
      if (!drawing) return;
      if (mode === "wall") toggleWall(r, c);
      else if (mode === "erase") removeWall(r, c);
    },
    [drawing, mode, toggleWall, removeWall]
  );

  const stopDrawing = useCallback(() => setDrawing(false), []);

  const findPath = useCallback(() => {
    setMessage("");
    if (!start || !goal) {
      setMessage("Place both a start and a goal first.");
      return;
    }
    const q: Array<[number, number]> = [[start.r, start.c]];
    const seen = new Set<string>([keyOf(start.r, start.c)]);
    const parent = new Map<string, string>();
    let found = false;

    while (q.length && !found) {
      const [r, c] = q.shift()!;
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as Array<[number, number]>) {
        const nr = r + dr,
          nc = c + dc;
        const k = keyOf(nr, nc);
        if (
          nr < 0 ||
          nr >= ROWS ||
          nc < 0 ||
          nc >= COLS ||
          walls.has(k) ||
          seen.has(k)
        )
          continue;
        parent.set(k, keyOf(r, c));
        if (nr === goal.r && nc === goal.c) {
          found = true;
          break;
        }
        seen.add(k);
        q.push([nr, nc]);
      }
    }

    setVisited(seen);
    const newPath = new Set<string>();
    if (found) {
      let cur = keyOf(goal.r, goal.c);
      while (cur !== keyOf(start.r, start.c)) {
        newPath.add(cur);
        cur = parent.get(cur)!;
      }
      newPath.add(keyOf(start.r, start.c));
    } else {
      setMessage("No path found. The walls block every route.");
    }
    setPath(newPath);
  }, [start, goal, walls, ROWS, COLS]);

  const resetAll = useCallback(() => {
    setWalls(new Set());
    setStart(null);
    setGoal(null);
    setVisited(new Set());
    setPath(new Set());
    setMessage("");
  }, []);

  return (
    <Page title="Pathfinding Visualizer" column="75rem">
      <div className="column path">
        <div className="page-head">
          <h1>Pathfinding Visualizer</h1>
          <p>Draw walls, place a start and goal, then find the shortest path.</p>
        </div>

        <div className="toolbar">
          {modes.map(({ id, label }) => (
            <button
              key={id}
              className="choice"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
            >
              <span className={`dot${mode === id ? " is-on" : ""}`} />
              {label}
            </button>
          ))}
          <button className="action" onClick={findPath}>Find path</button>
          <button className="choice" onClick={resetAll}>Reset</button>
          <p role="status">{message}</p>
        </div>

        <div className="path-scroll">
          <Grid
            rows={ROWS}
            cols={COLS}
            cellSize={CELL_SIZE}
            walls={walls}
            start={start}
            goal={goal}
            visited={visited}
            path={path}
            onCellDown={handleCellDown}
            onCellEnter={handleCellEnter}
            onUp={stopDrawing}
          />
        </div>
      </div>
    </Page>
  );
};

export default DrawingGrid;
