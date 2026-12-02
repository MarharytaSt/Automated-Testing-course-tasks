class LoginPortalPage {
  get url() {
    return '/Login-Portal/index.html';
  }

  get usernameField() {
    return $('//*[@placeholder="Username"]');
  }

  async open() {
    await browser.url(this.url);
  }
}

module.exports = new LoginPortalPage();
