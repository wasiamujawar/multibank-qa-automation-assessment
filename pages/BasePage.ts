import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage — every Page Object inherits common navigation helpers and
 * assertion utilities from here. Keeps individual POs focused on their
 * own selectors and actions.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to the given path relative to baseURL */
  async goto(path: string = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Wait for the page to be usable.
   * We intentionally avoid 'networkidle' because trade.mb.io keeps
   * WebSocket connections open for live price feeds, meaning networkidle
   * never fires and tests time out. domcontentloaded + a short buffer
   * is the correct strategy for SPA trading platforms.
   */
  async waitForNetworkIdle() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2500);
  }

  /** Assert the current URL contains the expected substring */
  async assertUrlContains(substring: string) {
    await expect(this.page).toHaveURL(new RegExp(substring));
  }

  /** Assert the page title contains the expected text */
  async assertTitle(text: string) {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }

  /** Check that a locator is visible */
  async assertVisible(locator: Locator, message?: string) {
    await expect(locator, message).toBeVisible();
  }

  /** Check that a locator contains text */
  async assertContainsText(locator: Locator, text: string) {
    await expect(locator).toContainText(text);
  }

  /** Get current page URL */
  get url(): string {
    return this.page.url();
  }

  /** Reload the current page */
  async reload() {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
  }
}
