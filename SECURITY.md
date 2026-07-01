# Security Policy

Agent OS Console is intended to run locally and to treat user data as private by default.

## Do Not Commit

- API keys, tokens, cookies, or session data
- raw chat logs
- private workspace paths
- private document links
- `.codex`, `.claude`, `.agent-os`, or browser profile runtime data
- install logs containing account names or machine-specific paths

## Recommended Scan Before Publishing

```bash
rg -n "ANTHROPIC_AUTH_TOKEN|OPENAI_API_KEY|sk-[A-Za-z0-9]|PRIVATE KEY|BEGIN .*KEY|token=|cookie|session|/Users/|C:\\\\Users" . -S
```

Some documentation may mention the words `token`, `cookie`, and `session` as safety warnings. Those are expected. Real secret values should never appear.

## Reporting Issues

Please open a GitHub issue for security concerns that do not expose private credentials. If a report includes sensitive material, redact the material before posting.
