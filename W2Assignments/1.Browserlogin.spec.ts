import{test,chromium,webkit} from '@playwright/test'

test('RedBus Login to launch in Edge',async()=>{
    const browser=await chromium.launch({headless:false,channel:"msedge"})
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.redbus.in");
    let redbusPageTitle = await page.title();
    console.log(redbusPageTitle);
    
})

test('Flipkart Login to launch in Webkit', async()=>{
    const browser=await webkit.launch({headless:false})
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.flipkart.com");
    let flipkartPageTitle = await page.title();
    console.log(flipkartPageTitle);
})
   