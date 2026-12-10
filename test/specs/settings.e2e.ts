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

  it('opens Network & internet and shows the Airplane mode setting', async () => {
    await SettingsPage.scrollToAndClick('Network');
    await expect(SettingsPage.byText('Airplane mode')).toBeDisplayed();
  });

  it('opens the About screen and shows the Android version', async () => {
    await SettingsPage.scrollToAndClick('About');
    await expect(SettingsPage.scrollTo('Android version')).toBeDisplayed();
  });
});
