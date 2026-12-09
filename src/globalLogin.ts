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
        await page.goto('https://www.naveenautomationlabs.com/opencart/index.php?route=account/login');
        await page.getByRole('textbox',{name:'E-Mail Address'}).fill('jane.moore442@nal.com');
        await page.getByRole('textbox', {name:'Password'}).fill('VJ{jnLG*h#nI');
        await page.getByRole('button', {name:'Login'}).click();
        await page.waitForSelector("img=[title='naveenopencart']");

        await page.context().storageState({path: 'storageState.json'});

} ) ();