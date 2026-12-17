// Builds the shell and every pilet for production, puts them in one folder,
// and serves that folder so you can try the app like it runs in production.
//
// Usage (from the prototype folder):
//   npm run preview               build everything, then serve on port 8080
//   npm run preview -- --no-build serve the last build again
//   PORT=9000 npm run preview     use another port

import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = join(root, 'dist', 'production-preview');
const site = join(out, 'site');
const port = Number(process.env.PORT) || 8080;
const skipBuild = process.argv.includes('--no-build');

const run = (command, cwd) => {
  console.log(`\n> ${command}   (in ${cwd.replace(root + sep, '')})`);
  execSync(command, { cwd, stdio: 'inherit' });
};

// Every folder next to the shell that has a pilet.json is a pilet.
const pilets = readdirSync(root)
  .filter((name) => existsSync(join(root, name, 'pilet.json')))
  .map((folder) => ({ folder, url: folder.replace(/-pilet$/, '') }));

if (!skipBuild) {
  rmSync(out, { recursive: true, force: true });

  // Step 1: build the shell. This creates plain HTML, JavaScript and CSS files.
  // The output goes to its own folder, so a running dev server is not affected.
  run(`npx piral build --type release --target "${join(out, 'shell')}"`, join(root, 'shell'));
  cpSync(join(out, 'shell', 'release'), site, { recursive: true });

  // Steps 2 and 3: build each pilet straight into its own subfolder, like site/user/.
  for (const { folder, url } of pilets) {
    run(`npx pilet build --target "${join(site, url, 'index.js')}"`, join(root, folder));
  }

  // Step 4: write feed.json, the list of pilets the shell will load.
  // A built pilet starts with a line like: //@pilet v:2(rolluppr_userpilet,{})
  // which holds the format version and the name the shell uses to load it.
  const items = pilets.map(({ folder, url }) => {
    const { name, version } = JSON.parse(readFileSync(join(root, folder, 'package.json'), 'utf8'));
    const header = readFileSync(join(site, url, 'index.js'), 'utf8').split('\n', 1)[0];
    const match = /^\/\/\s*@pilet v:(\d+)\(([^,]+),(.*)\)\s*$/.exec(header);

    if (!match) {
      throw new Error(`${folder}: could not read the pilet header "${header}"`);
    }

    return {
      name,
      version,
      link: `/${url}/index.js`,
      spec: `v${match[1]}`,
      requireRef: match[2],
      dependencies: JSON.parse(match[3]),
    };
  });
  writeFileSync(join(site, 'feed.json'), JSON.stringify({ items }, null, 2));

  // Step 5: point the built shell at /feed.json instead of its production feed.
  // Only this copy changes; shell/src/index.tsx stays as it is.
  const shellSource = readFileSync(join(root, 'shell', 'src', 'index.tsx'), 'utf8');
  const feedUrl = /productionFeedUrl\s*=\s*['"]([^'"]+)['"]/.exec(shellSource)?.[1];
  let replaced = false;

  for (const file of readdirSync(site).filter((name) => name.endsWith('.js'))) {
    const code = readFileSync(join(site, file), 'utf8');

    if (feedUrl && code.includes(feedUrl)) {
      writeFileSync(join(site, file), code.split(feedUrl).join('/feed.json'));
      replaced = true;
    }
  }

  if (!replaced) {
    throw new Error(`Could not find the shell's feed URL (${feedUrl}) in the built files.`);
  }

  console.log(`\nBuilt the shell and ${pilets.length} pilet(s): ${items.map((m) => m.name).join(', ')}`);
} else if (!existsSync(site)) {
  throw new Error('There is no build yet. Run without --no-build first.');
}

// Step 6: serve the folder. A page address like /30724/user gets index.html,
// so reloading a page works, as on a real web server. A missing file gets 404.
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  let file = resolve(site, '.' + path);

  if (!file.startsWith(site + sep) || !existsSync(file) || statSync(file).isDirectory()) {
    if (extname(path)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${path}`);
      return;
    }

    file = join(site, 'index.html');
  }

  res.writeHead(200, {
    'content-type': types[extname(file)] ?? 'application/octet-stream',
    'cache-control': 'no-store',
  });
  res.end(readFileSync(file));
})
  .on('error', (err) => {
    console.error(err.code === 'EADDRINUSE' ? `Port ${port} is in use. Try: PORT=9000 npm run preview` : err);
    process.exit(1);
  })
  .listen(port, () => {
    console.log(`\nProduction preview: http://localhost:${port}  (Ctrl+C to stop)`);
  });
