export class BaseClass{


    constructor(page){

        this.page = page;
    }

    async clickElement(locator){

        await locator.click();
    }

    async fillTest(locator,value){

        await locator.fill(value);
    }

    async getText(locator){

       return await locator.textContent();
    }


}