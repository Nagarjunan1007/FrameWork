import {test} from '@playwright/test'
import { LoginPage } from '../pages/login'
import userData from "../test-data/data.json"
import '../hooks/hooks.js'

test('SauceDemo', async({page})=>{
    let loginPage = new LoginPage(page);
    //await page.goto("https://www.saucedemo.com/");
    await loginPage.loginPageAct(userData.validUser.username,userData.validUser.password);


})


// test('SauceDemo Invalid', async({page})=>{
//     let loginPage = new LoginPage(page);
//     await page.goto("https://www.saucedemo.com/");
//     await loginPage.loginPageAct(userData.invalidUser.username,userData.invalidUser.password);


// })

