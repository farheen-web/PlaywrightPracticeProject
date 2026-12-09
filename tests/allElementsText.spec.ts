import {Browser, Page, chromium, test} from '@playwright/test'

test('test for all elemnts text', async ({page}) => {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    let allLinksText: string[] = await page.locator('//a[@href]').allInnerTexts();

    for(let e of allLinksText)  {
        console.log(e);
    }

})