#!/usr/bin/env node
/**
 * Zero-dependency Bulk CSV Dead-Domain Filter via Cloudflare DoH ($0 API cost).
 * Reads a CSV with a `domain` column, drops dead domains (0 MX), and outputs clean-live-leads.csv.
 *
 * Usage:
 *   node scripts/doh_dead_domain_filter.mjs samples/sample-leads.csv
 */
import { readFileSync, writeFileSync } from 'node:fs';

const inputPath = process.argv[2];
if (!inputPath) {
  console.error('Usage: node scripts/doh_dead_domain_filter.mjs <path-to-leads.csv>');
  process.exit(1);
}

const lines = readFileSync(inputPath, 'utf8').trim().split(/\r?\n/);
const header = lines[0].split(',').map((h) => h.trim().toLowerCase());
const domIdx = header.indexOf('domain');
if (domIdx === -1) {
  console.error('CSV must include a "domain" column.');
  process.exit(1);
}

async function checkMx(domain) {
  const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
  if (!clean || !clean.includes('.')) return { live: false, mxCount: 0, gateway: 'INVALID' };
  const resp = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(clean)}&type=MX`, {
    headers: { accept: 'application/dns-json' },
  });
  if (!resp.ok) return { live: false, mxCount: 0, gateway: `HTTP_${resp.status}` };
  const data = await resp.json();
  const hosts = (data.Answer || []).filter((a) => a.type === 15).map((a) => String(a.data || '').toLowerCase());
  const joined = hosts.join(' ');
  const gateway = !hosts.length
    ? 'DEAD_0_MX'
    : joined.includes('google')
      ? 'Google Workspace'
      : joined.includes('outlook')
        ? 'Microsoft 365'
        : joined.includes('pphosted') || joined.includes('proofpoint')
          ? 'Proofpoint'
          : joined.includes('mimecast')
            ? 'Mimecast'
            : 'Custom MX';
  return { live: hosts.length > 0, mxCount: hosts.length, gateway };
}

const kept = [`${lines[0]},mx_count,mail_gateway`];
let dropped = 0;

for (const row of lines.slice(1)) {
  if (!row.trim()) continue;
  const cols = row.split(',');
  const info = await checkMx(cols[domIdx] || '');
  if (info.live) {
    kept.push(`${row},${info.mxCount},${info.gateway}`);
  } else {
    dropped += 1;
  }
}

const outPath = 'clean-live-leads.csv';
writeFileSync(outPath, `${kept.join('\n')}\n`, 'utf8');
console.log(`Processed ${lines.length - 1} rows -> Kept ${kept.length - 1} live-MX leads, Dropped ${dropped} dead domains ($0 spent).`);
console.log(`Saved: ${outPath} | Next step: verify hits via https://findworkemails.com/docs/mcp`);
