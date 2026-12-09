import{Browser, Page, test, chromium} from '@playwright/test'

test('Google search test', async ({page})=> {
    await page.goto('https://www.google.com');
    await page.getByRole('combobox', {name: 'Search'}).fill('Naveen automation Labs');
    await page.locator('div.wM6W7d span').filter({hasText:'github'}).click();

    await page.pause();

});


test('Amazon search test', async ({page})=> {
    await page.goto('https://www.amazon.com');
    await page.getByRole('searchbox', {name: 'Search Amazon'}).fill('Macbook Pro');
    //await page.locator('div.s-suggestion span').filter({hasText:'16 inch'}).click();
    await page.getByRole('button', {name: 'macbook pro', exact: true}).click();

    await page.pause();

});