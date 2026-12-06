import{test,expect} from '@playwright/test'
import fs from fs

// start with browser
test("login as admin with session storage",async({browser})=>
{
    // inside the context we have to provide the storageState and its path
    const context=await browser.newContext();
    const page= await context.newPage();

    // Read session storage from file
    const sessionStorageData=JSON.parse(fs.readFileSync('./storage_data/session_data.json','utf8'));

    await context.addInitScript((storage)=>
    {
        for(const key in storage)
        {
            sessionStorage.setItem(key,storage[key])
        }
    },sessionStorageData)

    await page.goto('https://sdetqa.vercel.app/login_app');

    // User should already be logged in 
    await expect(page.getByText('Dashboard Welcome', {exact:true})).toBeVisible();
    await expect(page.locator('#displayUser')).toContainText('admin')
    await page.waitForTimeout(5000);

    await context.close()
})
