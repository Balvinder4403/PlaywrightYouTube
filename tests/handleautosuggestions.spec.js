const {test,expect}=require("@playwright/test")


test("verify how to Handle Auto Suggestions ", async ({page})=>{

    await page.goto("https://www.google.com/")
    await page.locator("//textarea[@id='APjFqb']").type("playwright",{delay:600})
    await page.waitForSelector("//li[@role='presentation']")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
})

test("verify how to Handle Auto Suggestions by loop", async ({page})=>{

    await page.goto("https://www.google.com/")
    await page.locator("//textarea[@id='APjFqb']").type("playwright",{delay:600})
    await page.waitForSelector("//li[@role='presentation']")
    
    const element =await page.$$("//li[@role='presentation']")

    for(let i=0; i<element.length;i++)
    {
        const text=await element[i].textContent()

        if(text.includes("mcp"))
        {
            await element[i].click()
            break
          
        }
        //console.log("In for loop")
    }





})