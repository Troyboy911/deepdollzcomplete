import { TSceneSpec } from '../schema/SceneSpec.js';

export type RenderJob = {
  id: string;
  shotId: string;
  kind: 'photo'|'video'|'gif';
  status: 'queued'|'done'|'error';
  output?: { url?: string; thumb?: string };
  message?: string;
};

export async function renderStub(spec: TSceneSpec): Promise<RenderJob[]> {
  // This is a stub. In production, call your image/video generator here.
  return spec.shots.map(s => ({
    id: `${s.id}-job`,
    shotId: s.id,
    kind: s.kind,
    status: 'queued',
    output: { url: `s3://your-bucket/renders/${s.id}.placeholder`, thumb: `s3://your-bucket/thumbs/${s.id}.jpg` }
  }));
}
