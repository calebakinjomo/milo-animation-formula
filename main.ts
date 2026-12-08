import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula — writes the formula to /output/entry.txt.
// Deterministic: no network, no randomness, no environment input.
const ENTRY = "MILO — Scene-Locked Animation Formula\nLOCK (paste verbatim in every prompt): Milo, small orange tabby kitten, amber eyes, cream belly, pink nose, blue ribbon collar, head:body 1:1.2, soft 3D Pixar style. Seed 4721. Ref: Milo_turnaround.png.\nTEMPLATE: [LOCK] + [scene] + [action] + [camera] + [light: wet-street amber] + [sound: rain -18dB, lantern hum 60Hz -24dB] + 24fps, 16:9, warm teal-orange grade.\nCHAIN: Midjourney v6 stills (--ar 16:9 --s 250) > Runway Gen-4/Kling 2.1 img2vid (5s, motion 5, camera locked) > Topaz 4K upscale > ElevenLabs narrator (warm, stability 0.35) > DaVinci (rain bed -18dB, hum -24dB, master -14 LUFS).\nSCENES: 1 Rainy street: Milo under awning, wide shot, static tripod, puddles. 2 Finds lantern: close-up, glow warms his face. 3 Lantern lit: medium shot, hum rises, rain softens. 4 Glow spreads: crane up, lamps on. 5 Final: Milo asleep beside lantern, slow push-in, hum + rain only.\nRULE: change only scene/action/camera; never rewrite LOCK or the sound bed.\n";

// Enforce the bounty gate at runtime: entry must be 1-1000 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
