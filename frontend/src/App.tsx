import { useEffect, useRef } from "react";
import "./App.css";
import { mapData, tilePalette, TILE_SIZE, MAP_WIDTH, MAP_HEIGHT } from "./game/map";
import { useKeyboardMovement, gridToPixels } from "./hooks/useKeyboardMovement";
import { useGameStore } from "./store/gameStore";

function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { x, y } = useGameStore();

  useKeyboardMovement();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Draw tiles
    mapData.forEach((row, rowIndex) => {
      row.forEach((tile, colIndex) => {
        ctx.fillStyle = tilePalette[tile];
        ctx.fillRect(colIndex * TILE_SIZE, rowIndex * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      });
    });

    // Draw player
    ctx.fillStyle = "#f5f0c1";
    ctx.fillRect(gridToPixels(x) + 4, gridToPixels(y) + 4, TILE_SIZE - 8, TILE_SIZE - 8);
    ctx.fillStyle = "#9ea2ff";
    ctx.fillRect(gridToPixels(x) + 6, gridToPixels(y) + 6, TILE_SIZE - 12, TILE_SIZE - 12);
  }, [x, y]);

  return <canvas ref={canvasRef} width={MAP_WIDTH} height={MAP_HEIGHT} className="game-canvas" />;
}

function Legend() {
  return (
    <div className="legend">
      {Object.entries(tilePalette).map(([key, color]) => (
        <div key={key} className="legend-row">
          <span className="legend-swatch" style={{ backgroundColor: color }} />
          <span>{key}</span>
        </div>
      ))}
    </div>
  );
}

function OwnershipPanel() {
  return (
    <div className="panel">
      <h3>Realm Ownership</h3>
      <p>Wallet connection + smart-contract reads coming next.</p>
      <ul>
        <li>Castle: (unclaimed)</li>
        <li>Farms: 4 slots</li>
        <li>Houses: 8 slots</li>
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header>
        <h1>Cambria Realms</h1>
        <p>Pixel overworld prototype — use arrow keys or WASD to roam.</p>
      </header>
      <main>
        <GameCanvas />
        <section className="side-panel">
          <OwnershipPanel />
          <Legend />
        </section>
      </main>
    </div>
  );
}
