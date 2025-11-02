import { test } from '../fixtures.js';
import { expect } from '@playwright/test';
import fs from 'fs';



test.beforeEach(async ({ basePage }) => {
  await basePage.launchInternerHeroku();
})


test('Test: Basic Auth', async ({ page, internetHerokuPage }) => {
  await internetHerokuPage.checkBasicAuth('admin', 'admin');
  await expect(page.locator("//p")).toHaveText("Congratulations! You must have the proper credentials.");
})


test('Test: Find Broken Images', async ({ page, internetHerokuPage }) => {
  //the method returns an array of the broken images
  const brokenImages = await internetHerokuPage.findBrokenImages();
  if (brokenImages.length > 0) {
    console.log("Broken Images Found: ", brokenImages);
  } else {
    console.log("No Broken Images Found");
  }
})


test('Test: Uncheck any boxes', async ({ page, internetHerokuPage }) => {
  await internetHerokuPage.uncheckAllBoxes();
  const checkboxes = page.locator("//input[@type='checkbox']");
  const count = await checkboxes.count();
  //run a loop to check if everthing is unchecked
  for (let i = 0; i < count; i++) {
    const checkbox = checkboxes.nth(i);
    const isChecked = await checkbox.isChecked();
    expect(isChecked).toBe(false);
  }
})


test('Test: Right Click Action', async ({ page, internetHerokuPage }) => {
  const contextMenuPage = page.locator("//a[@href='/context_menu']");
  await contextMenuPage.click();
  // start a dialog function to handle the pop up
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('You selected a context menu');
    await dialog.accept();
  })
  await internetHerokuPage.performRightClick();
})



test('Test: Perform Drag and Drop', async ({ page, internetHerokuPage }) => {
  await internetHerokuPage.performDragAndDrop();
  const boxAHeaderText = await page.locator("//div[@id='column-a']").innerText();
  const boxBHeaderText = await page.locator("//div[@id='column-b']").innerText();
  expect.soft(boxAHeaderText).toBe('B');
  expect.soft(boxBHeaderText).toBe('A');
})


test('Test: Handle Drop Down', async ({ page, internetHerokuPage }) => {
  await internetHerokuPage.handleDropdown("Option 1"); //Dropdown Choices Available: Option 1, Option 2
  const selectedOption = page.locator("//option[@selected='selected']");
  await expect(selectedOption).toHaveText("Option 1");
})


test('Test: Uploading a file', async ({ page, internetHerokuPage }) => {
  await internetHerokuPage.uploadFile();
  await expect(page.locator("//h3")).toHaveText("File Uploaded!");
})


test.only('Test: Downloading a file', async ({ page, internetHerokuPage }) => {
  const downloadedFilePath = await internetHerokuPage.downloadFile();
  expect(fs.existsSync(downloadedFilePath)).toBe(true);
})


//Currently frames are not rendering on InternetHeroku Website so this test may not work. 
test('Test: Move between frames', async({page, internetHerokuPage}) => {
  await internetHerokuPage.goToFrame("left"); //Frame choices are: left, right, middle, bottom
})


test('Test: Hover Over Elements', async ({ page, internetHerokuPage }) => {
  const hoveredUser = await internetHerokuPage.hoverOverElement("user1");
  expect(hoveredUser.toLowerCase()).toContain("user1");
})


test('Test: Handle Multiple Windows', async({page, internetHerokuPage}) => {
  const pageTitle = await internetHerokuPage.multipleWindows();
  expect(pageTitle).toBe("New window");
})