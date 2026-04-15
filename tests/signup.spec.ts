import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';

test.describe('회원가입 시나리오', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('회원가입 폼 입력 후 약관 동의 페이지로 이동 확인', async ({ page }) => {
    const timestamp = Date.now();
    await loginPage.fillSignup('Test User', `testuser_${timestamp}@example.com`);
    await loginPage.clickSignup();

    const signupPage = new SignupPage(page);
    await expect(page).toHaveURL(/signup/);
    expect(await signupPage.isPageHeadingVisible()).toBe(true);
  });

  test('회원가입 정보 입력 폼 필수 요소 노출 확인', async ({ page }) => {
    const timestamp = Date.now();
    await loginPage.fillSignup('QA Tester', `qatester_${timestamp}@example.com`);
    await loginPage.clickSignup();

    const signupPage = new SignupPage(page);
    expect(await signupPage.isPasswordFieldVisible()).toBe(true);
    expect(await signupPage.isNameFieldsVisible()).toBe(true);
    expect(await signupPage.isDateOfBirthSelectVisible()).toBe(true);
  });

  test('회원가입 생성 버튼 및 뉴스레터 옵션 노출 확인', async ({ page }) => {
    const timestamp = Date.now();
    await loginPage.fillSignup('New User', `newuser_${timestamp}@example.com`);
    await loginPage.clickSignup();

    const signupPage = new SignupPage(page);
    expect(await signupPage.isCreateAccountButtonVisible()).toBe(true);
    expect(await signupPage.isNewsletterCheckboxVisible()).toBe(true);
  });
});
