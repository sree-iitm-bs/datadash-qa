const { chromium } = require('playwright');

const seeds = [68, 69, 70, 71, 72, 73, 74, 75, 76, 77];

// The URL pattern for TDS DataDash pages - seed parameter
const getUrl = (seed) =>
  `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();

  let grandTotal = 0;

  for (const seed of seeds) {
    const page = await context.newPage();
    const url = getUrl(seed);
    console.log(`Visiting: ${url}`);

    await page.goto(url, { waitUntil: 'networkidle' });

    // Extract all numbers from all table cells
    const numbers = await page.$$eval('table td, table th', cells =>
      cells
        .map(cell => cell.innerText.trim())
        .filter(text => text !== '' && !isNaN(text))
        .map(text => parseFloat(text))
    );

    const pageTotal = numbers.reduce((sum, n) => sum + n, 0);
    console.log(`Seed ${seed}: found ${numbers.length} numbers, sum = ${pageTotal}`);
    grandTotal += pageTotal;

    await page.close();
  }

  await browser.close();
  console.log(`\nTotal sum across all seeds: ${grandTotal}`);
})();
