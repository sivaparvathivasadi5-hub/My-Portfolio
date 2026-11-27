import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { isHttpUrl, isSafeFileLink } from '../src/utils/links.js';
import { validateContactForm } from '../src/utils/validateContactForm.js';
import { profileLinks } from '../src/data/profile.js';
import { achievements } from '../src/data/achievements.js';

test('external links accept HTTP and HTTPS URLs only', () => {
  assert.equal(isHttpUrl('https://github.com/example'), true);
  assert.equal(isHttpUrl('http://example.com'), true);
  assert.equal(isHttpUrl('GITHUB_PROFILE_URL'), false);
  assert.equal(isHttpUrl('javascript:alert(1)'), false);
  assert.equal(isHttpUrl('mailto:someone@example.com'), false);
});

test('file links accept local root paths and safe web URLs', () => {
  assert.equal(isSafeFileLink('/resume.pdf'), true);
  assert.equal(isSafeFileLink('/certificates/one.pdf'), true);
  assert.equal(isSafeFileLink('https://example.com/certificate.pdf'), true);
  assert.equal(isSafeFileLink('//example.com/file.pdf'), false);
  assert.equal(isSafeFileLink('javascript:alert(1)'), false);
  assert.equal(isSafeFileLink(''), false);
});

test('all contact fields are required', () => {
  const errors = validateContactForm({ name: ' ', email: '', subject: '', message: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'message', 'name', 'subject']);
});

test('contact form rejects malformed email addresses', () => {
  const errors = validateContactForm({ name: 'Paru', email: 'not-an-email', subject: 'Hello', message: 'A message' });
  assert.deepEqual(errors, { email: 'Enter a valid email address.' });
});

test('contact form accepts complete values and trims whitespace', () => {
  const errors = validateContactForm({ name: '  Paru ', email: ' paru@example.com ', subject: ' Hello ', message: ' A message ' });
  assert.deepEqual(errors, {});
});

test('all main navigation anchors point to an existing section', () => {
  const portfolioData = readFileSync(new URL('../src/data/portfolio.js', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../src/pages/HomePage.jsx', import.meta.url), 'utf8');
  const contact = readFileSync(new URL('../src/components/ContactSection.jsx', import.meta.url), 'utf8');
  const ids = new Set([...page.matchAll(/id="([^"]+)"/g), ...contact.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
  const anchors = [...portfolioData.matchAll(/\{ label: '([^']+)', href: '(#[^']+)' \}/g)];
  assert.equal(anchors.length, 7);
  for (const [, label, href] of anchors) assert.ok(ids.has(href.slice(1)), `${label} target ${href} exists`);
});

test('provided profiles are active and missing profiles remain inactive', () => {
  for (const key of ['github', 'linkedin', 'careerEzi']) assert.equal(isHttpUrl(profileLinks[key]), true, `${key} URL is valid`);
  assert.equal(isHttpUrl(profileLinks.infosys), false, 'Infosys placeholder remains inactive');
});

test('achievement organizations use only provided links', () => {
  assert.deepEqual(achievements.map(({ organization }) => organization), ['Fynitu Innovation', 'Aarohan AI Fellowship', 'CareerEzi', 'Infosys']);
  for (const organization of achievements) {
    assert.equal(isHttpUrl(organization.organizationUrl), organization.organization === 'CareerEzi');
    for (const item of organization.items) assert.equal(isSafeFileLink(item.certificate.url), false);
  }
});

test('project data includes all seven public repositories from the profile', () => {
  const source = readFileSync(new URL('../src/data/projects.js', import.meta.url), 'utf8');
  const urls = [...source.matchAll(/repositoryUrl: '(https:\/\/github\.com\/sivaparvathivasadi5-hub\/[^']+)'/g)].map((match) => match[1]);
  const repositoryNames = new Set(urls.map((url) => decodeURIComponent(url.split('/').at(-1)).toLowerCase()));
  assert.equal(urls.length, 7);
  for (const name of ['aarogya-drishti', 'portfolio', 'blood-donor', 'collaboarative-playlist', 'itda-mernstack', 'travel-planner', 'itda']) {
    assert.ok(repositoryNames.has(name), `includes ${name}`);
  }
});

test('external button implementations use safe new-tab attributes', () => {
  const projectCard = readFileSync(new URL('../src/components/ProjectCard.jsx', import.meta.url), 'utf8');
  const achievementCard = readFileSync(new URL('../src/components/AchievementCard.jsx', import.meta.url), 'utf8');
  const contact = readFileSync(new URL('../src/components/ContactSection.jsx', import.meta.url), 'utf8');
  for (const source of [projectCard, achievementCard, contact]) {
    assert.match(source, /target="_blank" rel="noopener noreferrer"/);
  }
});

test('form success state clearly says messages are not sent', () => {
  const contact = readFileSync(new URL('../src/components/ContactSection.jsx', import.meta.url), 'utf8');
  assert.match(contact, /your message has not been sent/);
  assert.match(contact, /does not send or store messages/);
});

test('responsive stylesheet includes tablet and mobile layouts', () => {
  const styles = readFileSync(new URL('../src/styles/index.css', import.meta.url), 'utf8');
  assert.match(styles, /@import '\.\/home\.css'/);
  const mobileStyles = readFileSync(new URL('../src/styles/home.css', import.meta.url), 'utf8');
  assert.match(mobileStyles, /max-width:\s*600px/);
});
