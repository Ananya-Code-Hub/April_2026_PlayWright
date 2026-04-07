const {test,expect}=require('@playwright/test');



test('Browser playwright test',async ({browser})=>
{
    const context = await browser.newContext();
    const page =await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').fill("learning");
    await page.locator("[type='password']").fill("Learning");
    await page.locator("#signInBtn").click();
    console.log(await page.locator("[style*='block']").textContent());


});

test('Page playwright test',async ({page})=>
{
    //const context = await browser.newContext();
    //const page =await context.newPage();
    await page.goto("https://google.com/");
    console.log(await page.title())
    await expect(page).toHaveTitle("Google")

});