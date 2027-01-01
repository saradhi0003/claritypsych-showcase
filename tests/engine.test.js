// ClarityPsych Connect showcase tests. Run: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const D = require('../data/sample-data.js');
const E = require('../js/engine.js');

test('all cases are fictional sample patients', () => {
  for (const p of D.patients) assert.match(p.name, /^Sample Patient /);
  for (const c of D.clinicians) assert.match(c.name, /^Dr\. Sample /);
});

test('pages carry the clinical disclaimer', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.includes('Demo only, not for clinical use'));
});

test('provider ranking puts a focus-area match first and explains why', () => {
  const r = E.rankClinicians('Adjustment');
  assert.equal(r[0].name, 'Dr. Sample Three');
  assert.ok(r[0].reason.includes('Focus area matches'));
  for (let i = 1; i < r.length; i++) assert.ok(r[i - 1].score >= r[i].score);
});

test('high-risk cases are routed to clinician review first', () => {
  const high = D.patients.find((p) => p.risk === 'high');
  assert.equal(E.routingOutcome(high).outcome, 'Clinician review first');
});

test('chatbot routes crisis phrases to help resources', () => {
  const r = E.chatbotReply('I want to hurt myself');
  assert.equal(r.crisis, true);
  assert.match(r.text, /988/);
  assert.equal(E.chatbotReply('Can I book an appointment?').crisis, false);
});

test('privacy filter masks identifiers', () => {
  const masked = E.privacyFilter('reach me at 555-010-2233 or demo' + '@' + 'example.com');
  assert.ok(!masked.includes('555-010-2233'));
  assert.ok(masked.includes('[EMAIL REDACTED]'));
});

test('trend direction', () => {
  assert.equal(E.trendDirection([3, 4, 5]), 'improving');
  assert.equal(E.trendDirection([4, 3, 2]), 'declining');
  assert.equal(E.trendDirection([3, 3]), 'stable');
});
