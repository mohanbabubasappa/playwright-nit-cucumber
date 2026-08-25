import { Given } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';

Given('the user opens the chrome browser and navigates to the application', async function () {
	this.browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
	this.context = await this.browser.newContext();
	this.page = await this.context.newPage();
	await this.page.goto('https://www.saucedemo.com/', {
		waitUntil: 'domcontentloaded',
		timeout: 30000,
	});
});