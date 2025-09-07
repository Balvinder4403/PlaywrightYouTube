
const {test,expect}=require("@playwright/test")


test("verify how to Handle Alerts ", async ({page})=>{

    await page.goto("https://docs.oracle.com/javase/8/docs/api/")

    const iframe=await page.frameLocator("//frame[@name='packageListFrame']")

    await iframe.locator("//a[normalize-space()='java.awt.print']").click()

    

})