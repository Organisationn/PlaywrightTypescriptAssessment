import {Locator,Page,expect} from '@playwright/test'

export class CheckoutPage{
    page:Page
    firstName:Locator
    lastName:Locator
    zipCode:Locator
    continueButton:Locator
    finishButton:Locator

    constructor(page:Page){
        this.page=page
        this.firstName = this.page.getByPlaceholder('First Name')
        this.lastName = this.page.getByPlaceholder('Last Name')
        this.zipCode = this.page.getByPlaceholder('Zip/Postal Code')
        this.continueButton = this.page.getByRole('button',{name:'Continue'})
        this.finishButton = this.page.getByRole('button',{name:'Finish'})
    }

    async fillCheckoutDetails(firstname:string,lastname:string,zipcode:string){
        await this.firstName.fill(firstname)
        await this.lastName.fill(lastname)
        await this.zipCode.fill(zipcode)
    }
    async clickContinue(){
        await this.continueButton.click()
    }
    async clickFinish(){
        await this.finishButton.click()
    }
}