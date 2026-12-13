import React, { memo, useRef } from "react";

type CellKind = "empty" | "wall" | "start" | "goal" | "path" | "visited";

export interface GridProps {
  rows: number;
  cols: number;
  cellSize: number;
  walls: Set<string>;
  start: { r: number; c: number } | null;
  goal: { r: number; c: number } | null;
  visited: Set<string>;
  path: Set<string>;
  onCellDown: (r: number, c: number) => void;
  onCellEnter: (r: number, c: number) => void;
  onUp: () => void;
}

const marks: Partial<Record<CellKind, string>> = { start: "S", goal: "G" };

const Cell = memo(({ kind }: { kind: CellKind }) => (
  <div className={`path-cell path-cell--${kind}`}>{marks[kind]}</div>
));

const Grid: React.FC<GridProps> = ({
  rows,
  cols,
  cellSize,
  walls,
  start,
  goal,
  visited,
  path,
  onCellDown,
  onCellEnter,
  onUp,
}) => {
  const lastCell = useRef("");

  // Read the cell from the pointer's position so fingers work like a mouse;
  // touch events keep targeting the cell they started on
  const cellAt = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const r = Math.floor((e.clientY - box.top) / cellSize);
    const c = Math.floor((e.clientX - box.left) / cellSize);
    return r >= 0 && r < rows && c >= 0 && c < cols ? { r, c } : null;
  };

  const handleDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const cell = cellAt(e);
    if (!cell) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    lastCell.current = `${cell.r},${cell.c}`;
    onCellDown(cell.r, cell.c);
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const cell = cellAt(e);
    const key = cell ? `${cell.r},${cell.c}` : "";
    if (key === lastCell.current) return;
    lastCell.current = key;
    if (cell) onCellEnter(cell.r, cell.c);
  };

  const kindOf = (r: number, c: number): CellKind => {
    const key = `${r},${c}`;
    if (walls.has(key)) return "wall";
    if (start?.r === r && start?.c === c) return "start";
    if (goal?.r === r && goal?.c === c) return "goal";
    if (path.has(key)) return "path";
    if (visited.has(key)) return "visited";
    return "empty";
  };

  const cells: JSX.Element[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push(<Cell key={`${r},${c}`} kind={kindOf(r, c)} />);
    }
  }

  return (
    <div
      className="path-grid"
      style={{
        gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
        backgroundSize: `${cellSize}px ${cellSize}px`,
      }}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {cells}
    </div>
  );
};

export default Grid;
