export const TILE_SIZE = 24;

export type TileType = "grass" | "road" | "farm" | "castle" | "water" | "house";

export const tilePalette: Record<TileType, string> = {
  grass: "#4f8c58",
  road: "#c7a57a",
  farm: "#c9833d",
  castle: "#d7d7eb",
  water: "#4b6fa3",
  house: "#c95d4d",
};

const legend: Record<number, TileType> = {
  0: "grass",
  1: "road",
  2: "farm",
  3: "castle",
  4: "water",
  5: "house",
};

const rawMap = [
  [4, 4, 0, 0, 0, 0, 0, 0, 4, 4],
  [4, 0, 0, 0, 5, 0, 0, 0, 0, 4],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 2, 2, 1, 3, 1, 2, 2, 0, 0],
  [0, 2, 2, 1, 3, 1, 2, 2, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 5, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [4, 0, 0, 0, 0, 0, 0, 0, 0, 4],
  [4, 4, 0, 0, 0, 0, 0, 0, 4, 4],
  [4, 4, 4, 0, 0, 0, 4, 4, 4, 4],
];

export const mapData: TileType[][] = rawMap.map((row) => row.map((cell) => legend[cell]));

export const MAP_WIDTH = mapData[0].length * TILE_SIZE;
export const MAP_HEIGHT = mapData.length * TILE_SIZE;
