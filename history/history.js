// DOM Elements
const historyDateFilter = document.getElementById('historyDateFilter');
const historyFilesGrid = document.getElementById('historyFilesGrid');

// Initial Render on Page Load
renderHistoryFiles();

// Event Listener for Date Filter Dropdown
if (historyDateFilter) {
  historyDateFilter.addEventListener('change', renderHistoryFiles);
}

// Helper Function: Date Formatting (dd/mm/yyyy, hh:mm AM/PM)
function formatDateTime(dateInput) {
  const dateObj = new Date(dateInput);
  if (isNaN(dateObj.getTime())) return 'N/A';

  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();

  let hours = dateObj.getHours();
  const minutes = String(dateObj.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 hour ko 12 banayein
  const strHours = String(hours).padStart(2, '0');

  return `${day}/${month}/${year}, ${strHours}:${minutes} ${ampm}`;
}

// Render Filtered History Files
function renderHistoryFiles() {
  historyFilesGrid.innerHTML = '';
  
  // Storage Key from constants.js or Fallback
  const storageKey = typeof SAVED_STORAGE_KEY !== 'undefined' ? SAVED_STORAGE_KEY : 'alsudyog_invoices_v1';
  const allInvoices = JSON.parse(localStorage.getItem(storageKey) || '[]');

  if (allInvoices.length === 0) {
    historyFilesGrid.innerHTML = '<div class="empty-history">📂 No saved invoices found in history.</div>';
    return;
  }

  // By default 'today' select hoga
  const selectedFilter = historyDateFilter ? historyDateFilter.value : 'today';
  const now = new Date();

  // Selected Option के हिसाब से फ़िल्टर करें
  const filteredInvoices = allInvoices.filter(item => {
    // Saved timestamp prefer karein, nahi to item.id (timestamp)
    const savedDate = new Date((item.data && item.data.savedAt) ? item.data.savedAt : item.id);

    if (selectedFilter === 'today') {
      return savedDate.toDateString() === now.toDateString();
    } 
    else if (selectedFilter === 'this_month') {
      return savedDate.getMonth() === now.getMonth() && savedDate.getFullYear() === now.getFullYear();
    } 
    else if (selectedFilter === '3_months') {
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(now.getMonth() - 3);
      return savedDate >= threeMonthsAgo;
    } 
    else if (selectedFilter === '6_months') {
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(now.getMonth() - 6);
      return savedDate >= sixMonthsAgo;
    } 
    else if (selectedFilter === 'this_year') {
      return savedDate.getFullYear() === now.getFullYear();
    }
    return true;
  });

  if (filteredInvoices.length === 0) {
    const filterText = selectedFilter.replace('_', ' ');
    historyFilesGrid.innerHTML = `<div class="empty-history">📂 No invoices found for "${filterText.toUpperCase()}".</div>`;
    return;
  }

  // Latests Invoices pehle dikhane ke liye reverse karein
  filteredInvoices.slice().reverse().forEach(item => {
    const card = document.createElement('div');
    card.className = 'history-card';

    // Date & Time formatting
    const rawDate = (item.data && item.data.savedAt) ? item.data.savedAt : item.id;
    const formattedDateTime = formatDateTime(rawDate);

    const grandTotal = (item.data && item.data.summary) ? item.data.summary.grandTotal : '0.00';

    card.innerHTML = `
      <div>
        <div class="history-card-header">📄 ${escapeHtml(item.name)}</div>
        <div class="history-card-meta">
          📅 <strong>Saved On:</strong> ${formattedDateTime}<br>
          💰 <strong>Grand Total:</strong> ₹${grandTotal}
        </div>
      </div>
      <div class="history-card-actions">
        <button class="btn-card btn-open" data-id="${item.id}">Open / Edit</button>
        <button class="btn-card btn-delete" data-id="${item.id}">Delete</button>
      </div>
    `;

    // Event Listeners for Buttons
    card.querySelector('.btn-open').addEventListener('click', () => openInvoice(item.id));
    card.querySelector('.btn-delete').addEventListener('click', () => deleteInvoice(item.id));

    historyFilesGrid.appendChild(card);
  });
}

// Invoice load karke main page par wapas jayein
function openInvoice(id) {
  sessionStorage.setItem('auto_load_invoice_id', id);
  window.location.href = '../index.html';
}

// LocalStorage se delete karein
function deleteInvoice(id) {
  if (confirm('Are you sure you want to delete this invoice from history?')) {
    const storageKey = typeof SAVED_STORAGE_KEY !== 'undefined' ? SAVED_STORAGE_KEY : 'alsudyog_invoices_v1';
    let all = JSON.parse(localStorage.getItem(storageKey) || '[]');
    all = all.filter(i => i.id !== id);
    localStorage.setItem(storageKey, JSON.stringify(all));
    renderHistoryFiles();
  }
}

// Utility: Escape HTML
function escapeHtml(str) {
  if (!str && str !== 0) return '';
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[s]));
}