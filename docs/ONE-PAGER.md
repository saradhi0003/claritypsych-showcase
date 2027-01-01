# ClarityPsych Connect · one-page overview

A psychiatric telehealth workflow prototype · public showcase · demo only, not for clinical use

Every case is fictional. This public-safe showcase uses synthetic sample data and canned conversations. It calls no AI service and needs no keys.

## What it is

ClarityPsych Connect prototypes telehealth workflows: voice or text intake, follow-up sessions, routing after intake, a help chatbot, a scribe draft for clinicians, and provider matching.

This repository is a lighter HTML showcase of that private prototype. Reviewers can open the patient, clinician, and operations views locally with fictional cases.

## The idea

Intake, safety, routing, matching, follow-up, a help chatbot, and a clinician note draft are easier to review when they sit in one workflow. The showcase demonstrates those screens without real patient data or production services.

## How it works in 4 steps

1. **Intake.** A guided voice or text conversation.
2. **Safety.** A safety check runs alongside the conversation.
3. **Route.** Intake results suggest the next step.
4. **Match.** Provider matching with reasons, then clinician review.

In this demo, intake is a scripted conversation, chatbot answers are canned, and matching uses simple illustrative factors.

## Key features

- Patient, clinician and operations views
- Intake summary and progress trends
- Routing queue and provider matching
- Help chatbot that routes crisis phrases to help resources

## Tech stack

- React and Vite front end
- Language-model orchestration for intake, safety and routing
- Speech services for voice
- This repo: a demo with fictional cases and canned conversations

The demo itself is plain HTML, CSS, and JavaScript, with Node's built-in test runner.

## Demo link

Hosted live demo: coming soon.

Run the showcase locally:

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## What's live vs next

**Live:** Prototype screens for intake, follow-up, routing, chatbot and scribe.

**Next:** A public demo with fictional cases that anyone can click through.

The static showcase in this repository can already be run locally. A hosted public demo is still coming soon.

## Disclaimer

Demo only, not for clinical use. All cases are fictional. Conversations and answers are canned; no AI service is called.
