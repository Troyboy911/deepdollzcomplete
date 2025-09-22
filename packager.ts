import { TSceneSpec } from '../schema/SceneSpec.js';
import { RenderJob } from './renderer.js';

export type PackageManifest = {
  spec: TSceneSpec;
  assets: Array<{ shotId: string; url?: string; thumb?: string }>;
  metadata: {
    captions: { short: string; long: string };
    tags: string[];
  };
};

export function createPackage(spec: TSceneSpec, renders: RenderJob[]): PackageManifest {
  return {
    spec,
    assets: renders.map(r => ({ shotId: r.shotId, url: r.output?.url, thumb: r.output?.thumb })),
    metadata: {
      captions: spec.captions,
      tags: spec.tags
    }
  };
}
