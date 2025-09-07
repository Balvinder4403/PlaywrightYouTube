
const {test,expect}=require('@playwright/test')

test("Verfiy File Uploder",async function({page}) {
    
    await page.goto("https://the-internet.herokuapp.com/upload")

    await page.locator("#file-upload").setInputFiles("./upload/Doc1.docx")
    await page.locator("#file-submit").click()

    expect("File Uploaded!").toContain("Uploaded!")

    expect(await page.locator("//h3")).toHaveText("File Uploaded!")









})