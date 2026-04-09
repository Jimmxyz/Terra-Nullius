import { ctx , canvas } from "./main.js";

export function initBaseArea() {
    // refresh
    ctx.fillStyle = '#000000';
    ctx.fillRect(0,0,canvas.width,canvas.height);
}