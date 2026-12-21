import { waitForElement }   from "../utils/waitutils";
import { BaseClass } from "./basePage";
//import '../hooks/hooks.js'
import {config } from "dotenv"; 
export class LoginPage extends BaseClass{

    constructor(page){
        super(page);
        this.page = page;
        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.click = page.locator("#login-button");

    }

    async loginPageAct(username,password){
        await waitForElement(this.username);
        //await this.username.fill(username);
        await this.fillTest(this.username,username);
        //await this.fillTest(this.username,);
        //await this.password.fill(password);
        await this.fillTest(this.password,password);
        //await this.fillTest(this.password,config.passWord);
       // await this.click.click();

       await this.clickElement(this.click);
    }
}