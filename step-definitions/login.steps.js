const { Given, When, Then } = require('@cucumber/cucumber');

Given('I am on the login page', function () {
    console.log('I am on the login page');
});

When('I enter valid username and password', function () {
    console.log('I entered valid username and password');
});

When('I click the login button', function () {
    console.log('I clicked the login button');
});

Then('I should see the secure area', function () {
    console.log('I can see the secure area');
});