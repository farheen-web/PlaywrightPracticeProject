import{Page, test, Browser, chromium} from '@playwright/test'

test('css selector test', async ({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator('#input-firstname').fill('farheen');


});