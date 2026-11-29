# Data dictionary

File: `data/uk-top-1000-2026-10.csv`, 1,000 rows and 33 columns. Measured on 7 October 2026 from one server in a German data centre. Companion to [How many UK websites block AI crawlers](https://crawlcove.com/blog/how-many-uk-websites-block-ai-crawlers?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents).

## Columns

### tranco_rank

```text
Position in Tranco list 26Y29 (https://tranco-list.eu/list/26Y29), .co.uk
domains only, with DNS and hosting infrastructure entries removed.
```

### domain

```text
The site tested.
```

### robots_txt

```text
What we got back when we fetched /robots.txt. One of:
ok           a text robots.txt file we could parse (617 sites)
unreachable  no usable response: DNS failure, timeout, connection error
             or a 5xx (174 sites)
unreadable   the request was refused with 401, 403 or 429, so the rules
             are unknown (145 sites)
html         a 200 response that was an HTML page rather than a
             robots.txt file (36 sites)
absent       any other 4xx, usually 404; RFC 9309 treats a missing file
             as allow all (28 sites)
```

### robots_<Crawler>  (16 columns, one for every crawler in the article's robots.txt table. The first 11 were also tested live: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot, Perplexity-User, Meta-ExternalAgent, Amazonbot, Bytespider, CCBot. The last 5 are robots.txt only and have no live_ column: Applebot-Extended, anthropic-ai, Google-Extended, Claude-SearchBot, Googlebot.)

```text
The robots.txt verdict for the root path "/" under RFC 9309 rules (most
specific group wins, groups naming the same crawler are merged, longest
matching rule wins). One of:
allow        the crawler may fetch "/"
disallow     the crawler is blocked from "/"
(blank)      robots_txt is unreachable, unreadable or html, so there is
             no verdict
Sites with robots_txt = absent read as allow for every crawler.
The article's robots.txt table counts disallow among the 617 rows with
robots_txt = ok.
```

### robots_Applebot-Extended, robots_anthropic-ai, robots_Google-Extended, robots_Claude-SearchBot, robots_Googlebot

```text
Same values and rules as above, from the same robots.txt fetch. These five
were not requested live, so the file has no live_ column for them.
Applebot-Extended   Apple's opt-out token for AI training use
anthropic-ai        Anthropic's legacy training token
Google-Extended     Google's opt-out token for Gemini training and grounding
Claude-SearchBot    Anthropic's AI search index crawler
Googlebot           Google's search crawler, included as a baseline
```

### llms_txt

```text
yes if the site served a /llms.txt file, otherwise no (72 yes).
```

### live_tested

```text
yes if the site answered our plain browser request, so the per-crawler
live test ran (558 sites). no means the site refused or did not answer a
browser request from our data centre address and every live_* column is
blank (442 sites).
```

### verifies_bots_by_ip

```text
yes if the site refused our request claiming to be Googlebot (60 sites).
These sites check crawlers by IP address, so our requests looked like
impostors whatever name they carried, and they are left out of the
firewall figures in the article. Blank when live_tested is no.
```

### live_<Crawler>  (11 columns, the first 11 crawlers listed under robots_<Crawler>)

```text
The result of requesting the homepage, at a fresh URL each time, with
that crawler's user-agent string from our server. One of:
through      a 2xx response
refused      any status we could not classify otherwise, mostly 403
challenged   a bot challenge page (Cloudflare, AWS WAF, Imperva, DataDome
             or Akamai markers in the headers or body)
paywalled    402 Payment Required, or a redirect to a tollbit. subdomain
rate_limited 429 Too Many Requests
redirected   a 3xx response that was not a paywall
no_response  timeout or connection error
cache_hit    the response still came from a CDN cache, so it says nothing
             about the firewall; these rows are dropped from the
             per-crawler figures
(blank)      not tested, because live_tested is no
```

## How the study's firewall figures are built

Base: the 498 sites with live_tested = yes and verifies_bots_by_ip = no. Per crawler, rows with live_<Crawler> = cache_hit are dropped, which leaves 457 to 465 sites per row. "Refused or challenged" counts live_<Crawler> = refused or challenged. The two totals (127 sites refusing at least one crawler, 107 refusing one their robots.txt allows) are out of all 498.
