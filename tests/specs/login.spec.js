const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const loginPage = require("../pages/login.page");
const commonPage = require("../pages/common.page");
const visualRegression = require("../../utilities/visualRegression.helper");
const LOGIN_LOCATORS = require("../locators/login.locate");

describe("Saucedemo Login", function () {
  let driver;
  let login;
  let common;
  let visualHelper;

  beforeEach(async () => {
    // driver = new Builder().forBrowser("chrome").build();
    // login = new loginPage(driver);
    // common = new commonPage(driver);
    // visualHelper = new visualRegression();

    const options = new chrome.Options();

    // Headless Chrome
    options.addArguments("--headless=new");
    // Window size
    options.addArguments("--window-size=1920,1080");

    driver = await new Builder()
        .forBrowser("chrome")
        .setChromeOptions(options)
        .build();

    login = new loginPage(driver);
    common = new commonPage(driver);
    visualHelper = new visualRegression();

    await login.openBrowser();
  });

  afterEach(async () => {
    await driver.quit();
  });

  it("[Regression][Login]Should Login on Saucedemo with Standard User", async function () {
    await login.inputUsername("standard_user");
    await login.inputPassword(LOGIN_LOCATORS.passwordSauce);
    await login.clickLoginButton();
    await login.assertLoginSuccess();

    // Take full screenshot
    await common.fullScreenshot("login_standard_user");

    // implement Visual Regression
    await visualHelper.compareScreenshot(visualHelper, "login_standard_user.png");

  });

  it("[Smoke][Login] Should Login on Saucedemo with Performance Glitch User", async function () {
    await login.inputUsername("performance_glitch_user");
    await login.inputPassword(LOGIN_LOCATORS.passwordSauce);
    await login.clickLoginButton();
    await login.assertLoginSuccess();

    // Take element screenshot
    await common.elementScreenshot(
      By.css(".inventory_list"),
      "login_performance_glitch_user",
    );

    // implement Visual Regression
    await visualHelper.compareScreenshot(visualHelper, "login_performance_glitch_user.png");


  });

  it("[Smoke][Login] Should Login on Saucedemo with Visual User", async function () {
    await login.inputUsername("visual_user");
    await login.inputPassword(LOGIN_LOCATORS.passwordSauce);
    await login.clickLoginButton();
    await login.assertLoginSuccess();

    // Take full screenshot
    await common.fullScreenshot("login_visual_user");

    await visualHelper.compareScreenshot(visualHelper, "login_visual_user.png");

  });

  it("[Smoke][Login] Should Login on Saucedemo with Locked_out_user", async function () {
    await login.inputUsername("locked_out_user");
    await login.inputPassword(LOGIN_LOCATORS.passwordSauce);
    await login.clickLoginButton();
    await login.assertLoginFailed();

    await common.fullScreenshot("login_locked_out_user");

    await visualHelper.compareScreenshot(visualHelper, "login_locked_out_user.png");

  });

  it("[Smoke][Login] Should Login on Saucedemo with invalid username", async function () {
    await login.inputUsername("invalid_user");
    await login.inputPassword(LOGIN_LOCATORS.passwordSauce);
    await login.clickLoginButton();
    await login.assertLoginWrongPasswordAndInvalidUsername();

    await common.fullScreenshot("login_invalid_username");

    await visualHelper.compareScreenshot(visualHelper, "login_invalid_username.png");

  });

  it("[Smoke][Login] Should Login on Saucedemo with wrong password", async function () {
    await login.inputUsername("standard_user");
    await login.inputPassword("wrong_password");
    await login.clickLoginButton();
    await login.assertLoginWrongPasswordAndInvalidUsername();

    await common.fullScreenshot("login_wrong_password");

    await visualHelper.compareScreenshot(visualHelper, "login_wrong_password.png");

  });

});


