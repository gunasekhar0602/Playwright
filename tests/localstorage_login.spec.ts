import{test,expect} from '@playwright/test'

// start with browser
test("login as admin with local storage",async({browser})=>
{
    // inside the context we have to provide the storageState and its path
    const context=await browser.newContext({storageState:'./storage_data/data.json'});
    const page= await context.newPage();

    await page.goto('https://sdetqa.vercel.app/login_app');

    // User should already be logged in 
    await expect(page.getByText('Dashboard Welcome', {exact:true})).toBeVisible();
    await expect(page.locator('#displayUser')).toContainText('admin')
    await page.waitForTimeout(5000);

    await context.close()
})
