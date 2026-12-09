
import {Browser, chromium, Page, BrowserContext} from 'playwright';


( async    ()=>{

    let browser: Browser = await chromium.launch({channel: 'chrome', headless: false});
    let bcon1: BrowserContext = await browser.newContext();
    let bcon2: BrowserContext = await browser.newContext();

   let page1: Page =  await bcon1.newPage();
    let page2: Page = await bcon2.newPage();

    await page1.goto("http://localhost:3000");//naveen
    await page2.goto("http://localhost:3000");//farheen  

    await page1.locator('[data-testid="username-input"]').fill('Naveena');
    await page1.locator('[data-testid="join-btn"]').click();
     
    await page2.locator('[data-testid="username-input"]').fill('Farheens');
    await page2.locator('[data-testid="join-btn"]').click();

    await page1.locator('[data-testid="message-input"]').fill('Hello, How are you??');
    await page1.locator('[data-testid="send-btn"]').click();

    await page2.locator('[data-testid="message-input"]').fill('Hi, I am fine How about you??');
    await page2.locator('[data-testid="send-btn"]').click();
     
    
}) ();