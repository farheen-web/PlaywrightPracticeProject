
//alerts : javascript pop-ups


import{Browser, Page, test, chromium, FrameLocator} from '@playwright/test'

test('JS alert handle test', async ({page})=> {

    // first create a listener
    //1. Alert - just need to accept it
        page.once('dialog', async(popup)=> {
            if(popup.type() === 'alert'){
                await popup.accept();
            }
        });

    //2. Confirm - We have to OK/accept or cancel/dismiss
    page.on('dialog', async(popup)=> {
            if(popup.type() === 'confirm'){
                await popup.accept();//clicks OK
                //await popup.dismiss();//click cancel
            }
        });

        //3. prompt - enter the input / value and then accept
        page.on('dialog', async(popup)=> {
            if(popup.type() === 'prompt'){
                await popup.accept('This is a very good example....');
            }
        });

    await page.goto('http://the-internet.herokuapp.com/javascript_alerts');

    await page.getByRole('button', {name:'Click for JS Alert'}).click();//once done
    await page.waitForTimeout(3000);

    await page.getByRole('button', {name:'Click for JS Confirm'}).click();//always
    await page.waitForTimeout(3000);
    
    await page.getByRole('button', {name:'Click for JS Prompt'}).click();//always
    await page.waitForTimeout(3000);

    await page.getByRole('button', {name:'Click for JS Alert'}).click();//once as we used once in the listener


await page.pause();

});