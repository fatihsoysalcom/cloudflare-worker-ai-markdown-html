# Cloudflare Worker AI Markdown HTML

This Cloudflare Worker demonstrates serving raw Markdown content to AI agents and rich HTML to human users from the same URL. It inspects the User-Agent header to differentiate between bots and browsers.

## Language

`javascript`

## How to Run

1. Deploy this code as a Cloudflare Worker.
2. Access the Worker's URL from a browser (you'll see HTML).
3. Access the same URL using `curl` or an AI client (you'll see Markdown).

## Original Article

This example accompanies the Turkish article: [Cloudflare Workers ile AI Ajanlarına Markdown Sunumu](https://fatihsoysal.com/blog/cloudflare-workers-ile-ai-ajanlarina-markdown-sunumu/).

## License

MIT — see [LICENSE](LICENSE).
