
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

const VALID_USER = 'student';
const VALID_PASS = 'Password123';

//--------------------------------------------------------
// POSITIVE TEST CASES
//--------------------------------------------------------

test('TC1 - Valid login shows success', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(VALID_USER, VALID_PASS);
  await expect(login.successMessage).toBeVisible();
});

test('TC2 - Password field is type password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.password.fill('secret');
  await expect(login.password).toHaveAttribute('type', 'password');
});

test('TC3 - Successful login redirects to dashboard page', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(VALID_USER, VALID_PASS);
  await expect(page).toHaveURL(/.*logged-in-successfully.*/);
});

test('TC4 - Pressing Enter triggers login', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.username.fill(VALID_USER);
  await login.password.fill(VALID_PASS);
  await login.username.focus();
  await page.keyboard.press('Enter');
  await expect(login.successMessage).toBeVisible();
});

//--------------------------------------------------------
// NEGATIVE TEST CASES
//--------------------------------------------------------

test('TC5 - Invalid username shows error message', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('wrongUser', VALID_PASS);
  await expect(login.errorMessage).toBeVisible();
});

test('TC6 - Invalid password shows error message', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(VALID_USER, 'wrongPass');
  await expect(login.errorMessage).toBeVisible();
});

test('TC7 - Invalid username & password shows error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('badUser', 'badPass');
  await expect(login.errorMessage).toBeVisible();
});

test('TC8 - Blank username shows validation error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.password.fill(VALID_PASS);
  await login.submitBtn.click();
  await expect(login.errorMessage).toBeVisible();
});

test('TC9 - Blank username & password shows validation error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.submitBtn.click();
  await expect(login.errorMessage).toBeVisible();
});
