import {test} from '@playwright/test'
import { logger } from '../utils/loggerUtils';
import {config} from '../config/envConfig.js'

test.beforeAll(async({})=>{
    console.log('Before All TestCases');
    
})

test.beforeEach(async({page})=>{

    logger("Launching the URL");
    await page.goto(config.baseURL);
    

})

test.afterEach(async({page},testinfo)=>{

    if( testinfo.status != testinfo.expectedStatus){
        await page.screenshot({
            path : `screenshots/${testinfo.title}.png`
        })
    }
})

test.afterAll(async()=>{

    console.log('Test Ended');
    
})