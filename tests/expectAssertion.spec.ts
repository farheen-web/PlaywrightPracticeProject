import{Browser, test, Page, chromium, expect} from '@playwright/test'

test('Assertion expect() testing', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    expect(page.url()).toContain('account/register');

    let  header = page.getByRole('heading', {name:'Register Account'})

    await expect(header).toBeVisible();
    await expect.soft(header).toHaveText('Register Account14');
    console.log('Hello Automation  ');

    await expect(page.locator('aside#column-right a')).toHaveCount(13);

    await page.locator('#input-firstname').fill('Naveen');
    await expect(page.locator('#input-firstname')).toHaveValue('Naveen');



    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');

   // await expect(page.getByTestId('country-select').locator('option')).toHaveCount(6);

    await page.getByTestId('country-select').selectOption('India');
    await expect(page.getByTestId('country-select')).toHaveValue('in');

});

test('Assertion for element state', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');

    await expect(page.locator('#register-btn')).toBeDisabled({timeout: 10000});

    await expect(page.locator('#firstname')).toBeEmpty();
    await expect(page.locator('#email')).toBeEmpty();

    await expect(page.locator('#firstname')).toBeEditable();
    await expect(page.locator('#email')).toBeEditable();

    await expect(page.locator('#username')).not.toBeEditable();

    await page.locator('#agree').check();
    await expect(page.locator('#agree')).toBeChecked();

    await expect(page.locator('#register-btn')).toBeEnabled();

    await page.locator('#agree').uncheck();
    await expect(page.locator('#register-btn')).toBeDisabled();
    });

    test('Expect Assertion for element attributes', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');

    await expect(page.locator('#firstname')).toHaveAttribute('type', 'text');
    await expect(page.locator('#firstname')).toHaveAttribute('placeholder', 'Enter first name');

    await expect(page.locator('#username')).toHaveAttribute('readonly', '');
    await expect(page.locator('[data-test="firstname"]')).toHaveId('firstname');
    
    });