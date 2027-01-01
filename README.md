# ClarityPsych Connect · public showcase

![ClarityPsych Connect one-page overview](docs/one-pager.png)

> **Demo only, not for clinical use.** Every case in this repository is fictional.

ClarityPsych Connect is a prototype for psychiatric telehealth workflows: voice or text intake, follow-up sessions, routing after intake, an in-app help chatbot, a clinical scribe draft, and provider matching.

This repository is a **public-safe showcase**: a static demo with fictional cases and canned conversations. It calls no AI service and needs no keys.

## How it works

High-level only.

```mermaid
flowchart LR
  intake["Patient intake: voice or text"] --> safety["Safety check runs alongside"]
  intake --> summary["Structured intake summary"]
  summary --> route["Routing after intake"]
  route --> match["Provider matching"]
  match --> clin["Clinician review and follow-up"]
  clin --> scribe["Scribe draft for the clinician"]
```

## What the demo shows

- **Patient view**: a scripted intake conversation with an intake summary, a progress trend, appointments, and a help chatbot that always routes crisis phrases to help resources
- **Clinician view**: patient panel with stages, risk flags and trends, a sample scribe draft, and the day's schedule
- **Operations view**: routing queue with suggested outcomes, and illustrative provider matching with reasons

## Quick start

No install and no keys.

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

Tests (Node 18 or newer):

```bash
npm test
```

## Screenshot

![ClarityPsych Connect demo patient view with fictional cases](docs/screenshot.png)

## What's in this showcase

| Included | Left out or replaced |
|---|---|
| Patient, clinician and operations views | Production prompts for intake, safety, routing and scribing |
| Fictional sample cases | Any real patient, clinical or account data |
| Illustrative provider ranking and routing outcomes | Tuned matching weights and scheduling logic |
| Simulated privacy filter | Database schema, auth setup and deployment settings |

## Tech stack

**Private prototype (high level):** React and Vite front end, language-model orchestration for intake, safety and routing, speech services, and an optional hosted database and auth.

**This demo:** plain HTML, CSS and JavaScript, fictional sample data, Node's built-in test runner. No network calls.

## License

MIT. See [LICENSE](LICENSE).
