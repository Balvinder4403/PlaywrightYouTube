const {test,expect}=require('@playwright/test')

const testData=JSON.parse(JSON.stringify(require("../tests/testData.json")))

//const testData = require('../path/to/testData.json')

//import {UserTestData} from '../tests/testData.json'


test.describe("Data Driven Login Test", function()
{

    for(const data of testData)
    {

        test.describe(`Login with Users ${data.id}`, function()
        {

            test("Verify Mouse Hover",async function({page}) 
            {
    
            await page.goto("https://freelance-learn-automation.vercel.app/login")
            await page.getByPlaceholder("Enter Email").type(data.username)
            await page.getByPlaceholder("Enter Password").type(data.password)

            })


        })
    }
})

    