/* ClarityPsych Connect showcase UI. Fictional cases only. Demo only, not for clinical use. */
(function () {
  const D = window.CPData;
  const E = window.CPEngine;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  $('#roles').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-role]');
    if (!b) return;
    document.querySelectorAll('#roles button').forEach((x) => x.classList.toggle('active', x === b));
    document.querySelectorAll('main .role').forEach((s) => s.classList.toggle('hidden', s.id !== b.dataset.role));
  });

  // Intake playback
  let turn = 0;
  function renderIntake() {
    $('#intake').innerHTML = D.intakeScript.slice(0, turn).map((m) => '<div class="msg ' + m.who + '">' + esc(m.text) + '</div>').join('')
      || '<p class="muted">Press "Next message" to play the demo intake.</p>';
    const done = turn >= D.intakeScript.length;
    $('#next-turn').disabled = done;
    const s = D.intakeSummary;
    $('#intake-summary').classList.toggle('hidden', !done);
    $('#intake-summary').innerHTML = done ? '<b>Intake summary (demo)</b><br>Main concerns: ' + esc(s.mainConcerns.join(', ')) +
      '<br>Self-reported mood ' + s.selfReported.mood + '/10 · sleep ' + s.selfReported.sleep + '/10 · energy ' + s.selfReported.energy + '/10' +
      '<br>Safety check: ' + esc(s.safetyFlag) + '<br>Next step: ' + esc(s.nextStep) : '';
  }
  $('#next-turn').addEventListener('click', () => { if (turn < D.intakeScript.length) turn++; renderIntake(); });
  $('#reset-intake').addEventListener('click', () => { turn = 0; renderIntake(); });

  // Progress
  const me = D.patients[0];
  $('#progress').innerHTML = '<div class="spark">' + me.trend.map((v) => '<div style="height:' + (v * 8) + 'px" title="mood ' + v + '"></div>').join('') + '</div>' +
    '<p>Mood trend: <span class="tag ok">' + esc(E.trendDirection(me.trend)) + '</span></p>' +
    '<p class="muted">Latest check-in · mood ' + me.scores.mood + '/10 · sleep ' + me.scores.sleep + '/10 · energy ' + me.scores.energy + '/10</p>';

  const apptRows = (list) => '<tr><th>When</th><th>Patient</th><th>Clinician</th><th>Kind</th></tr>' +
    list.map((a) => '<tr><td>' + esc(a.when) + '</td><td>' + esc(a.patient) + '</td><td>' + esc(a.clinician) + '</td><td>' + esc(a.kind) + ' · ' + esc(a.mode) + '</td></tr>').join('');
  $('#patient-appts').innerHTML = apptRows(D.appointments.filter((a) => a.patient === me.name));
  $('#clin-appts').innerHTML = apptRows(D.appointments);

  // Chatbot
  function botMsg(text, who, crisis) {
    const d = document.createElement('div');
    d.className = 'msg ' + who + (crisis ? ' crisis' : '');
    d.textContent = text;
    $('#bot').appendChild(d);
  }
  botMsg('Hi! I can answer sample questions about appointments, billing and hours.', 'bot');
  $('#bot-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('#bot-q').value;
    if (!q.trim()) return;
    botMsg(q, 'user');
    const r = E.chatbotReply(q);
    botMsg(r.text, 'bot', r.crisis);
    $('#bot-q').value = '';
  });

  // Clinician panel
  const riskTag = (r) => '<span class="tag ' + (r === 'high' || r === 'critical' ? 'alert' : r === 'low' || r === 'none' ? 'ok' : '') + '">' + esc(r) + '</span>';
  $('#panel').innerHTML = '<tr><th>Patient</th><th>Focus</th><th>Clinician</th><th>Stage</th><th>Intake</th><th>Risk flag</th><th>Trend</th></tr>' +
    D.patients.map((p) => '<tr><td>' + esc(p.name) + '</td><td>' + esc(p.focus) + '</td><td>' + esc(p.clinician || '—') + '</td><td>' + esc(p.stage) + '</td><td>' + esc(p.intake) + '</td><td>' + riskTag(p.risk) + '</td><td>' + esc(E.trendDirection(p.trend)) + '</td></tr>').join('');

  $('#scribe').value = [
    'DEMO NOTE DRAFT · Sample Patient A · Follow-up visit',
    '',
    'Subjective: Reports fewer worry episodes this week and slightly better sleep.',
    'Progress: Mood check-ins trending upward over the last six visits.',
    'Plan: Continue current plan; review again at next follow-up.',
    '',
    'Draft for clinician review. Demo only, not for clinical use.',
  ].join('\n');

  // Ops
  const waiting = D.patients.filter((p) => !p.clinician || p.intake !== 'Complete');
  $('#ops-stats').innerHTML = [
    ['Sample patients', D.patients.length],
    ['In routing queue', waiting.length],
    ['Flagged for review', D.patients.filter((p) => p.risk === 'high' || p.risk === 'critical').length],
    ['Clinicians', D.clinicians.length],
  ].map(([l, v]) => '<div class="card"><div class="label">' + l + '</div><div class="value">' + v + '</div></div>').join('');

  $('#routing').innerHTML = '<tr><th>Patient</th><th>Focus</th><th>Intake</th><th>Risk flag</th><th>Suggested outcome</th></tr>' +
    waiting.map((p) => { const o = E.routingOutcome(p); return '<tr><td>' + esc(p.name) + '</td><td>' + esc(p.focus) + '</td><td>' + esc(p.intake) + '</td><td>' + riskTag(p.risk) + '</td><td><span class="tag ' + o.tone + '">' + esc(o.outcome) + '</span></td></tr>'; }).join('');

  const focuses = [...new Set(D.patients.map((p) => p.focus))];
  $('#focus').innerHTML = focuses.map((f) => '<option>' + esc(f) + '</option>').join('');
  function renderRanking() {
    const rows = E.rankClinicians($('#focus').value);
    $('#ranking').innerHTML = '<tr><th>Rank</th><th>Clinician</th><th class="num">Focus match</th><th class="num">Capacity</th><th class="num">Availability</th><th class="num">Score</th><th>Why</th></tr>' +
      rows.map((r, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td class="num">' + r.skill + '</td><td class="num">' + r.capacity + '</td><td class="num">' + r.availability + '</td><td class="num"><b>' + r.score + '</b></td><td>' + esc(r.reason) + '</td></tr>').join('');
  }
  $('#focus').addEventListener('change', renderRanking);
  $('#focus').value = 'Adjustment';
  renderRanking();
  renderIntake();
})();
