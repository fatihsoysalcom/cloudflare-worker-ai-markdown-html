/**
 * Cloudflare Worker to serve Markdown to AI agents and HTML to humans.
 * This demonstrates serving different content based on the `User-Agent` header.
 */

// Define your content
const markdownContent = `# Merhaba Yapay Zeka Ajanı!

Bu içerik doğrudan size, yani bir yapay zeka aracına sunulmaktadır. 

## Neden Markdown?

Yapay zeka modelleri için karmaşık HTML, CSS ve JavaScript yerine ham metin ve basit işaretleme daha verimlidir. Bu, işlem gücünden tasarruf sağlar ve modelin asıl içeriği daha kolay anlamasına yardımcı olur.

## Daha Fazla Bilgi

Bu, Cloudflare Workers ile aynı URL üzerinden botlara temiz Markdown, kullanıcılara ise zengin HTML sunma örneğidir.
`;

const htmlContent = `<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cloudflare Workers ile AI Ajanlarına Markdown Sunumu</title>
    <style>
        body { font-family: sans-serif; line-height: 1.6; margin: 20px; }
        h1, h2 { color: #333; }
        pre { background-color: #f4f4f4; padding: 15px; border-radius: 5px; overflow-x: auto; }
    </style>
</head>
<body>
    <h1>Cloudflare Workers ile AI Ajanlarına Markdown Sunumu</h1>
    <p>Bu içerik insan kullanıcılar için zenginleştirilmiş HTML formatında sunulmaktadır.</p>
    
    <h2>Neden Markdown Botlara?</h2>
    <p>Yapay zeka modelleri, gereksiz stil ve betik bilgileri olmadan doğrudan içeriğe erişmek ister. Bu, işlem gücünden tasarruf sağlar ve modelin asıl bilgiyi daha hızlı işlemesine olanak tanır.</p>

    <h2>Bu Bir Örnektir</h2>
    <p>Cloudflare Workers kullanarak, gelen isteğin <code>User-Agent</code> başlığına göre farklı içerikler sunabiliriz. Bu, hem kullanıcı deneyimini iyileştirir hem de yapay zeka botları için verimliliği artırır.</p>

    <h2>Ham Markdown İçeriği (Botlar İçin):</h2>
    <pre>
${markdownContent.replace(/</g, '&lt;').replace(/>/g, '&gt;')}
    </pre>
</body>
</html>
`;

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
});

async function handleRequest(request) {
  const userAgent = request.headers.get('User-Agent');

  // Basic check for common AI/bot user agents. This can be expanded.
  const isAI = userAgent && (userAgent.includes('ChatGPT') || userAgent.includes('Perplexity') || userAgent.includes('Claude') || userAgent.includes('curl') || userAgent.includes('Python-urllib'));

  if (isAI) {
    // Serve raw Markdown to AI agents
    return new Response(markdownContent, {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        // Optional: Add a header to indicate this is AI-served content
        'X-Served-By': 'Cloudflare-Worker-AI-Mode'
      },
    });
  } else {
    // Serve rich HTML to human users
    return new Response(htmlContent, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Served-By': 'Cloudflare-Worker-Human-Mode'
      },
    });
  }
}
