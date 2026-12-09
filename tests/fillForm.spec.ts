import{Browser, test, Page, chromium} from '@playwright/test'

test('Fill Form Test', async ({page}) =>{
    await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr');

    await page.waitForTimeout(3000);

    await page.getByRole('textbox', {name: 'Title', exact: true}).fill('farheen');

    await page.getByRole('textbox', {name: 'Initials'}).fill('Sul');

    await page.getByRole('textbox', {name: 'Forename'}).fill('sultana');

    await page.getByRole('textbox', {name: 'Surname'}).fill('Syed');

    await page.getByRole('textbox', {name: 'internal'}).fill('123');

    await page.getByRole('textbox', {name: 'Email'}).fill('far@gmail.com');

    await page.getByRole('textbox', {name: 'Direct Telephone'}).fill('123456789');

    await page.getByRole('textbox', {name: 'Job'}).fill('QA Lead');


    await page.pause();

})