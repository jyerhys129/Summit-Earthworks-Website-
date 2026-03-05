import FirecrawlApp from '@mendable/firecrawl-js';

const app = new FirecrawlApp({
  apiKey: process.env.FIRECRAWL_API_KEY || "YOUR_API_KEY"
});

async function scrapeSite() {
  const result = await app.scrapeUrl("https://earthmovingcompany.com", {
    formats: ["markdown"]
  });

  console.log(result);
}

scrapeSite();
