

import {Browser,Page, BrowserContext, test} from '@playwright/test'

test ( 'register page test', async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', {name:'First Name'}).fill('Farheen');
    await page.getByRole('textbox', {name: 'Last Name'}).fill('Sultana');
    await page.getByRole('textbox', {name: 'E-Mail'}).fill('farheensult@gmail.com');
    await page.getByRole('button', {name: 'Continue'}).click();
    await page.pause();

})
