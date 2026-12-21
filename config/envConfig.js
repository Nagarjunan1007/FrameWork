import dotenv from 'dotenv';

const environment = process.env.ENV || 'qa';
// ENV = Staging
dotenv.config({
    path : `.env.${environment}`,

})

export const config = {
    baseURL : process.env.BASE_URL,
    userName : process.env.USERNAME1,
    passWord : process.env.PASSWORD,
    // baseURLDev : process.env.BASE_URL,
    // userNameDev : process.env.USERNAME2,
    // passWordDev : process.env.PASSWORD2

}


//import {config} from '../config/envConfig.js';
//config.baseURL

