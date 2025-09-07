
const {expect}=require("@playwright/test")

class LoginPage
{

constructor(page)
{   this.page=page
    this.username="#email1"
    this.header="//h2[normalize-space()='Sign In']"
    this.password="//input[@id='password1']"
    this.sigin="//button[normalize-space()='Sign in']"
}

async loginToApplication(user,pass)
{
 await this.page.fill(this.username,user)
 await this.page.fill(this.password,pass)
 await this.page.click(this.sigin)
}

async verifySignIn()
{

    await expect(this.page.locator(this.header)).toBeVisible
}

}

module.exports=LoginPage