
const {test,expect}=require('@playwright/test')

//test.use({viewport:{width:1036,height:664}})

test("Verify Error message",async function({page})
{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    console.log(await page.viewportSize().height)

    console.log(await page.viewportSize().width)

    await page.getByPlaceholder("Username").type("Admin",{delay:100})

    await page.locator("input[name='password']").type("admin1223",{delay:100})

    await page.locator("//button[@type='submit']").click()

    const errormessage=await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent()

    console.log("Error message is "+errormessage)

    expect(errormessage.includes("Invalid")).toBeTruthy()

    expect(errormessage==="Invalid credentials").toBeTruthy()

    await page.screenshot({path:'screenshot.png', fullPage:true})
})

