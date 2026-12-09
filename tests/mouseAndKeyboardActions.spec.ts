import {Browser, Page, test, chromium} from '@playwright/test'

test('Right Click/Context click test', async ({page})=> {

    await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');

    await page.getByText('right click me', {exact: true}).click({button: 'right'});

    await page.pause();
    await page.getByText('Copy', {exact:true}).click();

    await page.pause();

});


test ('menu sub menu handling', async ({page})=> {

    await page.goto('https://www.spicejet.com/');

    await page.getByText('Add-ons', {exact: true}).hover();

    await page.pause();

    await page.getByText('Travel Policies', {exact: true}).hover();

    await page.getByText('Passenger Rights', {exact: true}).waitFor({state:'visible'});

    await page.getByText('Passenger Rights', {exact: true}).click();
});

test ('level 4 menu submenu', async ({page})=> {

    await page.goto('https://www.bigbasket.com/');

    await page.getByText('Shop by', {exact: true}).nth(1).click();
    await page.locator('[id="headlessui-menu-button-:Rld956:"]').getByRole('link', {name: 'Beverages'}).hover();
    await page.locator('[id="headlessui-menu-button-:Rld956:"]').getByRole('link', {name:'Tea'}).hover();
    await page.locator('[id="headlessui-menu-button-:Rld956:"]').getByRole('link', {name:'Green Tea'}).click();
    await page.pause();
});

test ('drag and drop handlying ', async ({page})=> {

    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html');

    let source =  page.locator('#draggable');
    let target =  page.locator('#droppable');
    
    await source.dragTo(target);

    await page.pause();
});

test ('Keyboard handling', async ({page})=> {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    let searchBox =  page.getByRole('textbox', {name:'Search'});
    
    await searchBox.fill('macbook');

    //press enter
    await searchBox.press('Enter');

    await page.pause();
});
test ('Keyboard handling for TAB/ Accessibility for,m testing', async ({page})=> {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    let firstLocator =  page.getByRole('textbox', {name:'First Name'});
    
    await firstLocator.fill('far');

    //press tab for all steps
    await firstLocator.press('Tab');
    await page.keyboard.type('sultana');
    
    await page.keyboard.press('Tab');
    await page.keyboard.type('far@gmail');

    await page.keyboard.press('Tab');
    await page.keyboard.type('91546845');

    await page.keyboard.press('Tab');
    await page.keyboard.type('sultana@123');


    await page.keyboard.press('Tab');
    await page.keyboard.type('sultana@123');


    await page.keyboard.press('Tab');//no radio button
    await page.keyboard.press('ArrowRight');
    await page.pause();
    await page.keyboard.press('ArrowRight');
    await page.pause();
    await page.keyboard.press('Tab');//privary 
    await page.keyboard.press('Tab');// checkbox

    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    

    

    await page.pause();
});
test ('multiple keys press copy paste test', async ({page})=> {

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let firstLocator =  page.getByRole('textbox', {name:'First Name'});
    
    await firstLocator.fill('farheen sultana');
// if windows Control+A
// if mac - Meta+A
// if can be used in both windows and mac - ControlOrMeta+A

    await firstLocator.press('ControlOrMeta+A');
    await firstLocator.press('ControlOrMeta+C');

    let lastName =  page.getByRole('textbox', {name:'Last Name'});
    
    await lastName.press('ControlOrMeta+V');
    page.waitForTimeout(3000);
    await firstLocator.press('ControlOrMeta+A');
    await firstLocator.press('Backspace');

    // hard refresh or refresh the page: control+shift+R or command+shift+R
    await page.keyboard.press('ControlOrMeta+Shift+R');
    
    // open in a new tab or window
    await page.getByRole('link', {name:'Forgotten Password', exact:true}).click({modifiers:['ControlOrMeta']});
    
    
    await page.pause();
});