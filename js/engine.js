// ClarityPsych Connect showcase engine. Simplified, illustrative logic for the demo.
// Demo only, not for clinical use.
(function (root) {
  const D = root.CPData || (typeof require !== 'undefined' ? require('../data/sample-data.js') : null);

  // Illustrative provider ranking: focus-area match, open capacity and availability.
  // The private app uses its own tuned matching; this demo uses simple equal-style factors.
  function rankClinicians(focus, clinicians) {
    const list = clinicians || D.clinicians;
    return list.map((c) => {
      const skill = c.focusAreas.some((f) => f.toLowerCase() === String(focus || '').toLowerCase()) ? 1 : 0.3;
      const capacity = Math.max(0, (c.panelSize - c.panelUsed) / c.panelSize);
      const availability = { online: 1, busy: 0.5, offline: 0 }[c.status] ?? 0;
      const score = (skill + capacity + availability) / 3;
      return {
        name: c.name, status: c.status,
        skill: Math.round(skill * 100), capacity: Math.round(capacity * 100), availability: Math.round(availability * 100),
        score: Math.round(score * 100),
        reason: (skill === 1 ? 'Focus area matches' : 'Related focus areas') + ', ' + (c.panelSize - c.panelUsed) + ' open slots, ' + c.status,
      };
    }).sort((a, b) => b.score - a.score);
  }

  // Routing outcome after intake, shown at a high level.
  function routingOutcome(patient) {
    if (patient.risk === 'high' || patient.risk === 'critical') return { outcome: 'Clinician review first', tone: 'alert' };
    if (!patient.clinician) return { outcome: 'Match to a clinician', tone: 'info' };
    return { outcome: 'Continue with current clinician', tone: 'ok' };
  }

  const CRISIS = [/suicid/i, /kill myself/i, /end my life/i, /hurt myself/i, /self[- ]harm/i, /want to die/i];

  function isCrisis(text) { return CRISIS.some((re) => re.test(String(text || ''))); }

  const CRISIS_REPLY = 'If you are in crisis or thinking about harming yourself, call or text 988 in the US, or contact local emergency services. This demo cannot help in an emergency.';

  function chatbotReply(text) {
    const q = String(text || '').toLowerCase();
    if (!q.trim()) return { text: 'Type a question about appointments, billing or hours.', crisis: false };
    if (isCrisis(q)) return { text: CRISIS_REPLY, crisis: true };
    for (const item of D.chatbot) {
      if (item.match.some((m) => q.includes(m))) return { text: item.answer, crisis: false };
    }
    return { text: 'This demo chatbot answers sample questions about appointments, billing and hours. For anything clinical, please talk to a licensed clinician.', crisis: false };
  }

  // Simulated privacy filter: masks obvious identifiers before anything would be sent to a model.
  function privacyFilter(text) {
    return String(text || '')
      .replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[ID REDACTED]')
      .replace(/\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/g, '[PHONE REDACTED]')
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL REDACTED]');
  }

  function trendDirection(trend) {
    if (!trend || trend.length < 2) return 'stable';
    const diff = trend[trend.length - 1] - trend[0];
    return diff > 0 ? 'improving' : diff < 0 ? 'declining' : 'stable';
  }

  const api = { rankClinicians, routingOutcome, isCrisis, chatbotReply, privacyFilter, trendDirection, CRISIS_REPLY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CPEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
