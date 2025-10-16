import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import chalk from 'chalk';

const outDir = 'out';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agehijri.netlify.app';

function load(file) {
  const p = path.join(outDir, file);
  if (!fs.existsSync(p)) throw new Error(`Missing file: ${p}`);
  return fs.readFileSync(p, 'utf8');
}

function must(cond, msg) {
  if (!cond) throw new Error(msg);
}

try {
  const indexHtml = load('index.html');
  const dom = new JSDOM(indexHtml);
  const d = dom.window.document;

  const title = d.querySelector('title')?.textContent ?? '';
  const desc = d.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  const canonical = d.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '';

  must(title.length > 0, 'Missing <title>');
  must(desc.length > 0, 'Missing meta description');
  must(/^https?:\/\//.test(canonical), 'Canonical must be absolute (from metadataBase)');

  const ldScripts = [...d.querySelectorAll('script[type="application/ld+json"]')];
  must(ldScripts.length >= 2, 'Expected at least 2 JSON-LD scripts in layout');
  ldScripts.forEach((s, i) => {
    try {
      const json = JSON.parse(s.textContent || '{}');
      must(json['@context'] === 'https://schema.org', `JSON-LD[${i}] missing @context`);
      must(!!json['@type'], `JSON-LD[${i}] missing @type`);
      must(!!json.url, `JSON-LD[${i}] missing url`);
      must(/^https?:\/\//.test(json.url), `JSON-LD[${i}] url must be absolute`);
      must(!!json.name, `JSON-LD[${i}] missing name`);
    } catch (e) {
      throw new Error(`Invalid JSON-LD[${i}]: ${e.message}`);
    }
  });

  const robots = load('robots.txt');
  must(/User-agent:\s*\*/i.test(robots), 'robots.txt must allow all');
  must(new RegExp(`Sitemap:\\s*${siteUrl.replace(/\//g, '\\/')}\\/sitemap\\.xml`, 'i').test(robots), 'robots.txt must reference sitemap URL');

  const sitemap = load('sitemap.xml');
  ['/', '/privacy', '/contact'].forEach((route) => {
    const loc = `<loc>${siteUrl}${route}</loc>`;
    must(sitemap.includes(loc), `sitemap.xml missing ${loc}`);
  });

  console.log(chalk.green('SEO CHECKS PASSED ✅'));
  console.log(chalk.gray(`Title: ${title}`));
  console.log(chalk.gray(`Description: ${desc.slice(0, 120)}…`));
  console.log(chalk.gray(`Canonical: ${canonical}`));
  process.exit(0);
} catch (err) {
  console.error(chalk.red('SEO CHECKS FAILED ❌'));
  console.error(chalk.yellow(String(err.message || err)));
  process.exit(1);
}


