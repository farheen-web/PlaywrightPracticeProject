import{Browser, test, Page, chromium} from '@playwright/test'

test ('WebTable paginations single selection testing', async ({page})=>{

    await page.goto('http://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');

    await page.locator('#datepicker').click();

    let month = await page.locator('span.ui-datepicker-month').textContent();
    let year = await page.locator('span.ui-datepicker-year').textContent();

    // Nov 2026

    let currentMonthYear = `${month?.trim()} ${year?.trim()}`//Nov 2026
    console.log(currentMonthYear);

    let expectedMonthYear= "December 2028";

    while(true){
        if(currentMonthYear === expectedMonthYear){
            //select the date
            await page.getByRole('link', {name:'21', exact: true}).click();
            break;
        }
        else{
            //click on the next icon
            await page.getByTitle('Next').click();
            await page.waitForTimeout(500);
            month = await page.locator('span.ui-datepicker-month').textContent();
            year = await page.locator('span.ui-datepicker-year').textContent();
            currentMonthYear = `${month?.trim()} ${year?.trim()}`
            console.log(currentMonthYear);

        }
    }

    await page.pause();

});

test ('WebTable paginations previous year selection', async ({page})=>{

    await page.goto('http://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');

    await page.locator('#datepicker').click();

    let month = await page.locator('span.ui-datepicker-month').textContent();
    let year = await page.locator('span.ui-datepicker-year').textContent();

    // Nov 2026

    let currentMonthYear = `${month?.trim()} ${year?.trim()}`//Nov 2026
    console.log(currentMonthYear);

    let expectedMonthYear= "December 2024";

    while(true){
        if(currentMonthYear === expectedMonthYear){
            //select the date
            await page.getByRole('link', {name:'21', exact: true}).click();
            break;
        }
        else{
            //click on the next icon
            await page.getByTitle('Prev').click();
            await page.waitForTimeout(500);
            month = await page.locator('span.ui-datepicker-month').textContent();
            year = await page.locator('span.ui-datepicker-year').textContent();
            currentMonthYear = `${month?.trim()} ${year?.trim()}`
            console.log(currentMonthYear);

        }
    }

    await page.pause();

});