export class BasePage {

    constructor(page) {
        this.page = page;
        this.baseURL = 'https://the-internet.herokuapp.com/';
    }

    async launchInternerHeroku() {
        await this.page.goto(this.baseURL, { waitUntil: 'load' });
        await this.page.waitForTimeout(2000);
    }
}