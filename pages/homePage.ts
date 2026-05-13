import {Locator, Page,expect} from '@playwright/test';

export class HomePage{
    page:Page
    swaglabLogo:Locator
    linkShoppingCart:Locator
    successMessage:Locator
    menuButton:Locator
    logoutButton:Locator

    constructor(page:Page){
        this.page=page;
        this.swaglabLogo = this.page.getByText('Swag Labs',{exact:true})
        this.linkShoppingCart = this.page.locator('[data-test="shopping-cart-link"]')
        this.successMessage = this.page.locator('[data-test="complete-header"]')
        this.menuButton = this.page.getByRole('button',{name:'Open Menu'})
        this.logoutButton = this.page.getByText('Logout',{exact:true})
    }
    async verifyAppLogoPostLogin(){
        await expect(this.swaglabLogo).toBeVisible()
    }
    async addItemToCart(productName:string){
        await this.page.locator(`//button[@id="add-to-cart-${productName}"]`).click()
    }
     async clickCartLink(){
        await this.linkShoppingCart.click()
    }
    async verifySuccessMessagePostOrder(expectedMessage:string){
        await expect(this.successMessage).toHaveText(expectedMessage)
    }
    async logoutFromApp(){
        await this.menuButton.click()
        await this.logoutButton.click()
    }
}