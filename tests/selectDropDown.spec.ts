

/// if the html tag is select tag: handle using PW native features

//Select based drop-downs
//selects comes iwth options: this is the combi: parent is select and child is option
//

import { Browser, chromium, Page, test} from '@playwright/test'

test('Select tag drop-down handling', async ({page}) => {
    await page.goto('https://orangehrm.com/contact-sales');

    await page.waitForTimeout(5000);

    let value1 = await page.getByRole('combobox', {name:'Country'}).inputValue();

    console.log(value1);
    
    await page.waitForTimeout(5000);

    await page.getByRole('combobox', {name:'Country'}).selectOption({label:'India'});

    await page.waitForTimeout(5000);

    await page.getByRole('combobox', {name:'Country'}).selectOption({value:'Argentina'});

    await page.waitForTimeout(5000);

    await page.getByRole('combobox', {name:'Country'}).selectOption({index: 10});

    let value = await page.getByRole('combobox', {name:'Country'}).inputValue();

    console.log(value);

    page.pause();
})

test('Multi Select  drop-down handling', async ({page}) => {
    await page.goto('https://selenium08.blogspot.com/2019/11/dropdown.html');
    
    await page.waitForTimeout(5000);

    await page.locator("[name='Month']").selectOption(["January","May", "November"]);


    await page.pause();
})