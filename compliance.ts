import { TSceneSpec } from '../schema/SceneSpec.js';

const banned = [
  // Non-exhaustive; add your own taxonomy.
  'nsfw','porn','explicit','sex','nude','nudity','oral','anal','penetration',
  'underage','teen','lolita','loli','kid','child','rape','incest','bestiality'
];

export function isExplicitText(s: string): boolean {
  const lower = s.toLowerCase();
  return banned.some(term => lower.includes(term));
}

export function validateCompliance(spec: TSceneSpec): { ok: boolean; reasons: string[] } {
  const reasons: string[] = [];

  const checkStr = (label: string, v?: string) => {
    if (!v) return;
    if (isExplicitText(v)) reasons.push(`${label} contains disallowed content`);
  };

  checkStr('title', spec.title);
  checkStr('concept', spec.concept);
  spec.mood.forEach(m => checkStr('mood', m));
  spec.style.forEach(s => checkStr('style', s));
  checkStr('setting.location', spec.setting.location);
  spec.wardrobe.forEach(w => checkStr('wardrobe', w));
  spec.props.forEach(p => checkStr('props', p));
  checkStr('captions.short', spec.captions.short);
  checkStr('captions.long', spec.captions.long);
  spec.shots.forEach(sh => {
    checkStr(`shot:${sh.id}.description`, sh.description);
    if (sh.notes) checkStr(`shot:${sh.id}.notes`, sh.notes);
  });

  if (spec.durationSec > 600) reasons.push('duration too long');
  if (spec.shots.length > 20) reasons.push('too many shots');

  return { ok: reasons.length === 0, reasons };
}
