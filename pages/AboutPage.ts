import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * AboutPage — covers the "About Us > Why MultiBank" page.
 *
 * We verify structural components: page heading, key section headings,
 * and body text presence — not pixel-exact layout.
 */
export class AboutPage extends BasePage {
  readonly pageHeading: Locator;
  readonly sections: Locator;
  readonly sectionHeadings: Locator;

  // Known section identifiers based on MultiBank's public content
  readonly whyMultiBankHeading: Locator;
  readonly regulatedSection: Locator;
  readonly secureSection: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1').first();
    this.sections = page.locator('section, [class*="section"]');
    this.sectionHeadings = page.locator('h2, h3');

    this.whyMultiBankHeading = page
      .locator('h1, h2, h3')
      .filter({ hasText: /why multibank/i })
      .first();

    this.regulatedSection = page
      .locator('section, div')
      .filter({ hasText: /regulated/i })
      .first();

    this.secureSection = page
      .locator('section, div')
      .filter({ hasText: /secure/i })
      .first();
  }

  async open() {
    await this.goto('/about');
    await this.waitForNetworkIdle();
  }

  async openWhyMultiBank() {
    await this.goto('/about/why-multibank');
    await this.waitForNetworkIdle();
  }

  /** Return all visible h2/h3 heading texts on the page */
  async getSectionHeadingTexts(): Promise<string[]> {
    const headings = await this.sectionHeadings.all();
    return Promise.all(
      headings.map(h => h.innerText().then(t => t.trim()).catch(() => ''))
    ).then(texts => texts.filter(Boolean));
  }
}
