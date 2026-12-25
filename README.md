# AI crawler user agents

A maintained **list of AI crawler user agents** as JSON, with ready-made robots.txt rules for each one, plus open data on how the 1,000 most visited UK sites treat them. From [Crawl Cove](https://crawlcove.com/?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents), the desktop SEO crawler.

## What this is

Two things in one place:

1. **A list of 27 AI crawler user agents** (`crawlers.json`): the robots.txt token, the operator, what the crawler is for (AI training, AI dataset, AI search, user-triggered fetch, search engine or ad validation) and a link to the operator's own documentation. Three browser agents are listed separately. Last checked against that documentation on 2026-12-25.
2. **Per-site results from a study of UK websites** (`data/uk-top-1000-2026-10.csv`): for the 1,000 most visited `.co.uk` domains, whether robots.txt allows or blocks 16 AI crawlers, what the site's firewall did when 11 of them asked for the homepage, and whether the site serves an llms.txt file.

## What was measured

- **When:** every request was made on 7 October 2026.
- **Which sites:** the first 1,000 `.co.uk` domains in [Tranco list 26Y29](https://tranco-list.eu/list/26Y29), with DNS and hosting infrastructure entries removed.
- **How:** one fetch of `/robots.txt` per site, read under RFC 9309 rules for the root path. Then, for sites that answered a plain browser request, one homepage request per crawler carrying that crawler's user-agent string.
- **Headline figures:** 617 of the 1,000 sites returned a robots.txt we could parse. Of those, 143 (23.2%) disallow GPTBot, 139 (22.5%) disallow ClaudeBot and 133 (21.6%) disallow CCBot. 72 sites served an llms.txt file.

## What it cannot show

- Requests came from one server in a German data centre. 442 sites refused or did not answer a browser request from that address, so they have no live result. Many large retailers are in that group, so this is not a reliable picture of UK e-commerce.
- The live test carries each crawler's user agent but not its IP address. A site may treat the real crawler differently.
- Homepage and root path only. A rule for one directory is not counted as blocking.
- One day. Sites change their rules.

Full detail: [METHOD.md](METHOD.md) and [DATA-DICTIONARY.md](DATA-DICTIONARY.md).

## The list

| robots.txt token | Operator | Purpose | Operator's documentation |
|---|---|---|---|
| `GPTBot` | OpenAI | AI training | [docs](https://developers.openai.com/api/docs/bots) |
| `OAI-SearchBot` | OpenAI | AI search | [docs](https://developers.openai.com/api/docs/bots) |
| `ChatGPT-User` | OpenAI | User-triggered | [docs](https://developers.openai.com/api/docs/bots) |
| `OAI-AdsBot` | OpenAI | Ad validation | [docs](https://developers.openai.com/api/docs/bots) |
| `ClaudeBot` | Anthropic | AI training | [docs](https://support.anthropic.com/en/articles/8896518) |
| `Claude-SearchBot` | Anthropic | AI search | [docs](https://support.anthropic.com/en/articles/8896518) |
| `Claude-User` | Anthropic | User-triggered | [docs](https://support.anthropic.com/en/articles/8896518) |
| `anthropic-ai` | Anthropic | AI training | [docs](https://support.anthropic.com/en/articles/8896518) |
| `Google-Extended` | Google | AI training | [docs](https://developers.google.com/crawling/docs/google-extended) |
| `Googlebot` | Google | Search engine | [docs](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers) |
| `Bingbot` | Microsoft | Search engine | [docs](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) |
| `PerplexityBot` | Perplexity | AI search | [docs](https://docs.perplexity.ai/guides/bots) |
| `Perplexity-User` | Perplexity | User-triggered | [docs](https://docs.perplexity.ai/guides/bots) |
| `Applebot-Extended` | Apple | AI training | [docs](https://support.apple.com/en-us/119829) |
| `Meta-ExternalAgent` | Meta | AI training | [docs](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/) |
| `Meta-ExternalFetcher` | Meta | User-triggered | [docs](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/) |
| `Meta-WebIndexer` | Meta | AI search | [docs](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/) |
| `Amazonbot` | Amazon | AI training | [docs](https://developer.amazon.com/amazonbot) |
| `Amzn-SearchBot` | Amazon | AI search | [docs](https://developer.amazon.com/amazonbot) |
| `Amzn-User` | Amazon | User-triggered | [docs](https://developer.amazon.com/amazonbot) |
| `Bytespider` | ByteDance (TikTok) | AI training | none published |
| `CCBot` | Common Crawl | AI dataset | [docs](https://commoncrawl.org/ccbot) |
| `DuckAssistBot` | DuckDuckGo | AI search | [docs](https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot/) |
| `MistralAI-Training` | Mistral AI | AI training | [docs](https://docs.mistral.ai/robots) |
| `MistralAI-Index` | Mistral AI | AI search | [docs](https://docs.mistral.ai/robots) |
| `MistralAI-User` | Mistral AI | User-triggered | [docs](https://docs.mistral.ai/robots) |
| `YouBot` | You.com | AI search | [docs](https://docs.you.com/youbot) |

The same list, with a note on each crawler, is on the site: [AI crawler user agents](https://crawlcove.com/ai-crawler-user-agents?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents).

## Browser agents

A browser agent opens your pages because a person asked an assistant to do something. It is not a crawler, so it has its own table and is left out of the robots.txt snippets.

| User-agent token | Operator | How to recognise it | Operator's documentation |
|---|---|---|---|
| `Claude-Agent` | Anthropic | Match the token, then check the address against the list at claude.com/.well-known/sail, because anyone can send the same user agent. | [docs](https://support.claude.com/en/articles/18234133-how-do-anthropic-hosted-browsers-identify-themselves-when-they-browse-the-web-on-a-user-s-behalf) |
| `Google-Agent` | Google | Match the token, then check the address against Google's user-triggered-agents.json. | [docs](https://developers.google.com/crawling/docs/crawlers-fetchers/allow-google-agent) |
| ChatGPT agent (no token) | OpenAI | Signed requests carry a Signature-Agent header set to "https://chatgpt.com". Your CDN or firewall can check the signature. | [docs](https://help.openai.com/en/articles/11845367-chatgpt-agent-allowlisting) |

In `crawlers.json` these are under `browser_agents`.

## Use it

```sh
# every token, one per line
curl -s https://raw.githubusercontent.com/CrawlCove/ai-crawler-user-agents/main/crawlers.json | jq -r '.crawlers[].token'

# only the crawlers that collect pages for model training
curl -s https://raw.githubusercontent.com/CrawlCove/ai-crawler-user-agents/main/crawlers.json | jq -r '.crawlers[] | select(.purpose == "training") | .token'
```

Ready-made robots.txt rules are in [`robots-snippets/`](robots-snippets):

| File | What it does |
|---|---|
| `block-ai-training.txt` | Blocks training and dataset crawlers. AI search and user-triggered fetchers keep their access. |
| `allow-ai-search-block-training.txt` | The same block, with an explicit allow for AI search and user-triggered fetchers. |
| `block-ai-training-and-search.txt` | Blocks every AI crawler in the list. Googlebot and Bingbot are not named. |
| `allow-all-ai-crawlers.txt` | Names every AI crawler and allows it. |
| `per-crawler/<token>.txt` | Block and allow rules for one crawler. |

### The shared training line

The three files that block training also carry this group:

```
User-agent: __usage_ai-training
Disallow: /
```

No crawler has that name. It states one preference about AI training, which each company applies to itself. Who reads it, as of 25 December 2026:

| Company | Reads the line | What overrides it |
|---|---|---|
| [Anthropic](https://support.claude.com/en/articles/8896518) | Since 30 October 2026, rolling out over time | A rule that names `ClaudeBot` |
| [Microsoft](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) | From 1 February 2027 | An `ai-training` tag on the page |
| [Google](https://developers.google.com/search/blog/2026/10/ai-training-control) | Planned for early 2027 | A rule that names `Google-Extended` |
| [OpenAI](https://openai.com/index/helping-websites-express-ai-training-preferences/) | Promised, no date given | Not published |

Keep the named crawlers as well, because the line does not cover everybody. A `User-agent: *` group does not count as this preference, according to the [IETF draft](https://datatracker.ietf.org/doc/draft-kelley-aipref-training-preference-signal/) that defines it.

A robots.txt rule is a request. Whether a crawler is let through also depends on the firewall, which is what the study's live test measures. To see both layers for one site, use the [AI Crawler Access Checker](https://crawlcove.com/tools/ai-crawler-access-checker?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents).

## Files

| File | Contents |
|---|---|
| `crawlers.json` | `crawlers`: token, operator, purpose, note, documentation link. `browser_agents`: token, operator, note, how to recognise it, documentation link |
| `robots-snippets/` | Allow and block rules, by group and per crawler |
| `data/uk-top-1000-2026-10.csv` | The study data, one row per site |
| `DATA-DICTIONARY.md` | Every column and every value |
| `METHOD.md` | Method and limits, copied from the study |
| `DATASET-CARD.md` | The description used on dataset hosts |
| `CITATION.cff` | Citation details, shown by GitHub as "Cite this repository" |
| `scripts/validate.mjs` | Checks the two data files still match the documentation (`node scripts/validate.mjs`) |

## Works with Crawl Cove

The [Crawl Cove](https://crawlcove.com/?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents) desktop app reports AI crawler blocks as part of a full site crawl. The study behind this data is [How many UK websites block AI crawlers](https://crawlcove.com/blog/how-many-uk-websites-block-ai-crawlers?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents).

## Corrections

If an operator has added, renamed or retired a crawler, open an issue with a link to the operator's documentation. Entries are only changed against the operator's own page.

## Related tools

<!-- related:start, kept in step by CrawlCove/.github scripts/related.mjs -->
| Repo | What it does |
|---|---|
| [seo-crawler-cli](https://github.com/CrawlCove/seo-crawler-cli) | Crawl a site from a script or CI. Checks status codes, redirect chains, titles, meta descriptions, H1s, canonicals, noindex and broken links, and fails the build on regressions. |
| [seo-audit-action](https://github.com/CrawlCove/seo-audit-action) | Crawl a staging or preview URL on every pull request. Fails the check on broken links, missing titles, noindex and redirect chains, with the details as a PR comment. |
| [seo-mcp-server](https://github.com/CrawlCove/seo-mcp-server) | Crawl a site, list SEO issues, inspect pages and find broken links from inside Claude, Cursor and other AI assistants. |
| [claude-seo-plugin](https://github.com/CrawlCove/claude-seo-plugin) | Seven SEO skills for Claude Code backed by a real site crawl: audits, broken links, redirects, titles and fixes, from a chat. |
| [seo-chrome-extension](https://github.com/CrawlCove/seo-chrome-extension) | On-page SEO checker with an AI visibility report: which AI crawlers can read the page, snippet blocks, llms.txt and extractability. Nothing leaves the browser. |
| [xml-sitemap-validator](https://github.com/CrawlCove/xml-sitemap-validator) | Check a sitemap or sitemap index against the sitemaps.org protocol and search engine limits. Flags bad URLs, lastmod dates and cross-host entries. |
| [redirect-chain-checker](https://github.com/CrawlCove/redirect-chain-checker) | Follow every hop of a URL's redirects and flag chains, loops, HTTPS downgrades, meta refreshes and redirects to error pages. |
| [hreflang-checker](https://github.com/CrawlCove/hreflang-checker) | Validate the hreflang tags on a page or across a whole XML sitemap, including self-reference, x-default and return tags. |
| [schema-markup-validator](https://github.com/CrawlCove/schema-markup-validator) | Check every schema.org node on a page against the required and recommended properties for rich results. |
| [seo-test-site](https://github.com/CrawlCove/seo-test-site) | A deliberately broken SEO test site with every planted problem and its expected finding listed, for testing any SEO crawler. |
| [seo-crawl-export-spec](https://github.com/CrawlCove/seo-crawl-export-spec) | An open format for site crawl data: JSON Schema and CSV column reference, with a real sample export and a validator script. |
| [seo-crawl-export-js](https://github.com/CrawlCove/seo-crawl-export-js) | Load, query and convert site crawl data in JavaScript and TypeScript, with typed pages, issues by type and status filters. |
| [screaming-frog-export-converter](https://github.com/CrawlCove/screaming-frog-export-converter) | Turn an SEO Spider internal_all.csv into the open JSON crawl export format, with a report of which columns carried over. |
| [seo-audit-google-sheets](https://github.com/CrawlCove/seo-audit-google-sheets) | An Apps Script add-on that turns a site crawl export into an audit workbook: pages, issues by type, pages by status and title and meta flags. |
| [wordpress-seo-connector](https://github.com/CrawlCove/wordpress-seo-connector) | Bulk-apply fixes from the Crawl Cove desktop crawler to Yoast SEO, Rank Math, SEOPress or AIOSEO, with a change log and one-click revert. |
<!-- related:end -->

## Licence and citation

The crawler list and the study measurements are licensed under [CC BY 4.0](LICENSE): use them for anything, with a link back to this repository or to the study. `scripts/` is MIT.

The sample of sites and the `tranco_rank` column come from the [Tranco list](https://tranco-list.eu/list/26Y29) (ID 26Y29, downloaded 7 October 2026), which is the work of its authors and is not relicensed here. If you use the sample, cite their paper as they ask: Le Pochat et al., "Tranco: A Research-Oriented Top Sites Ranking Hardened Against Manipulation", NDSS 2019, https://doi.org/10.14722/ndss.2019.23386.

To cite this data, use the "Cite this repository" button or [CITATION.cff](CITATION.cff).
