const contactUsPage = require('../pages/contact-us.page');
const loginPortalPage = require('../pages/login-portal.page');
const clickButtonsPage = require('../pages/click-buttons.page');

describe('WebDriver University', () => {
  it('should open the Contact Us page', async () => {
    await contactUsPage.open();

    const title = await browser.getTitle();

    expect(title).toContain('Contact Us');
  });

  it('should display the contact form', async () => {
    await contactUsPage.open();

    await expect(contactUsPage.firstNameField).toBeDisplayed();
  });

  it('should display the email field', async () => {
    await contactUsPage.open();

    await expect(contactUsPage.emailField).toExist();
  });

  it('should display the login form', async () => {
    await loginPortalPage.open();

    await expect(loginPortalPage.usernameField).toBeDisplayed();
  });

  it('should display the first button', async () => {
    await clickButtonsPage.open();

    await expect(clickButtonsPage.firstButton)
      .toHaveAttribute('id', 'button1');
  });
});
