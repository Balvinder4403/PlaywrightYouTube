
const {test,expect}=require('@playwright/test')

test("Verify Types of dropdown",async function({page}) {
    
    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    // always go with label 
    await page.locator('#state').selectOption({label:"Goa"})
    await page.waitForTimeout(2000)
    await page.locator('#state').selectOption({value:"Punjab"})
    await page.waitForTimeout(2000)
    await page.locator('#state').selectOption({index:12})
    const value =  await page.locator('#state').textContent()
    //console.log("All States "+value)
    await expect(value.includes("Nagaland")).toBeTruthy()
    //--------------Using for loop--------------------------------
    let state1=await page.$("#state")
    let allElements=await state1.$$("option")
    let ddstatus=false
    for(let i=1; i<allElements.length;i++)
        {
            let element=allElements[i]
            let value=await element.textContent()
        console.log("Value from dropdown loop "+value)
            if(value.includes("Punjab"))
            {
                ddstatus=true
                break
            }
        }
    await expect(ddstatus).toBeTruthy()
//-------------------Multiple Select dropdown--------------------
await page.waitForTimeout(2000)
const hobbies=await page.locator("#hobbies").selectOption(['Reading','Swimming'])
console.log("My Hobbies are "+hobbies)
await page.waitForTimeout(2000)






})