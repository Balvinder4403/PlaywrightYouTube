
const {expect}=require("@playwright/test")

class HomePage
{

constructor(page)
{
 this.page=page
 this.menu="//img[@alt='menu']"
 this.manageoption="//span[normalize-space()='Manage']"
 this.signout="//button[normalize-space()='Sign out']"
 
}

async verfiyManageoption()
    {
        await expect(this.page.locator(this.manageoption)).toBeVisible

    }

async logoutFromApplication()
    {
    await this.page.click(this.menu)
    await this.page.click(this.signout)
    }

}

module.exports=HomePage