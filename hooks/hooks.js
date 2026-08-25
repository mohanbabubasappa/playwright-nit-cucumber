import { Before, After, BeforeAll, AfterAll, BeforeStep, AfterStep } from '@cucumber/cucumber';

BeforeAll(async function () {
    console.log('Before All');
});

AfterAll(async function () {
    console.log('After All');
});

Before({ tags: '@smoke' }, async function () {
    console.log('Before Each Scenario1');
});

After({ tags: '@smoke' }, async function () {
    console.log('After Each Scenario1');
});

Before({ tags: '@regression' }, async function () {
    console.log('Before Each Scenario2');
});

After({ tags: '@regression' }, async function () {
    console.log('After Each Scenario2');
});

After(async function () {
    await this.browser?.close();
});

BeforeStep(async function () {
    console.log('Before Each Step');
});

AfterStep(async function () {
    console.log('After Each Step');
});