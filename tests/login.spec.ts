import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('로그인 시나리오', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('로그인 페이지 접속 및 타이틀 확인', async ({ page }) => {
    const title = await loginPage.getTitle();
    expect(title).toContain('Automation Exercise');
    await expect(page).toHaveURL(/login/);
  });

  test('로그인 폼 UI 요소 노출 확인', async () => {
    expect(await loginPage.isLoginHeadingVisible()).toBe(true);
    expect(await loginPage.isLoginFormVisible()).toBe(true);
  });

  test('잘못된 이메일/비밀번호로 로그인 시 오류 메시지 노출', async ({ page }) => {
    await loginPage.login('invalid_user@test.com', 'wrongpassword123');
    expect(await loginPage.isLoginErrorVisible()).toBe(true);
    await expect(page).toHaveURL(/login/);
  });

  test('회원가입 섹션 UI 노출 확인', async () => {
    expect(await loginPage.isSignupHeadingVisible()).toBe(true);
    expect(await loginPage.isSignupFormVisible()).toBe(true);
  });
});
