const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/proxy', async (req, res) => {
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
        
        return `/proxy?url=${encodeURIComponent(absoluteUrl)}`;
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
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Standalone M3U8 Proxy Server is running on port ${PORT}`);
});
