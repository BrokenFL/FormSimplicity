# Florida Realtors Form Automation - Setup Guide

## What This Does

This automation script will:
1. ✅ Login to forms.floridarealtors.org
2. ✅ Start a new transaction
3. ✅ Fill out the entire form automatically
4. ✅ Save the form
5. ✅ Take a screenshot for verification

## Setup Steps

### 1. Install Dependencies (Already Done)
```bash
npm install
npm run install-browser
```

### 2. Configure Your Credentials

Edit the `.env` file in this folder and add your Florida Realtors login:

```
WEBSITE_URL=https://forms.floridarealtors.org
LOGIN_URL=https://forms.floridarealtors.org/index/signin
USERNAME=your_florida_realtors_username
PASSWORD=your_florida_realtors_password
HEADLESS=false
```

**Important:** Set `HEADLESS=false` to watch the automation run in a visible browser window.

### 3. Customize Form Data (Optional)

Open `florida-realtors-automation.js` and edit the form values around line 40-60:

```javascript
// Property Address
await automation.page.fill('input[name="Global_Info-Property-Address-Street-Number_1"]', '123');
await automation.page.fill('input[name="Global_Info-Property-Address-Street-Name_2"]', 'Main Street');

// Buyer Information
await automation.page.fill('input[name="Global_Info-Buyer-1-Name-First_7"]', 'John');
await automation.page.fill('input[name="Global_Info-Buyer-1-Name-Last_9"]', 'Doe');

// Seller Information
await automation.page.fill('input[name="Global_Info-Seller-1-Name-First_16"]', 'Jane');
await automation.page.fill('input[name="Global_Info-Seller-1-Name-Last_18"]', 'Smith');

// Purchase Price
await automation.page.fill('input[name="Global_Info-Purchase-Price_25"]', '350000');

// Closing Date
await automation.page.fill('input[name="Global_Info-Closing-Date-Month_31"]', '12');
await automation.page.fill('input[name="Global_Info-Closing-Date-Day_32"]', '15');
await automation.page.fill('input[name="Global_Info-Closing-Date-Year_33"]', '2026');
```

## Running the Automation

```bash
node florida-realtors-automation.js
```

## What to Expect

1. Browser window opens
2. Navigates to login page
3. Enters credentials and logs in
4. Clicks "Start a New Transaction"
5. Selects form type (Form #61769)
6. Fills all fields automatically
7. Saves the form
8. Takes screenshot
9. Closes browser

## Troubleshooting

### "Login failed"
- Check your username/password in `.env`
- Make sure you have an active Florida Realtors account

### "Element not found"
- The website might have changed
- Try running with `HEADLESS=false` to see what's happening
- Check if the form ID (61769) is still correct

### "Browser doesn't open"
- Run: `npm run install-browser`
- Make sure Playwright is installed correctly

## Screenshots

After each run, you'll get:
- ✅ `florida-realtors-completed.png` - Success screenshot
- ❌ `florida-realtors-error.png` - Error screenshot (if something fails)

## Security Notes

- Never commit your `.env` file with real credentials
- Keep your login information secure
- This script is for authorized use only on your own account
