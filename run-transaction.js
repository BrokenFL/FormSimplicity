import CompleteRealEstateWorkflow from './complete-workflow.js';

const exampleTransaction = {
  property: {
    address: "123 Ocean Drive",
    city: "Palm Beach",
    state: "FL",
    zip: "33480"
  },
  
  buyer: {
    firstName: "John",
    lastName: "Smith",
    address: "456 Buyer Lane",
    city: "Miami",
    state: "FL",
    zip: "33101",
    email: "john.smith@email.com",
    phone: "555-123-4567"
  },
  
  seller: {
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "FL",
    zip: "",
    email: "",
    phone: ""
  },
  
  buyerAgent: {
    name: "Jane Realtor",
    brokerageName: "Premier Realty Group",
    licenseNumber: "BK1234567",
    email: "jane@premierrealty.com",
    phone: "555-987-6543"
  },
  
  sellerAgent: {
    name: "Bob Agent",
    brokerageName: "Coastal Properties Inc",
    licenseNumber: "SL7654321",
    email: "bob@coastalprops.com",
    phone: "555-456-7890"
  },
  
  escrowAgent: {
    name: "Sarah Escrow",
    company: "Secure Title & Escrow",
    address: "789 Title Street, Palm Beach, FL 33480",
    phone: "555-111-2222",
    email: "sarah@securetitle.com"
  },
  
  financialTerms: {
    purchasePrice: 850000,
    depositAmount: 25000,
    depositDueDate: "2026-05-15",
    financingType: "financing",
    financingAmount: 680000,
    downPaymentPercent: 20,
    closingDate: "2026-07-30",
    inspectionPeriodDays: 15
  },
  
  depositSchedule: [
    {
      amount: 10000,
      dueDate: "2026-05-10",
      description: "Initial deposit with contract"
    },
    {
      amount: 15000,
      dueDate: "2026-05-20",
      description: "Additional deposit after inspection"
    }
  ],
  
  contingencies: {
    financing: true,
    inspection: true,
    appraisal: true,
    homeownersAssociation: false
  },
  
  additionalTerms: "Seller to provide termite inspection. Property sold as-is."
};

async function main() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   Complete Real Estate Transaction Automation System      ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');
  
  const workflow = new CompleteRealEstateWorkflow();
  
  await workflow.run(exampleTransaction);
}

main();
