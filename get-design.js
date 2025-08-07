import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.switch.com');

  const brandColors = await page.evaluate(() => {
    const styleSheets = Array.from(document.styleSheets);
    const colors = {};
    for (const styleSheet of styleSheets) {
      try {
        const cssRules = Array.from(styleSheet.cssRules);
        for (const rule of cssRules) {
          if (rule.style) {
            const style = rule.style;
            for (let i = 0; i < style.length; i++) {
              const prop = style[i];
              if (prop.startsWith('--')) {
                colors[prop] = style.getPropertyValue(prop);
              }
            }
          }
        }
      } catch (e) {
        // Ignore CORS errors
      }
    }
    return colors;
  });

  console.log('Brand Colors:', brandColors);

  await browser.close();
})();