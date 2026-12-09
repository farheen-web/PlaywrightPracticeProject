import{Page, test, Browser, chromium} from '@playwright/test'

test('css selector test', async ({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    //await page.locator('#input-firstname').fill('farheen');

//load: all resources(image, elements, css, scripts) loaded
//domcontentloaded: HTML DOM is parsed, DOM is ready
//network idle: no network activity for 500 ms
//commit: 1st response that is received from server

    console.log(await page.title());

    await page.goto('https://www.google.com');
    console.log(await page.title());
    
    await page.goBack();
    console.log(await page.title());

    await page.goForward();
    console.log(await page.title());

    await page.goBack();
    console.log(await page.title());
    
    //refresh the page
    await page.reload();

});