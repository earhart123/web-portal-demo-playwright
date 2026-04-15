import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly logo: Locator;
  private readonly navbar: Locator;
  private readonly signupLoginLink: Locator;
  private readonly cartLink: Locator;
  private readonly productsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.locator('div.logo');
    this.navbar = page.locator('ul.navbar-nav');
    this.signupLoginLink = page.locator('#header a:has-text("Signup / Login")');
    this.cartLink = page.locator('#header a[href="/view_cart"]').first();
    this.productsLink = page.locator('#header a[href="/products"]');
  }

  async goto(): Promise<void> {
    await this.navigate('/');
  }

  async isLogoVisible(): Promise<boolean> {
    return await this.logo.isVisible();
  }

  async isNavbarVisible(): Promise<boolean> {
    return await this.navbar.isVisible();
  }

  async isSignupLoginLinkVisible(): Promise<boolean> {
    return await this.signupLoginLink.isVisible();
  }

  async isCartLinkVisible(): Promise<boolean> {
    return await this.cartLink.isVisible();
  }

  async isProductsLinkVisible(): Promise<boolean> {
    return await this.productsLink.isVisible();
  }

  async clickSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }
}
