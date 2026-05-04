# OpenUp Form Simplicity

**Complete Real Estate Transaction Automation System**

Automates the entire Florida real estate transaction workflow - from property data scraping to form completion.

## 🎯 What It Does

1. ✅ **Scrapes Palm Beach County Property Appraiser** for property data (parcel #, legal description, owner info)
2. ✅ **Fills Florida Realtors forms** automatically with transaction details
3. ✅ **Handles complete workflow** - login, data entry, saving, screenshots
4. ✅ **AI-powered smart fill** for complex fields (optional)

## ⚡ Features

- 🔐 Automated login & authentication
- � Property data scraping from Palm Beach County
- 📝 Intelligent form filling (text, select, checkbox, radio)
- 🤖 AI-powered field completion (optional)
- � Financial terms handling (cash/financing, deposits, closing dates)
- 👥 Multi-party support (buyer, seller, agents, escrow)
- 📸 Screenshot capture for verification
- 🎯 Flexible & customizable

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browser:**
   ```bash
   npm run install-browser
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your credentials:
   ```
   WEBSITE_URL=https://your-website.com
   LOGIN_URL=https://your-website.com/login
   USERNAME=your_username
   PASSWORD=your_password
   HEADLESS=false
   ```

4. **Configure your workflow:**
   ```bash
   cp config.example.js config.js
   ```
   
   Edit `config.js` with your form selectors and data.

## 🚀 Quick Start - Complete Transaction Automation

**The easiest way to automate a full real estate transaction:**

1. **Install:**
   ```bash
   npm install
   npm run install-browser
   ```

2. **Configure credentials** in `.env.florida`:
   ```bash
   FL_USERNAME=your_username
   FL_PASSWORD=your_password
   ```

3. **Edit transaction details** in `run-transaction.js`:
   ```javascript
   const exampleTransaction = {
     property: { address: "123 Ocean Drive", city: "Palm Beach", zip: "33480" },
     buyer: { firstName: "John", lastName: "Smith", ... },
     financialTerms: { purchasePrice: 850000, closingDate: "2026-07-30", ... }
   };
   ```

4. **Run:**
   ```bash
   npm run transaction
   ```

5. **Done!** Check screenshots: `property-appraiser-data.png` and `florida-realtors-completed.png`

📖 See **[QUICK-START.md](QUICK-START.md)** for detailed instructions  
📚 See **[COMPLETE-GUIDE.md](COMPLETE-GUIDE.md)** for full documentation

## Usage

### Basic Example

```javascript
import WebAutomation from './index.js';

const automation = new WebAutomation();

await automation.initialize();
await automation.login('username', 'password');
await automation.navigateTo('https://example.com/form');
await automation.fillForm({
  '#name': 'John Doe',
  '#email': 'john@example.com'
});
await automation.clickButton('#submit');
await automation.screenshot('result.png');
await automation.close();
```

### Run the default workflow

```bash
npm start
```

### Run custom workflow

```bash
node example-usage.js
```

## API Reference

### `initialize()`
Launches the browser and creates a new page.

### `login(username, password)`
Logs into the website using provided credentials.

### `fillForm(formData)`
Fills form fields. Accepts an object with selectors as keys and values to fill.

```javascript
await automation.fillForm({
  '#textField': 'text value',
  'select[name="dropdown"]': 'option1',
  'input[type="checkbox"]': true
});
```

### `clickButton(selector)`
Clicks a button and waits for page load.

### `navigateTo(url)`
Navigates to a specific URL.

### `screenshot(filename)`
Takes a screenshot of the current page.

### `waitForSelector(selector, timeout)`
Waits for an element to appear.

### `getText(selector)`
Gets text content from an element.

### `close()`
Closes the browser.

## Selector Tips

The tool supports multiple selector types:
- **ID:** `#elementId`
- **Class:** `.className`
- **Name:** `[name="fieldName"]`
- **Type:** `input[type="email"]`
- **Text:** `button:has-text("Submit")`

## 📁 Project Structure

```
├── run-transaction.js          # Main entry point - edit your transaction here
├── complete-workflow.js        # Complete automation orchestrator
├── palm-beach-scraper.js       # Property appraiser scraper
├── ai-form-filler.js          # AI-enhanced form filler
├── transaction-input.js        # Transaction data structure
├── index.js                    # Base automation class
├── QUICK-START.md             # Quick start guide
├── COMPLETE-GUIDE.md          # Full documentation
└── .env.florida               # Your credentials (not committed)
```

## 🔄 How It Works

```
User Input (Transaction Details)
        ↓
Palm Beach County Property Appraiser
        ↓
Scrape: Parcel #, Legal Description, Owner Info
        ↓
Merge with User Input
        ↓
Florida Realtors Login
        ↓
Start New Transaction
        ↓
Fill Complete Form (All Fields)
        ↓
Save & Screenshot
        ↓
✅ Done!
```

## 📊 What You Provide

- Property address
- Buyer information (name, address, contact)
- Purchase price & financial terms
- Deposit schedule
- Closing date & inspection period
- Agent information (buyer's & seller's)
- Escrow agent details

## 🤖 What Gets Automated

- Property parcel number (scraped)
- Legal description (scraped)
- Seller/owner information (scraped)
- Complete form filling
- Login & navigation
- Saving & verification

## 🆘 Troubleshooting

- **Property not found:** Verify address is in Palm Beach County
- **Login fails:** Check credentials in `.env.florida`
- **Form not filling:** Check screenshots to see what happened
- **Browser not opening:** Set `HEADLESS=false` in `.env.florida`

## 🔒 Security

- ⚠️ **Never commit `.env` or `.env.florida`** with real credentials
- Use environment variables for sensitive data
- This is for **authorized use only** on your own accounts
- Review all data before final submission

## 📝 License

ISC

## 🙏 Credits

Built with:
- [Playwright](https://playwright.dev/) - Browser automation
- [OpenAI](https://openai.com/) - AI-powered form filling (optional)

---

**Ready to automate your real estate transactions!** 🏡✨
