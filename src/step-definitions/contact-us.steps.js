const { Given, Then } = require('@wdio/cucumber-framework');
const contactUsPage = require('../pages/contact-us.page');

Given('I open the Contact Us page', async () => {
  await contactUsPage.open();
});

Then('the page title should contain {string}', async (expectedTitle) => {
  const title = await browser.getTitle();

  await expect(title).toContain(expectedTitle);
});

Then('the {string} field should be {string}', async (fieldName, condition) => {
  const fields = {
    'first name': contactUsPage.firstNameField,
    email: contactUsPage.emailField,
  };

  const field = fields[fieldName];

  if (!field) {
    throw new Error(`Unknown field: ${fieldName}`);
  }

  if (condition === 'displayed') {
    await expect(field).toBeDisplayed();
  } else if (condition === 'exist') {
    await expect(field).toExist();
  } else {
    throw new Error(`Unknown condition: ${condition}`);
  }
});
