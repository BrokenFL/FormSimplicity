import { chromium } from '@playwright/test';

class PalmBeachPropertyScraper {
  constructor() {
    this.browser = null;
    this.page = null;
    this.baseUrl = 'https://www.pbcgov.org/papa/';
  }

  async initialize() {
    this.browser = await chromium.launch({
      headless: process.env.HEADLESS === 'true',
      slowMo: 100
    });
    const context = await this.browser.newContext();
    this.page = await context.newPage();
  }

  async searchByAddress(address) {
    console.log(`🔍 Searching Palm Beach County Property Appraiser for: ${address}`);
    
    try {
      await this.page.goto(this.baseUrl);
      await this.page.waitForLoadState('networkidle');
      
      const searchInput = await this.page.locator('input[name="search"], input[placeholder*="Address"], #searchBox').first();
      await searchInput.fill(address);
      
      await this.page.keyboard.press('Enter');
      await this.page.waitForLoadState('networkidle');
      await this.page.waitForTimeout(2000);
      
      const hasResults = await this.page.locator('table, .search-results, .property-card').count() > 0;
      
      if (!hasResults) {
        console.log('⚠️  No results found, trying alternative search...');
        return await this.alternativeSearch(address);
      }
      
      const firstResult = await this.page.locator('a:has-text("Details"), a:has-text("View"), tr:first-child a').first();
      if (firstResult) {
        await firstResult.click();
        await this.page.waitForLoadState('networkidle');
      }
      
      return await this.extractPropertyData();
      
    } catch (error) {
      console.error('❌ Error searching property:', error.message);
      return null;
    }
  }

  async alternativeSearch(address) {
    try {
      await this.page.goto('https://www.pbcgov.org/papa/Asps/PropertySearch/PropertySearch.aspx');
      await this.page.waitForLoadState('networkidle');
      
      await this.page.fill('#txtStreetAddress', address);
      await this.page.click('#btnSearch');
      await this.page.waitForLoadState('networkidle');
      
      return await this.extractPropertyData();
    } catch (error) {
      console.error('❌ Alternative search failed:', error.message);
      return null;
    }
  }

  async extractPropertyData() {
    console.log('📄 Extracting property data...');
    
    const propertyData = {
      parcelNumber: '',
      legalDescription: '',
      ownerName: '',
      ownerAddress: '',
      ownerCity: '',
      ownerState: '',
      ownerZip: '',
      propertyAddress: '',
      propertyCity: '',
      propertyZip: '',
      yearBuilt: '',
      squareFeet: '',
      lotSize: '',
      bedrooms: '',
      bathrooms: '',
      propertyType: '',
      zoningCode: ''
    };

    try {
      propertyData.parcelNumber = await this.extractField([
        'text=Parcel Number',
        'text=Parcel ID',
        'text=PCN',
        'label:has-text("Parcel")'
      ]);

      propertyData.legalDescription = await this.extractField([
        'text=Legal Description',
        'label:has-text("Legal")',
        '.legal-description'
      ]);

      propertyData.ownerName = await this.extractField([
        'text=Owner Name',
        'text=Owner',
        'label:has-text("Owner")',
        '.owner-name'
      ]);

      propertyData.ownerAddress = await this.extractField([
        'text=Mailing Address',
        'text=Owner Address',
        'label:has-text("Mailing")'
      ]);

      propertyData.propertyAddress = await this.extractField([
        'text=Property Address',
        'text=Site Address',
        'text=Physical Address'
      ]);

      propertyData.yearBuilt = await this.extractField([
        'text=Year Built',
        'label:has-text("Year Built")'
      ]);

      propertyData.squareFeet = await this.extractField([
        'text=Square Feet',
        'text=Living Area',
        'text=Total Area'
      ]);

      propertyData.lotSize = await this.extractField([
        'text=Lot Size',
        'text=Land Area'
      ]);

      console.log('✅ Property data extracted successfully!');
      return propertyData;
      
    } catch (error) {
      console.error('❌ Error extracting property data:', error.message);
      return propertyData;
    }
  }

  async extractField(selectors) {
    for (const selector of selectors) {
      try {
        const element = await this.page.locator(selector).first();
        if (await element.count() > 0) {
          const parent = element.locator('xpath=ancestor::tr | ancestor::div[@class*="row"] | ancestor::dl');
          const value = await parent.locator('td:last-child, dd, .value, span:last-child').first().textContent();
          if (value && value.trim()) {
            return value.trim();
          }
        }
      } catch (e) {
        continue;
      }
    }
    return '';
  }

  async screenshot(filename = 'palm-beach-property.png') {
    await this.page.screenshot({ path: filename, fullPage: true });
    console.log(`📸 Screenshot saved: ${filename}`);
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

export default PalmBeachPropertyScraper;

async function testScraper() {
  const scraper = new PalmBeachPropertyScraper();
  
  try {
    await scraper.initialize();
    
    const testAddress = "123 Main Street, Palm Beach, FL";
    const propertyData = await scraper.searchByAddress(testAddress);
    
    console.log('\n📊 Property Data:');
    console.log(JSON.stringify(propertyData, null, 2));
    
    await scraper.screenshot('palm-beach-test.png');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await scraper.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  testScraper();
}
