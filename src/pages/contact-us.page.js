class ContactUsPage {
  get url() {
    return '/Contact-Us/contactus.html';
  }

  get firstNameField() {
    return $('[name="first_name"]');
  }

  get emailField() {
    return $('//*[@name="email"]');
  }

  async open() {
    await browser.url(this.url);
  }
}

module.exports = new ContactUsPage();
