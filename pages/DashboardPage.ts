import {Page, Locator} from '@playwright/test'

export class DashboardPage{

    readonly page : Page;
    readonly captureTitle: Locator;


   constructor (page: Page){

    this.page = page;
    this.captureTitle = page.locator('.app_logo');


}
getLogoLocator(){
    return this.captureTitle;
}


}