import {Browser, Page, test, chromium} from '@playwright/test'

test('Right Click/Context click test', async ({page})=> {

//     await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');
// await page.waitForSelector('.success-message'); //css selector
// let msg = await page.waitForSelector('.success-message');
// let text = await msg.textContent();
// console.log(text);
page.waitForLoadState('load');
page.waitForURL('url');
page.waitForURL('http://swisnl.github.io/jQuery-contextMenu/demo.htm')
//or
page.waitForURL(/.*demo.html.*/);
//or
page.waitForURL(/.*demo.html.*/, {timeout: 5000});

await page.getByRole('heading', {name:'Register Account', level:1}).waitFor({timeout:5000, state: 'attached'});
    //waitFor() takes these : attached' or'detached or'hidden' or default is visible})

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

      await page.locator('#input-last') // ifthis fail it depends on the config file action timeout
      //PW will check if overriden by action timeout then will check with actions it was overridden then it will check the default timeout

    await page.locator("url").fill('naveen', {timeout: 5000});
    let last = page.locator('locator');
    console.log(last);//test passed will print

    //thiis is legacy old method
    page.click('#input-lastname', {timeout:10000});// we have to give locator and support xpath and css
    
});