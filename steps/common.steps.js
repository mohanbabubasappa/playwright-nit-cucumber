import { Given } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('the user opens the chrome browser and navigates to the application', async function () {
	await expect(this.page).toHaveURL('https://www.saucedemo.com/');
});