// Page Object Model: all selectors live here, so a UI change means one fix, not many.
class SettingsPage {
  get searchButton() {
    return $('android=new UiSelector().textContains("Search")');
  }
  get searchInput() {
    return $('android=new UiSelector().className("android.widget.EditText")');
  }

  async search(term: string) {
    await this.searchButton.waitForDisplayed({ timeout: 15000 });
    await this.searchButton.click();
    await this.searchInput.waitForDisplayed({ timeout: 20000 });
    await this.searchInput.setValue(term);
  }

  scrollTo(text: string) {
    return $(
      `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().textContains("${text}"))`
    );
  }

  async scrollToAndClick(text: string) {
    await this.scrollTo(text).click();
  }

  byText(text: string) {
    return $(`android=new UiSelector().textContains("${text}")`);
  }
}

export default new SettingsPage();
