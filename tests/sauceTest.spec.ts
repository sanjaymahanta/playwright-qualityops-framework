import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('SauceDemo Login Test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // 1. Website par jao
    await loginPage.goto();

    // 2. SauceDemo ka standard username aur password daal kar login karo
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(dashboardPage.getLogoLocator()).toBeVisible();
});