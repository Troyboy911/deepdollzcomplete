import { Request, Response } from 'express';
import { SceneSpec } from '../schema/SceneSpec.js';
import { validateCompliance } from '../services/compliance.js';
import { planFromConcept } from '../services/planner.js';
import { renderStub } from '../services/renderer.js';
import { createPackage } from '../services/packager.js';

export async function plan(req: Request, res: Response) {
  const { concept, durationSec } = req.body ?? {};
  if (!concept || typeof concept !== 'string') {
    return res.status(400).json({ error: 'concept (string) is required' });
  }
  try {
    const spec = planFromConcept(concept, Number(durationSec) || 60);
    const compliance = validateCompliance(spec);
    if (!compliance.ok) {
      return res.status(422).json({ error: 'non-compliant', reasons: compliance.reasons, spec });
    }
    res.json({ spec });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}

export async function render(req: Request, res: Response) {
  const { spec } = req.body ?? {};
  try {
    const parsed = SceneSpec.parse(spec);
    const compliance = validateCompliance(parsed);
    if (!compliance.ok) {
      return res.status(422).json({ error: 'non-compliant', reasons: compliance.reasons });
    }
    const jobs = await renderStub(parsed);
    res.json({ jobs });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}

export async function pack(req: Request, res: Response) {
  const { spec, renders } = req.body ?? {};
  try {
    const parsed = SceneSpec.parse(spec);
    const manifest = createPackage(parsed, renders ?? []);
    res.json({ manifest });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}
