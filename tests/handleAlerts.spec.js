
const {test,expect}=require("@playwright/test")


test("verify how to Handle Alerts ", async ({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog', async (d)=>{

    expect(d.type()).toContain("alert")

    expect(d.message()).toContain("I am a JS Alert")

    await d.accept()

    })

await page.locator("//button[text()='Click for JS Alert']").click()

})

test("Verify how to handle Confirm", async({page})=>{

await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

page.on('dialog', async (d2)=>{

    expect(d2.type()).toContain("confirm")

    expect(d2.message()).toContain("I am a JS Confirm")

    //await d2.accept()
    await d2.dismiss()

    })

await page.locator("//button[text()='Click for JS Confirm']").click()
})

test("Verify how to handle Propmt box", async({page})=>{

await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

page.on('dialog', async (d3)=>{

    expect(d3.type()).toContain("prompt")

    expect(d3.message()).toContain("I am a JS prompt")

    await d3.accept("Balvinder")

    })

await page.locator("//button[text()='Click for JS Prompt']").click()

await page.waitForTimeout(5000)
})

