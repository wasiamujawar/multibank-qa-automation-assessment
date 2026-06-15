import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * TradePage — covers /trade (Spot trading)
 *
 * The trading pairs section IS visible without login on trade.mb.io.
 * From test output: the page renders pairs grouped by category tabs.
 * The login modal appears as an overlay but content is underneath.
 */
export class TradePage extends BasePage {
  readonly signUpButton: Locator;
  readonly loginButton: Locator;
  readonly pageHeading: Locator;

  // Trading pair elements — rendered in a list/grid
  readonly pairRows: Locator;
  readonly categoryTabs: Locator;
  readonly favoritesTab: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);

    this.signUpButton = page.locator('a, button').filter({ hasText: /sign.?up/i }).first();
    this.loginButton = page.locator('a, button').filter({ hasText: /log.?in/i }).first();
    this.pageHeading = page.locator('h1, h2').first();

    // Trading pairs — the platform renders them in divs with data
    // Based on typical crypto exchange markup patterns
    this.pairRows = page.locator(
      '[class*="pair"], [class*="market"], [class*="instrument"], [class*="symbol"], [class*="coin"], [class*="asset"]'
    ).filter({ hasNot: page.locator('nav, header, footer') });

    this.categoryTabs = page.locator('[role="tab"], [class*="tab"], [class*="Tab"]').filter({ hasText: /\S/ });
    this.favoritesTab = page.locator('[role="tab"], [class*="tab"]').filter({ hasText: /favorites?/i }).first();
    this.searchInput = page.locator('input[placeholder*="search" i], input[type="search"]').first();
  }

  async open() {
    await this.goto('/trade');
    await this.waitForNetworkIdle();
  }

  async waitForPairs() {
    await this.pairRows.first().waitFor({ state: 'visible', timeout: 20_000 });
  }

  async getPairCount(): Promise<number> {
    await this.waitForPairs();
    return this.pairRows.count();
  }

  async getCategoryLabels(): Promise<string[]> {
    await this.page.waitForTimeout(1000);
    const tabs = await this.categoryTabs.all();
    return Promise.all(tabs.map(t => t.innerText().then(s => s.trim()).catch(() => '')))
      .then(labels => labels.filter(Boolean));
  }
}
