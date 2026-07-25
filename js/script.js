// Short helper
const $ = id => document.getElementById(id);

// Key for Local Storage Saved Companies Master
const SAVED_COMPANY_STORAGE_KEY = 'alsudyog_company_master_v1';

// Date and Time Helper Format: dd-mm-yyyy hh:mm:ss
function getFormattedDateTime() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
}

// Toast Notification Helper
function showToast(message) {
  const container = $('toastContainer');
  if(!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// Clear Validation Errors on Input
function setupInputErrorClearing() {
  const fields = ['invoiceNo', 'invoiceDate', 'custName', 'custAddress', 'clientGstn', 'vehNo', 'ewNo'];
  fields.forEach(id => {
    const el = $(id);
    if (el) {
      el.addEventListener('input', () => el.classList.remove('input-error'));
    }
  });
}

// Validation function before Saving Invoice
function validateForm() {
  let isValid = true;
  let missingFields = [];

  const requiredInputs = [
    { id: 'invoiceNo', name: 'Invoice No' },
    { id: 'invoiceDate', name: 'Date' },
    { id: 'custName', name: 'Customer Name' },
    { id: 'custAddress', name: 'Address' },
    { id: 'clientGstn', name: 'Client GSTN' },
    { id: 'vehNo', name: 'Vehicle No' },
    { id: 'ewNo', name: 'E-Way No' }
  ];

  requiredInputs.forEach(item => {
    const field = $(item.id);
    if (!field.value.trim()) {
      field.classList.add('input-error');
      missingFields.push(item.name);
      isValid = false;
    } else {
      field.classList.remove('input-error');
    }
  });

  if (rows.length === 0) {
    showToast('⚠️ Please add at least 1 item row.');
    isValid = false;
  }

  if (missingFields.length > 0) {
    showToast(`⚠️ Missing fields: ${missingFields.join(', ')}`);
  }

  return isValid;
}

// Populate UI Labels from constants.js
function populateAllUILabels() {
  if (typeof UI_LABELS === 'undefined') {
    console.error('constants.js is not loaded properly!');
    return;
  }

  $('lbl_controlsTitle').innerHTML = UI_LABELS.controlsTitle;
  $('lbl_uploadExcel').innerHTML = UI_LABELS.uploadExcelLabel;
  $('lbl_excelNote').innerHTML = UI_LABELS.excelNoteText;
  $('lbl_customerSelect').innerHTML = UI_LABELS.customerSelectLabel;
  $('lbl_invoiceNo').innerHTML = UI_LABELS.invoiceNoLabel;
  $('lbl_date').innerHTML = UI_LABELS.dateLabel;
  $('lbl_customerName').innerHTML = UI_LABELS.customerNameLabel;
  $('lbl_address').innerHTML = UI_LABELS.addressLabel;
  $('lbl_clientGstn').innerHTML = UI_LABELS.clientGstnLabel;
  $('lbl_vehicleNo').innerHTML = UI_LABELS.vehicleNoLabel;
  $('lbl_eWayNo').innerHTML = UI_LABELS.eWayNoLabel;
  $('lbl_addItemTitle').innerHTML = UI_LABELS.addItemTitle;
  $('lbl_cgstRate').innerHTML = UI_LABELS.cgstRateLabel;
  $('lbl_sgstRate').innerHTML = UI_LABELS.sgstRateLabel;
  $('lbl_igstRate').innerHTML = UI_LABELS.igstRateLabel;
  $('lbl_freight').innerHTML = UI_LABELS.freightLabel;
  $('lbl_savedInvoicesTitle').innerHTML = UI_LABELS.savedInvoicesTitle;

  $('lbl_viewInvoiceNo').textContent = 'S. No / Invoice No:';
  $('lbl_viewName').textContent = 'Name:';
  $('lbl_viewAddress').textContent = 'Address:';
  $('lbl_viewGstn').textContent = 'Client GSTN No:';
  $('lbl_viewVehNo').textContent = 'Vehicle No:';
  $('lbl_viewEwNo').textContent = 'E-Way No:';
  $('lbl_viewDate').textContent = 'Date:';

  $('clientGstn').placeholder = UI_LABELS.clientGstnPlaceholder;
  $('itemPart').placeholder = UI_LABELS.itemPartPlaceholder;
  $('itemHsn').placeholder = UI_LABELS.itemHsnPlaceholder;
  $('itemQty').placeholder = UI_LABELS.itemQtyPlaceholder;
  $('itemWeight').placeholder = UI_LABELS.itemWeightPlaceholder;
  $('itemRate').placeholder = UI_LABELS.itemRatePlaceholder;
  $('itemTaxable').placeholder = UI_LABELS.itemTaxablePlaceholder;

  $('loadCustomer').textContent = UI_LABELS.btnFillSelected;
  $('clearCustomer').textContent = UI_LABELS.btnClearCustomer;
  $('addRowBtn').textContent = UI_LABELS.btnAddRow;
  $('clearRows').textContent = UI_LABELS.btnClearItems;
  $('downloadPdf').textContent = UI_LABELS.btnDownloadPdf;
  $('saveInvoice').textContent = UI_LABELS.btnSaveInvoice;
  $('newInvoice').textContent = UI_LABELS.btnNewInvoice;

  $('th_srNo').textContent = UI_LABELS.thSrNo;
  $('th_particulars').textContent = UI_LABELS.thParticulars;
  $('th_hsn').textContent = UI_LABELS.thHsn;
  $('th_qty').textContent = UI_LABELS.thQty;
  $('th_weight').textContent = UI_LABELS.thWeight;
  $('th_rate').textContent = UI_LABELS.thRate;
  $('th_taxableAmt').textContent = UI_LABELS.thTaxableAmt;
  $('th_action').textContent = UI_LABELS.thAction;

  $('invoiceNo').value = UI_CONFIG.defaultInvoiceNo;

  $('companyGstinView').textContent = COMPANY_DETAILS.gstin;
  $('docTitleView').textContent = COMPANY_DETAILS.title;
  $('companyNameView').textContent = COMPANY_DETAILS.name;
  $('companyAddressView').innerHTML = `${COMPANY_DETAILS.address}<br>Email : ${COMPANY_DETAILS.email}`;
  $('companyPhoneView').innerHTML = COMPANY_DETAILS.phones.map(p => `<div>${p}</div>`).join('');
  $('companyStateView').innerHTML = `State : ${COMPANY_DETAILS.state}<br>State Code :${COMPANY_DETAILS.stateCode}`;

  $('bankDetailsView').innerHTML = `
    <strong>${BANK_DETAILS.title}</strong><br>
    Bank Name: ${BANK_DETAILS.bankName}<br>
    Branch Add.: ${BANK_DETAILS.branchAdd}<br>
    A/c No.: ${BANK_DETAILS.accountNo} &nbsp; IFSC Code : ${BANK_DETAILS.ifscCode}
  `;

  $('termsTitleView').textContent = TERMS_AND_CONDITIONS.title;
  $('termsListContainer').innerHTML = TERMS_AND_CONDITIONS.items.map(term => `<li>${term}</li>`).join('');

  $('certifyTextView').textContent = COMPANY_DETAILS.certifyText;
  $('declarationSignView').textContent = COMPANY_DETAILS.declarationSign;
  $('authorisedSignView').textContent = COMPANY_DETAILS.authorisedSignText;
}

// State variables
let customers = [];
let rows = [];
let editIndex = -1;

// Init date
const d = new Date();
$('invoiceDate').value = d.toLocaleDateString('en-GB');

// Excel upload
$('excelFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = evt => {
    try {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);
      customers = json.map(row => ({
        name: row["Customer Name"] || row["Name"] || row["customer"] || "",
        address: row["Address"] || row["ADDRESS"] || "",
        gstn: row["GSTN"] || row["GST"] || row["Client GSTN No"] || ""
      })).filter(c => c.name);
      populateCustomerDropdown();
      showToast('✅ Customers loaded successfully.');
    } catch (err) {
      console.error(err);
      showToast('❌ Error reading Excel file.');
    }
  };
  reader.readAsArrayBuffer(file);
});

function populateCustomerDropdown(){
  const sel = $('custNameSelect');
  sel.innerHTML = '<option value="">-- Select Customer --</option>';
  customers.forEach((c,i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = c.name;
    sel.appendChild(opt);
  });
}

$('loadCustomer').addEventListener('click', () => {
  const idx = $('custNameSelect').value;
  if (idx === "") { showToast('⚠️ Select a customer first'); return; }
  const c = customers[idx];
  $('custName').value = c.name;
  $('custAddress').value = c.address;
  $('clientGstn').value = c.gstn;
  updateHeader();
  autoSaveCurrentCompanyToStorage(); // Auto save on loading from excel dropdown
  
  ['custName', 'custAddress', 'clientGstn'].forEach(id => $(id).classList.remove('input-error'));
});

$('clearCustomer').addEventListener('click', () => {
  $('custNameSelect').value = '';
  $('savedCompanySearch').value = '';
  $('custName').value = '';
  $('custAddress').value = '';
  $('clientGstn').value = '';
  $('vehNo').value = '';
  $('ewNo').value = '';
  updateHeader();
});

// -------------------------------------------------------------
// 🆕 SAVED COMPANY LOCAL STORAGE DROPDOWN LOGIC
// -------------------------------------------------------------

// Get all saved companies from Local Storage
function getSavedCompanyList() {
  return JSON.parse(localStorage.getItem(SAVED_COMPANY_STORAGE_KEY) || '[]');
}

// Render company list into datalist and manage Disabled/Enabled state
function refreshSavedCompanyDropdown() {
  const list = getSavedCompanyList();
  const searchInput = $('savedCompanySearch');
  const datalist = $('savedCompanyList');

  if (!searchInput || !datalist) return;

  datalist.innerHTML = '';

  if (list.length === 0) {
    searchInput.disabled = true;
    searchInput.placeholder = 'No saved company found (Disabled)';
  } else {
    searchInput.disabled = false;
    searchInput.placeholder = '🔍 Search saved company...';
    
    list.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.name;
      opt.textContent = `${c.name} - ${c.gstn || ''}`;
      datalist.appendChild(opt);
    });
  }
}

// Save or Update Company in LocalStorage when fields are filled
function autoSaveCurrentCompanyToStorage() {
  const name = $('custName').value.trim();
  const address = $('custAddress').value.trim();
  const gstn = $('clientGstn').value.trim();
  const vehNo = $('vehNo').value.trim();
  const ewNo = $('ewNo').value.trim();

  if (!name) return; // Must have name to save

  let list = getSavedCompanyList();
  const index = list.findIndex(item => item.name.toLowerCase() === name.toLowerCase());

  const companyObj = { name, address, gstn, vehNo, ewNo };

  if (index >= 0) {
    list[index] = companyObj; // Update existing
  } else {
    list.push(companyObj); // Add new company
  }

  localStorage.setItem(SAVED_COMPANY_STORAGE_KEY, JSON.stringify(list));
  refreshSavedCompanyDropdown(); // Refresh dropdown list instantly
}

// Listen to input changes on company fields to auto-save to LocalStorage
['custName', 'custAddress', 'clientGstn', 'vehNo', 'ewNo'].forEach(id => {
  const el = $(id);
  if (el) {
    el.addEventListener('change', autoSaveCurrentCompanyToStorage);
    el.addEventListener('blur', autoSaveCurrentCompanyToStorage);
  }
});

// Auto fill all fields when company is selected from Saved Search Dropdown
if ($('savedCompanySearch')) {
  $('savedCompanySearch').addEventListener('input', e => {
    const selectedName = e.target.value.trim();
    const list = getSavedCompanyList();
    const match = list.find(item => item.name.toLowerCase() === selectedName.toLowerCase());

    if (match) {
      $('custName').value = match.name || '';
      $('custAddress').value = match.address || '';
      $('clientGstn').value = match.gstn || '';
      $('vehNo').value = match.vehNo || '';
      $('ewNo').value = match.ewNo || '';

      updateHeader();
      
      // Clear input error styles if any
      ['custName', 'custAddress', 'clientGstn', 'vehNo', 'ewNo'].forEach(id => {
        if ($(id)) $(id).classList.remove('input-error');
      });

      showToast(`⚡ Loaded details for: ${match.name}`);
    }
  });
}

// -------------------------------------------------------------

function updateHeader(){
  $('viewInvoiceNo').textContent = $('invoiceNo').value;
  $('viewDate').textContent = $('invoiceDate').value;
  $('viewName').textContent = $('custName').value;
  $('viewAddress').textContent = $('custAddress').value;
  $('viewGstn').textContent = $('clientGstn').value;
  $('viewvehNo').textContent = $('vehNo').value;
  $('viewewNo').textContent = $('ewNo').value;
}
['invoiceNo','custName','custAddress','clientGstn','invoiceDate','vehNo','ewNo'].forEach(id => $(id).addEventListener('input', updateHeader));

$('itemQty').addEventListener('input', updateTaxableField);
$('itemRate').addEventListener('input', updateTaxableField);
function updateTaxableField(){
  const qty = Number($('itemQty').value || 0);
  const rate = Number($('itemRate').value || 0);
  $('itemTaxable').value = (qty>0 && rate>0) ? (qty*rate).toFixed(2) : '';
}

$('addRowBtn').addEventListener('click', () => {
  const part = $('itemPart').value.trim();
  const hsn = Number($('itemHsn').value || 0);
  const qty = Number($('itemQty').value || 0);
  const rate = Number($('itemRate').value || 0);
  const weight = Number($('itemWeight').value || 0);
  if (!part || qty <= 0 || rate <= 0) { 
    showToast('⚠️ Enter item particulars, HSN, qty and rate.'); 
    return; 
  }
  const taxable = +(qty * rate).toFixed(2);
  const row = { part, hsn, qty, weight, rate, taxable };
  if (editIndex >= 0) {
    rows[editIndex] = row;
    editIndex = -1;
    $('addRowBtn').textContent = UI_LABELS.btnAddRow;
  } else {
    rows.push(row);
  }
  clearItemInputs();
  renderRows();
});

function clearItemInputs(){
  $('itemPart').value = '';
  $('itemHsn').value = '';
  $('itemQty').value = '';
  $('itemRate').value = '';
  $('itemWeight').value = '';
  $('itemTaxable').value = '';
}

function renderRows(){
  const body = $('itemsBody');
  body.innerHTML = '';
  rows.forEach((r,i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="center">${i+1}</td>
      <td>${escapeHtml(r.part)}</td>
      <td class="center">${r.hsn}</td>
      <td class="center">${r.qty}</td>
      <td class="center">${Number(r.weight).toFixed(3)}</td>
      <td class="center">${r.rate.toFixed(2)}</td>
      <td class="center">${r.taxable.toFixed(2)}</td>
      <td class="no-print center">
        <button onclick="editRow(${i})" class="small">Edit</button>
        <button onclick="removeRow(${i})" class="small btn-light">Del</button>
      </td>`;
    body.appendChild(tr);
  });
  calculateSummary();
}

window.editRow = function(i){
  const r = rows[i];
  $('itemPart').value = r.part;
  $('itemHsn').value = r.hsn;
  $('itemQty').value = r.qty;
  $('itemRate').value = r.rate;
  $('itemWeight').value = r.weight;
  updateTaxableField();
  editIndex = i;
  $('addRowBtn').textContent = 'Update';
};

window.removeRow = function(i){
  if (!confirm('Delete this row?')) return;
  rows.splice(i,1);
  renderRows();
};

function calculateSummary(){
  updateHeader();
  const subTotal = rows.reduce((s,r)=>s + Number(r.taxable), 0);
  const totalWeight = rows.reduce((s,r)=>s + Number(r.weight || 0), 0);
  const cgstR = Number($('cgstRate').value || 0);
  const sgstR = Number($('sgstRate').value || 0);
  const igstR = Number($('igstRate').value || 0);
  const freight = Number($('freight').value || 0);
  const cgstAmt = +(subTotal * cgstR / 100).toFixed(2);
  const sgstAmt = +(subTotal * sgstR / 100).toFixed(2);
  const igstAmt = +(subTotal * igstR / 100).toFixed(2);
  const preTotal = subTotal + cgstAmt + sgstAmt + igstAmt + freight;
  const roundOff = +(Math.round(preTotal) - preTotal).toFixed(2);
  const grand = +(preTotal + roundOff).toFixed(2);

  $('subTotal').textContent = subTotal.toFixed(2);
  $('totalWeight').textContent = totalWeight.toFixed(3);
  $('cgstAmt').textContent = cgstAmt.toFixed(2);
  $('sgstAmt').textContent = sgstAmt.toFixed(2);
  $('igstAmt').textContent = igstAmt.toFixed(2);
  $('cgstShow').textContent = cgstR + '%';
  $('sgstShow').textContent = sgstR + '%';
  $('igstShow').textContent = igstR + '%';
  $('freightAmt').textContent = freight.toFixed(2);
  $('roundOff').textContent = roundOff.toFixed(2);
  $('grandTotal').textContent = grand.toFixed(2);
  $('totalWords').textContent = toIndianCurrency(grand);
}

['cgstRate','sgstRate','igstRate','freight'].forEach(id => $(id).addEventListener('input', calculateSummary));

$('clearRows').addEventListener('click', () => { if (confirm('Clear all rows?')) { rows = []; renderRows(); } });

// PDF Generation Logic
async function generatePdfBlob() {
  updateHeader(); 
  calculateSummary();

  const element = $('invoicePaper');
  const hiddenEls = document.querySelectorAll('.no-print');
  hiddenEls.forEach(el => el.style.display = 'none');

  const canvas = await html2canvas(element, { scale: 2, useCORS: true, logging: false });
  hiddenEls.forEach(el => el.style.display = '');

  const imgData = canvas.toDataURL('image/jpeg', 1.0);
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgProps = pdf.getImageProperties(imgData);
  const pxToMm = px => px * 25.4 / 96;
  const imgWidthMm = pdfWidth;
  const imgHeightMm = pxToMm(imgProps.height) * (imgWidthMm / pxToMm(imgProps.width));

  if (imgHeightMm <= pdfHeight) {
    pdf.addImage(imgData, 'JPEG', 0, 0, imgWidthMm, imgHeightMm);
  } else {
    let heightLeft = imgHeightMm;
    let position = 0;
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidthMm, imgHeightMm);
    heightLeft -= pdfHeight;
    while (heightLeft > 0) {
      position = heightLeft - imgHeightMm;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidthMm, imgHeightMm);
      heightLeft -= pdfHeight;
    }
  }
  
  return { pdf, fileName: `Invoice_${$('invoiceNo').value || '0000'}.pdf` };
}

// Download PDF Button Handler
$('downloadPdf').addEventListener('click', async () => {
  if (!validateForm()) return;
  const { pdf, fileName } = await generatePdfBlob();
  pdf.save(fileName);
  showToast('📄 PDF downloaded successfully!');
});

// Save / Load invoices with Local Storage & Automatic Prompt Formatting
function saveInvoiceToLocalStorage(name) {
  const key = typeof SAVED_STORAGE_KEY !== 'undefined' ? SAVED_STORAGE_KEY : 'alsudyog_invoices_v1';
  const data = {
    meta: {
      invoiceNo: $('invoiceNo').value,
      date: $('invoiceDate').value,
      custName: $('custName').value,
      address: $('custAddress').value,
      gstn: $('clientGstn').value,
      vehNo: $('vehNo').value,
      ewNo: $('ewNo').value,
      cgstRate: $('cgstRate').value,
      sgstRate: $('sgstRate').value,
      igstRate: $('igstRate').value,
      freight: $('freight').value
    },
    rows,
    summary: {
      subTotal: $('subTotal').textContent,
      totalWeight: $('totalWeight').textContent,
      grandTotal: $('grandTotal').textContent
    },
    savedAt: new Date().toISOString()
  };
  const all = JSON.parse(localStorage.getItem(key) || '[]');
  all.push({ id: Date.now(), name: name, data });
  localStorage.setItem(key, JSON.stringify(all));
  renderSavedList();
}

// Save Invoice Action
$('saveInvoice').addEventListener('click', async () => {
  if (!validateForm()) return;

  autoSaveCurrentCompanyToStorage(); // Ensure company details are saved

  const currentDateTime = getFormattedDateTime();
  const defaultPromptName = `${$('invoiceNo').value} - ${$('custName').value || 'Customer'} - ${currentDateTime}`;

  const name = prompt('Save as (friendly name):', defaultPromptName);
  
  if (name !== null && name.trim() !== '') {
    saveInvoiceToLocalStorage(name.trim());
    
    const { pdf } = await generatePdfBlob();
    const sanitizedFileName = `${name.trim().replace(/[/\\?%*:|"<>]/g, '_')}.pdf`;
    pdf.save(sanitizedFileName);

    showToast('💾 Invoice saved & PDF downloaded!');
  }
});

function renderSavedList(){
  const list = $('savedList');
  list.innerHTML = '';
  const key = typeof SAVED_STORAGE_KEY !== 'undefined' ? SAVED_STORAGE_KEY : 'alsudyog_invoices_v1';
  const all = JSON.parse(localStorage.getItem(key) || '[]');
  if(all.length === 0){ list.innerHTML = '<div class="small-muted">No saved invoices</div>'; return; }
  all.slice().reverse().forEach(item => {
    const div = document.createElement('div');
    div.className = 'saved-item';
    const left = document.createElement('div');
    left.innerHTML = `<div style="font-weight:600">${escapeHtml(item.name)}</div><div style="font-size:12px;color:#666">${new Date(item.data.savedAt || item.id).toLocaleString()}</div>`;
    const right = document.createElement('div');
    right.style.display = 'flex'; right.style.gap = '6px';
    const loadBtn = document.createElement('button'); loadBtn.className='small'; loadBtn.textContent='Load';
    loadBtn.addEventListener('click', ()=> loadSavedInvoice(item.id));
    const delBtn = document.createElement('button'); delBtn.className='small btn-light'; delBtn.textContent='Delete';
    delBtn.addEventListener('click', ()=> { if(confirm('Delete saved invoice?')) removeSavedInvoice(item.id); });
    right.appendChild(loadBtn); right.appendChild(delBtn);
    div.appendChild(left); div.appendChild(right);
    list.appendChild(div);
  });
}

function loadSavedInvoice(id){
  const key = typeof SAVED_STORAGE_KEY !== 'undefined' ? SAVED_STORAGE_KEY : 'alsudyog_invoices_v1';
  const all = JSON.parse(localStorage.getItem(key) || '[]');
  const item = all.find(i => i.id === id);
  if(!item){ showToast('❌ Saved invoice not found'); return; }
  const d = item.data;
  $('invoiceNo').value = d.meta.invoiceNo || '';
  $('invoiceDate').value = d.meta.date || '';
  $('custName').value = d.meta.custName || '';
  $('custAddress').value = d.meta.address || '';
  $('clientGstn').value = d.meta.gstn || '';
  $('vehNo').value = d.meta.vehNo || '';
  $('ewNo').value = d.meta.ewNo || '';
  $('cgstRate').value = d.meta.cgstRate || 0;
  $('sgstRate').value = d.meta.sgstRate || 0;
  $('igstRate').value = d.meta.igstRate || 0;
  $('freight').value = d.meta.freight || 0;
  rows = d.rows || [];
  
  ['invoiceNo', 'invoiceDate', 'custName', 'custAddress', 'clientGstn', 'vehNo', 'ewNo'].forEach(id => $(id).classList.remove('input-error'));
  
  renderRows();
  updateHeader();
  showToast('📂 Loaded saved invoice: ' + item.name);
}

function removeSavedInvoice(id){
  const key = typeof SAVED_STORAGE_KEY !== 'undefined' ? SAVED_STORAGE_KEY : 'alsudyog_invoices_v1';
  let all = JSON.parse(localStorage.getItem(key) || '[]');
  all = all.filter(i => i.id !== id);
  localStorage.setItem(key, JSON.stringify(all));
  renderSavedList();
  showToast('🗑️ Saved invoice removed.');
}

$('newInvoice').addEventListener('click', ()=> {
  if (!confirm('Create new invoice (this clears the form)?')) return;
  rows = []; editIndex = -1;
  $('invoiceNo').value = '';
  $('invoiceDate').value = new Date().toLocaleDateString('en-GB');
  $('savedCompanySearch').value = '';
  $('custName').value = '';
  $('custAddress').value = '';
  $('clientGstn').value = '';
  $('vehNo').value = '';
  $('ewNo').value = '';
  $('cgstRate').value = 0; $('sgstRate').value = 0; $('igstRate').value = 0; $('freight').value = 0;
  
  ['invoiceNo', 'invoiceDate', 'custName', 'custAddress', 'clientGstn', 'vehNo', 'ewNo'].forEach(id => $(id).classList.remove('input-error'));

  renderRows(); updateHeader();
});

// Escape HTML
function escapeHtml(str){
  if(!str && str !== 0) return '';
  return String(str).replace(/[&<>"]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s]));
}

// Amount to Indian words
function toIndianCurrency(num){
  num = Number(num);
  const defaultText = typeof SUMMARY_LABELS !== 'undefined' ? SUMMARY_LABELS.defaultTotalWords : 'Zero Rupees Only';
  if (isNaN(num) || num === 0) return defaultText;
  const words = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten",
                 "Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
  const tens = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
  function numToWords(n){
    if(n < 20) return words[n];
    if(n < 100) return tens[Math.floor(n/10)] + (n%10 ? " " + words[n%10] : "");
    if(n < 1000) return words[Math.floor(n/100)] + " Hundred" + (n%100 ? " " + words[n%10] : "");
    if(n < 100000) return numToWords(Math.floor(n/1000)) + " Thousand" + (n%1000 ? " " + numToWords(n%1000) : "");
    if(n < 10000000) return numToWords(Math.floor(n/100000)) + " Lakh" + (n%100000 ? " " + numToWords(n%100000) : "");
    return numToWords(Math.floor(n/10000000)) + " Crore" + (n%10000000 ? " " + numToWords(n%10000000) : "");
  }
  const n = Math.floor(Math.abs(num));
  return numToWords(n) + " Rupees Only";
}

// Initializer on Page Load
window.addEventListener('DOMContentLoaded', () => {
  populateAllUILabels();
  setupInputErrorClearing();
  renderRows();
  renderSavedList();
  refreshSavedCompanyDropdown(); // Initialize saved company dropdown

  // History Button Event Listener
  const btnHistory = $('btnOpenHistory');
  if (btnHistory) {
    btnHistory.addEventListener('click', () => {
      window.location.href = 'history/history.html';
    });
  }

  // Auto load invoice if navigating back from History screen
  const autoLoadId = sessionStorage.getItem('auto_load_invoice_id');
  if (autoLoadId) {
    sessionStorage.removeItem('auto_load_invoice_id');
    loadSavedInvoice(Number(autoLoadId));
  }
});