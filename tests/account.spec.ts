import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

test.describe('계정 접근 및 내비게이션 시나리오', () => {
  test('홈 페이지 접속 및 로고·내비게이션 확인', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    expect(await homePage.isLogoVisible()).toBe(true);
    expect(await homePage.isNavbarVisible()).toBe(true);
  });

  test('내비게이션 바 주요 메뉴 노출 확인', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    expect(await homePage.isSignupLoginLinkVisible()).toBe(true);
    expect(await homePage.isCartLinkVisible()).toBe(true);
    expect(await homePage.isProductsLinkVisible()).toBe(true);
  });

  test('홈에서 Signup/Login 페이지 이동 확인', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.clickSignupLogin();

    await expect(page).toHaveURL(/login/);
    const loginPage = new LoginPage(page);
    expect(await loginPage.isLoginHeadingVisible()).toBe(true);
  });

  test('로그인 실패 후 로그인 페이지 유지 및 오류 확인', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('nonexistent@example.com', 'wrongpass');

    await expect(page).toHaveURL(/login/);
    expect(await loginPage.isLoginErrorVisible()).toBe(true);
  });

  test('로그인 페이지 직접 URL 접속 확인', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveURL(/login/);
    const loginPage = new LoginPage(page);
    expect(await loginPage.isLoginFormVisible()).toBe(true);
  });
});
