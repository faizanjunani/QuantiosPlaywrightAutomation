const loginLocators = require('../locators/login.locators');
const LoginLocators = require('../locators/login.locators');

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://qainterview.netlify.app/');
  }

  async login(username, password) {
    await this.page.fill(LoginLocators.usernameInput, username);
    await this.page.fill(LoginLocators.passwordInput, password);
    //await this.page.click(LoginLocators.loginButton);
    const loginButton = this.page.locator(LoginLocators.loginButton);
    await loginButton.waitFor({ state: 'visible', timeout: 5000 });
    await loginButton.click();

  }
  async loginSuccessful()
  {
   // const visibleText = this.page.locator(loginLocators.welcomeText);
   // await visibleText.waitFor({state: 'visible', timeout: 5000});
    await expect(page.locator(LoginLocators.welcomeText)).toBeVisible();
  }
}

module.exports = { LoginPage };
