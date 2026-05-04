import AIFormFiller from './ai-form-filler.js';
import PalmBeachPropertyScraper from './palm-beach-scraper.js';
import { createTransaction } from './transaction-input.js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.florida' });

class CompleteRealEstateWorkflow {
  constructor() {
    this.formFiller = null;
    this.scraper = null;
    this.transactionData = null;
    this.propertyData = null;
  }

  async initialize(userInput) {
    console.log('🚀 Initializing Complete Real Estate Transaction Workflow\n');
    
    this.transactionData = createTransaction(userInput);
    
    this.formFiller = new AIFormFiller();
    this.scraper = new PalmBeachPropertyScraper();
    
    await this.formFiller.initialize();
    await this.scraper.initialize();
  }

  async scrapePropertyData() {
    console.log('\n📍 Step 1: Scraping Palm Beach County Property Appraiser...\n');
    
    const fullAddress = `${this.transactionData.property.address}, ${this.transactionData.property.city}, ${this.transactionData.property.state} ${this.transactionData.property.zip}`;
    
    this.propertyData = await this.scraper.searchByAddress(fullAddress);
    
    if (this.propertyData) {
      console.log('\n✅ Property Data Retrieved:');
      console.log(`   Parcel Number: ${this.propertyData.parcelNumber}`);
      console.log(`   Legal Description: ${this.propertyData.legalDescription}`);
      console.log(`   Owner: ${this.propertyData.ownerName}`);
      console.log(`   Owner Address: ${this.propertyData.ownerAddress}`);
      
      await this.scraper.screenshot('property-appraiser-data.png');
    } else {
      console.log('⚠️  Could not retrieve property data from Palm Beach County');
    }
    
    await this.scraper.close();
    
    return this.propertyData;
  }

  async fillFloridaRealtorsForm() {
    console.log('\n📝 Step 2: Filling Florida Realtors Form...\n');
    
    try {
      console.log('Logging in to Florida Realtors...');
      await this.formFiller.navigateTo('https://forms.floridarealtors.org/index/signin');
      await this.formFiller.page.fill('#user_id', process.env.FL_USERNAME);
      await this.formFiller.page.fill('#pass', process.env.FL_PASSWORD);
      await this.formFiller.page.click('button[type="submit"]');
      await this.formFiller.page.waitForLoadState('networkidle');
      console.log('✓ Logged in\n');
      
      console.log('Starting new transaction...');
      await this.formFiller.page.waitForSelector('text=Start a New Transaction', { timeout: 10000 });
      await this.formFiller.page.click('text=Start a New Transaction');
      await this.formFiller.page.waitForLoadState('networkidle');
      
      console.log('Entering transaction details...');
      await this.formFiller.page.fill('#transactionStreetAddress', this.transactionData.property.address);
      await this.formFiller.page.check('#same-as-address');
      await this.formFiller.page.fill('#input_search', 'as is');
      await this.formFiller.page.waitForTimeout(1000);
      
      console.log('Selecting form #61769...');
      await this.formFiller.page.check('input[name="aForms[]"][value="61769"]');
      await this.formFiller.page.click('button:has-text("Continue")');
      await this.formFiller.page.waitForLoadState('networkidle');
      console.log('✓ Form loaded\n');
      
      console.log('Filling form fields with transaction data...');
      
      await this.fillBuyerInfo();
      await this.fillSellerInfo();
      await this.fillPropertyInfo();
      await this.fillFinancialTerms();
      await this.fillAgentInfo();
      await this.fillDates();
      
      console.log('\n💾 Saving form...');
      await this.formFiller.page.click('span.form-toolbar-icon-html5:has-text("save")');
      await this.formFiller.page.waitForTimeout(3000);
      
      await this.formFiller.screenshot('florida-realtors-completed.png');
      console.log('✅ Form filled and saved successfully!');
      
    } catch (error) {
      console.error('❌ Error filling form:', error.message);
      await this.formFiller.screenshot('florida-realtors-error.png');
      throw error;
    }
  }

  async fillBuyerInfo() {
    const buyer = this.transactionData.buyer;
    
    await this.safeFill('input[name*="Buyer"][name*="First"]', buyer.firstName);
    await this.safeFill('input[name*="Buyer"][name*="Last"]', buyer.lastName);
    await this.safeFill('input[name*="Buyer"][name*="Entity"]', `${buyer.firstName} ${buyer.lastName}`);
    await this.safeFill('input[name*="Buyer"][name*="Street-Number"]', buyer.address.split(' ')[0]);
    await this.safeFill('input[name*="Buyer"][name*="Street-Name"]', buyer.address.split(' ').slice(1).join(' '));
    await this.safeFill('input[name*="Buyer"][name*="City"]', buyer.city);
    await this.safeFill('input[name*="Buyer"][name*="Zip"]', buyer.zip);
    await this.safeFill('input[name*="Buyer"][name*="Email"]', buyer.email);
    await this.safeFill('input[name*="Buyer"][name*="Phone"]', buyer.phone);
  }

  async fillSellerInfo() {
    const seller = this.propertyData?.ownerName ? {
      firstName: this.propertyData.ownerName.split(' ')[0],
      lastName: this.propertyData.ownerName.split(' ').slice(1).join(' '),
      address: this.propertyData.ownerAddress,
      ...this.transactionData.seller
    } : this.transactionData.seller;
    
    await this.safeFill('input[name*="Seller"][name*="First"]', seller.firstName);
    await this.safeFill('input[name*="Seller"][name*="Last"]', seller.lastName);
    await this.safeFill('input[name*="Seller"][name*="Entity"]', `${seller.firstName} ${seller.lastName}`);
    await this.safeFill('input[name*="Seller"][name*="Street"]', seller.address);
    await this.safeFill('input[name*="Seller"][name*="City"]', seller.city);
    await this.safeFill('input[name*="Seller"][name*="Zip"]', seller.zip);
  }

  async fillPropertyInfo() {
    const prop = this.transactionData.property;
    
    await this.safeFill('input[name*="Property"][name*="Street-Number"]', prop.address.split(' ')[0]);
    await this.safeFill('input[name*="Property"][name*="Street-Name"]', prop.address.split(' ').slice(1).join(' '));
    await this.safeFill('input[name*="Property"][name*="City"]', prop.city);
    await this.safeFill('input[name*="Property"][name*="Zip"]', prop.zip);
    
    if (this.propertyData) {
      await this.safeFill('input[name*="County-Parcel"]', this.propertyData.parcelNumber);
      await this.safeFill('textarea[name*="Legal-Description"]', this.propertyData.legalDescription);
    }
  }

  async fillFinancialTerms() {
    const terms = this.transactionData.financialTerms;
    
    await this.safeFill('input[name*="Purchase-Price"]', terms.purchasePrice.toString());
    await this.safeFill('input[name*="Deposit"]', terms.depositAmount.toString());
    
    if (terms.financingType === 'cash') {
      await this.safeCheck('input[name*="Cash"][type="checkbox"]');
    } else {
      await this.safeCheck('input[name*="Financing"][type="checkbox"]');
      await this.safeFill('input[name*="Loan-Amount"]', terms.financingAmount.toString());
    }
  }

  async fillAgentInfo() {
    const buyerAgent = this.transactionData.buyerAgent;
    const sellerAgent = this.transactionData.sellerAgent;
    
    await this.safeFill('input[name*="Buyer"][name*="Agent"][name*="Name"]', buyerAgent.name);
    await this.safeFill('input[name*="Buyer"][name*="Broker"]', buyerAgent.brokerageName);
    await this.safeFill('input[name*="Buyer"][name*="License"]', buyerAgent.licenseNumber);
    
    await this.safeFill('input[name*="Seller"][name*="Agent"][name*="Name"]', sellerAgent.name);
    await this.safeFill('input[name*="Seller"][name*="Broker"]', sellerAgent.brokerageName);
    await this.safeFill('input[name*="Seller"][name*="License"]', sellerAgent.licenseNumber);
  }

  async fillDates() {
    const terms = this.transactionData.financialTerms;
    
    if (terms.closingDate) {
      const closingDate = new Date(terms.closingDate);
      await this.safeFill('input[name*="Closing"][name*="Month"]', (closingDate.getMonth() + 1).toString());
      await this.safeFill('input[name*="Closing"][name*="Day"]', closingDate.getDate().toString());
      await this.safeFill('input[name*="Closing"][name*="Year"]', closingDate.getFullYear().toString());
    }
    
    await this.safeFill('input[name*="Inspection"][name*="Period"]', terms.inspectionPeriodDays.toString());
  }

  async safeFill(selector, value) {
    if (!value) return;
    try {
      const element = await this.formFiller.page.locator(selector).first();
      if (await element.count() > 0) {
        await element.fill(value.toString());
        console.log(`   ✓ ${selector}: ${value}`);
      }
    } catch (error) {
      console.log(`   ⚠️  Could not fill ${selector}`);
    }
  }

  async safeCheck(selector) {
    try {
      const element = await this.formFiller.page.locator(selector).first();
      if (await element.count() > 0) {
        await element.check();
        console.log(`   ✓ Checked ${selector}`);
      }
    } catch (error) {
      console.log(`   ⚠️  Could not check ${selector}`);
    }
  }

  async run(userInput) {
    try {
      await this.initialize(userInput);
      
      await this.scrapePropertyData();
      
      await this.fillFloridaRealtorsForm();
      
      console.log('\n🎉 Complete workflow finished successfully!');
      console.log('\n📸 Screenshots saved:');
      console.log('   - property-appraiser-data.png');
      console.log('   - florida-realtors-completed.png');
      
    } catch (error) {
      console.error('\n❌ Workflow error:', error.message);
    } finally {
      await this.cleanup();
    }
  }

  async cleanup() {
    if (this.formFiller) await this.formFiller.close();
    if (this.scraper) await this.scraper.close();
  }
}

export default CompleteRealEstateWorkflow;
