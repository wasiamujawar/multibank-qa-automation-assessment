import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { TradePage } from '../pages/TradePage';
import { AboutPage } from '../pages/AboutPage';

/**
 * Custom fixture type — extend Playwright's base `test` with pre-built
 * page objects so each test receives them fully constructed.
 */
type PageFixtures = {
  homePage: HomePage;
  tradePage: TradePage;
  aboutPage: AboutPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  tradePage: async ({ page }, use) => {
    await use(new TradePage(page));
  },
  aboutPage: async ({ page }, use) => {
    await use(new AboutPage(page));
  },
});

export { expect };
