const { Given, Then } = require('@wdio/cucumber-framework');
const clickButtonsPage = require('../pages/click-buttons.page');

Given('I open the Click Buttons page', async () => {
  await clickButtonsPage.open();
});

Then('the first button should have id {string}', async (expectedId) => {
  await expect(clickButtonsPage.firstButton)
    .toHaveAttribute('id', expectedId);
});
