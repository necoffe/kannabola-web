export default async function handler(req, res) {
  // CORS Headers agar bisa diakses dari bola.kanna.web.id
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const targetUrl = req.query.url;
    
    if (!targetUrl) {
      return res.status(400).send('Missing url parameter');
    }

    const response = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
        'Accept': '*/*'
      }
    });

    res.setHeader('Content-Type', response.headers.get('content-type') || 'application/vnd.apple.mpegurl');

    if (targetUrl.includes('.m3u8') || (response.url && response.url.includes('.m3u8'))) {
      const text = await response.text();
      const baseUrl = new URL('.', response.url || targetUrl).href;
      
      const lines = text.split('\n').map(line => {
        const t = line.trim();
        if (!t || t.startsWith('#')) return line;
        
        let absoluteUrl = t;
        if (!t.startsWith('http')) {
           absoluteUrl = new URL(t, baseUrl).href;
        }
        
        // Return URL proxy Vercel
        const proto = req.headers['x-forwarded-proto'] || 'https';
        const host = req.headers.host;
        return `${proto}://${host}/api/proxy?url=${encodeURIComponent(absoluteUrl)}`;
      });
      res.send(lines.join('\n'));
    } else {
      const arrayBuffer = await response.arrayBuffer();
      res.send(Buffer.from(arrayBuffer));
    }
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).send(err.message);
  }
}
