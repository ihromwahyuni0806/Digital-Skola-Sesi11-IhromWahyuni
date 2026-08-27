const {By, Until, until}   = require("selenium-webdriver");
const LOGIN_LOCATORS = require("../locators/login.locate");
const assert = require("assert");
const { Message } = require("selenium-webdriver/bidi/scriptTypes");

class LoginPage {
    constructor(driver) {
        this.driver = driver;
    }

    async openBrowser() {
        await this.driver.get(LOGIN_LOCATORS.url);
        await this.driver.wait(async () => {
            const url = await this.driver.getCurrentUrl();
            return url === LOGIN_LOCATORS.url;
        }, 5000).catch(() => {});
    }

    async inputUsername(username) {
        const input = await this.driver.findElement(LOGIN_LOCATORS.selectors.usernameInput);
        await input.sendKeys(username);
    }


    async inputPassword(password) {
        const input = await this.driver.findElement(LOGIN_LOCATORS.selectors.passwordInput);
        await input.sendKeys(password);
    }

    async clickLoginButton() {
        const button = await this.driver.findElement(LOGIN_LOCATORS.selectors.loginButton);
        await button.click();
    }

    async assertLoginSuccess() {
        await this.driver.wait(until.elementLocated(LOGIN_LOCATORS.selectors.title), 5000);

        const title = await this.driver
        .findElement(LOGIN_LOCATORS.selectors.title)
        .getText();

        assert.strictEqual(title, "Products");
    }

    async assertLoginFailed(){
         await this.driver.wait(until.elementLocated(LOGIN_LOCATORS.selectors.loginErrorMessage), 5000);
        
         const messageError = await this.driver
        .findElement(LOGIN_LOCATORS.selectors.loginErrorMessage)
        .getText();

        assert.strictEqual(messageError, "Epic sadface: Sorry, this user has been locked out.");
    }

    async assertLoginWrongPasswordAndInvalidUsername(){
         await this.driver.wait(until.elementLocated(LOGIN_LOCATORS.selectors.loginErrorMessage), 5000);
        
         const messageError = await this.driver
        .findElement(LOGIN_LOCATORS.selectors.loginErrorMessage)
        .getText();

        assert.strictEqual(messageError, "Epic sadface: Username and password do not match any user in this service");
    }
    
}

module.exports = LoginPage;