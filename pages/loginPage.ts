import {Locator, Page,expect} from '@playwright/test';

export class LoginPage{
    page:Page
    userName:Locator
    password:Locator
    loginButton:Locator
    errorMessage:Locator
    constructor(page:Page){
        this.page=page;
        this.userName=this.page.getByPlaceholder('Username')
        this.password=this.page.getByPlaceholder('Password')
        this.loginButton=this.page.getByRole('button',{name:'Login'})
        this.errorMessage = this.page.locator('h3[data-test="error"]')
    }
    async loginToApp(un:string,pwd:string):Promise<void>{
        await this.userName.fill(un);
        await this.password.fill(pwd);
        await this.loginButton.click();
    }
    async verifyLoginPostLogout():Promise<void>{
        await expect(this.loginButton).toBeVisible();
    }
}