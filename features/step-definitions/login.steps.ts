import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../page/login.page.js';



Given('I am on the login page', async () => {
  await LoginPage.menuloginClick();
});

When('I enter valid email {string} and password {string}', async (email, password) => {
  await LoginPage.login(email, password);
});

When('I click the login button', async () => {
  await LoginPage.btnLogin.click();
});

Then('I success login', async () => {
  await expect(LoginPage.successMessage).toBeDisplayed();
  await expect(LoginPage.successMessage).toHaveText('You are logged in!');
});



