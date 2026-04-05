import { ctx, canvas } from "./main.js";
export function initBaseArea() {
    ctx.fillStyle = '#372bdd';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
