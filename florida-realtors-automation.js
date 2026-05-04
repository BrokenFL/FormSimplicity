import WebAutomation from './index.js';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

async function runFloridaRealtorsWorkflow() {
  const automation = new WebAutomation();
  
  try {
    console.log('Starting Florida Realtors form automation...\n');
    
    await automation.initialize();
    
    console.log('Step 1: Navigating to login page...');
    await automation.navigateTo('https://forms.floridarealtors.org/index/signin');
    
    console.log('Step 2: Logging in...');
    await automation.page.fill('#user_id', process.env.USERNAME);
    await automation.page.fill('#user_password', process.env.PASSWORD);
    await automation.page.click('button[type="submit"]');
    await automation.page.waitForLoadState('networkidle');
    
    console.log('Step 3: Waiting for dashboard...');
    await automation.page.waitForSelector('text=Start a New Transaction', { timeout: 10000 });
    
    console.log('Step 4: Starting new transaction...');
    await automation.page.click('text=Start a New Transaction');
    await automation.page.waitForLoadState('networkidle');
    
    console.log('Step 5: Selecting form type...');
    await automation.page.waitForSelector('select[name="form_id"]', { timeout: 10000 });
    await automation.page.selectOption('select[name="form_id"]', '61769');
    
    console.log('Step 6: Clicking continue...');
    await automation.page.click('button:has-text("Continue")');
    await automation.page.waitForLoadState('networkidle');
    
    console.log('Step 7: Filling out form fields...');
    
    await automation.page.fill('input[name="Global_Info-Property-Address-Street-Number_1"]', '123');
    await automation.page.fill('input[name="Global_Info-Property-Address-Street-Name_2"]', 'Main Street');
    await automation.page.fill('input[name="Global_Info-Property-Address-City_4"]', 'Miami');
    await automation.page.fill('input[name="Global_Info-Property-Address-Zip_6"]', '33101');
    
    await automation.page.fill('input[name="Global_Info-Buyer-1-Name-First_7"]', 'John');
    await automation.page.fill('input[name="Global_Info-Buyer-1-Name-Last_9"]', 'Doe');
    await automation.page.fill('input[name="Global_Info-Buyer-1-Address-Street-Number_10"]', '456');
    await automation.page.fill('input[name="Global_Info-Buyer-1-Address-Street-Name_11"]', 'Oak Avenue');
    await automation.page.fill('input[name="Global_Info-Buyer-1-Address-City_13"]', 'Tampa');
    await automation.page.fill('input[name="Global_Info-Buyer-1-Address-Zip_15"]', '33602');
    
    await automation.page.fill('input[name="Global_Info-Seller-1-Name-First_16"]', 'Jane');
    await automation.page.fill('input[name="Global_Info-Seller-1-Name-Last_18"]', 'Smith');
    await automation.page.fill('input[name="Global_Info-Seller-1-Address-Street-Number_19"]', '789');
    await automation.page.fill('input[name="Global_Info-Seller-1-Address-Street-Name_20"]', 'Pine Road');
    await automation.page.fill('input[name="Global_Info-Seller-1-Address-City_22"]', 'Orlando');
    await automation.page.fill('input[name="Global_Info-Seller-1-Address-Zip_24"]', '32801');
    
    await automation.page.fill('input[name="Global_Info-Purchase-Price_25"]', '350000');
    
    await automation.page.fill('input[name="Global_Info-Closing-Date-Month_31"]', '12');
    await automation.page.fill('input[name="Global_Info-Closing-Date-Day_32"]', '15');
    await automation.page.fill('input[name="Global_Info-Closing-Date-Year_33"]', '2026');
    
    await automation.page.fill('textarea[name="Global_Info-Property-Legal-Description-Full_137"]', 'Legal description here');
    
    console.log('Step 8: Saving form...');
    await automation.page.click('.form-toolbar-icon-html5:has-text("save")');
    await automation.page.waitForTimeout(2000);
    
    console.log('Step 9: Taking screenshot...');
    await automation.screenshot('florida-realtors-completed.png');
    
    console.log('\n✅ Automation completed successfully!');
    console.log('Screenshot saved as: florida-realtors-completed.png');
    
  } catch (error) {
    console.error('\n❌ Error during automation:', error.message);
    await automation.screenshot('florida-realtors-error.png');
    console.log('Error screenshot saved as: florida-realtors-error.png');
  } finally {
    await automation.close();
  }
}

runFloridaRealtorsWorkflow();
