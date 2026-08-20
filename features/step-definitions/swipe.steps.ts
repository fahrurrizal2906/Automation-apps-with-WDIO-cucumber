import { Given, When, Then } from '@wdio/cucumber-framework';
import SwipePage from '../page/swipe.page.js';
import swipePage from '../page/swipe.page.js';

Given('I am on the swipe page', async () => {
  await SwipePage.pageswipe();
});

When('I swipe left on the screen', async () => {
  await swipePage.swipeLeft();
});

When('I swipe right on the screen', async () => {
  await swipePage.swipeRight();
});

Then('hidden content should be visible', async () => {
 await $('android=new UiScrollable(new UiSelector().scrollable(true))' +
       '.scrollIntoView(new UiSelector().description("You Found me!!!"))');
});
