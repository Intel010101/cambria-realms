import { useEffect } from "react";
import { TILE_SIZE, mapData } from "../game/map";
import { useGameStore } from "../store/gameStore";

export function useKeyboardMovement() {
  const { x, y, setPosition } = useGameStore();

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const direction = event.key;
      const next = { x, y };

      if (direction === "ArrowUp" || direction === "w") next.y -= 1;
      if (direction === "ArrowDown" || direction === "s") next.y += 1;
      if (direction === "ArrowLeft" || direction === "a") next.x -= 1;
      if (direction === "ArrowRight" || direction === "d") next.x += 1;

      if (
        next.x >= 0 &&
        next.y >= 0 &&
        next.y < mapData.length &&
        next.x < mapData[0].length
      ) {
        setPosition(next);
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [x, y, setPosition]);
}

export function gridToPixels(value: number) {
  return value * TILE_SIZE;
}
