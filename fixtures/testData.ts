/**
 * testData.ts — centralised test data and constants.
 *
 * Parameterising data here keeps tests DRY and makes it trivial to
 * add / update values without hunting through test files.
 */

export const BASE_URL = 'https://trade.mb.io';

/** Navigation items expected in the top nav */
export const EXPECTED_NAV_ITEMS = ['Trade', 'Markets'] as const;

/** Paths expected to exist (used in navigation link smoke tests) */
export const VALID_PATHS = [
  '/',
  '/trade',
  '/markets',
] as const;

/** Paths that should trigger a 404 / not-found response */
export const INVALID_PATHS = [
  '/this-page-does-not-exist-xyz',
  '/trade/fakepair99999',
  '/about/nonexistent-section',
] as const;

/** App store links — we validate the href domain, not the full path (subject to change) */
export const APP_STORE_DOMAINS = {
  ios: 'apps.apple.com',
  android: 'play.google.com',
} as const;

/** Known trading pair symbols to use in search/filter tests */
export const KNOWN_TRADING_PAIRS = ['BTC', 'ETH', 'USDT', 'BNB'] as const;

/** Expected category tabs on the trade/spot section */
export const EXPECTED_CATEGORIES = ['All', 'Favorites'] as const;

/** Viewport sizes */
export const VIEWPORTS = {
  desktopLarge: { width: 1440, height: 900 },
  desktopStandard: { width: 1280, height: 800 },
  tablet: { width: 768, height: 1024 },
  mobileLarge: { width: 430, height: 932 },
  mobileSmall: { width: 375, height: 667 },
} as const;

/** Minimum number of trading pairs we expect to load */
export const MIN_TRADING_PAIRS = 5;

/** Sections expected on the Why MultiBank page */
export const WHY_MULTIBANK_EXPECTED_SECTIONS = [
  /regulated/i,
  /secure/i,
  /multibank/i,
] as const;
