# Contributing

Thank you for looking at the ClarityPsych Connect public showcase.

## Ground rules

- Keep this repository a **public-safe showcase**.
- Use fictional sample data only. Do not add real patient, clinical, or account data.
- Keep the disclaimer **Demo only, not for clinical use.**
- Do not add API keys, production prompts, or private application code.
- Conversations in this demo stay canned. The showcase calls no AI service.

## Local setup

No install and no keys are required to open the demo.

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

Tests need Node 18 or newer:

```bash
npm test
```

## Pull requests

1. Fork the repository and create a branch.
2. Make a focused change.
3. Run `npm test` and confirm it passes.
4. Open a pull request that describes what changed and why.

Keep README and docs accurate to what the code in this repository actually does.

## Reporting bugs

Use the bug report template. Include the view you were on (patient, clinician, or operations) and the steps to reproduce.

## Security

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).
