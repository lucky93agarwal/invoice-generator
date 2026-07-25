# 📄 Invoice Generator (ALS UDYOG)

An offline-first, light-weight, and fast **GST Tax Invoice Generator** web application built with vanilla HTML5, CSS3, and JavaScript.

---

## ✨ Features

* **Offline Capabilities:** Fully works without an active internet connection.
* **Customer Auto-Fill:** Upload Customer Excel sheets (`.xlsx`, `.xls`) to quickly fill client details.
* **Validation & Alerts:** Built-in form validation with error highlight borders and top-right Toast Notifications.
* **Auto Calculations:** Instant calculation of Item Amounts, CGST, SGST, IGST, Freight, Round Off, and Grand Total.
* **Amount in Words:** Automatically converts Grand Total into Indian Currency words (Rupees Only).
* **Local Storage & History:** Save invoices locally in browser storage with timestamps (`dd-mm-yyyy hh:mm:ss`) and view/manage them in the **Invoice History** page with custom date filters (Today, This Month, etc.).
* **Export & Print:** High-quality PDF export powered by `jspdf` and `html2canvas`.

---

## 📁 Project Structure

```text
INVOICEPROJECT/
│
├── css/
│   └── style.css          # Core application styling
├── js/
│   ├── constants.js       # App labels, company & bank configurations
│   └── script.js          # Main business logic, form validation, and PDF generation
├── history/
│   ├── history.html       # Saved invoices history view
│   ├── history.css        # History page styling
│   └── history.js         # Date filtering & history retrieval logic
├── index.html             # Main invoice creation interface
└── README.md              # Project documentation
