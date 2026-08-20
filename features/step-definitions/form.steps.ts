import { Given, When, Then } from '@wdio/cucumber-framework';
import FormPage from '../page/form.page.js';



Given('I am on the form page', async () => {
  await FormPage.menuformClick();
});

When('I input text input field {string}', async (inputfield) => {
  await FormPage.form(inputfield);
});

When('I toggle a switch', async () => {
  await FormPage.toggleswitch.click();
});

When(
  'I select {string} from dropdown',
  async (option: string) => {
    await FormPage.selectDropdownOption(option);
  }
);

When('I click button active', async () => {
  await $('android=new UiScrollable(new UiSelector().scrollable(true))' +
       '.scrollIntoView(new UiSelector().description("button-Active"))');  
  await FormPage.buttonactive.click();
});

Then('I success Verify all form', async () => {
  await expect(FormPage.successactive).toBeDisplayed();
  await expect(FormPage.successactive).toHaveText('This button is active');
});


   



