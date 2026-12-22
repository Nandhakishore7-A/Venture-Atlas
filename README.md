# Venture Atlas by NexFounders

Explore 500 starting points for a small AI-assisted business. Each brief describes a buyer, sample input and deliverable. Pick one, compare the trial price with your costs and turn it into a four-week customer test.

## Open it

Visit the public website at [Venture Atlas](https://nandhakishore7-a.github.io/Venture-Atlas/). GitHub Actions builds and deploys updates to the main branch automatically.

Download **Venture-Atlas.html** using GitHub’s download raw file button and open the downloaded file in a modern browser. No installation, account or database is required. Open **Palettes** for the colour explorer. Local file storage and clipboard permissions vary by browser.

## Working with the site

- **All ideas** shuffles 500 briefs across 15 sectors. Search by customer or keyword and filter by sector, profile and budget.
- **Find my fit** compares your selections against the local catalogue. The short bio option suggests editable selections using keywords. Ties are shuffled.
- **Saved** keeps a shortlist in this browser. **Launch plan** saves the active project and its 12 tasks separately per idea.
- **Palettes** shuffles 30 sets of five colours. Filter by style, copy a hex value, open a sample page and copy the CSS variables.
- **Privacy & data** clears stored progress after confirmation. On a shared device anyone using the same browser profile can see this progress.

## Build from source

Use Node.js 22 or later. No package installation is needed. Run the following commands at the repository root.

```sh
node build.mjs
node check.mjs
node offline.mjs
```

The static site is generated in `dist/`. The last command refreshes the standalone file. For a local HTTP preview, serve `dist/` at the root of a static server that handles directory indexes and serves .mjs files as JavaScript. For example, with Python installed, run `python -m http.server 8100 --bind 127.0.0.1 --directory dist`.

For a public release, set the environment variable `SITE_ORIGIN` to the full HTTPS site URL, including any project subpath, before building and checking. This adds absolute canonical and social image URLs, an XML sitemap and a sitemap entry in robots.txt. Without a known domain, the generated pages use relative canonical paths and root deployment. All 500 briefs are linked from the directory. The saved collection is marked noindex.

## Data and limits

The catalogue in `src/ideas.mjs` specifies a buyer and five input–output pairs per row. These are original ideas for experiments. The advice, budgets, skills and trial fees are derived from shared templates in `src/core.mjs`. They are illustrative and have not been validated with paying customers. The calculator excludes salaries, taxes and fixed operating costs. Review the offer with prospective buyers before investing.

The app stores only project identifiers and completed task numbers. There is no API, visitor tracking, email capture, remote font, account integration or live model call. Hosting providers can still log page requests. Do not add secrets to this static bundle. The optional external research links navigate to the US Small Business Administration. The app does not contact that site on load.

The generated pages include a restrictive content security policy. The standalone file hashes its inline script and stylesheet. Static hosts that support `_headers` can also send framing, content type and permission restrictions. Verify headers and HTTPS on the chosen hosting platform.

## Checks

`check.mjs` checks the generated routes and metadata, links, data size, palettes, matching, pagination, costs and selected source-level security properties. It also reads 1,000 local pages in batches of 25 workers. This is a file-read smoke test. It cannot measure website traffic, real-user latency, search rank or the number of visitors a host can support.

