import{Browser, Page, test, chromium, FrameLocator, expect} from '@playwright/test'
import fs from 'fs';

test('File Upload test', async ({page})=> {
    
await page.goto('http://the-internet.herokuapp.com/download');

let [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link',{name: 'textfile.txt'}).click()
]);

//during the download make sure there is no failure during downlaod
expect(await download.failure()).toBeNull();


//get the file name
console.log('file name: ', download.suggestedFilename());
//save to a specific folder

let filepath = './downloads/' + download.suggestedFilename();
await download.saveAs(filepath);

//verify the file  exists
expect(fs.existsSync(filepath)).toBeTruthy();

//verify file size >0
let filesize = fs.statSync(filepath).size;
console.log('file size in bytes' + filesize);

expect(filesize).toBeGreaterThan(0);

    await page.pause();
});