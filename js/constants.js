var SAVED_STORAGE_KEY = 'alsudyog_invoices_v1';

var UI_LABELS = {
  // Headings
  controlsTitle: 'Invoice Controls',
  addItemTitle: 'Add Item',
  savedInvoicesTitle: 'Saved Invoices',
  
  // Input Labels with Red Star (*)
  uploadExcelLabel: 'Upload Customer Excel (customers only)',
  excelNoteText: 'Excel should have columns: <em>Customer Name, Address, GSTN</em>',
  customerSelectLabel: 'Customer',
  invoiceNoLabel: 'Invoice No / S. No <span class="required-star">*</span>',
  dateLabel: 'Date <span class="required-star">*</span>',
  customerNameLabel: 'Customer Name (manual) <span class="required-star">*</span>',
  addressLabel: 'Address <span class="required-star">*</span>',
  clientGstnLabel: 'Client GSTN No <span class="required-star">*</span>',
  vehicleNoLabel: 'Vehicle No: <span class="required-star">*</span>',
  eWayNoLabel: 'E-Way No: <span class="required-star">*</span>',
  cgstRateLabel: 'CGST %',
  sgstRateLabel: 'SGST %',
  igstRateLabel: 'IGST %',
  freightLabel: 'Freight Charges',

  // Placeholders
  clientGstnPlaceholder: 'e.g. 06AJAPK5354N1Z0',
  itemPartPlaceholder: 'Particulars',
  itemHsnPlaceholder: 'HSN Code',
  itemQtyPlaceholder: 'Qty',
  itemWeightPlaceholder: 'Weight (Kg)',
  itemRatePlaceholder: 'Rate',
  itemTaxablePlaceholder: 'Taxable amt (auto)',

  // Buttons
  btnFillSelected: 'Fill Selected',
  btnClearCustomer: 'Clear',
  btnAddRow: 'Add Row',
  btnClearItems: 'Clear Items',
  btnDownloadPdf: 'Download PDF',
  btnSaveInvoice: 'Save Invoice',
  btnNewInvoice: 'New / Clear',

  // Table Headers
  thSrNo: 'Sr. No.',
  thParticulars: 'PARTICULARS',
  thHsn: 'HSN Code',
  thQty: 'Qty.',
  thWeight: 'Weight (Kg)',
  thRate: 'Rate',
  thTaxableAmt: 'Taxable Amount',
  thAction: 'Action'
};

var COMPANY_DETAILS = {
  name: 'ALS UDYOG',
  title: 'TAX INVOICE',
  gstin: '06AJAPK5354N1Z0',
  phones: ['+91-9654588997', '+91-7015743478'],
  state: 'Haryana',
  stateCode: '06',
  address: 'Basai Enclave, Industrial Area, Part - 2, Gurugram - 122001',
  email: 'alsudyog@gmail.com',
  declarationSign: 'For ALS UDYOG',
  certifyText: 'Certified that the Particulars given above are true & correct',
  authorisedSignText: 'Authorised Signatory'
};

var BANK_DETAILS = {
  title: 'Bank Details :',
  bankName: 'CANARA BANK',
  branchAdd: 'City Bus Stand, Basai',
  accountNo: '5055201000218',
  ifscCode: 'CNRB0005055'
};

var TERMS_AND_CONDITIONS = {
  title: 'TERMS & CONDITIONS',
  items: [
    'Interest @ 24% will be charged after due date.',
    'Goods once sold will not be taken or exchanged.',
    'All Disputes will be settled in Gurugram Courts.'
  ]
};

var SUMMARY_LABELS = {
  subTotal: 'Total Amount Before Tax',
  totalWeight: 'Total Weight (Kg)',
  freight: 'Freight Charges',
  roundOff: 'Round Off',
  grandTotal: 'Grand Total',
  totalWords: 'Total Invoice Amount (In Words):',
  defaultTotalWords: 'Zero Rupees Only'
};

var UI_CONFIG = {
  defaultInvoiceNo: '2049'
};