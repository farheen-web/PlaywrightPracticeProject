
import {Browser, chromium, test, Page} from '@playwright/test'

test('Simple drop-down', async ({page}) => {
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');

    // trickt
    //for javascript frameowk rdropdown

    //div tag drop-down
    // we will use filter
    await page.locator('#justAnInputBox').click();

    //45 --> 3--> first
    //await page.locator('span.comboTreeItemTitle')
    //.filter({hasText: 'choice 5})
    //.first()
    //.click();

    //selectChoice(page, ['choice 5', 'choice 4', 'choice 6 2 2', 'choice 7']);
   let allchoices = await page.locator('span.comboTreeItemTitle').allInnerTexts();
   console.log(allchoices);
    await page.pause();
});

// async function selectChoice(page: Page, choices: string[]): Promise<void>{
//     for (let ch of choices){
//        // await page.locator('span.comboTreeItemTitle').filter({hasText:`${ch}`}).first().click();
       
//     }
// };