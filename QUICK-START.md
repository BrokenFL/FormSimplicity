# 🚀 Quick Start Guide

## Complete Real Estate Transaction Automation

### What You'll Get:
✅ Automatic property data from Palm Beach County  
✅ Complete Florida Realtors form filled out  
✅ All in under 3 minutes!

---

## Step 1: Install (One Time Only)
```bash
npm install
npm run install-browser
```

## Step 2: Edit Your Transaction

Open `run-transaction.js` and fill in:

```javascript
const exampleTransaction = {
  property: {
    address: "YOUR PROPERTY ADDRESS",
    city: "Palm Beach",
    zip: "33480"
  },
  
  buyer: {
    firstName: "BUYER FIRST NAME",
    lastName: "BUYER LAST NAME",
    address: "BUYER ADDRESS",
    city: "BUYER CITY",
    zip: "BUYER ZIP",
    email: "buyer@email.com",
    phone: "555-123-4567"
  },
  
  buyerAgent: {
    name: "AGENT NAME",
    brokerageName: "BROKERAGE NAME",
    licenseNumber: "LICENSE #",
    email: "agent@email.com",
    phone: "555-987-6543"
  },
  
  sellerAgent: {
    name: "LISTING AGENT NAME",
    brokerageName: "LISTING BROKERAGE",
    licenseNumber: "LICENSE #",
    email: "listing@email.com",
    phone: "555-456-7890"
  },
  
  escrowAgent: {
    name: "ESCROW AGENT NAME",
    company: "TITLE COMPANY",
    address: "TITLE COMPANY ADDRESS",
    phone: "555-111-2222",
    email: "escrow@titleco.com"
  },
  
  financialTerms: {
    purchasePrice: 850000,           // Purchase price
    depositAmount: 25000,             // Deposit amount
    depositDueDate: "2026-05-15",     // When deposit is due
    financingType: "financing",       // "cash" or "financing"
    financingAmount: 680000,          // Loan amount (if financing)
    downPaymentPercent: 20,           // Down payment %
    closingDate: "2026-07-30",        // Closing date
    inspectionPeriodDays: 15          // Inspection period
  }
};
```

## Step 3: Run It!
```bash
npm run transaction
```

## What Happens:

### 🔍 Phase 1: Scraping (30 sec)
- Searches Palm Beach County Property Appraiser
- Gets parcel number, legal description, owner info
- Takes screenshot

### 📝 Phase 2: Form Filling (60 sec)
- Logs into Florida Realtors
- Starts new transaction
- Fills ALL fields automatically
- Saves form
- Takes screenshot

### ✅ Done!
Check these files:
- `property-appraiser-data.png` - Property data screenshot
- `florida-realtors-completed.png` - Completed form screenshot

---

## 💡 Pro Tips

**For Cash Deals:**
```javascript
financialTerms: {
  financingType: "cash",
  // No need for financingAmount or downPaymentPercent
}
```

**Multiple Deposits:**
```javascript
depositSchedule: [
  { amount: 10000, dueDate: "2026-05-10", description: "Initial" },
  { amount: 15000, dueDate: "2026-05-20", description: "After inspection" }
]
```

**Watch It Work:**
Make sure `HEADLESS=false` in `.env.florida` to see the browser!

---

## 🆘 Need Help?

See `COMPLETE-GUIDE.md` for detailed documentation.

**Common Issues:**
- Login fails? → Check `.env.florida` credentials
- Property not found? → Verify address is in Palm Beach County
- Form not filling? → Check screenshots to see what happened

---

## 🎯 That's It!

Just edit the transaction data and run `npm run transaction` 🚀
