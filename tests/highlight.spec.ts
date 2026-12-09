import {Browser,Page, BrowserContext, test} from '@playwright/test'

test ( 'register page test', async ({page})=>{
 await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', {name:'First Name'}).highlight();
    //await page.getByRole('textbox', {name:'First Name'}).pressSequentially('Farheen  automation experet', {delay:1000});
    
    await page.pause();

})
