import { Page, APIRequestContext, expect } from '@playwright/test';

/**
 * linkChecker.ts — utility helpers used across multiple test suites.
 * The helper intentionally separates internal links from third-party links,
 * because app stores and SSO providers may block automated HEAD/GET checks.
 */

export function resolveHref(href: string, base: string): string {
  if (!href) return '';
  if (href.startsWith('//')) return `https:${href}`;
  if (href.startsWith('http')) return href;
  try {
    return new URL(href, base).href;
  } catch {
    return href;
  }
}

export function isInternalTradeLink(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.hostname === 'trade.mb.io';
  } catch {
    return false;
  }
}

export function isSkippableHref(href: string): boolean {
  return (
    !href ||
    href === '#' ||
    href.startsWith('#') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('javascript:') ||
    href.startsWith('blob:')
  );
}

export async function checkLink(
  request: APIRequestContext,
  url: string
): Promise<{ url: string; status: number; ok: boolean; error?: string }> {
  try {
    const response = await request.get(url, {
      timeout: 12_000,
      maxRedirects: 5,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; MultiBank-QA-Assessment/1.0)',
      },
    });
    const status = response.status();
    return { url, status, ok: status < 400 };
  } catch (err) {
    return {
      url,
      status: 0,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function collectPageLinks(page: Page): Promise<string[]> {
  const hrefs: string[] = await page.$$eval('a[href]', els =>
    els.map(el => el.getAttribute('href') ?? '')
  );
  return hrefs.filter(h => !isSkippableHref(h));
}

export async function collectInternalLinks(page: Page, baseUrl = 'https://trade.mb.io'): Promise<string[]> {
  const hrefs = await collectPageLinks(page);
  return [...new Set(hrefs.map(h => resolveHref(h, baseUrl)).filter(isInternalTradeLink))];
}

export async function elementAppearsWithin(
  page: Page,
  selector: string,
  ms: number
): Promise<boolean> {
  try {
    await page.waitForSelector(selector, { timeout: ms });
    return true;
  } catch {
    return false;
  }
}

export function assertJsonContentType(contentType: string | null) {
  expect(contentType ?? '').toMatch(/application\/json/);
}
