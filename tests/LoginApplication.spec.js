 const {test,expect}=require('@playwright/test')
 const LoginPage=require('../pages/loginPage.js')
 const HomePage=require('../pages/homepage.js')
 
 
 test("Log into Application using POM",async function({page}) 
            {
            await page.goto("https://freelance-learn-automation.vercel.app/login")
            const loginpage=new LoginPage(page)
            await loginpage.loginToApplication("admin@email.com","admin@123")
           
            const logoutpage=new HomePage(page)
            await logoutpage.verfiyManageoption()
            await logoutpage.logoutFromApplication()

            await loginpage.verifySignIn()
    })

