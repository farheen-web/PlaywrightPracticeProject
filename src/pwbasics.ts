import { Browser, chromium, firefox, Page, webkit } from "playwright";


( async () =>{
        let browser: Browser = await chromium.launch({channel: 'chrome', headless: false});
        //let browser: Browser = await chromium.launch({channel: 'msedge', headless: false});
        // let browser: Browser = await chromium.launch({headless: false, executablePath: 'path of opera.exe file'});
        //let browser: Browser = await chromium.launch({headless: false, executablePath: 'path of brave browser.exe file'});
        //let browser: Browser = await chromium.launch({channel: 'chromium', headless: false});// CFT

        //let browser: Browser = await firefox.launch({headless:false}); // frefox
        //let browser: Browser = await webkit.launch({headless: false});// webkit: safari

        let page: Page = await browser.newPage();
        await page.goto('https://www.google.com');
        let title: string = await page.title();
        console.log('title is: ', title);
        let url: string = page.url();
        console.log('URL is: ', url);
        //browser.close();
} ) ();