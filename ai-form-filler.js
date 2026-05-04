import WebAutomation from './index.js';
import { formData } from './form-data.js';
import dotenv from 'dotenv';

dotenv.config();

class AIFormFiller extends WebAutomation {
  constructor(openaiApiKey = null) {
    super();
    this.openaiApiKey = openaiApiKey || process.env.OPENAI_API_KEY;
  }

  async getAIFieldValue(fieldName, fieldLabel, context = {}) {
    if (!this.openaiApiKey) {
      console.log(`⚠️  No OpenAI API key - skipping AI fill for: ${fieldName}`);
      return null;
    }

    try {
      const prompt = `You are filling out a real estate form. Generate a realistic value for this field:
      
Field Name: ${fieldName}
Field Label: ${fieldLabel}
Context: ${JSON.stringify(context, null, 2)}

Provide ONLY the value to fill in, nothing else. Be realistic and appropriate for a real estate transaction.`;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.openaiApiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            { role: 'system', content: 'You are a helpful assistant that fills real estate forms accurately.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          max_tokens: 150
        })
      });

      const data = await response.json();
      const value = data.choices[0].message.content.trim();
      console.log(`🤖 AI generated for ${fieldName}: ${value}`);
      return value;
    } catch (error) {
      console.error(`❌ AI fill error for ${fieldName}:`, error.message);
      return null;
    }
  }

  async smartFillField(selector, value, fieldName = '') {
    try {
      if (value && value.toLowerCase().includes('get this') && this.openaiApiKey) {
        console.log(`🤖 Using AI to fill: ${fieldName || selector}`);
        const aiValue = await this.getAIFieldValue(fieldName, selector, formData);
        if (aiValue) {
          await this.page.fill(selector, aiValue);
          return;
        }
      }
      
      if (value) {
        await this.page.fill(selector, value);
        console.log(`✓ Filled ${fieldName || selector}: ${value}`);
      }
    } catch (error) {
      console.log(`⚠️  Could not fill ${fieldName || selector}: ${error.message}`);
    }
  }

  async getFieldContext(selector) {
    try {
      const label = await this.page.locator(`label[for="${selector.replace(/[#\[\]]/g, '')}"]`).textContent();
      return label || '';
    } catch {
      return '';
    }
  }
}

async function runSmartAutomation() {
  const filler = new AIFormFiller();
  
  try {
    console.log('🚀 Starting AI-Enhanced Florida Realtors Form Automation\n');
    
    await filler.initialize();
    
    console.log('Step 1: Logging in...');
    await filler.navigateTo('https://forms.floridarealtors.org/index/signin');
    await filler.page.fill('#user_id', process.env.FL_USERNAME || '276533162');
    await filler.page.fill('#pass', process.env.FL_PASSWORD || '!Moxie123');
    await filler.page.click('button[type="submit"]');
    await filler.page.waitForLoadState('networkidle');
    console.log('✓ Logged in successfully\n');
    
    console.log('Step 2: Starting new transaction...');
    await filler.page.waitForSelector('text=Start a New Transaction', { timeout: 10000 });
    await filler.page.click('text=Start a New Transaction');
    await filler.page.waitForLoadState('networkidle');
    
    console.log('Step 3: Entering transaction details...');
    await filler.page.fill('#transactionStreetAddress', formData.transaction.streetAddress);
    
    if (formData.transaction.sameAsAddress) {
      await filler.page.check('#same-as-address');
    }
    
    await filler.page.fill('#input_search', formData.transaction.searchTerm);
    await filler.page.waitForTimeout(1000);
    
    console.log('Step 4: Selecting form...');
    await filler.page.check(`input[name="aForms[]"][value="${formData.transaction.formId}"]`);
    await filler.page.click('button:has-text("Continue")');
    await filler.page.waitForLoadState('networkidle');
    console.log('✓ Form loaded\n');
    
    console.log('Step 5: Filling form fields...');
    
    await filler.smartFillField(
      'input[name="Global_Info-Seller-Entity-Name_132"]',
      formData.seller.entityName,
      'Seller Entity Name'
    );
    
    await filler.smartFillField(
      'input[name="Global_Info-Buyer-Entity-Name_133"]',
      formData.buyer.entityName,
      'Buyer Entity Name'
    );
    
    await filler.smartFillField(
      'input[name="Global_Info-Property-Location-County-Parcel_136"]',
      formData.property.countyParcel,
      'County Parcel Number'
    );
    
    await filler.smartFillField(
      'textarea[name="Global_Info-Property-Legal-Description-Full_137"]',
      formData.property.legalDescriptionFull,
      'Legal Description'
    );
    
    console.log('\nStep 6: Saving form...');
    await filler.page.click('span.form-toolbar-icon-html5:has-text("save")');
    await filler.page.waitForTimeout(2000);
    
    console.log('Step 7: Taking screenshot...');
    await filler.screenshot('florida-realtors-ai-filled.png');
    
    console.log('\n✅ Automation completed successfully!');
    console.log('📸 Screenshot saved: florida-realtors-ai-filled.png');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    await filler.screenshot('florida-realtors-ai-error.png');
  } finally {
    await filler.close();
  }
}

runSmartAutomation();

export default AIFormFiller;
