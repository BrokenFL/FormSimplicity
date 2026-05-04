import { chromium } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

class WebAutomation {
  constructor() {
    this.browser = null;
    this.page = null;
  }

  async initialize() {
    this.browser = await chromium.launch({
      headless: process.env.HEADLESS === 'true',
      slowMo: 100
    });
    const context = await this.browser.newContext();
    this.page = await context.newPage();
  }

  async login(username, password) {
    console.log('Navigating to login page...');
    await this.page.goto(process.env.LOGIN_URL);
    
    console.log('Filling login credentials...');
    await this.page.fill('input[name="username"], input[type="email"], #username', username);
    await this.page.fill('input[name="password"], input[type="password"], #password', password);
    
    console.log('Submitting login form...');
    await this.page.click('button[type="submit"], input[type="submit"], button:has-text("Login")');
    
    await this.page.waitForLoadState('networkidle');
    console.log('Login successful!');
  }

  async fillForm(formData) {
    console.log('Filling form with provided data...');
    
    for (const [selector, value] of Object.entries(formData)) {
      try {
        const element = await this.page.locator(selector).first();
        const tagName = await element.evaluate(el => el.tagName.toLowerCase());
        const type = await element.evaluate(el => el.type);

        if (tagName === 'select') {
          await element.selectOption(value);
        } else if (type === 'checkbox' || type === 'radio') {
          if (value) await element.check();
          else await element.uncheck();
        } else {
          await element.fill(value);
        }
        
        console.log(`✓ Filled ${selector}`);
      } catch (error) {
        console.log(`✗ Could not fill ${selector}: ${error.message}`);
      }
    }
  }

  async clickButton(selector) {
    console.log(`Clicking button: ${selector}`);
    await this.page.click(selector);
    await this.page.waitForLoadState('networkidle');
  }

  async navigateTo(url) {
    console.log(`Navigating to: ${url}`);
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  async screenshot(filename = 'screenshot.png') {
    await this.page.screenshot({ path: filename, fullPage: true });
    console.log(`Screenshot saved: ${filename}`);
  }

  async waitForSelector(selector, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  async getText(selector) {
    return await this.page.locator(selector).textContent();
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      console.log('Browser closed.');
    }
  }
}

async function main() {
  const automation = new WebAutomation();
  
  try {
    await automation.initialize();
    
    await automation.login(
      process.env.USERNAME,
      process.env.PASSWORD
    );
    
    await automation.screenshot('after-login.png');
    
    console.log('\nAutomation completed successfully!');
    
  } catch (error) {
    console.error('Error during automation:', error);
    await automation.screenshot('error-screenshot.png');
  } finally {
    await automation.close();
  }
}

main();

export default WebAutomation;
