import { test as base } from '@playwright/test';
import { BasePage } from './pages/basePage.js';
import { InternetHerokuPage } from './pages/internetHerokuPage.js';


export const test = base.extend({
  // Base Page Fixture
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },

  // Interner Heroku Page Fixture
  internetHerokuPage: async ({page}, use) => {
    const internerHerokuPage = new InternetHerokuPage(page);
    await use(internerHerokuPage);
  }
});
