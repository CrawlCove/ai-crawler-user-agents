# Dataset card

The same text goes on every host that mirrors this data (Zenodo, Hugging Face, Kaggle). Source of truth: https://github.com/CrawlCove/ai-crawler-user-agents

**Title:** AI crawler user agents, and AI crawler access on the 1,000 most visited .co.uk sites (October 2026)

**Licence:** CC BY 4.0

**Keywords:** ai crawlers, robots.txt, user agents, GPTBot, ClaudeBot, llms.txt, web crawling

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

Full detail: [METHOD.md](https://github.com/CrawlCove/ai-crawler-user-agents/blob/main/METHOD.md) and [DATA-DICTIONARY.md](https://github.com/CrawlCove/ai-crawler-user-agents/blob/main/DATA-DICTIONARY.md).

## Links

- The study: [How many UK websites block AI crawlers](https://crawlcove.com/blog/how-many-uk-websites-block-ai-crawlers?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents)
- Check one site against the same list: [AI Crawler Access Checker](https://crawlcove.com/tools/ai-crawler-access-checker?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents)
