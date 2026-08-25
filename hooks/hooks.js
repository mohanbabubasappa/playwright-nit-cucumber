import { Before, After, BeforeAll, AfterAll, BeforeStep, AfterStep, Status } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';

let browser;

BeforeAll(async function () {
     browser = await chromium.launch({ headless: process.env.HEADLESS !== 'false' });
});

AfterAll(async function () {
    await browser?.close();
});

Before(async function () {
    this.context = await browser.newContext();
    this.page = await this.context.newPage();
    await this.page.goto('https://www.saucedemo.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
    });
});

After(async function () {
    if (this.page?.url().includes('/inventory.html')) {
        await this.page.getByRole('button', { name: 'Open Menu' }).click();
        await this.page.getByRole('link', { name: 'Logout' }).click();
    }
    await this.context?.close();
});

BeforeStep(async function ({ pickleStep }) {
    console.log(`Starting step: ${pickleStep.text}`);
});

AfterStep(async function ({ pickleStep, result }) {
    if (result?.status === Status.FAILED && this.page) {
        console.error(`Failed step: ${pickleStep.text}`);
        await this.attach(await this.page.screenshot(), 'image/png');
    }
});