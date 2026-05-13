import {Locator,Page,expect} from '@playwright/test';

export class CartPage{
    page:Page
    checkoutButton:Locator
    constructor(page:Page){
        this.page=page
        this.checkoutButton= this.page.getByRole('button',{name:'Checkout'})
    }

    async clickCheckout(){
        await this.checkoutButton.click()
    }
}