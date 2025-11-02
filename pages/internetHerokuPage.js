export class InternetHerokuPage {

    constructor(page) {
        this.page = page;
    }


    async checkBasicAuth(username, password) {
        await this.page.context().setHTTPCredentials({ username, password });
        const basicAuthLink = await this.page.locator("//a[@href='/basic_auth']");
        await basicAuthLink.click();
    }


    async findBrokenImages() {
        //open the broken images page
        const brokenImagesPageLink = await this.page.locator("//a[@href='/broken_images']");
        await brokenImagesPageLink.click();
        const brokenImages = [];
        // Listen to responses
        this.page.on('response', (response) => {
            const url = response.url();
            const status = response.status();
            // Only consider image responses
            if (url.match(/\.(png|jpg|jpeg|gif|svg)$/i) && status >= 400) {
                brokenImages.push(`${url} (status: ${status})`);
            }
        });
        await this.page.waitForLoadState('load');
        return brokenImages;
    }


    async uncheckAllBoxes() {
        // Open checkboxes page 
        const checkBoxPage = await this.page.locator("//a[@href='/checkboxes']");
        await checkBoxPage.click();
        // Find the total number of checkboxes present on the page
        const checkboxes = await this.page.locator("//input[@type='checkbox']");
        const count = await checkboxes.count();
        //run a loop to uncheck any boxes that are checked
        for (let i = 0; i < count; i++) {
            const checkbox = checkboxes.nth(i);
            const isChecked = await checkbox.isChecked();
            if (isChecked) {
                await checkbox.uncheck();
            }
        }
    }


    async performRightClick() {
        const clickableArea = this.page.locator("#hot-spot");
        await clickableArea.waitFor({ state: 'visible' });
        await clickableArea.scrollIntoViewIfNeeded();
        await clickableArea.click({ button: 'right' });
    }


    async performDragAndDrop() {
        const dragAndDropPage = this.page.locator("//a[@href='/drag_and_drop']");
        await dragAndDropPage.click();
        const boxA = this.page.locator("//div[@id='column-a']");
        const boxB = this.page.locator("//div[@id='column-b']");
        await boxA.dragTo(boxB);
    }


    async handleDropdown(optionToSelect) {
        const dropdownPage = this.page.locator("//a[@href='/dropdown']");
        await dropdownPage.click();
        const dropdown = this.page.locator("//select[@id='dropdown']")
        await dropdown.waitFor({ state: "visible" });
        await dropdown.selectOption({ label: optionToSelect });
    }


    async uploadFile() {
        const uploadFilePage = this.page.locator("//a[@href='/upload']");
        await uploadFilePage.click();
        const chooseFileOption = this.page.locator("//input[@id='file-upload']");
        chooseFileOption.setInputFiles("/Users/taranjeetsingh/Documents/Study/HerokuAutomationPlaywrightJS/package.json");
        const submitButton = await this.page.locator("//input[@id='file-submit']");
        await submitButton.click();
    }


    async downloadFile() {
        const downloadFilePage = this.page.locator("//a[@href='/download']");
        await downloadFilePage.click();
        const waitForDownloadingEvent = this.page.waitForEvent("download");
        const file = this.page.locator("//div[@class='example']/a[1]");
        await file.click();
        const download = await waitForDownloadingEvent;
        const filePath = "./" + download.suggestedFilename();
        await download.saveAs(filePath);
        return filePath;
    }


    async goToFrame(frameName) {
        const iFramePage = this.page.locator("//a[@href='/frames']");
        await iFramePage.click();
        const nestedFramesPage = this.page.locator("//a[@href='/nested_frames']");
        await nestedFramesPage.click();
        if (frameName.toLowerCase() === "bottom") {
            const bottomFrame = this.page.frame({ name: 'frame-bottom' });
            const text = await bottomFrame.locator('body').textContent();
            console.log(text);
        } else {
            const topFrame = this.page.frame({ name: 'frame-top' });
            const nestedFrames = topFrame.childFrames().find(f => f.name() === `frame-${frameName.toLowerCase()}`);
            const text = await nestedFrames.locator('body').textContent();
            console.log(text);
        }
    }


async hoverOverElement(elementName) {
    const hoverPage = this.page.locator("a[href='/hovers']");
    await hoverPage.scrollIntoViewIfNeeded();
    await hoverPage.click();
    const figureElements = this.page.locator("//div[@class='figure']");
    const count = await figureElements.count();
    for (let i = 0; i < count; i++) {
        const figure = figureElements.nth(i);
        const image = figure.locator("img");
        await image.hover();
        const caption = figure.locator(".figcaption h5");
        const text = await caption.innerText();
        if (text.toLowerCase().includes(elementName.toLowerCase())) {
            return text;
        }
    }
    return null;
}




    async multipleWindows() {
        const multipleWindowsPage = this.page.locator("//a[@href='/windows']");
        await multipleWindowsPage.click();
        const context = this.page.context();
        const newWindowPromise = context.waitForEvent('page');
        const newWindowLink = this.page.locator("//a[@href='/windows/new']");
        await newWindowLink.click();
        const newWindow = await newWindowPromise;
        await newWindow.waitForLoadState('domcontentloaded');
        const pageTitle = await newWindow.locator("h3").innerText();
        return pageTitle;
    }
}