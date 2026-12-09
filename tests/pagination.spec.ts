import{Browser, test, Page, chromium} from '@playwright/test'

test ('WebTable paginations single selection testing', async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while(true)
    {
        let isUserPresent =  await page.getByRole('cell', {name: 'alex_morgan'}).first().isVisible();//element is available : select first element
        if(isUserPresent)
        {
            //if user is found click checkbox
            await page.locator('#dataTable tr').filter({hasText:'alex_morgan'}).first().locator('input[type="checkbox"]').check();//check box is selected
            break;
        }
        else{
            //if element is not present in first page. write pagiination logic
            //start clicking on next icon
            let nextEle = await page.getByRole('button', { name: '›' });
            await nextEle.click();//pagination
            let elmdisabled = await nextEle.isDisabled();//
                if(elmdisabled)
                {
                    //pagonation os over
                    console.log("Pagination is over....");
                    break;
                }
        }
    }

    await page.pause();

});

test ('Webable pagination with multi selection testing', async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while(true)
    {
        let allUserChecks = await page.locator('table#dataTable tr').filter({hasText:'john_doe'}).locator('input[type="checkbox"]').all();
        if(allUserChecks.length >0)
        {
        for(let e of allUserChecks){
            await e.check();
        }
    }
    
    let nextEle = await page.getByRole('button', { name: '›' });
    let elmdisabled = await nextEle.isDisabled();//
                if(elmdisabled)
                {
                    //pagonation os over
                    console.log("Pagination is over....");
                    break;
                }   
            await page.waitForTimeout(2000);
            await nextEle.click();//pagination  
            }
    await page.pause();

});


test ('Webable pagination with multi selection with count testing', async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
let pagecount=0;
    while(true)
    {
        let allUserChecks = await page.locator('table#dataTable tr').filter({hasText:'john_doe'}).locator('input[type="checkbox"]').all();
        
        if(allUserChecks.length >0)
        {
        for(let e of allUserChecks){
            await e.check();
        
        }
    }
    
    let nextEle = await page.getByRole('button', { name: '›' });
    let elmdisabled = await nextEle.isDisabled();//
                if(elmdisabled)
                {
                    //pagonation os over
                    console.log("Pagination is over....");
                    break;
                }  
            
            await page.waitForTimeout(500);
            await nextEle.click();//pagination  
            pagecount++ 
        
            }
            console.log('john_doe is avaiable: ' + pagecount);
            
    await page.pause();

});

