import {test, expect} from '@playwright/test';

test('Login Page Tests', async ({page}) => {

    await page.goto('https://demo.dev.supportal.health/login');
    await page.locator("//input[@id='email']").fill('info@supportal.health');
    await page.locator("//input[@id='password']").fill('L0nd0n2024$');
    await page.locator("//button[@type='submit']").click();

      });