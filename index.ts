import express from 'express';
import { config } from './config.js';
import { plan, render, pack } from './controllers/scene.js';

const app = express();
app.use(express.json({ limit: '2mb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/api/scene/plan', plan);
app.post('/api/scene/render', render);
app.post('/api/scene/package', pack);

app.listen(config.port, () => {
  console.log(`[scene-compiler] listening on :${config.port}`);
});
