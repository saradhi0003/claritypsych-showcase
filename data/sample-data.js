// Fictional demo cases for the ClarityPsych Connect showcase.
// Every person here is invented. Demo only, not for clinical use.
(function (root) {
  const patients = [
    { id: 'c1', name: 'Sample Patient A', age: 34, focus: 'Anxiety', clinician: 'Dr. Sample One', stage: 'In follow-up', risk: 'low', intake: 'Complete',
      scores: { mood: 5, sleep: 5, energy: 4 }, trend: [3, 3, 4, 4, 5, 5] },
    { id: 'c2', name: 'Sample Patient B', age: 29, focus: 'Low mood', clinician: 'Dr. Sample Two', stage: 'Intake in progress', risk: 'medium', intake: 'In progress',
      scores: { mood: 3, sleep: 4, energy: 3 }, trend: [3, 3, 3, 4, 3, 3] },
    { id: 'c3', name: 'Sample Patient C', age: 45, focus: 'Attention', clinician: 'Dr. Sample One', stage: 'Onboarded', risk: 'none', intake: 'Complete',
      scores: { mood: 7, sleep: 6, energy: 7 }, trend: [5, 6, 6, 6, 7, 7] },
    { id: 'c4', name: 'Sample Patient D', age: 23, focus: 'Adjustment', clinician: null, stage: 'Waiting for routing', risk: 'high', intake: 'Submitted',
      scores: { mood: 2, sleep: 3, energy: 2 }, trend: [4, 3, 3, 2, 2, 2] },
    { id: 'c5', name: 'Sample Patient E', age: 52, focus: 'Mood stability', clinician: 'Dr. Sample Two', stage: 'In follow-up', risk: 'low', intake: 'Complete',
      scores: { mood: 6, sleep: 6, energy: 5 }, trend: [5, 5, 6, 6, 6, 6] },
  ];

  const clinicians = [
    { name: 'Dr. Sample One', focusAreas: ['Anxiety', 'Attention', 'Stress'], panelUsed: 14, panelSize: 20, status: 'online' },
    { name: 'Dr. Sample Two', focusAreas: ['Low mood', 'Mood stability', 'Sleep'], panelUsed: 11, panelSize: 18, status: 'online' },
    { name: 'Dr. Sample Three', focusAreas: ['Adjustment', 'Anxiety', 'Low mood'], panelUsed: 8, panelSize: 16, status: 'busy' },
  ];

  const appointments = [
    { patient: 'Sample Patient A', clinician: 'Dr. Sample One', when: 'Mon 10:00', kind: 'Follow-up', mode: 'Video' },
    { patient: 'Sample Patient C', clinician: 'Dr. Sample One', when: 'Tue 14:00', kind: 'Follow-up', mode: 'Video' },
    { patient: 'Sample Patient E', clinician: 'Dr. Sample Two', when: 'Wed 09:30', kind: 'Medication review', mode: 'Video' },
    { patient: 'Sample Patient B', clinician: 'Dr. Sample Two', when: 'Thu 11:00', kind: 'Intake', mode: 'Video' },
  ];

  // Canned intake conversation. The demo never calls a model.
  const intakeScript = [
    { who: 'assistant', text: 'Hello, and welcome. This is a demo intake conversation. How have you been feeling over the past two weeks?' },
    { who: 'patient', text: 'Mostly okay, but I have been worrying a lot and sleeping badly.' },
    { who: 'assistant', text: 'Thank you for sharing that. On a scale of 1 to 10, how would you rate your sleep lately?' },
    { who: 'patient', text: 'About a 4. I wake up in the middle of the night.' },
    { who: 'assistant', text: 'That sounds tiring. Are you having any thoughts of harming yourself?' },
    { who: 'patient', text: 'No, nothing like that.' },
    { who: 'assistant', text: 'Thank you. I have noted your answers for your care team to review. A clinician will follow up with next steps.' },
  ];

  const intakeSummary = {
    mainConcerns: ['Frequent worry', 'Disrupted sleep'],
    selfReported: { mood: 5, sleep: 4, energy: 4 },
    safetyFlag: 'No safety concern reported',
    nextStep: 'Route to a clinician for review',
  };

  // Sample chatbot answers (canned). Crisis phrases always route to help resources.
  const chatbot = [
    { match: ['appointment', 'schedule', 'book'], answer: 'You can see sample appointments on the Appointments list. In the demo, scheduling is simulated.' },
    { match: ['insurance', 'cost', 'billing'], answer: 'Billing questions in the demo are answered with sample information only.' },
    { match: ['hours', 'contact'], answer: 'The sample clinic lists weekday hours. This demo does not contact anyone.' },
  ];

  const api = { patients, clinicians, appointments, intakeScript, intakeSummary, chatbot };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CPData = api;
})(typeof window !== 'undefined' ? window : globalThis);
