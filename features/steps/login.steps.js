import { Given, When, Then } from '@cucumber/cucumber';

Given('the user is on the login page', function () {
  console.log('step1');
});

When('the user enters valid username and password', function () {
  console.log('step2');
});

When('clicks the login button', function () {
  console.log('step3');
});

Then('the user should be redirected to the dashboard', function () {
  console.log('step4');
});

When('the user enters invalid username or password', function () {
  console.log('step5');
});

Then('an error message should be displayed indicating invalid credentials', function () {
  console.log('step6');
});