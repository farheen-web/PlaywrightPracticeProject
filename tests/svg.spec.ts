//SVG: suports css selector in a normal way
//SVG: regular xpath will not be supported in SVG, we have to use function name ie local-name() or name()
//important interview qquestion - we haveto use normal CSS sector or local-name() or name() function for xpath
//getByRole is not applicable for svg. We cannot use this

import{Browser, Page, test, chromium, FrameLocator} from '@playwright/test'

test('Flipkart SVG', async ({page})=> {
    await page.goto('https://www.flipkart.com/');

    await page. getByRole('textbox', {name:'Search for Products, Brands'}).fill('Macbook Pro');

    await page. getByRole('button', {name:'Search for Products, Brands and More'})
    .locator("svg[fill='none']").click();

    await page. getByRole('button', {name: 'Search for Products, Brands and More'}).locator("//*[local-name()='svg']").click();

await page.pause();

});

test('frame and iframe test', async ({page})=> {
    await page.goto('https://petdiseasealerts.org/alerts-map#/');

    await page.waitForTimeout(5000);

    //css - svg#map-svg g#states g.state
    //2nd css- g.state
    //xpath- //*[local-name()='svg' and @id='map-svg']//*[local-name()='g' and @id='states']/*[local-name()='g' and @class='state']
    //2nd xpath- //*[local-name()='g' and @class='state']
    //await page.frameLocator("//iframe[contains(@id,'map-instance')]")//frame locator wit hxpath
    let frame =  await page.frameLocator('iframe[id*="map-instance"]');//frame locator with css

    let allRegions = await page.locator('svg#map-svg g#states g.state').all();
    console.log('Total number of regions: ' , allRegions.length);

    for(let reg of allRegions){
        //await reg.hover();
        let box = await reg.boundingBox();
        let centerX = box!.x +box!.width / 2;
        let centerY = box!.x +box!.height / 2;

        await page.mouse.move(centerX, centerY);

        let stateName = await reg.getAttribute('id');
        console.log(stateName);
        await page.waitForTimeout(5000);

    }

await page.pause();

});