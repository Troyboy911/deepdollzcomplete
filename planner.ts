import { randomUUID } from 'crypto';
import { SceneSpec, TSceneSpec } from '../schema/SceneSpec.js';

export function planFromConcept(concept: string, durationSec = 60): TSceneSpec {
  // Deterministic, SFW template. Replace with your LLM call as needed.
  const base = {
    title: `Studio Neon ${new Date().getFullYear()}`,
    concept,
    mood: ['confident', 'sleek'],
    style: ['neon', 'noir', 'studio'],
    setting: { location: 'indoor studio', backdrop: 'neon edge lights', palette: ['purple', 'black', 'cyan'] },
    wardrobe: ['futuristic streetwear', 'chrome accents'],
    props: ['LED tube lights', 'fog machine'],
    soundtrack: { genre: 'synthwave', bpm: 112 },
    durationSec,
    shots: [
      {
        id: randomUUID(),
        kind: 'photo',
        description: 'Hero pose framed by LED tubes; shallow depth of field',
        camera: { angle: 'eye-level', lens: '50mm', movement: 'static' },
        lighting: 'rim-lit neon glow',
        notes: 'Capture clean silhouette; avoid glare'
      },
      {
        id: randomUUID(),
        kind: 'video',
        description: 'Slow pan across the set highlighting neon reflections',
        durationSec: 8,
        camera: { angle: 'low', lens: '35mm', movement: 'slow dolly' },
        lighting: 'neon + soft key fill'
      }
    ],
    captions: {
      short: 'Neon noir vibes.',
      long: 'Sleek neon noir energy with crisp studio lines and chrome highlights.'
    },
    tags: ['neon','studio','noir','synthwave','glow']
  };

  return SceneSpec.parse(base);
}
