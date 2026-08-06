#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const certDir = path.join(__dirname, '..', 'assets', 'certificates');
const outFile = path.join(certDir, 'certificates.json');

const priority = [
  'Ethical Hacker',
  'Ethical Hacking',
  'NMAP Mastery',
  'Endpoint Security',
  'Cybersecurity Career Starter Certification',
  'Java Training',
  // 'LaTex Traning',
  'TryHackMe',
  'Web Hacking for Ethical Hacking',
  'Web Hacking for Beginners',
  'VAC Python',
  'Workshop on CSF',
  'Hackathon',
  // 'AI Cybersecurity Beginners',
];

function titleFromFilename(name) {
  const base = name.replace(/\.[^/.]+$/, '');
  const parts = base.replace(/[_-]+/g, ' ').split(/\s+/).filter(Boolean);
  return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

function normalizeForMatch(s) {
  return s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
}

function pickPriorityIndex(name) {
  const n = normalizeForMatch(name);
  for (let i = 0; i < priority.length; i++) {
    const key = normalizeForMatch(priority[i]);
    if (n.includes(key) || key.includes(n)) return i;
  }
  return -1;
}

function buildManifest() {
  if (!fs.existsSync(certDir)) {
    process.exit(1);
  }
  const all = fs.readdirSync(certDir).filter(f => f.toLowerCase().endsWith('.pdf'));
  const thumbsDir = path.join(certDir, 'thumbs');
  if (!fs.existsSync(thumbsDir)) fs.mkdirSync(thumbsDir, { recursive: true });

  // helper to generate thumbnail for a PDF first page
  const { spawnSync } = require('child_process');
  function generateThumb(pdfPath, outPath) {
    // prefer pdftoppm (poppler)
    try {
      const which = spawnSync('command', ['-v', 'pdftoppm']);
      if (which.status === 0) {
        // pdftoppm -jpeg -f 1 -singlefile input.pdf outbasename
        const outBase = outPath.replace(/\.(png|jpg|jpeg)$/i, '');
        const args = ['-jpeg', '-f', '1', '-singlefile', pdfPath, outBase];
        const res = spawnSync('pdftoppm', args, { stdio: 'ignore' });
        if (res.status === 0) return outBase + '.jpg';
      }
    } catch (e) {}

    // fallback to ImageMagick 'convert'
    try {
      const which2 = spawnSync('command', ['-v', 'convert']);
      if (which2.status === 0) {
        // convert input.pdf[0] -thumbnail x800 out.png
        const args = [pdfPath + '[0]', '-thumbnail', 'x800', outPath];
        const res = spawnSync('convert', args, { stdio: 'ignore' });
        if (res.status === 0) return outPath;
      }
    } catch (e) {}

    // could not generate
    return null;
  }
  const items = all.map(f => {
    const title = titleFromFilename(f);
    const relPath = `assets/certificates/${f}`;
    const base = f.replace(/\.[^/.]+$/, '');
    const outThumbName = base.replace(/[^a-z0-9_\-]/gi, '_') + '.jpg';
    const outThumbPath = path.join(thumbsDir, outThumbName);
    const generated = generateThumb(path.join(certDir, f), outThumbPath);
    const thumbRel = generated ? `assets/certificates/thumbs/${path.basename(generated)}` : 'assets/template/certifications.svg';
    return {
      filename: f,
      path: relPath,
      caption: title,
      description: '',
      type: 'pdf',
      thumb: thumbRel,
      _priority: pickPriorityIndex(f + ' ' + title),
    };
  });

  // sort by priority (lower index = higher priority), then original order
  items.sort((a, b) => {
    const pa = a._priority === -1 ? 999 : a._priority;
    const pb = b._priority === -1 ? 999 : b._priority;
    if (pa !== pb) return pa - pb;
    return a.filename.localeCompare(b.filename, undefined, { sensitivity: 'base' });
  });

  // remove helper field
  const out = items.map(({ _priority, filename, ...rest }) => rest);
  fs.writeFileSync(outFile, JSON.stringify(out, null, 2), 'utf8');
}

buildManifest();
