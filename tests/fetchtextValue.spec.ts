import {Browser, test, chromium, Page} from '@playwright/test'

test('page loading state test', async({page})=>{
   await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
   await page.getByRole('textbox',{name: 'First Name'}).fill('Naveen Automation Labs...');

   let firstNamevalue = await page.getByRole('textbox', {name:'First Name'}).inputValue();
   console.log(firstNamevalue);

});