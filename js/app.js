/**
 * ADSSU e-Forms — Government Financial Portal | NGA Accounting Suite
 * Core Application Engine & Event Controller
 */

(function () {
  'use strict';

  // Forms Metadata Registry
  const FORMS_CONFIG = {
    'app61': { title: 'Appendix 61 — PURCHASE ORDER', shortTitle: 'Purchase Order (PO)', appendix: 'App 61', category: 'Procurement & Inventory' },
    'app60': { title: 'Appendix 60 — PURCHASE REQUEST', shortTitle: 'Purchase Request (PR)', appendix: 'App 60', category: 'Procurement & Inventory' },
    'app57': { title: 'Appendix 57 — SUPPLIES LEDGER CARD', shortTitle: 'Supplies Ledger Card (SLC)', appendix: 'App 57', category: 'Procurement & Inventory' },
    'app58': { title: 'Appendix 58 — STOCK CARD', shortTitle: 'Stock Card (SC)', appendix: 'App 58', category: 'Procurement & Inventory' },
    'app32': { title: 'Appendix 32 — DISBURSEMENT VOUCHER', shortTitle: 'Disbursement Voucher (DV)', appendix: 'App 32', category: 'Disbursement & Settlement' },
    'app44': { title: 'Appendix 44 — LIQUIDATION REPORT', shortTitle: 'Liquidation Report (LR)', appendix: 'App 44', category: 'Disbursement & Settlement' },
    'app36': { title: 'Appendix 36 — JOURNAL ENTRY VOUCHER', shortTitle: 'Journal Entry Voucher (JEV)', appendix: 'App 36', category: 'Ledgers & Bookkeeping' },
    'app5':  { title: 'Appendix 5 — GENERAL LEDGER', shortTitle: 'General Ledger (GL)', appendix: 'App 5', category: 'Ledgers & Bookkeeping' },
    'app6':  { title: 'Appendix 6 — SUBSIDIARY LEDGER', shortTitle: 'Subsidiary Ledger (SL)', appendix: 'App 6', category: 'Ledgers & Bookkeeping' }
  };

  const STORAGE_PREFIX = 'ADSSU_GAM_FORM_';
  let currentActiveForm = 'app61';
  let saveDebounceTimer = null;

  
  const GAMApp = {
    init() {
      this.initClock();
      this.initSearch();
      this.initNavigation();
      this.initToolbarActions();
      this.initAutoCalculations();

      // Restore last viewed form or default to Purchase Order
      const savedForm = localStorage.getItem('ADSSU_ACTIVE_FORM');
      if (savedForm && FORMS_CONFIG[savedForm]) {
        currentActiveForm = savedForm;
      }

      this.switchForm(currentActiveForm);
    },

    // ------------------------------------------------------------------------
    // Live Philippine Standard Time (PST) Clock
    // ------------------------------------------------------------------------
    initClock() {
      const clockElement = document.getElementById('pst-clock-text');
      if (!clockElement) return;

      const updateTime = () => {
        const now = new Date();
        const options = {
          timeZone: 'Asia/Manila',
          weekday: 'short',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        };
        try {
          const formatter = new Intl.DateTimeFormat('en-PH', options);
          clockElement.textContent = formatter.format(now) + ' PST';
        } catch (e) {
          clockElement.textContent = now.toLocaleString('en-US') + ' PST';
        }
      };

      updateTime();
      setInterval(updateTime, 1000);
    },

    // ------------------------------------------------------------------------
    // Search Forms Real-time Filter
    // ------------------------------------------------------------------------
    initSearch() {
      const searchInput = document.getElementById('form-search');
      const noResults = document.getElementById('no-search-results');
      if (!searchInput) return;

      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const links = document.querySelectorAll('.nav-link');
        let matchedCount = 0;

        links.forEach(link => {
          const text = link.textContent.toLowerCase();
          const formKey = link.getAttribute('data-form');
          const config = FORMS_CONFIG[formKey];
          const matches = text.includes(query) || (config && config.title.toLowerCase().includes(query));

          if (matches || !query) {
            link.parentElement.style.display = 'block';
            matchedCount++;
          } else {
            link.parentElement.style.display = 'none';
          }
        });

        // Hide section headers if all items inside are hidden
        document.querySelectorAll('.nav-group').forEach(group => {
          const visibleItems = group.querySelectorAll('li[style="display: block;"], li:not([style*="display: none"])');
          const groupTitle = group.querySelector('.nav-group-title');
          if (groupTitle) {
            groupTitle.style.display = visibleItems.length === 0 && query ? 'none' : 'flex';
          }
        });

        if (noResults) {
          noResults.style.display = matchedCount === 0 && query ? 'block' : 'none';
        }
      });
    },

    // ------------------------------------------------------------------------
    // Navigation / Form Switching
    // ------------------------------------------------------------------------
    initNavigation() {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const formKey = link.getAttribute('data-form');
          if (formKey && formKey !== currentActiveForm) {
            this.switchForm(formKey);
          }
          // Close mobile sidebar if open
          document.querySelector('.sidebar')?.classList.remove('open');
        });
      });

      // Mobile Menu Toggle
      const menuBtn = document.getElementById('mobile-menu-btn');
      const sidebar = document.querySelector('.sidebar');
      if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => {
          sidebar.classList.toggle('open');
        });
      }
    },

    switchForm(formKey) {
      if (!FORMS_CONFIG[formKey]) return;
      currentActiveForm = formKey;
      localStorage.setItem('ADSSU_ACTIVE_FORM', formKey);

      // Update Nav active styling
      document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('data-form') === formKey) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });

      // Update Toolbar Heading & Breadcrumbs
      const headingEl = document.getElementById('toolbar-form-title');
      if (headingEl) {
        headingEl.textContent = FORMS_CONFIG[formKey].title;
      }
      const bCat = document.getElementById('breadcrumb-category');
      const bForm = document.getElementById('breadcrumb-form');
      if (bCat) bCat.textContent = FORMS_CONFIG[formKey].category;
      if (bForm) bForm.textContent = FORMS_CONFIG[formKey].shortTitle;

      // Render Template
      const canvas = document.getElementById('form-canvas-container');
      if (!canvas) return;

      const templateMethod = 'render' + formKey.charAt(0).toUpperCase() + formKey.slice(1);
      if (typeof window.GAMTemplates[templateMethod] === 'function') {
        canvas.innerHTML = window.GAMTemplates[templateMethod]();
      } else {
        canvas.innerHTML = '<div class="p-4 text-center">Form template not found.</div>';
        return;
      }

      // Check if local storage has data for this form
      const savedData = this.getFormData(formKey);
      if (savedData && Object.keys(savedData).length > 0) {
        this.populateFormData(formKey, savedData);
      } else {
        // Initialize default empty rows
        this.initDefaultRows(formKey);
      }

      // Run calculations
      this.calculateCurrentForm();
    },

    // ------------------------------------------------------------------------
    // Initial Default Rows when blank
    // ------------------------------------------------------------------------
    initDefaultRows(formKey) {
      switch (formKey) {
        case 'app61': // PO
          this.addRow('app61');
          this.addRow('app61');
          break;
        case 'app60': // PR
          this.addRow('app60');
          this.addRow('app60');
          break;
        case 'app32': // DV
          this.addRow('app32');
          this.addEntryRow('app32');
          this.addEntryRow('app32');
          break;
        case 'app36': // JEV
          this.addRow('app36');
          this.addRow('app36');
          break;
        case 'app44': // LR
          this.addRow('app44');
          this.addRow('app44');
          break;
        case 'app57': // SLC
          this.addRow('app57');
          break;
        case 'app58': // SC
          this.addRow('app58');
          break;
        case 'app5': // GL
          this.addRow('app5');
          this.addRow('app5');
          break;
        case 'app6': // SL
          this.addRow('app6');
          this.addRow('app6');
          break;
      }
    },

    // ------------------------------------------------------------------------
    // Dynamic Row Insertion & Deletion
    // ------------------------------------------------------------------------
    addRow(formKey) {
      let tbody, rowHtml = '';

      switch (formKey) {
        case 'app61': // Purchase Order
          tbody = document.getElementById('app61-tbody');
          rowHtml = `
            <tr class="po-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="text" class="gam-input" placeholder="Stock/Prop No." /></td>
              <td><input type="text" class="gam-input text-center" placeholder="unit" /></td>
              <td><input type="text" class="gam-input" placeholder="Description of item/article..." /></td>
              <td><input type="number" step="any" min="0" class="gam-input text-right calc-qty" placeholder="0" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-unitcost" placeholder="0.00" /></td>
              <td class="text-right font-bold calc-row-amount">₱ 0.00</td>
            </tr>
          `;
          break;

        case 'app60': // Purchase Request
          tbody = document.getElementById('app60-tbody');
          rowHtml = `
            <tr class="pr-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="text" class="gam-input" placeholder="Stock/Prop No." /></td>
              <td><input type="text" class="gam-input text-center" placeholder="unit" /></td>
              <td><input type="text" class="gam-input" placeholder="Item Description..." /></td>
              <td><input type="number" step="any" min="0" class="gam-input text-right calc-qty" placeholder="0" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-unitcost" placeholder="0.00" /></td>
              <td class="text-right font-bold calc-row-amount">₱ 0.00</td>
            </tr>
          `;
          break;

        case 'app32': // Disbursement Voucher - Main Particulars
          tbody = document.getElementById('app32-particulars-tbody');
          rowHtml = `
            <tr class="dv-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><textarea class="gam-textarea" rows="2" placeholder="State particulars, invoices, delivery receipts..."></textarea></td>
              <td><input type="text" class="gam-input text-center" placeholder="Resp. Center" /></td>
              <td><input type="text" class="gam-input text-center" placeholder="MFO/PAP" /></td>
              <td><input type="number" step="0.01" class="gam-input text-right font-bold calc-amount" placeholder="0.00" /></td>
            </tr>
          `;
          break;

        case 'app36': // Journal Entry Voucher
          tbody = document.getElementById('app36-tbody');
          rowHtml = `
            <tr class="jev-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="text" class="gam-input text-center" placeholder="Resp Center" /></td>
              <td><textarea class="gam-textarea" rows="2" placeholder="Account Title & Explanation..."></textarea></td>
              <td><input type="text" class="gam-input text-center" placeholder="UACS Object Code" /></td>
              <td><input type="text" class="gam-input text-center" placeholder="Ref" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-debit" placeholder="0.00" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-credit" placeholder="0.00" /></td>
            </tr>
          `;
          break;

        case 'app44': // Liquidation Report
          tbody = document.getElementById('app44-tbody');
          rowHtml = `
            <tr class="lr-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="text" class="gam-input" placeholder="Expense description / Ticket / Hotel / OR details..." /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right font-bold calc-amount" placeholder="0.00" /></td>
            </tr>
          `;
          break;

        case 'app57': // Supplies Ledger Card
          tbody = document.getElementById('app57-tbody');
          rowHtml = `
            <tr class="slc-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="date" class="gam-input text-xs" /></td>
              <td><input type="text" class="gam-input text-xs" placeholder="Ref (PO/RIS)" /></td>
              <!-- Receipt -->
              <td><input type="number" step="any" min="0" class="gam-input text-right text-xs calc-rec-qty" placeholder="0" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right text-xs calc-rec-cost" placeholder="0.00" /></td>
              <td class="text-right text-xs font-bold calc-rec-total">₱ 0.00</td>
              <!-- Issue -->
              <td><input type="number" step="any" min="0" class="gam-input text-right text-xs calc-iss-qty" placeholder="0" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right text-xs calc-iss-cost" placeholder="0.00" /></td>
              <td class="text-right text-xs font-bold calc-iss-total">₱ 0.00</td>
              <!-- Balance -->
              <td class="text-right text-xs font-bold calc-bal-qty">0</td>
              <td class="text-right text-xs calc-bal-cost">₱ 0.00</td>
              <td class="text-right text-xs font-bold calc-bal-total">₱ 0.00</td>
              <td><input type="text" class="gam-input text-xs text-center" placeholder="e.g. 60 days" /></td>
            </tr>
          `;
          break;

        case 'app58': // Stock Card
          tbody = document.getElementById('app58-tbody');
          rowHtml = `
            <tr class="sc-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="date" class="gam-input" /></td>
              <td><input type="text" class="gam-input" placeholder="Reference No." /></td>
              <td><input type="number" step="any" min="0" class="gam-input text-right calc-rec-qty" placeholder="0" /></td>
              <td><input type="number" step="any" min="0" class="gam-input text-right calc-iss-qty" placeholder="0" /></td>
              <td><input type="text" class="gam-input" placeholder="Issuing Office / Department" /></td>
              <td class="text-right font-bold calc-bal-qty">0</td>
              <td><input type="text" class="gam-input text-center" placeholder="e.g. 90 days" /></td>
            </tr>
          `;
          break;

        case 'app5': // General Ledger
          tbody = document.getElementById('app5-tbody');
          rowHtml = `
            <tr class="gl-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="date" class="gam-input" /></td>
              <td><input type="text" class="gam-input" placeholder="Particulars / Transaction details..." /></td>
              <td><input type="text" class="gam-input" placeholder="JEV Ref." /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-debit" placeholder="0.00" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-credit" placeholder="0.00" /></td>
              <td class="text-right font-bold calc-balance">₱ 0.00</td>
            </tr>
          `;
          break;

        case 'app6': // Subsidiary Ledger
          tbody = document.getElementById('app6-tbody');
          rowHtml = `
            <tr class="sl-item-row">
              <td class="text-center col-action no-print">
                <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
              </td>
              <td><input type="date" class="gam-input" /></td>
              <td><input type="text" class="gam-input" placeholder="Particulars..." /></td>
              <td><input type="text" class="gam-input" placeholder="Ref." /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-debit" placeholder="0.00" /></td>
              <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-credit" placeholder="0.00" /></td>
              <td class="text-right font-bold calc-balance">₱ 0.00</td>
            </tr>
          `;
          break;
      }

      if (tbody && rowHtml) {
        tbody.insertAdjacentHTML('beforeend', rowHtml);
        this.calculateCurrentForm();
        this.queueAutoSave();
      }
    },

    // DV Section B Accounting Entry Rows
    addEntryRow(formKey) {
      if (formKey !== 'app32') return;
      const tbody = document.getElementById('app32-entries-tbody');
      if (!tbody) return;

      const rowHtml = `
        <tr class="dv-entry-row">
          <td class="text-center col-action no-print">
            <button type="button" class="btn-row-del" onclick="window.GAMApp.deleteRow(this)" title="Delete Row">×</button>
          </td>
          <td><input type="text" class="gam-input" placeholder="Account Title (e.g. Due to BIR)" /></td>
          <td><input type="text" class="gam-input text-center" placeholder="UACS Code" /></td>
          <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-entry-debit" placeholder="0.00" /></td>
          <td><input type="number" step="0.01" min="0" class="gam-input text-right calc-entry-credit" placeholder="0.00" /></td>
        </tr>
      `;
      tbody.insertAdjacentHTML('beforeend', rowHtml);
      this.calculateCurrentForm();
      this.queueAutoSave();
    },

    deleteRow(button) {
      const row = button.closest('tr');
      if (row) {
        row.remove();
        this.calculateCurrentForm();
        this.queueAutoSave();
      }
    },

    // ------------------------------------------------------------------------
    // Calculation Engine
    // ------------------------------------------------------------------------
    initAutoCalculations() {
      const canvas = document.getElementById('form-canvas-container');
      if (!canvas) return;

      canvas.addEventListener('input', (e) => {
        this.calculateCurrentForm();
        this.queueAutoSave();
      });

      canvas.addEventListener('change', (e) => {
        this.calculateCurrentForm();
        this.queueAutoSave();
      });
    },

    calculateCurrentForm() {
      const formKey = currentActiveForm;
      const calc = window.GAMCalculations;

      switch (formKey) {
        // ------------------ Appendix 61: Purchase Order ------------------
        case 'app61': {
          let grandTotal = 0;
          document.querySelectorAll('#app61-tbody .po-item-row').forEach(row => {
            const qty = calc.parseNumber(row.querySelector('.calc-qty')?.value);
            const unitCost = calc.parseNumber(row.querySelector('.calc-unitcost')?.value);
            const rowTotal = qty * unitCost;
            grandTotal += rowTotal;

            const rowAmountEl = row.querySelector('.calc-row-amount');
            if (rowAmountEl) {
              rowAmountEl.textContent = '₱ ' + calc.formatCurrency(rowTotal);
            }
          });

          const grandTotalEl = document.getElementById('app61-grand-total');
          const wordsEl = document.getElementById('app61-amount-in-words');
          const fundsAvailableInput = document.getElementById('app61-funds-available');
          const orsAmountInput = document.getElementById('app61-ors-amount');

          if (grandTotalEl) grandTotalEl.textContent = '₱ ' + calc.formatCurrency(grandTotal);
          if (wordsEl) wordsEl.textContent = calc.numberToPesoWords(grandTotal);

          // Auto-sync Funds Available and ORS/BURS Amount if empty or matching previous
          if (fundsAvailableInput && (!fundsAvailableInput.value || fundsAvailableInput.dataset.autoSynced === 'true')) {
            fundsAvailableInput.value = '₱ ' + calc.formatCurrency(grandTotal);
            fundsAvailableInput.dataset.autoSynced = 'true';
          }
          if (orsAmountInput && (!orsAmountInput.value || orsAmountInput.dataset.autoSynced === 'true')) {
            orsAmountInput.value = '₱ ' + calc.formatCurrency(grandTotal);
            orsAmountInput.dataset.autoSynced = 'true';
          }
          break;
        }

        // ------------------ Appendix 60: Purchase Request ------------------
        case 'app60': {
          let grandTotal = 0;
          document.querySelectorAll('#app60-tbody .pr-item-row').forEach(row => {
            const qty = calc.parseNumber(row.querySelector('.calc-qty')?.value);
            const unitCost = calc.parseNumber(row.querySelector('.calc-unitcost')?.value);
            const rowTotal = qty * unitCost;
            grandTotal += rowTotal;

            const rowAmountEl = row.querySelector('.calc-row-amount');
            if (rowAmountEl) {
              rowAmountEl.textContent = '₱ ' + calc.formatCurrency(rowTotal);
            }
          });

          const grandTotalEl = document.getElementById('app60-grand-total');
          const wordsEl = document.getElementById('app60-amount-in-words');
          if (grandTotalEl) grandTotalEl.textContent = '₱ ' + calc.formatCurrency(grandTotal);
          if (wordsEl) wordsEl.textContent = calc.numberToPesoWords(grandTotal);
          break;
        }

        // ------------------ Appendix 32: Disbursement Voucher --------------
        case 'app32': {
          // Main particulars sum
          let amountDue = 0;
          document.querySelectorAll('#app32-particulars-tbody .dv-item-row').forEach(row => {
            const amt = calc.parseNumber(row.querySelector('.calc-amount')?.value);
            amountDue += amt;
          });
          const dueEl = document.getElementById('app32-amount-due');
          if (dueEl) dueEl.textContent = '₱ ' + calc.formatCurrency(amountDue);

          // Accounting entries sum
          let totalDebit = 0;
          let totalCredit = 0;
          document.querySelectorAll('#app32-entries-tbody .dv-entry-row').forEach(row => {
            const dr = calc.parseNumber(row.querySelector('.calc-entry-debit')?.value);
            const cr = calc.parseNumber(row.querySelector('.calc-entry-credit')?.value);
            totalDebit += dr;
            totalCredit += cr;
          });

          const totalDrEl = document.getElementById('app32-entries-total-debit');
          const totalCrEl = document.getElementById('app32-entries-total-credit');
          if (totalDrEl) totalDrEl.textContent = '₱ ' + calc.formatCurrency(totalDebit);
          if (totalCrEl) totalCrEl.textContent = '₱ ' + calc.formatCurrency(totalCredit);
          break;
        }

        // ------------------ Appendix 36: Journal Entry Voucher ------------
        case 'app36': {
          let totalDebit = 0;
          let totalCredit = 0;
          document.querySelectorAll('#app36-tbody .jev-item-row').forEach(row => {
            const dr = calc.parseNumber(row.querySelector('.calc-debit')?.value);
            const cr = calc.parseNumber(row.querySelector('.calc-credit')?.value);
            totalDebit += dr;
            totalCredit += cr;
          });

          const totalDrEl = document.getElementById('app36-total-debit');
          const totalCrEl = document.getElementById('app36-total-credit');
          if (totalDrEl) totalDrEl.textContent = '₱ ' + calc.formatCurrency(totalDebit);
          if (totalCrEl) totalCrEl.textContent = '₱ ' + calc.formatCurrency(totalCredit);
          break;
        }

        // ------------------ Appendix 44: Liquidation Report ---------------
        case 'app44': {
          let totalSpent = 0;
          document.querySelectorAll('#app44-tbody .lr-item-row').forEach(row => {
            const amt = calc.parseNumber(row.querySelector('.calc-amount')?.value);
            totalSpent += amt;
          });

          const totalSpentEl = document.getElementById('app44-total-spent');
          if (totalSpentEl) totalSpentEl.textContent = '₱ ' + calc.formatCurrency(totalSpent);

          const advAmt = calc.parseNumber(document.getElementById('app44-adv-amount')?.value);
          const refAmt = calc.parseNumber(document.getElementById('app44-ref-amount')?.value);

          // Net calculation:
          // If total spent > cash advance - refunded => University reimburses claimant
          // Net = Total Spent - Cash Advance + Refunded
          const netReimbursable = totalSpent - advAmt + refAmt;
          const netAmountEl = document.getElementById('app44-net-amount');
          const reimbLabelEl = document.getElementById('app44-reimb-label');

          if (netAmountEl && reimbLabelEl) {
            if (netReimbursable >= 0) {
              reimbLabelEl.textContent = 'AMOUNT TO BE REIMBURSED:';
              netAmountEl.textContent = '₱ ' + calc.formatCurrency(netReimbursable);
              netAmountEl.className = 'text-right font-bold text-emerald-800';
            } else {
              reimbLabelEl.textContent = 'EXCESS CASH ADVANCE TO BE REFUNDED:';
              netAmountEl.textContent = '₱ ' + calc.formatCurrency(Math.abs(netReimbursable));
              netAmountEl.className = 'text-right font-bold text-amber-800';
            }
          }
          break;
        }

        // ------------------ Appendix 57: Supplies Ledger Card -------------
        case 'app57': {
          let runningQty = 0;
          let runningCost = 0;
          let totRecQty = 0;
          let totRecCost = 0;
          let totIssQty = 0;
          let totIssCost = 0;

          document.querySelectorAll('#app57-tbody .slc-item-row').forEach(row => {
            const recQty = calc.parseNumber(row.querySelector('.calc-rec-qty')?.value);
            const recUnitCost = calc.parseNumber(row.querySelector('.calc-rec-cost')?.value);
            const recTotal = recQty * recUnitCost;

            const issQty = calc.parseNumber(row.querySelector('.calc-iss-qty')?.value);
            const issUnitCost = calc.parseNumber(row.querySelector('.calc-iss-cost')?.value);
            const issTotal = issQty * issUnitCost;

            const recTotEl = row.querySelector('.calc-rec-total');
            const issTotEl = row.querySelector('.calc-iss-total');
            if (recTotEl) recTotEl.textContent = recTotal > 0 ? '₱ ' + calc.formatCurrency(recTotal) : '-';
            if (issTotEl) issTotEl.textContent = issTotal > 0 ? '₱ ' + calc.formatCurrency(issTotal) : '-';

            runningQty = runningQty + recQty - issQty;
            runningCost = runningCost + recTotal - issTotal;
            if (runningQty < 0) runningQty = 0;
            if (runningCost < 0) runningCost = 0;

            const balUnitCost = runningQty > 0 ? (runningCost / runningQty) : 0;

            const balQtyEl = row.querySelector('.calc-bal-qty');
            const balCostEl = row.querySelector('.calc-bal-cost');
            const balTotalEl = row.querySelector('.calc-bal-total');

            if (balQtyEl) balQtyEl.textContent = runningQty.toLocaleString('en-PH');
            if (balCostEl) balCostEl.textContent = balUnitCost > 0 ? '₱ ' + calc.formatCurrency(balUnitCost) : '-';
            if (balTotalEl) balTotalEl.textContent = runningCost > 0 ? '₱ ' + calc.formatCurrency(runningCost) : '-';

            totRecQty += recQty;
            totRecCost += recTotal;
            totIssQty += issQty;
            totIssCost += issTotal;
          });

          const elRecQty = document.getElementById('app57-tot-rec-qty');
          const elRecCost = document.getElementById('app57-tot-rec-cost');
          const elIssQty = document.getElementById('app57-tot-iss-qty');
          const elIssCost = document.getElementById('app57-tot-iss-cost');
          const elBalQty = document.getElementById('app57-curr-bal-qty');
          const elBalCost = document.getElementById('app57-curr-bal-cost');

          if (elRecQty) elRecQty.textContent = totRecQty.toLocaleString('en-PH');
          if (elRecCost) elRecCost.textContent = '₱ ' + calc.formatCurrency(totRecCost);
          if (elIssQty) elIssQty.textContent = totIssQty.toLocaleString('en-PH');
          if (elIssCost) elIssCost.textContent = '₱ ' + calc.formatCurrency(totIssCost);
          if (elBalQty) elBalQty.textContent = runningQty.toLocaleString('en-PH');
          if (elBalCost) elBalCost.textContent = '₱ ' + calc.formatCurrency(runningCost);
          break;
        }

        // ------------------ Appendix 58: Stock Card -----------------------
        case 'app58': {
          let runningQty = 0;
          let totRec = 0;
          let totIss = 0;

          document.querySelectorAll('#app58-tbody .sc-item-row').forEach(row => {
            const recQty = calc.parseNumber(row.querySelector('.calc-rec-qty')?.value);
            const issQty = calc.parseNumber(row.querySelector('.calc-iss-qty')?.value);

            runningQty = runningQty + recQty - issQty;
            if (runningQty < 0) runningQty = 0;

            const balQtyEl = row.querySelector('.calc-bal-qty');
            if (balQtyEl) balQtyEl.textContent = runningQty.toLocaleString('en-PH');

            totRec += recQty;
            totIss += issQty;
          });

          const elTotRec = document.getElementById('app58-tot-rec-qty');
          const elTotIss = document.getElementById('app58-tot-iss-qty');
          const elCurBal = document.getElementById('app58-curr-bal-qty');

          if (elTotRec) elTotRec.textContent = totRec.toLocaleString('en-PH');
          if (elTotIss) elTotIss.textContent = totIss.toLocaleString('en-PH');
          if (elCurBal) elCurBal.textContent = runningQty.toLocaleString('en-PH');
          break;
        }

        // ------------------ Appendix 5: General Ledger -------------------
        case 'app5': {
          let runningBal = 0;
          let totDebit = 0;
          let totCredit = 0;

          document.querySelectorAll('#app5-tbody .gl-item-row').forEach(row => {
            const debit = calc.parseNumber(row.querySelector('.calc-debit')?.value);
            const credit = calc.parseNumber(row.querySelector('.calc-credit')?.value);

            runningBal = runningBal + debit - credit;
            totDebit += debit;
            totCredit += credit;

            const balEl = row.querySelector('.calc-balance');
            if (balEl) balEl.textContent = '₱ ' + calc.formatCurrency(runningBal);
          });

          const elTotDr = document.getElementById('app5-total-debit');
          const elTotCr = document.getElementById('app5-total-credit');
          const elEndBal = document.getElementById('app5-ending-balance');

          if (elTotDr) elTotDr.textContent = '₱ ' + calc.formatCurrency(totDebit);
          if (elTotCr) elTotCr.textContent = '₱ ' + calc.formatCurrency(totCredit);
          if (elEndBal) elEndBal.textContent = '₱ ' + calc.formatCurrency(runningBal);
          break;
        }

        // ------------------ Appendix 6: Subsidiary Ledger ----------------
        case 'app6': {
          let runningBal = 0;
          let totDebit = 0;
          let totCredit = 0;

          document.querySelectorAll('#app6-tbody .sl-item-row').forEach(row => {
            const debit = calc.parseNumber(row.querySelector('.calc-debit')?.value);
            const credit = calc.parseNumber(row.querySelector('.calc-credit')?.value);

            runningBal = runningBal + debit - credit;
            totDebit += debit;
            totCredit += credit;

            const balEl = row.querySelector('.calc-balance');
            if (balEl) balEl.textContent = '₱ ' + calc.formatCurrency(runningBal);
          });

          const elTotDr = document.getElementById('app6-total-debit');
          const elTotCr = document.getElementById('app6-total-credit');
          const elEndBal = document.getElementById('app6-ending-balance');

          if (elTotDr) elTotDr.textContent = '₱ ' + calc.formatCurrency(totDebit);
          if (elTotCr) elTotCr.textContent = '₱ ' + calc.formatCurrency(totCredit);
          if (elEndBal) elEndBal.textContent = '₱ ' + calc.formatCurrency(runningBal);
          break;
        }
      }
    },

    // ------------------------------------------------------------------------
    // Toolbar Actions: Sample Data, Clear, Export, Print
    // ------------------------------------------------------------------------
    initToolbarActions() {
      // 1. Sample Data
      document.getElementById('btn-sample-data')?.addEventListener('click', () => {
        this.loadSampleDataForCurrent();
      });

      // 2. Clear Form
      document.getElementById('btn-clear-form')?.addEventListener('click', () => {
        this.clearCurrentForm();
      });

      // 3. Export to Excel
      document.getElementById('btn-export-excel')?.addEventListener('click', () => {
        this.exportToExcel();
      });

      // 4. Export to Word
      document.getElementById('btn-export-word')?.addEventListener('click', () => {
        this.exportToWord();
      });

      // 5. Print / Save to PDF
      document.getElementById('btn-print-pdf')?.addEventListener('click', () => {
        this.printForm();
      });
    },

    // ------------------------------------------------------------------------
    // Sample Data Loader
    // ------------------------------------------------------------------------
    loadSampleDataForCurrent() {
      const formKey = currentActiveForm;
      const sample = window.GAMSampleData[formKey];
      if (!sample) {
        this.showToast('No sample data found for this form.', 'warning');
        return;
      }

      this.populateFormData(formKey, sample);
      this.calculateCurrentForm();
      this.saveFormData(formKey);
      this.showToast(`Loaded authentic sample data for ${FORMS_CONFIG[formKey].shortTitle}`, 'success');
    },

    populateFormData(formKey, data) {
      // Direct field mappings
      for (const key in data) {
        if (key === 'rows' || key === 'items' || key === 'particulars' || key === 'accountingEntries' || key === 'entries') {
          continue;
        }
        // kebab-case element ID matching
        const kebabKey = key.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
        const element = document.getElementById(`${formKey}-${kebabKey}`);
        if (element) {
          if (element.type === 'radio') {
            const radio = document.querySelector(`input[name="${formKey}-${kebabKey}"][value="${data[key]}"]`);
            if (radio) radio.checked = true;
          } else {
            element.value = data[key];
          }
        }
      }

      // Populate Table Rows
      switch (formKey) {
        case 'app61': // PO
          if (data.items) {
            const tbody = document.getElementById('app61-tbody');
            if (tbody) tbody.innerHTML = '';
            data.items.forEach(item => {
              this.addRow('app61');
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                if (inputs[0]) inputs[0].value = item.stockNo || '';
                if (inputs[1]) inputs[1].value = item.unit || '';
                if (inputs[2]) inputs[2].value = item.description || '';
                if (inputs[3]) inputs[3].value = item.qty || 0;
                if (inputs[4]) inputs[4].value = item.unitCost || 0;
              }
            });
          }
          break;

        case 'app60': // PR
          if (data.items) {
            const tbody = document.getElementById('app60-tbody');
            if (tbody) tbody.innerHTML = '';
            data.items.forEach(item => {
              this.addRow('app60');
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                if (inputs[0]) inputs[0].value = item.stockNo || '';
                if (inputs[1]) inputs[1].value = item.unit || '';
                if (inputs[2]) inputs[2].value = item.description || '';
                if (inputs[3]) inputs[3].value = item.qty || 0;
                if (inputs[4]) inputs[4].value = item.unitCost || 0;
              }
            });
          }
          break;

        case 'app32': // DV
          if (data.items) {
            const tbody = document.getElementById('app32-particulars-tbody');
            if (tbody) tbody.innerHTML = '';
            data.items.forEach(item => {
              this.addRow('app32');
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const txt = lastRow.querySelector('textarea');
                const inputs = lastRow.querySelectorAll('input');
                if (txt) txt.value = item.particulars || '';
                if (inputs[0]) inputs[0].value = item.respCenter || '';
                if (inputs[1]) inputs[1].value = item.mfoPap || '';
                if (inputs[2]) inputs[2].value = item.amount || 0;
              }
            });
          }
          if (data.accountingEntries) {
            const tbodyEntries = document.getElementById('app32-entries-tbody');
            if (tbodyEntries) tbodyEntries.innerHTML = '';
            data.accountingEntries.forEach(entry => {
              this.addEntryRow('app32');
              const lastRow = tbodyEntries.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                if (inputs[0]) inputs[0].value = entry.accountTitle || '';
                if (inputs[1]) inputs[1].value = entry.uacsCode || '';
                if (inputs[2]) inputs[2].value = entry.debit || 0;
                if (inputs[3]) inputs[3].value = entry.credit || 0;
              }
            });
          }
          break;

        case 'app36': // JEV
          if (data.entries) {
            const tbody = document.getElementById('app36-tbody');
            if (tbody) tbody.innerHTML = '';
            data.entries.forEach(entry => {
              this.addRow('app36');
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                const txt = lastRow.querySelector('textarea');
                if (inputs[0]) inputs[0].value = entry.respCenter || '';
                if (txt) txt.value = entry.accountsExplanation || '';
                if (inputs[1]) inputs[1].value = entry.uacsObjectCode || '';
                if (inputs[2]) inputs[2].value = entry.pRef || '';
                if (inputs[3]) inputs[3].value = entry.debit || 0;
                if (inputs[4]) inputs[4].value = entry.credit || 0;
              }
            });
          }
          break;

        case 'app44': // LR
          if (data.particulars) {
            const tbody = document.getElementById('app44-tbody');
            if (tbody) tbody.innerHTML = '';
            data.particulars.forEach(item => {
              this.addRow('app44');
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                if (inputs[0]) inputs[0].value = item.item || '';
                if (inputs[1]) inputs[1].value = item.amount || 0;
              }
            });
          }
          break;

        case 'app57': // SLC
          if (data.rows) {
            const tbody = document.getElementById('app57-tbody');
            if (tbody) tbody.innerHTML = '';
            data.rows.forEach(r => {
              this.addRow('app57');
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                if (inputs[0]) inputs[0].value = r.date || '';
                if (inputs[1]) inputs[1].value = r.ref || '';
                if (inputs[2]) inputs[2].value = r.recQty || 0;
                if (inputs[3]) inputs[3].value = r.recCost || 0;
                if (inputs[4]) inputs[4].value = r.issQty || 0;
                if (inputs[5]) inputs[5].value = r.issCost || 0;
                if (inputs[6]) inputs[6].value = r.daysToConsume || '';
              }
            });
          }
          break;

        case 'app58': // SC
          if (data.rows) {
            const tbody = document.getElementById('app58-tbody');
            if (tbody) tbody.innerHTML = '';
            data.rows.forEach(r => {
              this.addRow('app58');
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                if (inputs[0]) inputs[0].value = r.date || '';
                if (inputs[1]) inputs[1].value = r.ref || '';
                if (inputs[2]) inputs[2].value = r.recQty || 0;
                if (inputs[3]) inputs[3].value = r.issQty || 0;
                if (inputs[4]) inputs[4].value = r.issOffice || '';
                if (inputs[5]) inputs[5].value = r.daysToConsume || '';
              }
            });
          }
          break;

        case 'app5': // GL
        case 'app6': // SL
          if (data.rows) {
            const tbody = document.getElementById(`${formKey}-tbody`);
            if (tbody) tbody.innerHTML = '';
            data.rows.forEach(r => {
              this.addRow(formKey);
              const lastRow = tbody.lastElementChild;
              if (lastRow) {
                const inputs = lastRow.querySelectorAll('input');
                if (inputs[0]) inputs[0].value = r.date || '';
                if (inputs[1]) inputs[1].value = r.particulars || '';
                if (inputs[2]) inputs[2].value = r.ref || '';
                if (inputs[3]) inputs[3].value = r.debit || 0;
                if (inputs[4]) inputs[4].value = r.credit || 0;
              }
            });
          }
          break;
      }
    },

    // ------------------------------------------------------------------------
    // Clear Current Form
    // ------------------------------------------------------------------------
    clearCurrentForm() {
      const formKey = currentActiveForm;
      const conf = confirm(`Are you sure you want to clear ${FORMS_CONFIG[formKey].title}? All current inputs will be reset.`);
      if (!conf) return;

      localStorage.removeItem(STORAGE_PREFIX + formKey);
      this.switchForm(formKey);
      this.showToast(`Form reset to blank state.`, 'info');
    },

    // ------------------------------------------------------------------------
    // Local Storage Auto-Save System
    // ------------------------------------------------------------------------
    queueAutoSave() {
      const dot = document.getElementById('save-dot');
      if (dot) dot.classList.add('saving');

      clearTimeout(saveDebounceTimer);
      saveDebounceTimer = setTimeout(() => {
        this.saveFormData(currentActiveForm);
      }, 350);
    },

    saveFormData(formKey) {
      const sheet = document.getElementById(`sheet-${formKey}`);
      if (!sheet) return;

      const data = {};
      sheet.querySelectorAll('input, select, textarea').forEach(input => {
        if (!input.id) return;
        if (input.type === 'radio') {
          if (input.checked) data[input.name] = input.value;
        } else {
          data[input.id] = input.value;
        }
      });

      // Capture table rows
      const tableData = [];
      const rows = sheet.querySelectorAll('tbody tr');
      rows.forEach(tr => {
        const rowValues = [];
        tr.querySelectorAll('input, textarea').forEach(field => {
          rowValues.push(field.value);
        });
        tableData.push(rowValues);
      });
      data._tableRows = tableData;

      try {
        localStorage.setItem(STORAGE_PREFIX + formKey, JSON.stringify(data));
      } catch (e) {
        console.warn('Storage save quota exceeded or error:', e);
      }

      const dot = document.getElementById('save-dot');
      const timeLabel = document.getElementById('save-time-text');
      if (dot) dot.classList.remove('saving');
      if (timeLabel) {
        const now = new Date();
        timeLabel.textContent = `Saved at ${now.toLocaleTimeString()}`;
      }
    },

    getFormData(formKey) {
      try {
        const raw = localStorage.getItem(STORAGE_PREFIX + formKey);
        if (!raw) return null;
        const parsed = JSON.parse(raw);

        // Map cached fields into appropriate structure
        const result = {};
        for (const fullId in parsed) {
          if (fullId === '_tableRows') continue;
          const cleanKey = fullId.replace(`${formKey}-`, '');
          result[cleanKey] = parsed[fullId];
        }

        if (parsed._tableRows && parsed._tableRows.length > 0) {
          // Re-populate rows after template is mounted
          setTimeout(() => {
            const tbody = sheetTbody(formKey);
            if (tbody) {
              tbody.innerHTML = '';
              parsed._tableRows.forEach(rowArr => {
                window.GAMApp.addRow(formKey);
                const addedTr = tbody.lastElementChild;
                if (addedTr) {
                  const fields = addedTr.querySelectorAll('input, textarea');
                  rowArr.forEach((val, idx) => {
                    if (fields[idx]) fields[idx].value = val;
                  });
                }
              });
              window.GAMApp.calculateCurrentForm();
            }
          }, 0);
        }

        return result;
      } catch (e) {
        return null;
      }

      function sheetTbody(key) {
        switch (key) {
          case 'app61': return document.getElementById('app61-tbody');
          case 'app60': return document.getElementById('app60-tbody');
          case 'app32': return document.getElementById('app32-particulars-tbody');
          case 'app36': return document.getElementById('app36-tbody');
          case 'app44': return document.getElementById('app44-tbody');
          case 'app57': return document.getElementById('app57-tbody');
          case 'app58': return document.getElementById('app58-tbody');
          case 'app5': return document.getElementById('app5-tbody');
          case 'app6': return document.getElementById('app6-tbody');
          default: return null;
        }
      }
    },

    // ------------------------------------------------------------------------
    // Export to Excel / CSV (.xls with UTF-8 support)
    // ------------------------------------------------------------------------
    exportToExcel() {
      if (window.GAMExporter && typeof window.GAMExporter.exportExcel === 'function') {
        window.GAMExporter.exportExcel(currentActiveForm, FORMS_CONFIG[currentActiveForm]);
        this.showToast(`Exported ${FORMS_CONFIG[currentActiveForm].shortTitle} to Excel with official university logo!`, 'success');
      } else {
        this.showToast('Export engine not loaded.', 'warning');
      }
    },

    // ------------------------------------------------------------------------
    // Export to Microsoft Word (.doc)
    // ------------------------------------------------------------------------
    exportToWord() {
      if (window.GAMExporter && typeof window.GAMExporter.exportWord === 'function') {
        window.GAMExporter.exportWord(currentActiveForm, FORMS_CONFIG[currentActiveForm]);
        this.showToast(`Exported ${FORMS_CONFIG[currentActiveForm].shortTitle} to Word with official university logo!`, 'success');
      } else {
        this.showToast('Export engine not loaded.', 'warning');
      }
    },

    // ------------------------------------------------------------------------
    // Print / Save to PDF
    // ------------------------------------------------------------------------
    printForm() {
      const originalTitle = document.title;
      document.title = `${FORMS_CONFIG[currentActiveForm].title} — ADSSU e-Forms`;
      window.print();
      document.title = originalTitle;
    },

    // ------------------------------------------------------------------------
    // Toast Alert Notification
    // ------------------------------------------------------------------------
    showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;

      let icon = 'fa-check-circle';
      if (type === 'warning') icon = 'fa-exclamation-triangle';
      if (type === 'info') icon = 'fa-info-circle';
      if (type === 'danger') icon = 'fa-times-circle';

      toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
      container.appendChild(toast);

      // Animation trigger
      setTimeout(() => toast.classList.add('show'), 10);

      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }
  };

  // Expose to window for inline HTML onclick triggers
  window.GAMApp = GAMApp;

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    GAMApp.init();
  });
})();
