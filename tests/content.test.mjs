import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('setup explains credential retention, deployment scope and revocation', () => {
  const guide = read('docs/getting-started.md');
  for (const phrase of ['edit access', 'retain the supplied credential', 'saved account zone',
    'Account Analytics', 'revoke', 'requires a card']) assert.ok(guide.includes(phrase), phrase);
});

test('recommendations stop at human review', () => {
  const guide = read('docs/how-sentinel-works.md');
  for (const phrase of ['Request Configuration Review', 'Request Upgrade Discussion',
    'Cross-provider replacement recommendations are unavailable', 'No recommendations yet'])
    assert.ok(guide.includes(phrase), phrase);
});

test('navigation points customers to CloudEdging', () => {
  const config = read('docusaurus.config.js');
  assert.ok(config.includes('mailto:org@cloudedging.biz'));
  assert.doesNotMatch(config, /Cloudedging-Core|discordapp|stackoverflow|x.com\/docusaurus/);
});

test('documentation uses the CloudEdging wordmark and icons', () => {
  const config = read('docusaurus.config.js');
  for (const file of ['logo-nav.png', 'favicon-16.png', 'favicon-32.png', 'apple-touch-icon.png']) {
    assert.ok(config.includes('img/' + file));
    const image = readFileSync(new URL('../static/img/' + file, import.meta.url));
    assert.equal(image.toString('hex', 0, 8), '89504e470d0a1a0a');
  }
});

test('overview links to current guides and the public demo introduction', () => {
  const overview = read('docs/intro.md');
  for (const slug of ['getting-started', 'how-sentinel-works', 'compare-compute', 'deploy-shield']) {
    assert.ok(overview.includes('href="/' + slug + '"'), slug);
    assert.match(read('docs/' + slug + '.md'), /description:/);
  }
  assert.match(overview, /https:\/\/cloudedging\.biz\/#demos/);
  assert.match(overview, /presenter sign-in/);
  assert.doesNotMatch(overview, /Upload a cloud bill|calculated savings shown/i);
});

test('the deployment guide checks the final type before the publish action', () => {
  const guide = read('docs/deploy-shield.md');
  assert.match(guide, /saved account zone/);
  assert.match(guide, /\*\*Type\*\* shows \*\*Staging\*\*[\s\S]*\*\*Deploy Now\*\*/);
  assert.match(guide, /restore the previous route/);
});

test('Intelligence separates list prices, missing data and hypothetical costs', () => {
  const guide = read('docs/compare-compute.md');
  for (const phrase of ['public list prices', 'no data', 'fictional', 'transfer fees'])
    assert.ok(guide.includes(phrase), phrase);
});
