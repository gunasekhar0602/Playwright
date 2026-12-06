import { chromium } from "playwright";

// create function
async function saveStorage()
{
    // create browser, context and page
    let broswer=await chromium.launch({headless:false});
    let context=await broswer.newContext();
    let page=await context.newPage();

    // login
    await page.goto('https://sdetqa.vercel.app/login_app');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    // cookies
    //await page.getByLabel('🍪 Cookie').check();
    //local storage
    await page.getByLabel('💾 Local').check()
    await page.getByText("//button[@type='submit']").click();

    await page.waitForSelector('text=Dashboard Welcome',{state:'visible'})

    // storageState is method. It will capture the cookies() and local storage
    // here we are saving the details so that we are providing the file path
    await context.storageState({path:'./storage_data/data.json'})
    
}

// calling the function
saveStorage()