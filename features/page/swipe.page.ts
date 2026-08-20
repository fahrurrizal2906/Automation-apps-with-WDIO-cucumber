class SwipePage {
    
  get menuSwipe() { return $('//android.widget.TextView[@text="Swipe"]'); }
  get swipe() { return $('//android.widget.ScrollView[@content-desc="Swipe-screen"]/android.view.ViewGroup/android.view.ViewGroup'); }
   get swipeContainer() {
    return $('~Swipe-screen');
  }
   async pageswipe() {
    await this.menuSwipe.waitForDisplayed({ timeout: 5000 });
    await this.menuSwipe.click();
  }

  async swipeLeft() {
    const card = $('android.view.ViewGroup');

  await card.waitForDisplayed({ timeout: 5000 });

  const location = await card.getLocation();
  const size = await card.getSize();

  await driver.performActions([{
    type: 'pointer',
    id: 'finger1',
    parameters: { pointerType: 'touch' },
    actions: [
      {
        type: 'pointerMove',
        duration: 100,
        x: location.x + size.width * 0.8,
        y: location.y + size.height / 2
      },
      { type: 'pointerDown', button: 0 },
      { type: 'pause', duration: 800 },
      {
        type: 'pointerMove',
        duration: 1000,
        x: location.x + size.width * 0.2,
        y: location.y + size.height / 2
      },
      { type: 'pointerUp', button: 0 }
    ]
    }]);
    await driver.releaseActions();
  }

  async swipeRight() {
   const card = $('android.view.ViewGroup');

  await card.waitForDisplayed({ timeout: 5000 });

  const location = await card.getLocation();
  const size = await card.getSize();

  await driver.performActions([{
    type: 'pointer',
    id: 'finger1',
    parameters: { pointerType: 'touch' },
    actions: [
      {
        type: 'pointerMove',
        duration: 100,
        x: location.x + size.width * 0.2,
        y: location.y + size.height / 2
      },
      { type: 'pointerDown', button: 0 },
      { type: 'pause', duration: 800 },
      {
        type: 'pointerMove',
        duration: 1000,
        x: location.x + size.width * 0.8,
        y: location.y + size.height / 2
      },
      { type: 'pointerUp', button: 0 }
    ]
    }]);
    await driver.releaseActions();
  }

async swipeUp() {
    const el = this.swipeContainer;
    await el.waitForDisplayed({ timeout: 5000 });

    const location = await el.getLocation();
    const size = await el.getSize();

    await driver.performActions([{
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        {
          type: 'pointerMove',
          duration: 0,
          x: location.x + size.width / 2,
          y: location.y + size.height * 0.75
        },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 800 },
        {
          type: 'pointerMove',
          duration: 1000,
          x: location.x + size.width / 2,
          y: location.y + size.height * 0.25
        },
        { type: 'pointerUp', button: 0 }
      ]
    }]);

    await driver.releaseActions();
  }

  async swipeDown() {
    const el = this.swipeContainer;
    await el.waitForDisplayed({ timeout: 5000 });

    const location = await el.getLocation();
    const size = await el.getSize();

    await driver.performActions([{
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        {
          type: 'pointerMove',
          duration: 0,
          x: location.x + size.width / 2,
          y: location.y + size.height * 0.25
        },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 800 },
        {
          type: 'pointerMove',
          duration: 1000,
          x: location.x + size.width / 2,
          y: location.y + size.height * 0.75
        },
        { type: 'pointerUp', button: 0 }
      ]
    }]);

    await driver.releaseActions();
  }
}
export default new SwipePage();