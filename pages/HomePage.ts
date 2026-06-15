import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage — covers trade.mb.io/
 *
 * Selector strategy based on actual rendered HTML:
 * - The site is a Next.js SPA
 * - Nav links include "Sign up", "Log In", "Trade", "Markets"
 * - Header uses div-based layout (no semantic <nav>)
 * - H1: "This is crypto for everyone"
 */
export class HomePage extends BasePage {
  readonly header: Locator;
  readonly navLinks: Locator;
  readonly logoLink: Locator;
  readonly signUpLink: Locator;
  readonly loginLink: Locator;
  readonly heroHeading: Locator;
  readonly appStoreLink: Locator;
  readonly googlePlayLink: Locator;

  constructor(page: Page) {
    super(page);

    // Header — Next.js apps commonly use a sticky div at top
    this.header = page.locator('header, [class*="header"], [class*="Header"]').first();

    // All links in the top area of the page
    this.navLinks = page.locator('a').filter({ hasText: /\S/ });

    // Logo link — first link on the page typically
    this.logoLink = page.locator('a').first();

    // Auth links confirmed visible on unauthenticated page
    this.signUpLink = page.locator('a, button').filter({ hasText: /sign.?up/i }).first();
    this.loginLink = page.locator('a, button').filter({ hasText: /log\s*in|login|sign\s*in/i }).first();

    // Confirmed H1 text: "This is crypto for everyone"
    this.heroHeading = page.locator('h1').first();

    // App store links
    this.appStoreLink = page.locator('a[href*="apps.apple.com"]').first();
    this.googlePlayLink = page.locator('a[href*="play.google.com"]').first();
  }

  async open() {
    await this.goto('/');
    await this.waitForNetworkIdle();
  }

  async getAllLinkTexts(): Promise<string[]> {
    const links = await this.page.locator('a').all();
    const texts = await Promise.all(links.map(l => l.innerText().then(t => t.trim()).catch(() => '')));
    return texts.filter(Boolean);
  }

  async getAllLinkHrefs(): Promise<string[]> {
    return this.page.$$eval('a[href]', els =>
      els.map(el => el.getAttribute('href') ?? '').filter(Boolean)
    );
  }

  async getAppStoreHref(): Promise<string | null> {
    return this.appStoreLink.getAttribute('href').catch(() => null);
  }

  async getGooglePlayHref(): Promise<string | null> {
    return this.googlePlayLink.getAttribute('href').catch(() => null);
  }
}
