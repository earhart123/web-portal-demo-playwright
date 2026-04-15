import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignupPage extends BasePage {
  private readonly pageHeading: Locator;
  private readonly passwordInput: Locator;
  private readonly daySelect: Locator;
  private readonly monthSelect: Locator;
  private readonly yearSelect: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly createAccountButton: Locator;
  private readonly newsletterCheckbox: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h2:has-text("Enter Account Information")');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.daySelect = page.locator('[data-qa="days"]');
    this.monthSelect = page.locator('[data-qa="months"]');
    this.yearSelect = page.locator('[data-qa="years"]');
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.newsletterCheckbox = page.locator('#newsletter');
  }

  async isPageHeadingVisible(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.passwordInput.isVisible();
  }

  async isNameFieldsVisible(): Promise<boolean> {
    return (
      (await this.firstNameInput.isVisible()) &&
      (await this.lastNameInput.isVisible())
    );
  }

  async isDateOfBirthSelectVisible(): Promise<boolean> {
    return (
      (await this.daySelect.isVisible()) &&
      (await this.monthSelect.isVisible()) &&
      (await this.yearSelect.isVisible())
    );
  }

  async isCreateAccountButtonVisible(): Promise<boolean> {
    return await this.createAccountButton.isVisible();
  }

  async isNewsletterCheckboxVisible(): Promise<boolean> {
    return await this.newsletterCheckbox.isVisible();
  }
}
