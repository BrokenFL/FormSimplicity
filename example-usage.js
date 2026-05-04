import WebAutomation from './index.js';
import { config } from './config.example.js';

async function exampleWorkflow() {
  const automation = new WebAutomation();
  
  try {
    await automation.initialize();
    
    await automation.login(
      process.env.USERNAME,
      process.env.PASSWORD
    );
    
    await automation.navigateTo(config.urls.newTransaction);
    
    await automation.fillForm(config.formData);
    
    await automation.clickButton(config.selectors.submitButton);
    
    await automation.waitForSelector('.success-message', 10000);
    const successText = await automation.getText('.success-message');
    console.log('Success message:', successText);
    
    await automation.screenshot('transaction-complete.png');
    
  } catch (error) {
    console.error('Error:', error);
    await automation.screenshot('error.png');
  } finally {
    await automation.close();
  }
}

exampleWorkflow();
