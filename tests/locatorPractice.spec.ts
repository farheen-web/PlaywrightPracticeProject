
import {Browser,Page, BrowserContext, test} from '@playwright/test'

test ( 'register page test', async ({page})=>{
 await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    
 await page.getByRole('radio', {name: 'Yes'}).click();
 await page.getByRole('radio', {name: 'No'}).click();

    await page.pause();

})
