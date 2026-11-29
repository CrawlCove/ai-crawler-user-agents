# Method and limits

Copied from the study, [How many UK websites block AI crawlers](https://crawlcove.com/blog/how-many-uk-websites-block-ai-crawlers?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents), as published on 7 October 2026.

- **Sample:** the first 1,000 `.co.uk` domains in the [Tranco list](https://tranco-list.eu/list/26Y29) (ID 26Y29, downloaded 7 October 2026), a research ranking of the most visited domains that anyone can reproduce. We removed DNS and hosting infrastructure entries (`awsdns-*`, `livedns`, `nominetdns`). It covers every sector, from news and retail to banks, travel and job boards.
- **When:** every request was made on 7 October 2026, from one server in a German data centre, at a polite rate (about 17 requests per site, spread over several seconds).
- **What we could not see:** 241 of the 839 reachable sites (28.7%) refused even our browser request, because it came from a data centre rather than a home connection. That group includes many large retailers, so **this is not a reliable picture of UK e-commerce**, and we have not described it as one. 145 sites refused to serve us their robots.txt for the same reason; we counted those as unreadable, not as having no rules.
- **The live test is not the bot's own network.** Our requests carry each crawler's user agent but come from our IP address. We control for sites that verify crawlers by IP (the fake Googlebot test above), but a site could still treat the real crawler differently from our request in ways we cannot see.
- **Homepage only.** Rules for a specific directory, such as `/search` or `/account`, are not counted as blocking.

## The crawler list

`crawlers.json` is a separate file with its own date. It holds the user-agent tokens the [AI Crawler Access Checker](https://crawlcove.com/tools/ai-crawler-access-checker?utm_source=github&utm_medium=referral&utm_campaign=ai-crawler-user-agents) tests, each checked against the operator's own documentation on the `last_checked` date in the file. The study tested 16 of those tokens in robots.txt and 11 of them live; the data dictionary names them.
