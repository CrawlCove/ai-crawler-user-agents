# Changelog

## 1.3.0, 2026-12-25

- The three snippets that block AI training now also carry the shared opt-out, `User-agent: __usage_ai-training`. The README says which companies read it and from when.
- `scripts/validate.mjs` checks that every training and dataset token is in those snippets.
- Every entry re-checked against its operator's documentation on 25 December 2026. No token changed.

## 1.2.0, 2026-12-23

- Added `browser_agents` to `crawlers.json`: `Claude-Agent`, `Google-Agent` and ChatGPT agent, with how to recognise each one. They act for a person, so they are not in the robots.txt snippets.
- The `crawlers` array keeps its shape: still 27 tokens, no notes changed.
- Every entry re-checked against its operator's documentation on 23 December 2026.

## 1.1.0, 2026-12-03

- Added `Meta-WebIndexer`, Meta's AI search crawler, to `crawlers.json`, its own snippet and the three grouped rule sets that name AI search crawlers. 27 tokens now.
- Notes rewritten to match each operator's documentation as checked on 2 December 2026. Main changes: `Meta-ExternalAgent` also indexes content for Meta products, so a block reaches past training; `Meta-ExternalFetcher` and `ChatGPT-User` may not follow robots.txt because a person started the fetch; `Google-Extended` is a robots.txt token, not a crawler; `Bytespider` has no operator documentation, so the old description of what it collects is gone; Mistral's search and user fetches now name Vibe.
- `Google-Extended` links to Google's own page for the token.

## 1.0.0, 2026-11-29

First release.

- `crawlers.json`: 26 crawler tokens from 13 operators, checked against each operator's documentation on 12 November 2026.
- `robots-snippets/`: four grouped rule sets and one file per AI crawler.
- `data/uk-top-1000-2026-10.csv`: the per-site results behind the October 2026 study of the 1,000 most visited .co.uk sites, with the data dictionary and method.
