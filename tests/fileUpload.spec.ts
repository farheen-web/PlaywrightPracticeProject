import{Browser, Page, test, chromium, FrameLocator} from '@playwright/test'

test('File Upload test', async ({page})=> {
    

// it shoudl have type='file' attribute    
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#single-file').setInputFiles('C:\Users\farhe\Downloads\links given by naveen for practice - Playwright.pdf');
    
    
    await page.pause();

});

test('Multi File Upload test', async ({page})=> {
    

// // it shoudl have type='file' attribute    
//     await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
//     await page.locator('#multi-file').setInputFiles[
//         "C:\Users\farhe\Downloads\links given by naveen for practice - Playwright - Copy (2).pdf",
//         "C:\Users\farhe\Downloads\links given by naveen for practice - Playwright - Copy (2).pdf ",
//         "C:\Users\farhe\Downloads\links given by naveen for practice - Playwright - Copy (2).pdf ",
//     ];
    
    
    await page.pause();
});