import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `7-day no-equipment desk-break plan; routines under 5min. Move gently and pain-free; never bounce or hold your breath. Stop if dizzy. Every routine: eye rest (look 20ft away for 20s, blink slowly 10x); posture (sit tall, draw chin back 8x, squeeze shoulder blades 8x); the day's moves; breathing (5 breaths: in 4s, out 6s).
Day 1 10:30: tilt each ear toward shoulder, no pulling, 20s/side; roll shoulders back 10x.
Day 2 11:00: one arm straight, palm up; other hand lightly presses fingers down 20s, then palm down, repeat 20s; switch.
Day 3 15:00: sit tall, arch then round your back 8x; hold the rounded position 20s.
Day 4 10:30: stand tall; step right foot back, tailbone down, bend left knee to stretch right hip 25s; switch.
Day 5 11:00: sit tall; reach right arm overhead, lean left 20s; switch.
Day 6 15:00: sit tall, straighten one leg, toes up; lean slightly forward with a flat back 20s/side.
Day 7 10:30: ease one arm across your chest, hold 20s/side; open arms wide, lift chest, hold 20s.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
