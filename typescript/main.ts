import * as maps from "./maps.js";


export const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
export const ctx = canvas.getContext("2d")!;

maps.initBaseArea()