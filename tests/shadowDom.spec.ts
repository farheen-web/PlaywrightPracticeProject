import{Browser, Page, test, chromium} from '@playwright/test'

test('Shadow DOM Elements testing', async({page})=>{
await page.goto('https://www.naveenautomationlabs.com/opencart/ui/shadow-dom.html');
await page.getByRole('button', {name:'Click Me'}).click();

//insiode the form
await page.locator('#username').fill('Farheen');
await page.locator('#submit-btn').click();

//2 level shadow dom
await page.locator('#inner-input').fill('Naveen Automation Labs');

//3 levels shadow dom
await page.getByRole('button', {name: 'Deep Click'}).click();

//close shadow dom
//await page.locator('#closed-input').fill('this is cloded dom');
await page.locator('#todo-1').click();

await page.pause();
});
