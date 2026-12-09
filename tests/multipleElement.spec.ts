import { test, Locator} from '@playwright/test'



test ('Test for checking number of links ', async ({page})=>{
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

//links: <a>
//images: <img>
//let alllinks: Locator[]= await page.locator('//a[@href]').all(); //x-path

let alllinks: Locator[]= await page.locator('a[href]').all(); //css

//let alllinks: Locator[]= await page.locator('a').all();//only html tag
let totallinks = alllinks.length;
console.log('Total number of links: ' + totallinks);

for(let e of alllinks){
    let text = await e.innerText();
    let hrefValue = await e.getAttribute('href');
    console.log(text, " : ", hrefValue);
}

});

test ('Test for checkiong Numberof Images ', async ({page})=>{
await page.goto('https://flipkart.com');

//links: <a>
//images: <img>
//let alllinks: Locator[]= await page.locator('//a[@href]').all(); //x-path

let allImages: Locator[]= await page.locator('img').all(); //css

//let alllinks: Locator[]= await page.locator('a').all();//only html tag
let totalImages = allImages.length;
console.log('Total number of Images : ' + totalImages);

for(let e of allImages){
    let altVal = await e.getAttribute('alt');
    let srcVal = await e.getAttribute('href');
    console.log(altVal, " : ", srcVal);
}

});


test ('Iterate links and click with break  ', async ({page})=>{
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

let alllinks: Locator[]= await page.locator('a').all();//only html tag


for(let e of alllinks){
  let linkText = (await e.innerText()).trim();
  console.log(linkText);
  
  if(linkText === 'Transactions'){
    await e.click();
    await page.waitForTimeout(5000);
    break;

  }
}

});

