# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| latest (`main`) | ✓ |

## Scope

This is a static frontend portfolio with no backend, database, or authentication.
The attack surface is limited to:

- Third-party dependency vulnerabilities (covered by Dependabot / npm audit)
- Content injection via environment variables (only read at build time)
- XSS via React's JSX rendering (React escapes by default)

## Reporting a Vulnerability

If you discover a security issue, please **do not open a public GitHub issue**.

Email: `security@YOUR_DOMAIN` (replace with your contact)

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact

You will receive acknowledgement within 72 hours. Please allow up to 14 days for a fix before public disclosure.
