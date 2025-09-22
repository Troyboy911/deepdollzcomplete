import { z } from 'zod';

export const Shot = z.object({
  id: z.string(),
  kind: z.enum(['photo', 'video', 'gif']).default('photo'),
  description: z.string().max(200), // Non-explicit visual description
  durationSec: z.number().int().min(1).max(120).optional(),
  camera: z.object({
    angle: z.string().optional(),
    lens: z.string().optional(),
    movement: z.string().optional()
  }).optional(),
  lighting: z.string().optional(),
  notes: z.string().max(200).optional()
});

export const SceneSpec = z.object({
  title: z.string().max(80),
  concept: z.string().max(200),
  mood: z.array(z.string()).default([]),
  style: z.array(z.string()).default([]), // e.g., "neon", "noir", "studio"
  setting: z.object({
    location: z.string(),
    backdrop: z.string().optional(),
    palette: z.array(z.string()).default([])
  }),
  wardrobe: z.array(z.string()).default([]), // style words only
  props: z.array(z.string()).default([]),
  soundtrack: z.object({
    genre: z.string().default('electronic'),
    bpm: z.number().int().min(60).max(200).default(110)
  }),
  durationSec: z.number().int().min(10).max(600).default(60),
  shots: z.array(Shot).min(1).max(20),
  captions: z.object({
    short: z.string().max(100),
    long: z.string().max(300)
  }),
  tags: z.array(z.string()).max(25)
});

export type TSceneSpec = z.infer<typeof SceneSpec>;
export type TShot = z.infer<typeof Shot>;
