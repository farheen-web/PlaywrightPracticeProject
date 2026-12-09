import { test, chromium, Browser, Page } from '@playwright/test';


test('Get attribute Test', async({page})=> {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let placeholderVal = await page.getByRole('textbox',{name: 'First Name'}).getAttribute('placeholder');
    console.log(placeholderVal);

   let hrefValue = await page.getByRole('link', { name: 'Forgotten Password' }).getAttribute('href');
 console.log(hrefValue);
});