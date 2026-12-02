const { Given, Then } = require('@wdio/cucumber-framework');
const loginPortalPage = require('../pages/login-portal.page');

Given('I open the Login Portal page', async () => {
  await loginPortalPage.open();
});

Then('the username field should be displayed', async () => {
  await expect(loginPortalPage.usernameField).toBeDisplayed();
});
