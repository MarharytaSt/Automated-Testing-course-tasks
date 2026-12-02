class ClickButtonsPage {
  get url() {
    return '/Click-Buttons/index.html';
  }

  get firstButton() {
    return $('#button1');
  }

  async open() {
    await browser.url(this.url);
  }
}

module.exports = new ClickButtonsPage();
