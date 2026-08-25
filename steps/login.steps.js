import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('the user is on the login page', function () {
	return expect(this.page).toHaveURL('https://www.saucedemo.com/');
});


When('the user enters valid username {string} and password {string}', async function (username, password) {
	await this.page.getByPlaceholder('Username').fill(username);
	await this.page.getByPlaceholder('Password').fill(password);
});

When('clicks the login button', async function () {
	await this.page.getByRole('button', { name: 'Login' }).click();
});

Then('the user should be redirected to the dashboard', async function () {
	await expect(this.page).toHaveURL(/inventory\.html/);
	await expect(this.page.getByText('Products')).toBeVisible();
});

When('the user enters invalid username {string} or password {string}', async function (username, password) {
	await this.page.getByPlaceholder('Username').fill(username);
	await this.page.getByPlaceholder('Password').fill(password);
});

Then('an error message should be displayed indicating invalid credentials', async function () {
	await expect(this.page.getByRole('heading', { name: 'Epic sadface: Username and password do not match any user in this service' })).toBeVisible();
});