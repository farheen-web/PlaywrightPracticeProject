import{Browser, Page, test, chromium, FrameLocator} from '@playwright/test'

test('frame and iframe test', async ({page})=> {
    await page.goto('https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/');

    await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
    page.waitForTimeout(5000);

    let frameLocator: FrameLocator = page.frameLocator('#frame-one748593425')

    await frameLocator.getByRole('textbox', {name:'Location'}).fill('Hyderabad');
    
    await frameLocator.locator('#RESULTRESULT_TextField-1').fill('My Title');

    let header = await page.locator('.details_form-preview-title').innerText();
    console.log(header);

    await page.pause();
});

test('frame test 1', async ({page})=> {
    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');

    // let header = await page.frameLocator("[name='main']").getByRole('heading', {level:2}).innerText();
    // console.log(header);

    
    // let footer = await page.frameLocator("[name='bot']").getByRole('heading', {level:2}).innerText();
    // console.log(footer);
    let frameCount = page.frames().length;
        console.log(frameCount);

    await page.pause();
});

test('Nested frame scenario testing', async ({page})=> {
    await page.goto('https://www.dezlearn.com/nested-iframes-example/');

    let parentFrame = page.frameLocator('#parent_iframe');
    let childFrame = parentFrame.frameLocator('#iframe1');

    await childFrame.getByRole('button', {name:'Click Here'}).click();
    let innerTextChild = await childFrame.locator('#processing').innerText();
    console.log('The inner text of child when we click the button: ' + innerTextChild);


    await parentFrame.getByRole('button', {name:'Click Here'}).click();
    let innerTextParent = await parentFrame.locator('#processing').innerText();
    console.log('The inner text of parent frame when we click the button: ' + innerTextParent);


    // await page.frameLocator('#parent_iframe')
    // .frameLocator('#iframe1')
    // .getByRole('button', {name:'Click Here'}).click();



    await page.pause();
});