import{Browser, Page, test, chromium, FrameLocator, Locator} from '@playwright/test';

test('multiple window handle test', async ({browser})=> {

    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://orangehrm.com/contact-sales');

let [ChildWindowPage] = await Promise.all([
        context.waitForEvent('page'), //start listening the page event in the browser
        page.getByRole('link', {name:'About Us'}).click()//this will call on the link
]);

await ChildWindowPage.waitForLoadState();

let allPages = context.pages();
console.log("Number of pages: " + allPages.length);

await ChildWindowPage.bringToFront();
console.log('Child window title: ' + await ChildWindowPage.title());
//close child window
await ChildWindowPage.close();

await page.bringToFront();
console.log('Parent page title: ' + await page.title());
//close parent page
await page.close();

await page.pause();

});

test('multiple window tabs test', async ({browser})=> {

    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto('https://orangehrm.com/contact-sales');

//array of links locators
let links: Locator[] = [
    page.getByRole('link', {name:'About Us'}),
    page.getByRole('link', {name:'Contact Us'}),
    page.getByRole('link', {name:'Press Release'}),
    page.getByRole('link', {name:'Become a Partner'})

];

//opn all 4 child windows 

let childWindowPages: Page[] = [];

for (let link of links){
let [childWindow] = await Promise.all([
        context.waitForEvent('page'),
        link.click()

    ]);
    await childWindow.waitForLoadState();
    childWindowPages.push(childWindow);
};

console.log('total pages: ', context.pages().length);

//go to each and everychild window and get the title, close it..
for (let i=0; i<childWindowPages.length; i++){
    let child = childWindowPages[i];
    await child.bringToFront();
    console.log(await child.title());
    await child.waitForTimeout(1000);
    await child.close();
}

// back to parent wondow: only one tab is left
page.bringToFront();
console.log("Parent page titile: " + await page.title());
console.log("Reamining Pages: " , context.pages().length);
page.close()


await page.pause();

});