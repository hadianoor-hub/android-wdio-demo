import SettingsPage from '../pageobjects/settings.page';

const APP = 'com.android.settings';

describe('Android Settings app (smoke and navigation)', () => {
  beforeEach(async () => {
    // Close and reopen the app so every test starts from the home screen
    await driver.terminateApp(APP);
    await driver.activateApp(APP);
  });

  it('shows the search bar on launch (smoke)', async () => {
    await expect(SettingsPage.searchButton).toBeDisplayed();
  });

  it('finds a network setting via search', async () => {
    await SettingsPage.search('Wi');
    // Label differs by Android version: "Wi-Fi" or "Internet"
    await expect(SettingsPage.byText('Wi')).toBeDisplayed();
  });

  it('opens the About screen and shows the Android version', async () => {
    await SettingsPage.scrollToAndClick('About');
    await expect(SettingsPage.scrollTo('Android version')).toBeDisplayed();
  });
});
