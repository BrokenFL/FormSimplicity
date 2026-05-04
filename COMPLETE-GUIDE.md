# Complete Real Estate Transaction Automation System

## 🎯 What This System Does

This is a **complete end-to-end automation** for Florida real estate transactions:

1. ✅ **User provides transaction details** (buyer info, address, purchase price, terms, agents, etc.)
2. 🔍 **Automatically scrapes Palm Beach County Property Appraiser** to get:
   - Parcel number
   - Legal description
   - Current owner name & mailing address
   - Property details
3. 📝 **Fills Florida Realtors form** with all combined data
4. 💾 **Saves and screenshots** for verification

## 📋 What You Need to Provide

### Required Information:

**Property:**
- Street address
- City, State, ZIP

**Buyer Information:**
- Full name
- Address
- Email & phone

**Buyer's Agent:**
- Agent name
- Brokerage name
- License number
- Contact info

**Seller's Agent:**
- Agent name
- Brokerage name
- License number
- Contact info

**Escrow Agent:**
- Name & company
- Address & contact

**Financial Terms:**
- Purchase price
- Deposit amount & due date
- Cash or financing?
- If financing: loan amount, down payment %
- Closing date
- Inspection period (days)

**Deposit Schedule:**
- Amount(s)
- Due date(s)
- Description

**Additional Terms:**
- Any special conditions or notes

## 🚀 How to Use

### Step 1: Install Dependencies
```bash
npm install
npm run install-browser
```

### Step 2: Configure Credentials

Make sure `.env.florida` has your Florida Realtors login:
```
FL_USERNAME=276533162
FL_PASSWORD=!Moxie123
HEADLESS=false
```

### Step 3: Edit Transaction Data

Open `run-transaction.js` and fill in your actual transaction details:

```javascript
const exampleTransaction = {
  property: {
    address: "123 Ocean Drive",  // ← CHANGE THIS
    city: "Palm Beach",
    state: "FL",
    zip: "33480"
  },
  
  buyer: {
    firstName: "John",  // ← CHANGE THIS
    lastName: "Smith",
    // ... etc
  },
  
  financialTerms: {
    purchasePrice: 850000,  // ← CHANGE THIS
    depositAmount: 25000,
    closingDate: "2026-07-30",
    // ... etc
  }
  // ... and so on
};
```

### Step 4: Run the Complete Workflow
```bash
node run-transaction.js
```

## 🎬 What Happens:

### Phase 1: Property Data Scraping (30-60 seconds)
```
🔍 Searching Palm Beach County Property Appraiser for: 123 Ocean Drive, Palm Beach, FL 33480
📄 Extracting property data...
✅ Property Data Retrieved:
   Parcel Number: 50-43-42-21-01-000-0010
   Legal Description: LOT 10, BLOCK 1, OCEAN ESTATES...
   Owner: Current Owner Name
   Owner Address: 789 Owner Street, City, FL 33XXX
📸 Screenshot saved: property-appraiser-data.png
```

### Phase 2: Form Filling (60-90 seconds)
```
📝 Filling Florida Realtors Form...
✓ Logged in
✓ Form loaded

Filling form fields with transaction data...
   ✓ Buyer First Name: John
   ✓ Buyer Last Name: Smith
   ✓ Purchase Price: 850000
   ✓ Parcel Number: 50-43-42-21-01-000-0010
   ✓ Legal Description: LOT 10, BLOCK 1...
   ✓ Closing Date: 07/30/2026
   ... (and many more fields)

💾 Saving form...
✅ Form filled and saved successfully!
```

### Phase 3: Completion
```
🎉 Complete workflow finished successfully!

📸 Screenshots saved:
   - property-appraiser-data.png
   - florida-realtors-completed.png
```

## 📊 Data Flow

```
User Input (run-transaction.js)
        ↓
Palm Beach County Scraper
        ↓
Property Data (parcel, legal, owner)
        ↓
Merge with User Input
        ↓
Florida Realtors Form Filler
        ↓
Complete Transaction Form
```

## 🔧 Advanced Features

### Seller Information Auto-Fill
The system automatically uses the **current owner information** from Palm Beach County as the seller:
- Owner name → Seller name
- Mailing address → Seller address

You can override this by providing seller info in your transaction data.

### Smart Field Matching
The system intelligently matches your data to form fields using multiple selector strategies:
- Field names
- Labels
- Patterns

### Error Handling
- Takes screenshots on errors
- Continues even if some fields can't be filled
- Logs all actions for debugging

## 📝 Example Scenarios

### Scenario 1: Cash Purchase
```javascript
financialTerms: {
  purchasePrice: 500000,
  depositAmount: 50000,
  financingType: "cash",  // ← Cash deal
  closingDate: "2026-06-15",
  inspectionPeriodDays: 10
}
```

### Scenario 2: Financed Purchase
```javascript
financialTerms: {
  purchasePrice: 850000,
  depositAmount: 25000,
  financingType: "financing",  // ← Financed
  financingAmount: 680000,     // ← Loan amount
  downPaymentPercent: 20,      // ← 20% down
  closingDate: "2026-07-30",
  inspectionPeriodDays: 15
}
```

### Scenario 3: Multiple Deposits
```javascript
depositSchedule: [
  {
    amount: 10000,
    dueDate: "2026-05-10",
    description: "Initial deposit"
  },
  {
    amount: 15000,
    dueDate: "2026-05-20",
    description: "After inspection"
  },
  {
    amount: 25000,
    dueDate: "2026-06-01",
    description: "Final deposit"
  }
]
```

## 🆘 Troubleshooting

### "Property not found in Palm Beach County"
- Verify the address is correct
- Make sure it's in Palm Beach County
- Try a different address format
- Check the screenshot to see what the scraper found

### "Form fields not filling"
- The Florida Realtors site may have changed
- Check `florida-realtors-error.png` screenshot
- Field names might be different - update selectors in `complete-workflow.js`

### "Login failed"
- Check credentials in `.env.florida`
- Make sure account is active

## 🔒 Security & Privacy

**IMPORTANT:**
- Never commit `.env.florida` to git
- Keep credentials secure
- This is for authorized use only
- Verify all data before submission

## 💡 Tips

1. **Test with one property first** before running multiple
2. **Keep browser visible** (`HEADLESS=false`) to watch progress
3. **Review screenshots** to verify data accuracy
4. **Save transaction data** for your records
5. **Update form selectors** if Florida Realtors changes their site

## 📞 Support

If you encounter issues:
1. Check the error screenshots
2. Review console output
3. Verify all input data is correct
4. Make sure websites haven't changed their structure

---

**Ready to automate your real estate transactions!** 🏡✨
