

//parent
    //child
        //child

//PW Chain: Semantic + Locator +Filter
//WebTable is easy to handle in PW 

import{Browser, Page, test, chromium} from '@playwright/test'

test ('test for locator chaining', async ({page}) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.locator('form').getByRole('textbox', {name:'First Name'}).fill('farheen');
    await page.locator('form').getByRole('checkbox').click();
    await page.locator('#column-right').getByRole('link',{name:'Login'}).click();

    await page.pause();

});

test('Test to work with Webtables', async ({page})=> {
    await page.goto('https://qavbox.github.io/demo/webtable/');
    await page.locator('#table01').locator('tr')
    .filter({hasText: 'Coded UI'})
    .getByRole('checkbox').click();

    await page.locator('#table01').locator('tr')
    .filter({hasText: 'Selenium'})
    .getByRole('button', {name:'Delete'}).click();

    let age = await page.locator('#table02').locator('tr')
    .filter({hasText:'Ashton Cox'})
    .locator('td').nth(3).innerText();

    console.log('Age is: ' + age)

    await page.pause();

});

test('Test 1', async ({page})=> {
    await page.goto('https://qavbox.github.io/demo/webtable/');

    let age = await page.locator('#table02').locator('tr')
    .filter({hasText:'Ashton Cox'})
    .locator('td').nth(3).innerText();

    //xpath for the same above locator - //a[text()='Selenium']//ancestor::tr//td/input[@type='checkbox']

    console.log('Age is: ' + age)

    await page.pause();

});

test('Test 2', async ({page})=> {
    await page.goto('https://qavbox.github.io/demo/webtable/');

    let userData: string[] = await page.locator('#table02').locator('tr')
    .filter({hasText:'Ashton Cox'})
    .allInnerTexts();
    console.log(userData.length);

    for(let e of userData ){
    console.log(e)
    }
    //parent to child we can use as below
    //locator('#table02').locator('tr') : can be written as ocator('#table02 tr')

    let count = await page.locator('#table02 th').all();

    await page.pause();

});

test('Test 3', async ({page})=> {
    await page.goto('https://qavbox.github.io/demo/webtable/');

    let rowCount = await page.locator('#table02 tr').count();

    let columnCount = await page.locator('#table02 th').count();

    console.log(rowCount, " : ", columnCount);

    await page.pause();

});

test('W3School', async ({page})=> {
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    let tablecontent: string[] = await page.locator('#customers').locator('tr').allInnerTexts();
    console.log(tablecontent);

    for(let e of tablecontent){

        console.log(e);
    }

    await page.pause();

});

test('All checkbox', async ({page})=> {
    await page.goto('https://www.naveenautomationlabs.com/opencart/ui/webtable.html');

    //let checkbox = await page.locator('#resultTable').locator('tr').getByRole('checkbox').count();
    //let all = await page.locator('#resultTable').locator('tr').getByRole('checkbox').all();
    let all = await page.locator('table tr td').getByRole('checkbox').all();

    for (let e of all){
        
        await e.click();
        
    }
    //console.log(all);
    //console.log(checkbox);


    await page.pause();

});