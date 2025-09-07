
const {test,expect}=require('@playwright/test')

test("Verify Keyboard Tab events",async function({page}) {
    
    await page.goto("https://www.google.com/")

/*    await page.locator("//textarea[@id='APjFqb']").type("Balvinder Singh",{delay:600})

    await page.keyboard.press("Control+A")

    await page.keyboard.press("Backspace")

    await page.keyboard.press("Control+V")

    await page.keyboard.press("Enter")
*/
    await page.locator("//textarea[@id='APjFqb']").focus()

    await page.keyboard.type("Playwringht")

    await page.keyboard.press("ArrowLeft")

    await page.keyboard.down("Shift")

//    for (let i=0; i<7; i++)
 for(let i=0; i<'BalvinderGurudevSingh'.length;i++)
    {
    
        await page.keyboard.press("ArrowLeft")

    }

    await page.keyboard.up("Shift")

    await page.keyboard.press("Backspace")

})