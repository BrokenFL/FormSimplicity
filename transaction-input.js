export const transactionInput = {
  property: {
    address: "",
    city: "",
    state: "FL",
    zip: ""
  },
  
  buyer: {
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    email: "",
    phone: ""
  },
  
  seller: {
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    email: "",
    phone: ""
  },
  
  buyerAgent: {
    name: "",
    brokerageName: "",
    licenseNumber: "",
    email: "",
    phone: ""
  },
  
  sellerAgent: {
    name: "",
    brokerageName: "",
    licenseNumber: "",
    email: "",
    phone: ""
  },
  
  escrowAgent: {
    name: "",
    company: "",
    address: "",
    phone: "",
    email: ""
  },
  
  financialTerms: {
    purchasePrice: 0,
    depositAmount: 0,
    depositDueDate: "",
    financingType: "cash",
    financingAmount: 0,
    downPaymentPercent: 0,
    closingDate: "",
    inspectionPeriodDays: 15
  },
  
  depositSchedule: [
    {
      amount: 0,
      dueDate: "",
      description: "Initial deposit"
    }
  ],
  
  contingencies: {
    financing: true,
    inspection: true,
    appraisal: true,
    homeownersAssociation: false
  },
  
  additionalTerms: ""
};

export function createTransaction(data) {
  return {
    ...transactionInput,
    ...data,
    property: { ...transactionInput.property, ...data.property },
    buyer: { ...transactionInput.buyer, ...data.buyer },
    seller: { ...transactionInput.seller, ...data.seller },
    buyerAgent: { ...transactionInput.buyerAgent, ...data.buyerAgent },
    sellerAgent: { ...transactionInput.sellerAgent, ...data.sellerAgent },
    escrowAgent: { ...transactionInput.escrowAgent, ...data.escrowAgent },
    financialTerms: { ...transactionInput.financialTerms, ...data.financialTerms }
  };
}
