import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const docsDir = path.join(__dirname, 'docs');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use(express.static(docsDir, { extensions: ['html'], maxAge: 0 }));

app.get('/favicon.ico', (_req, res) => {
  res.status(204).end();
});

app.use((_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(docsDir, 'index.html'));
});

const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
