class LoginPage {
  get menulogin() { return $('android=new UiSelector().text("Login")'); }
  get inputEmail() { return $('//android.widget.EditText[@content-desc="input-email"]'); }
  get inputPassword() { return $('//android.widget.EditText[@content-desc="input-password"]'); }
  get btnLogin() { return $('//android.widget.TextView[@text="LOGIN"]'); }
  get successMessage() {
    return $('android=new UiSelector().resourceId("android:id/message")');
  }
  async menuloginClick() {
    await this.menulogin.click();
  }
  async login(email: string, password: string) {
    await this.inputEmail.setValue(email);
    await this.inputPassword.setValue(password);
   
  }
}

export default new LoginPage();



