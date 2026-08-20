class FormPage {
  get menuform() { return $('//android.widget.TextView[@text="Forms"]'); }
  get inputfield() { return $('//android.widget.EditText[@content-desc="text-input"]'); }
  get toggleswitch() { return $('//android.widget.Switch[@content-desc="switch"]'); }
  get dropdown() { return $('//android.widget.EditText[@resource-id="text_input"]'); }
  get buttonactive() { return $('//android.view.ViewGroup[@content-desc="button-Active"]'); }
  get successactive() {
    return $('//android.widget.TextView[@resource-id="android:id/message"]');
  }
  async menuformClick() {
    await this.menuform.click();
  }
  async form(inputfield: string) {
    await this.inputfield.setValue(inputfield);
    
  }
  async selectDropdownOption(option: string) {
  await this.dropdown.click();
  const optionEl = $(`android=new UiSelector().text("${option}")`);
  await optionEl.waitForDisplayed({ timeout: 5000 });
  await optionEl.click();
}
}

export default new FormPage();
