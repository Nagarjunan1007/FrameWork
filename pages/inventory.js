import { BaseClass } from "./basePage";

export class Inventory extends BaseClass{

    constructor(page){
        super(page);
        this.page = page;
        this.fristClick = page.locator("#react-burger-menu-btn")
        this.allItems = page.getByRole('link',{name:'All Items'});
        //this.dynamicCatalog =  page.locator('#dynamic_catalog_sidebar_link');
        this.dynamicCatalog = page.getByRole('button',{name:"Dynamic Catalog"});
       // this.catalogItems = page.locator('#dynamic_catalog_lazy_load_link');
       this.catalogItems = page.getByRole('button',{name:'Lazy Load'});
        this.about = page.getByRole('link',{name:'About'});
        this.Logout = page.locator("#logout_sidebar_link");
        this.resetAppState = page.locator("#reset_sidebar_link");
        this.getContent = page.locator('.title');

    }

    async inventory(){
        //await this.fristClick.click();
        await this.clickElement(this.fristClick);
       // await this.dynamicCatalog.click();
       await this.clickElement(this.dynamicCatalog);
       // await this.catalogItems.click();
       await this.clickElement(this.catalogItems);
        // let textCont = await this.getContent.innerText();
        // console.log(textCont);
        await this.getText(this.getContent);
        //await this.goBack;
        await this.fristClick.click();

        await this.Logout.click();
        
    }

    async dynamicCat(){
        //await this.fristClick.click();
        await this.clickElement(this.fristClick);

        //await this.dynamicCatalog.click();
        await  this.clickElement(this.dynamicCatalog);
        //await this.catalogItems.click();
        await  this.clickElement(this.catalogItems);
        //let textCont = await this.getContent.innerText();
        //console.log(textCont);
        let txtCont = await this.getText(this.getContent);
        console.log(txtCont);
        
    }

    async logout(){
        //await this.fristClick.click();
        await this.clickElement(this.fristClick);
        //await this.Logout.click();
        await this.clickElement(this.Logout);
    }
}