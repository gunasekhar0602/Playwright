import { chromium } from "playwright";
import fs from 'fs'

// create function
async function saveSessionStorage()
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
    await page.getByLabel('⏳ Session').check()
    await page.getByText("//button[@type='submit']").click();

    await page.waitForSelector('text=Dashboard Welcome',{state:'visible'})


    // capture the session storage data
    // evaluate take => arrow function as the parameter
    // this function will return the sessionStage data
    const sessionstoragedata=await page.evaluate(()=>
    {
        return sessionStorage
    })

    // Save session storage to file
    fs.writeFileSync('./storage_data/session_data.json',JSON.stringify(sessionstoragedata))




    // storageState is method. It will capture the cookies() and local storage
    // here we are saving the details so that we are providing the file path
    await context.storageState({path:'./storage_data/sessiondata.json'})
    
}

// calling the function
saveSessionStorage()