import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/loginPage'
import {HomePage} from '../pages/homePage'
import {CartPage} from '../pages/cartPage'
import {CheckoutPage} from '../pages/checkoutPage'
import testdata from '../testdata.json'
import { UserData } from '../interface'
const username = process.env.APP_USERNAME || ''
const password = process.env.APP_PASSWORD || ''

let data:UserData;//I used interfaces in TypeScript to define test data structure for JSON payload

test.describe('saucedemo scenario', () =>{
    test.beforeEach(async ({page})=>{
        await page.goto('/')
        data= JSON.parse(JSON.stringify(testdata))
        console.log('Test data loaded from json :',data)
    })
    test('login and place order successfully', async ({page})=>{
        const loginPage = new LoginPage(page)
        const homePage = new HomePage(page)
        const cartPage = new CartPage(page)
        const checkoutPage = new CheckoutPage(page)
        await loginPage.loginToApp(username,password)
        await homePage.verifyAppLogoPostLogin()
        await homePage.addItemToCart('sauce-labs-backpack')
        await homePage.clickCartLink()
        await cartPage.clickCheckout()
        await checkoutPage.fillCheckoutDetails(data.firstname,data.lastname,data.zipcode)
        await checkoutPage.clickContinue()
        await checkoutPage.clickFinish()
        await homePage.verifySuccessMessagePostOrder('Thank you for your order!')
        await homePage.logoutFromApp()
        await loginPage.verifyLoginPostLogout()
    })
})