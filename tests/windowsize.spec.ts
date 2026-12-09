import{Browser, test, Page, chromium} from '@playwright/test'


// //2 way defi before for multiple tests
// this is resp[onsive testing
// test.use({
//     viewport: {height:900 , width:1800} //500, 900 are pixcels
// })

test ('WebTable paginations previous year selection', async ({page})=>{

    //max or minimize
  // page.setViewportSize({width:500, height:600}); //window size changes



    await page.goto('http://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');

    await page.pause();

});