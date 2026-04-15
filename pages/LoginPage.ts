import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly loginHeading: Locator;
  private readonly loginEmailInput: Locator;
  private readonly loginPasswordInput: Locator;
  private readonly loginButton: Locator;
  private readonly loginErrorMessage: Locator;

  private readonly signupHeading: Locator;
  private readonly signupNameInput: Locator;
  private readonly signupEmailInput: Locator;
  private readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);
    this.loginHeading = page.locator('h2:has-text("Login to your account")');
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('p:has-text("Your email or password is incorrect!")');

    this.signupHeading = page.locator('h2:has-text("New User Signup!")');
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
  }

  async goto(): Promise<void> {
    await this.navigate('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async fillSignup(name: string, email: string): Promise<void> {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
  }

  async clickSignup(): Promise<void> {
    await this.signupButton.click();
  }

  async isLoginHeadingVisible(): Promise<boolean> {
    return await this.loginHeading.isVisible();
  }

  async isLoginFormVisible(): Promise<boolean> {
    return (
      (await this.loginEmailInput.isVisible()) &&
      (await this.loginPasswordInput.isVisible()) &&
      (await this.loginButton.isVisible())
    );
  }

  async isLoginErrorVisible(): Promise<boolean> {
    return await this.loginErrorMessage.isVisible();
  }

  async isSignupHeadingVisible(): Promise<boolean> {
    return await this.signupHeading.isVisible();
  }

  async isSignupFormVisible(): Promise<boolean> {
    return (
      (await this.signupNameInput.isVisible()) &&
      (await this.signupEmailInput.isVisible()) &&
      (await this.signupButton.isVisible())
    );
  }
}
