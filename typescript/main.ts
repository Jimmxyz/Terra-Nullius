import * as maps from "./maps.js";


export const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
export const ctx = canvas.getContext("2d")!;

export let zoom:number = 1.1;
export let xCam:number = 0;
export let yCam:number = 0;

export let map = new Map<[number,number], number>();
map.set([0, 0], 1);

maps.initBaseArea()

document.getElementById('startNewGame')?.addEventListener('click',()=>{
    document.getElementById('mainMenu')!.style.display = 'none';
    document.getElementById('inGameMain')!.style.display = 'block';
})

document.getElementById('loadSavedGame')?.addEventListener('click',()=>{
    alert("Not available yet.")
})