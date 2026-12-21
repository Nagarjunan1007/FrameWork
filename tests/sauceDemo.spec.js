import {test} from '@playwright/test'
import { LoginPage } from '../pages/login'
import { Inventory }   from '../pages/inventory'
import userCred from '../test-data/data.json'
import "../hooks/hooks.js"
import { config } from '../config/envConfig.js';

test.only('Sauce Demo Inventory', async({page})=>{

    let login = new LoginPage(page);
    let invent = new Inventory(page);
    //await page.goto('https://www.saucedemo.com/');
  // await login.loginPageAct(userCred.validUser.username,userCred.validUser.password);
    await login.loginPageAct(config.userName,config.passWord);
    page.on('dialog', async(Dialog)=>{
        Dialog.accept();
    })

    //await invent.inventory();
    await invent.dynamicCat();
    await page.goBack();
    await invent.logout();


    console.log("Test Done!!!");
    


})