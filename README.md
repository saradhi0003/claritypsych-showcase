# ClarityPsych Connect

Public-safe showcase of a psychiatric telehealth workflow prototype, using fictional cases and canned conversations.

[![CI](https://github.com/saradhi0003/claritypsych-showcase/actions/workflows/ci.yml/badge.svg)](https://github.com/saradhi0003/claritypsych-showcase/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/live%20demo-coming%20soon-lightgrey.svg)](#live-demo)

**Live demo:** coming soon.

## Walkthrough

[![Walkthrough poster](docs/demo/walkthrough-poster.png)](https://github.com/saradhi0003/claritypsych-showcase/blob/main/docs/demo/walkthrough.mp4)

This walkthrough was recorded from the showcase app running locally with synthetic data. It shows fictional cases across the patient view with scripted intake, the help chatbot, the clinician view with a note draft, and the operations routing queue.

![ClarityPsych Connect one-page overview](docs/one-pager.png)

> **Demo only, not for clinical use.** Every case in this repository is fictional. This is a **public-safe showcase** with synthetic sample data. It calls no AI service and needs no keys.

## The idea / problem

Psychiatric telehealth work spans intake, a safety check, routing after intake, provider matching, follow-up visits, a help chatbot, and a clinician note draft. Those steps are hard to review together when they live in separate screens.

ClarityPsych Connect prototypes that workflow. This repository is a lighter HTML showcase of a private app: static pages, fictional cases, and canned conversations so a reviewer can click through the patient, clinician, and operations views without accounts, keys, or real clinical data.

## Architecture

This showcase is plain HTML, CSS, and JavaScript. `index.html` loads fictional sample data, a small demo engine, and the UI. There are no network calls.

```mermaid
flowchart TB
  data["data/sample-data.js<br/>fictional cases, canned intake, chatbot answers"]
  engine["js/engine.js<br/>ranking, routing, chatbot, trends, privacy filter"]
  ui["index.html + js/app.js<br/>patient, clinician, operations views"]
  data --> ui
  engine --> ui
  ui --> patient["Patient view<br/>scripted intake, progress, appointments, help chatbot"]
  ui --> clinician["Clinician view<br/>patient panel, scribe draft, schedule"]
  ui --> ops["Operations view<br/>routing queue, provider matching"]
```

The private prototype, described only at a high level, uses a React and Vite front end, language-model orchestration for intake, safety and routing, speech services, and an optional hosted database and auth. Those pieces are not in this repository.

## Features

What this demo actually shows:

- **Patient view:** a scripted intake conversation with an intake summary, a mood-trend sparkline, sample appointments, and a help chatbot
- **Help chatbot:** canned answers about appointments, billing, and hours; crisis phrases always show help resources, including 988 in the US
- **Clinician view:** a patient panel with stage, risk flag, and trend; a sample scribe draft that can be edited and is not saved; the day's schedule
- **Operations view:** summary counts, a routing queue with suggested outcomes, and illustrative provider matching by focus area, open capacity, and availability, with reasons
- **Demo engine:** `rankClinicians`, `routingOutcome`, `chatbotReply`, `trendDirection`, and a simulated `privacyFilter` that masks obvious identifiers

| Included | Left out or replaced |
|---|---|
| Patient, clinician and operations views | Production prompts for intake, safety, routing and scribing |
| Fictional sample cases | Any real patient, clinical or account data |
| Illustrative provider ranking and routing outcomes | Tuned matching weights and scheduling logic |
| Simulated privacy filter | Database schema, auth setup and deployment settings |

## Quickstart

No install and no keys. Node 18 or newer is needed only for tests.

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

`npm start` runs the same server.

![ClarityPsych Connect demo patient view with fictional cases](docs/screenshot.png)

## Tech stack

**This demo:** HTML, CSS, JavaScript, fictional sample data, Python's built-in HTTP server, Node's built-in test runner.

**Private prototype (high level):** React and Vite front end, language-model orchestration for intake, safety and routing, speech services, and an optional hosted database and auth.

## Testing

```bash
npm test
```

`node --test` runs `tests/engine.test.js`. The suite checks that:

- patient and clinician names are fictional sample names
- `index.html` carries the clinical disclaimer
- provider ranking puts a focus-area match first and explains why
- high-risk cases route to clinician review first
- the chatbot routes crisis phrases to help resources
- the privacy filter masks identifiers
- trend direction is improving, declining, or stable

GitHub Actions runs `npm test` on push and pull request. There is no separate lint script in this repository.

## Security & privacy

This repository uses **sample/synthetic data only**. Every patient and clinician is invented. Conversations and chatbot answers are canned. The demo stores nothing, calls no AI service, and needs no API keys.

The privacy filter in `js/engine.js` is a simulation that masks obvious identifiers in a string. It is covered by tests. The UI does not send text to a model.

**Demo only, not for clinical use.** Do not enter real patient information. If you are in crisis, call or text 988 in the US, or contact local emergency services. This demo cannot help in an emergency.

See [SECURITY.md](SECURITY.md) for reporting.

## Roadmap

- Hosted live demo: coming soon
- Keep this showcase public-safe: fictional cases, canned conversations, and the clinical disclaimer

## One-pager

- Markdown: [docs/ONE-PAGER.md](docs/ONE-PAGER.md)
- Overview image: [docs/one-pager.png](docs/one-pager.png)
- Source layout: [docs/one-pager.html](docs/one-pager.html)

## License

MIT. See [LICENSE](LICENSE).
