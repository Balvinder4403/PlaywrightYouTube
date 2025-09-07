const {test,expect}=require('@playwright/test')
const { constrainedMemory } = require('process')
test("Verify Application Title",async function({page}) {
    
    await page.goto("https://www.google.com/")
    
    const url=await page.url()

    console.log("Titile is "+url)
    
    const title=await page.title()

    console.log("Page title is "+title)

    await expect(page).toHaveTitle("Google")
    
})
