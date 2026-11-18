import { parseHTML } from 'linkedom';
import { Defuddle } from 'defuddle/node';

const url = 'https://stephango.com/saw';

const response = await fetch(url, {
  headers: {
    'User-Agent':
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'
  }
});

if (!response.ok) {
  throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
}

const html = await response.text();
const { document } = parseHTML(html);

const result = await Defuddle(document, url, { markdown: true });

console.log('Title:    ', result.title);
console.log('Author:   ', result.author);
console.log('Word count:', result.wordCount);
console.log('\n--- Content (first 500 chars) ---');
console.log(result.content.slice(0, 500));
