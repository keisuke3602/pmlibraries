import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Posts dated in the future are left out of the build (see getPublishedPosts). Links to them from
// published pages would 404 until their day, so this turns such links into plain text, and drops an
// image-plus-link entry (as on the author pages) entirely.
function hideScheduledLinks() {
  return {
    name: 'hide-scheduled-links',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const postsDir = path.resolve('src/content/posts');
        const scheduled = [];
        for (const f of fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'))) {
          const text = fs.readFileSync(path.join(postsDir, f), 'utf8');
          const date = JSON.parse(text.match(/^date: (.+)$/m)?.[1] ?? 'null');
          const permalink = JSON.parse(text.match(/^permalink: (.+)$/m)?.[1] ?? 'null');
          if (date && permalink && new Date(date) > new Date()) scheduled.push(encodeURI(permalink));
        }
        if (!scheduled.length) return;
        const hrefs = scheduled.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
        const entry = new RegExp(`<p><img [^>]*></p>\\s*<p><a href="(?:${hrefs})(?:#[^"]*)?">[^<]*</a></p>`, 'g');
        const link = new RegExp(`<a href="(?:${hrefs})(?:#[^"]*)?"[^>]*>(.*?)</a>`, 'gs');
        const walk = (d) =>
          fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
            const p = path.join(d, e.name);
            return e.isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
          });
        for (const file of walk(fileURLToPath(dir))) {
          const html = fs.readFileSync(file, 'utf8');
          const out = html.replace(entry, '').replace(link, '$1');
          if (out !== html) fs.writeFileSync(file, out);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://pmlibraries.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/pm-library/') }), hideScheduledLinks()],
});
