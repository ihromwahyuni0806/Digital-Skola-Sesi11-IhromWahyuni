const {By}  = require("selenium-webdriver");

const LOGIN_LOCATORS = {
    url: "https://www.saucedemo.com",
    passwordSauce:"secret_sauce",

    selectors: {
        usernameInput: By.id("user-name"),
        passwordInput: By.id("password"),
        loginButton: By.id("login-button"),
        shoppingCart: By.xpath("//*[@data-test='shopping-cart-link']"),
        title: By.className('title'),
        loginErrorMessage: By.xpath('//h3[@data-test="error"]'),
    },
};

module.exports = LOGIN_LOCATORS;
