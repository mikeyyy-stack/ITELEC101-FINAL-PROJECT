/**
 * Official Philippine Government Accounting Manual (GAM for NGAs) Form Templates
 * Appendix 5, 6, 32, 36, 44, 57, 58, 60, 61
 */

const GAMTemplates = {
  // Common University & Entity Header
  renderOfficialHeader(appendixNo, title, subtitle = '') {
    const logoSrc = (typeof window !== 'undefined' && window.ADSSU_LOGO_BASE64) ? window.ADSSU_LOGO_BASE64 : 'img/adssu-logo.jpg';
    return `
      <div class="gam-form-topbar">
        <div class="gam-seal-block">
          <div class="official-logo-box">
            <img src="${logoSrc}" alt="Agusan del Sur State University Logo" class="official-doc-logo" />
          </div>
          <div class="gam-entity-titles">
            <div class="gov-rep">Republic of the Philippines</div>
            <div class="gov-entity">AGUSAN DEL SUR STATE UNIVERSITY</div>
            <div class="gov-sub">San Teodoro, Bunawan, Agusan del Sur, Philippines 8506</div>
            <div class="gov-system">Government Accounting Manual (GAM for NGAs) Prescribed Form</div>
          </div>
        </div>
        <div class="gam-appendix-tag">
          <span class="appendix-label"><em>${appendixNo}</em></span>
          <span class="ready-badge no-print"><i class="fas fa-check-circle"></i> GAM Form</span>
        </div>
      </div>
      <div class="gam-doc-header">
        <h1 class="gam-form-title">${title}</h1>
        ${subtitle ? `<div class="gam-form-subtitle">${subtitle}</div>` : ''}
      </div>
    `;
  },

  // 1. APPENDIX 5: GENERAL LEDGER
  renderApp5() {
    return `
      <div class="gam-sheet gam-sheet-landscape" id="sheet-app5">
        ${this.renderOfficialHeader('Appendix 5', 'GENERAL LEDGER')}

        <!-- Header Info -->
        <div class="gam-gl-header-grid">
          <div class="gam-field-row">
            <label class="field-label font-bold">Entity Name:</label>
            <input type="text" class="gam-input entity-name-field" id="app5-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
          </div>
          <div class="gam-field-row">
            <label class="field-label font-bold">Fund Cluster:</label>
            <input type="text" class="gam-input" id="app5-fund-cluster" placeholder="e.g. 01 - Regular Agency Fund" />
          </div>
          <div class="gam-field-row">
            <label class="field-label font-bold">Account Title:</label>
            <input type="text" class="gam-input" id="app5-account-title" placeholder="e.g. Cash in Bank - Local Currency, Current Account" />
          </div>
          <div class="gam-field-row">
            <label class="field-label font-bold">UACS Object Code:</label>
            <input type="text" class="gam-input" id="app5-uacs-code" placeholder="e.g. 1010201000" />
          </div>
        </div>

        <!-- Ledger Table -->
        <div class="gam-table-wrapper">
          <table class="gam-table gam-grid-table" id="app5-table">
            <thead>
              <tr>
                <th class="col-action no-print" style="width: 38px;">Act</th>
                <th style="width: 110px;">Date</th>
                <th>Particulars</th>
                <th style="width: 140px;">Ref.</th>
                <th style="width: 130px;">Debit (₱)</th>
                <th style="width: 130px;">Credit (₱)</th>
                <th style="width: 140px;">Balance (₱)</th>
              </tr>
            </thead>
            <tbody id="app5-tbody">
              <!-- Dynamic Rows inserted here -->
            </tbody>
            <tfoot>
              <tr class="gam-total-row">
                <td class="no-print"></td>
                <td colspan="3" class="text-right font-bold">TOTALS:</td>
                <td class="text-right font-bold" id="app5-total-debit">₱ 0.00</td>
                <td class="text-right font-bold" id="app5-total-credit">₱ 0.00</td>
                <td class="text-right font-bold" id="app5-ending-balance">₱ 0.00</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div class="table-actions-bar no-print">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app5')">
            <i class="fas fa-plus-circle"></i> + Add Ledger Entry
          </button>
        </div>
      </div>
    `;
  },

  // 2. APPENDIX 6: SUBSIDIARY LEDGER
  renderApp6() {
    return `
      <div class="gam-sheet gam-sheet-landscape" id="sheet-app6">
        ${this.renderOfficialHeader('Appendix 6', 'SUBSIDIARY LEDGER')}

        <!-- Header Info Grid -->
        <div class="gam-sl-header-grid">
          <div class="sl-left-box">
            <div class="gam-field-row">
              <label class="field-label font-bold">Entity Name:</label>
              <input type="text" class="gam-input" id="app6-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
            </div>
            <div class="gam-field-row">
              <label class="field-label font-bold">Account of:</label>
              <input type="text" class="gam-input" id="app6-account-of" placeholder="Name of Person / Vendor / Bank Account" />
            </div>
            <div class="gam-field-row">
              <label class="field-label font-bold">Office/Address:</label>
              <input type="text" class="gam-input" id="app6-office-address" placeholder="Physical Address / Office / Campus" />
            </div>
            <div class="gam-field-row">
              <label class="field-label font-bold">Contact Person:</label>
              <input type="text" class="gam-input" id="app6-contact-person" placeholder="Full name of representative" />
            </div>
            <div class="gam-field-row">
              <label class="field-label font-bold">Contact Number / Email:</label>
              <input type="text" class="gam-input" id="app6-contact-info" placeholder="Telephone / Mobile / Email" />
            </div>
          </div>
          <div class="sl-right-box">
            <div class="gam-field-row">
              <label class="field-label font-bold">Fund Cluster:</label>
              <input type="text" class="gam-input" id="app6-fund-cluster" placeholder="e.g. 01" />
            </div>
            <div class="sl-code-block">
              <div class="font-bold text-center border-b p-1">Account Code</div>
              <div class="code-split-row">
                <div class="p-1 border-r text-center">
                  <span class="block text-xs font-bold text-gray-700">GL</span>
                  <input type="text" class="gam-input text-center" id="app6-gl-code" placeholder="1-01-02-010" />
                </div>
                <div class="p-1 text-center">
                  <span class="block text-xs font-bold text-gray-700">SL</span>
                  <input type="text" class="gam-input text-center" id="app6-sl-code" placeholder="1-01-02-010-01" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Table -->
        <div class="gam-table-wrapper">
          <table class="gam-table gam-grid-table" id="app6-table">
            <thead>
              <tr>
                <th class="col-action no-print" style="width: 38px;">Act</th>
                <th style="width: 110px;">Date</th>
                <th>Particulars</th>
                <th style="width: 140px;">Ref.</th>
                <th style="width: 130px;">Debit (₱)</th>
                <th style="width: 130px;">Credit (₱)</th>
                <th style="width: 140px;">Balance (₱)</th>
              </tr>
            </thead>
            <tbody id="app6-tbody">
              <!-- Dynamic Rows inserted here -->
            </tbody>
            <tfoot>
              <tr class="gam-total-row">
                <td class="no-print"></td>
                <td colspan="3" class="text-right font-bold">TOTALS:</td>
                <td class="text-right font-bold" id="app6-total-debit">₱ 0.00</td>
                <td class="text-right font-bold" id="app6-total-credit">₱ 0.00</td>
                <td class="text-right font-bold" id="app6-ending-balance">₱ 0.00</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div class="table-actions-bar no-print">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app6')">
            <i class="fas fa-plus-circle"></i> + Add Subsidiary Entry
          </button>
        </div>
      </div>
    `;
  },

  // 3. APPENDIX 32: DISBURSEMENT VOUCHER
  renderApp32() {
    return `
      <div class="gam-sheet gam-sheet-portrait" id="sheet-app32">
        ${this.renderOfficialHeader('Appendix 32', 'DISBURSEMENT VOUCHER')}

        <!-- DV Top Header Grid -->
        <table class="gam-table gam-border-collapse">
          <tr>
            <td style="width: 50%; vertical-align: top;" class="border-p1">
              <div class="gam-field-row">
                <label class="field-label font-bold">Entity Name:</label>
                <input type="text" class="gam-input" id="app32-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Fund Cluster:</label>
                <input type="text" class="gam-input" id="app32-fund-cluster" placeholder="01 - Regular Agency Fund" />
              </div>
            </td>
            <td style="width: 50%; vertical-align: top;" class="border-p1">
              <div class="gam-field-row">
                <label class="field-label font-bold">Date:</label>
                <input type="date" class="gam-input" id="app32-date" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">DV No.:</label>
                <input type="text" class="gam-input" id="app32-dv-no" placeholder="2026-03-0428" />
              </div>
            </td>
          </tr>
          <tr>
            <td colspan="2" class="p-2 border-p1">
              <div class="dv-payment-mode-wrap">
                <span class="font-bold mr-2">Mode of Payment:</span>
                <label class="radio-label"><input type="radio" name="app32-payment-mode" value="mds"> MDS Check</label>
                <label class="radio-label"><input type="radio" name="app32-payment-mode" value="commercial"> Commercial Check</label>
                <label class="radio-label"><input type="radio" name="app32-payment-mode" value="ada" checked> ADA</label>
                <label class="radio-label"><input type="radio" name="app32-payment-mode" value="others"> Others (Please specify):</label>
                <input type="text" class="gam-input-inline" id="app32-payment-other" placeholder="Specify..." style="width: 140px;" />
              </div>
            </td>
          </tr>
          <tr>
            <td colspan="2" class="border-p1 p-0">
              <div class="dv-payee-grid">
                <div class="payee-row border-b">
                  <div class="payee-col border-r p-1">
                    <span class="field-label font-bold">Payee:</span>
                    <input type="text" class="gam-input" id="app32-payee" placeholder="Name of Payee / Company" />
                  </div>
                  <div class="payee-col border-r p-1" style="max-width: 170px;">
                    <span class="field-label font-bold">TIN/Employee No.:</span>
                    <input type="text" class="gam-input" id="app32-tin" placeholder="000-000-000-000" />
                  </div>
                  <div class="payee-col p-1" style="max-width: 170px;">
                    <span class="field-label font-bold">ORS/BURS No.:</span>
                    <input type="text" class="gam-input" id="app32-ors-burs" placeholder="02-101101-2026-03-0512" />
                  </div>
                </div>
                <div class="payee-row p-1">
                  <span class="field-label font-bold">Address:</span>
                  <input type="text" class="gam-input" id="app32-address" placeholder="Complete Business / Residential Address" />
                </div>
              </div>
            </td>
          </tr>
        </table>

        <!-- Main Particulars Table -->
        <table class="gam-table gam-grid-table" id="app32-main-table">
          <thead>
            <tr>
              <th class="col-action no-print" style="width: 36px;">Act</th>
              <th>Particulars</th>
              <th style="width: 140px;">Responsibility Center</th>
              <th style="width: 140px;">MFO/PAP</th>
              <th style="width: 140px;">Amount (₱)</th>
            </tr>
          </thead>
          <tbody id="app32-particulars-tbody">
            <!-- Dynamic particulars rows -->
          </tbody>
          <tfoot>
            <tr class="gam-total-row">
              <td class="no-print"></td>
              <td colspan="3" class="text-right font-bold">Amount Due:</td>
              <td class="text-right font-bold" id="app32-amount-due">₱ 0.00</td>
            </tr>
          </tfoot>
        </table>

        <div class="table-actions-bar no-print mb-2">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app32')">
            <i class="fas fa-plus-circle"></i> + Add Particulars Row
          </button>
        </div>

        <!-- Section A: Certified Supervisor -->
        <div class="gam-section-box">
          <div class="section-title">A. Certified: Expenses/Cash Advance necessary, lawful and incurred under my direct supervision.</div>
          <div class="sig-single-center">
            <div class="sig-line-wrap">
              <input type="text" class="gam-input-sig text-center font-bold" id="app32-supervisor-name" placeholder="SUPERVISOR PRINTED NAME" />
              <div class="sig-caption">Printed Name, Designation and Signature of Supervisor</div>
              <input type="text" class="gam-input text-center text-xs text-gray-700" id="app32-supervisor-desig" placeholder="Designation (e.g. Dean / Department Head)" />
            </div>
          </div>
        </div>

        <!-- Section B: Accounting Entry -->
        <div class="gam-section-box mt-2">
          <div class="section-title">B. Accounting Entry:</div>
          <table class="gam-table gam-grid-table" id="app32-entries-table">
            <thead>
              <tr>
                <th class="col-action no-print" style="width: 36px;">Act</th>
                <th>Account Title</th>
                <th style="width: 140px;">UACS Code</th>
                <th style="width: 130px;">Debit (₱)</th>
                <th style="width: 130px;">Credit (₱)</th>
              </tr>
            </thead>
            <tbody id="app32-entries-tbody">
              <!-- Dynamic entries rows -->
            </tbody>
            <tfoot>
              <tr class="gam-total-row">
                <td class="no-print"></td>
                <td colspan="2" class="text-right font-bold">Totals:</td>
                <td class="text-right font-bold" id="app32-entries-total-debit">₱ 0.00</td>
                <td class="text-right font-bold" id="app32-entries-total-credit">₱ 0.00</td>
              </tr>
            </tfoot>
          </table>
          <div class="table-actions-bar no-print">
            <button type="button" class="btn btn-secondary-add" onclick="window.GAMApp.addEntryRow('app32')">
              <i class="fas fa-plus-circle"></i> + Add Accounting Entry
            </button>
          </div>
        </div>

        <!-- Sections C & D: Side by Side -->
        <table class="gam-table gam-border-collapse mt-2">
          <tr>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="font-bold border-b pb-1">C. Certified:</div>
              <div class="cert-checkbox-list my-2">
                <label class="block"><input type="checkbox" checked> Cash available</label>
                <label class="block"><input type="checkbox" checked> Subject to Authority to Debit Account (when applicable)</label>
                <label class="block"><input type="checkbox" checked> Supporting documents complete and amount claimed proper</label>
              </div>
              <div class="sig-block-bottom mt-4">
                <div class="sig-line">
                  <input type="text" class="gam-input-sig text-center font-bold" id="app32-cert-name" placeholder="CHIEF ACCOUNTANT NAME" />
                </div>
                <div class="sig-caption text-center">Head, Accounting Unit / Authorized Representative</div>
                <div class="flex justify-between items-center mt-2">
                  <span class="text-xs font-bold">Date:</span>
                  <input type="date" class="gam-input text-xs" id="app32-cert-date" style="width: 140px;" />
                </div>
              </div>
            </td>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="font-bold border-b pb-1">D. Approved for Payment:</div>
              <div class="h-16"></div>
              <div class="sig-block-bottom mt-8">
                <div class="sig-line">
                  <input type="text" class="gam-input-sig text-center font-bold" id="app32-appr-name" placeholder="AGENCY HEAD / PRESIDENT" />
                </div>
                <div class="sig-caption text-center">Agency Head / Authorized Representative</div>
                <div class="flex justify-between items-center mt-2">
                  <span class="text-xs font-bold">Date:</span>
                  <input type="date" class="gam-input text-xs" id="app32-appr-date" style="width: 140px;" />
                </div>
              </div>
            </td>
          </tr>
        </table>

        <!-- Section E: Receipt of Payment -->
        <div class="gam-section-box mt-2">
          <div class="section-title">E. Receipt of Payment:</div>
          <table class="gam-table gam-grid-table">
            <tr>
              <td style="width: 25%;"><span class="font-bold block text-xs">Check/ADA No.:</span><input type="text" class="gam-input" id="app32-rcpt-check" /></td>
              <td style="width: 25%;"><span class="font-bold block text-xs">Date:</span><input type="date" class="gam-input" id="app32-rcpt-check-date" /></td>
              <td colspan="2"><span class="font-bold block text-xs">Bank Name & Account Number:</span><input type="text" class="gam-input" id="app32-rcpt-bank" /></td>
            </tr>
            <tr>
              <td><span class="font-bold block text-xs">Signature:</span><input type="text" class="gam-input text-center" id="app32-rcpt-sig" placeholder="(Signature)" /></td>
              <td><span class="font-bold block text-xs">Date:</span><input type="date" class="gam-input" id="app32-rcpt-date" /></td>
              <td colspan="2"><span class="font-bold block text-xs">Printed Name:</span><input type="text" class="gam-input font-bold" id="app32-rcpt-name" /></td>
            </tr>
            <tr>
              <td><span class="font-bold block text-xs">JEV No.:</span><input type="text" class="gam-input" id="app32-rcpt-jev" /></td>
              <td><span class="font-bold block text-xs">Date:</span><input type="date" class="gam-input" id="app32-rcpt-jev-date" /></td>
              <td colspan="2"><span class="font-bold block text-xs">Official Receipt No. & Date / Other Documents:</span><input type="text" class="gam-input" id="app32-rcpt-or" /></td>
            </tr>
          </table>
        </div>
      </div>
    `;
  },

  // 4. APPENDIX 36: JOURNAL ENTRY VOUCHER
  renderApp36() {
    return `
      <div class="gam-sheet gam-sheet-portrait" id="sheet-app36">
        ${this.renderOfficialHeader('Appendix 36', 'JOURNAL ENTRY VOUCHER')}

        <!-- Header Info -->
        <table class="gam-table gam-border-collapse mb-2">
          <tr>
            <td style="width: 60%; vertical-align: top;" class="border-p1">
              <div class="gam-field-row">
                <label class="field-label font-bold">Entity Name:</label>
                <input type="text" class="gam-input" id="app36-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Fund Cluster:</label>
                <input type="text" class="gam-input" id="app36-fund-cluster" placeholder="01 - Regular Agency Fund" />
              </div>
            </td>
            <td style="width: 40%; vertical-align: top;" class="border-p1">
              <div class="gam-field-row">
                <label class="field-label font-bold">JEV No.:</label>
                <input type="text" class="gam-input" id="app36-jev-no" placeholder="2026-03-0498" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Date:</label>
                <input type="date" class="gam-input" id="app36-date" />
              </div>
            </td>
          </tr>
        </table>

        <!-- Accounting Entries Table -->
        <table class="gam-table gam-grid-table" id="app36-table">
          <thead>
            <tr>
              <th rowspan="2" class="col-action no-print" style="width: 36px;">Act</th>
              <th rowspan="2" style="width: 140px;">Responsibility Center</th>
              <th colspan="3" class="text-center">ACCOUNTING ENTRIES</th>
              <th colspan="2" class="text-center">AMOUNT</th>
            </tr>
            <tr>
              <th>Accounts and Explanation</th>
              <th style="width: 120px;">UACS Object Code</th>
              <th style="width: 50px;">P</th>
              <th style="width: 120px;">Debit (₱)</th>
              <th style="width: 120px;">Credit (₱)</th>
            </tr>
          </thead>
          <tbody id="app36-tbody">
            <!-- Dynamic JEV Rows -->
          </tbody>
          <tfoot>
            <tr class="gam-total-row">
              <td class="no-print"></td>
              <td colspan="4" class="text-right font-bold">TOTAL:</td>
              <td class="text-right font-bold" id="app36-total-debit">₱ 0.00</td>
              <td class="text-right font-bold" id="app36-total-credit">₱ 0.00</td>
            </tr>
          </tfoot>
        </table>

        <div class="table-actions-bar no-print mb-4">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app36')">
            <i class="fas fa-plus-circle"></i> + Add Accounting Entry Row
          </button>
        </div>

        <!-- Signatories Box -->
        <table class="gam-table gam-border-collapse">
          <tr>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-3">
              <div class="font-bold text-xs uppercase mb-4">Prepared by:</div>
              <div class="h-10"></div>
              <input type="text" class="gam-input-sig text-center font-bold" id="app36-prep-name" placeholder="ACCOUNTING PERSONNEL NAME" />
              <div class="sig-caption text-center">Accounting Personnel</div>
              <input type="text" class="gam-input text-center text-xs text-gray-600" id="app36-prep-desig" placeholder="Accountant II" />
              <div class="flex items-center justify-between mt-3 text-xs">
                <span class="font-bold">Date:</span>
                <input type="date" class="gam-input text-xs" id="app36-prep-date" style="width: 130px;" />
              </div>
            </td>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-3">
              <div class="font-bold text-xs uppercase mb-4">Certified Correct:</div>
              <div class="h-10"></div>
              <input type="text" class="gam-input-sig text-center font-bold" id="app36-cert-name" placeholder="CHIEF ACCOUNTANT NAME" />
              <div class="sig-caption text-center">Head, Accounting Division/Unit</div>
              <input type="text" class="gam-input text-center text-xs text-gray-600" id="app36-cert-desig" placeholder="Chief Accountant" />
              <div class="flex items-center justify-between mt-3 text-xs">
                <span class="font-bold">Date:</span>
                <input type="date" class="gam-input text-xs" id="app36-cert-date" style="width: 130px;" />
              </div>
            </td>
          </tr>
        </table>
      </div>
    `;
  },

  // 5. APPENDIX 44: LIQUIDATION REPORT
  renderApp44() {
    return `
      <div class="gam-sheet gam-sheet-portrait" id="sheet-app44">
        ${this.renderOfficialHeader('Appendix 44', 'LIQUIDATION REPORT')}

        <!-- Header Grid -->
        <table class="gam-table gam-border-collapse mb-2">
          <tr>
            <td style="width: 60%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">Entity Name:</label>
                <input type="text" class="gam-input" id="app44-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Fund Cluster:</label>
                <input type="text" class="gam-input" id="app44-fund-cluster" placeholder="01" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Period Covered:</label>
                <input type="text" class="gam-input" id="app44-period" placeholder="e.g. March 01 to March 05, 2026" />
              </div>
            </td>
            <td style="width: 40%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">Serial No.:</label>
                <input type="text" class="gam-input" id="app44-serial-no" placeholder="LR-2026-03-0029" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Date:</label>
                <input type="date" class="gam-input" id="app44-date" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Resp. Center Code:</label>
                <input type="text" class="gam-input" id="app44-resp-center" placeholder="19-001-02-0004" />
              </div>
            </td>
          </tr>
        </table>

        <!-- Particulars & Amount Table -->
        <table class="gam-table gam-grid-table" id="app44-table">
          <thead>
            <tr>
              <th class="col-action no-print" style="width: 36px;">Act</th>
              <th>PARTICULARS</th>
              <th style="width: 170px;">AMOUNT (₱)</th>
            </tr>
          </thead>
          <tbody id="app44-tbody">
            <!-- Dynamic Particulars Rows -->
          </tbody>
          <tfoot>
            <tr class="gam-total-row bg-slate-50">
              <td class="no-print"></td>
              <td class="text-right font-bold">TOTAL AMOUNT SPENT:</td>
              <td class="text-right font-bold" id="app44-total-spent">₱ 0.00</td>
            </tr>
            <tr>
              <td class="no-print"></td>
              <td>
                <div class="flex items-center gap-2">
                  <span class="font-bold text-xs whitespace-nowrap">AMOUNT OF CASH ADVANCE PER DV NO.</span>
                  <input type="text" class="gam-input-inline text-xs" id="app44-adv-dv" placeholder="DV No." style="width: 110px;" />
                  <span class="font-bold text-xs">DTD.</span>
                  <input type="date" class="gam-input-inline text-xs" id="app44-adv-date" style="width: 125px;" />
                </div>
              </td>
              <td class="text-right p-1">
                <input type="number" step="0.01" class="gam-input text-right font-bold calc-adv-amt" id="app44-adv-amount" placeholder="0.00" />
              </td>
            </tr>
            <tr>
              <td class="no-print"></td>
              <td>
                <div class="flex items-center gap-2">
                  <span class="font-bold text-xs whitespace-nowrap">AMOUNT REFUNDED PER OR NO.</span>
                  <input type="text" class="gam-input-inline text-xs" id="app44-ref-or" placeholder="OR No." style="width: 110px;" />
                  <span class="font-bold text-xs">DTD.</span>
                  <input type="date" class="gam-input-inline text-xs" id="app44-ref-date" style="width: 125px;" />
                </div>
              </td>
              <td class="text-right p-1">
                <input type="number" step="0.01" class="gam-input text-right font-bold calc-ref-amt" id="app44-ref-amount" placeholder="0.00" />
              </td>
            </tr>
            <tr class="gam-total-row">
              <td class="no-print"></td>
              <td class="text-right font-bold" id="app44-reimb-label">AMOUNT TO BE REIMBURSED / (REFUNDED):</td>
              <td class="text-right font-bold text-emerald-800" id="app44-net-amount">₱ 0.00</td>
            </tr>
          </tfoot>
        </table>

        <div class="table-actions-bar no-print mb-4">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app44')">
            <i class="fas fa-plus-circle"></i> + Add Expense Row
          </button>
        </div>

        <!-- 3-Column Signatories Box A, B, C -->
        <table class="gam-table gam-border-collapse">
          <tr>
            <td style="width: 33.33%; vertical-align: top;" class="border-p1 p-2">
              <div class="font-bold text-xs mb-2">A. Claimant:</div>
              <div class="text-[10px] text-gray-600 mb-3 leading-tight">
                I certify that the above summary of expenses incurred was necessary and incurred in connection with official university travel/operations.
              </div>
              <div class="h-6"></div>
              <input type="text" class="gam-input-sig text-center font-bold text-xs" id="app44-claimant-name" placeholder="CLAIMANT FULL NAME" />
              <div class="sig-caption text-center">Printed Name / Signature</div>
              <input type="text" class="gam-input text-center text-xs text-gray-600 mt-1" id="app44-claimant-title" placeholder="Designation / Plantilla Position" />
              <div class="flex items-center justify-between mt-2 text-xs">
                <span class="font-bold">Date:</span>
                <input type="date" class="gam-input text-xs" id="app44-claimant-date" style="width: 110px;" />
              </div>
            </td>
            <td style="width: 33.33%; vertical-align: top;" class="border-p1 p-2">
              <div class="font-bold text-xs mb-2">B. Immediate Supervisor:</div>
              <div class="text-[10px] text-gray-600 mb-3 leading-tight">
                I certify that I have verified the liquidation report and that the expenses were incurred under my administrative supervision.
              </div>
              <div class="h-6"></div>
              <input type="text" class="gam-input-sig text-center font-bold text-xs" id="app44-sup-name" placeholder="SUPERVISOR FULL NAME" />
              <div class="sig-caption text-center">Printed Name / Signature</div>
              <input type="text" class="gam-input text-center text-xs text-gray-600 mt-1" id="app44-sup-desig" placeholder="Dean / Vice President" />
              <div class="flex items-center justify-between mt-2 text-xs">
                <span class="font-bold">Date:</span>
                <input type="date" class="gam-input text-xs" id="app44-sup-date" style="width: 110px;" />
              </div>
            </td>
            <td style="width: 33.33%; vertical-align: top;" class="border-p1 p-2">
              <div class="font-bold text-xs mb-2">C. Accounting Division/Unit:</div>
              <div class="text-[10px] text-gray-600 mb-3 leading-tight">
                Certified Correct: Supporting documents complete, valid and proper. Recorded under JEV below.
              </div>
              <div class="h-6"></div>
              <input type="text" class="gam-input-sig text-center font-bold text-xs" id="app44-acct-name" placeholder="CHIEF ACCOUNTANT" />
              <div class="sig-caption text-center">Head, Accounting Division/Unit</div>
              <div class="flex items-center justify-between mt-2 text-xs">
                <span class="font-bold">JEV No.:</span>
                <input type="text" class="gam-input text-xs" id="app44-acct-jev" placeholder="2026-03-0518" style="width: 110px;" />
              </div>
              <div class="flex items-center justify-between mt-1 text-xs">
                <span class="font-bold">Date:</span>
                <input type="date" class="gam-input text-xs" id="app44-acct-date" style="width: 110px;" />
              </div>
            </td>
          </tr>
        </table>
      </div>
    `;
  },

  // 6. APPENDIX 57: SUPPLIES LEDGER CARD
  renderApp57() {
    return `
      <div class="gam-sheet gam-sheet-landscape" id="sheet-app57">
        ${this.renderOfficialHeader('Appendix 57', 'SUPPLIES LEDGER CARD')}

        <!-- Header Grid -->
        <table class="gam-table gam-border-collapse mb-2">
          <tr>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">Entity Name:</label>
                <input type="text" class="gam-input" id="app57-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Fund Cluster:</label>
                <input type="text" class="gam-input" id="app57-fund-cluster" placeholder="01" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Item:</label>
                <input type="text" class="gam-input" id="app57-item" placeholder="e.g. Copy Paper, Premium 80 GSM" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Item Code:</label>
                <input type="text" class="gam-input" id="app57-item-code" placeholder="14111507-PP-C01" />
              </div>
            </td>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">Description:</label>
                <input type="text" class="gam-input" id="app57-description" placeholder="A4 Size, 500 sheets/ream" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Unit of Measurement:</label>
                <input type="text" class="gam-input" id="app57-uom" placeholder="ream / box / piece" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Re-order Point:</label>
                <input type="text" class="gam-input" id="app57-reorder-point" placeholder="100 reams" />
              </div>
            </td>
          </tr>
        </table>

        <!-- Supplies Ledger Multi-tier Table -->
        <div class="gam-table-wrapper">
          <table class="gam-table gam-grid-table text-xs" id="app57-table">
            <thead>
              <tr>
                <th rowspan="2" class="col-action no-print" style="width: 32px;">Act</th>
                <th rowspan="2" style="width: 85px;">Date</th>
                <th rowspan="2" style="width: 100px;">Reference</th>
                <th colspan="3" class="text-center bg-emerald-50">Receipt</th>
                <th colspan="3" class="text-center bg-amber-50">Issue</th>
                <th colspan="3" class="text-center bg-blue-50">Balance</th>
                <th rowspan="2" style="width: 90px;">No. of Days to Consume</th>
              </tr>
              <tr>
                <!-- Receipt -->
                <th style="width: 55px;">Qty.</th>
                <th style="width: 75px;">Unit Cost</th>
                <th style="width: 85px;">Total Cost</th>
                <!-- Issue -->
                <th style="width: 55px;">Qty.</th>
                <th style="width: 75px;">Unit Cost</th>
                <th style="width: 85px;">Total Cost</th>
                <!-- Balance -->
                <th style="width: 55px;">Qty.</th>
                <th style="width: 75px;">Unit Cost</th>
                <th style="width: 85px;">Total Cost</th>
              </tr>
            </thead>
            <tbody id="app57-tbody">
              <!-- Dynamic Rows -->
            </tbody>
            <tfoot>
              <tr class="gam-total-row font-bold">
                <td class="no-print"></td>
                <td colspan="2" class="text-right">TOTALS / CURRENT BALANCE:</td>
                <td class="text-right" id="app57-tot-rec-qty">0</td>
                <td></td>
                <td class="text-right" id="app57-tot-rec-cost">₱ 0.00</td>
                <td class="text-right" id="app57-tot-iss-qty">0</td>
                <td></td>
                <td class="text-right" id="app57-tot-iss-cost">₱ 0.00</td>
                <td class="text-right" id="app57-curr-bal-qty">0</td>
                <td></td>
                <td class="text-right" id="app57-curr-bal-cost">₱ 0.00</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div class="table-actions-bar no-print">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app57')">
            <i class="fas fa-plus-circle"></i> + Add SLC Entry
          </button>
        </div>
      </div>
    `;
  },

  // 7. APPENDIX 58: STOCK CARD
  renderApp58() {
    return `
      <div class="gam-sheet gam-sheet-landscape" id="sheet-app58">
        ${this.renderOfficialHeader('Appendix 58', 'STOCK CARD')}

        <!-- Header Grid -->
        <table class="gam-table gam-border-collapse mb-2">
          <tr>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">Entity Name:</label>
                <input type="text" class="gam-input" id="app58-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Fund Cluster:</label>
                <input type="text" class="gam-input" id="app58-fund-cluster" placeholder="01" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Item:</label>
                <input type="text" class="gam-input" id="app58-item" placeholder="Copy Paper, Multipurpose 80 GSM" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Stock No.:</label>
                <input type="text" class="gam-input" id="app58-stock-no" placeholder="SC-2026-PAP-001" />
              </div>
            </td>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">Description:</label>
                <input type="text" class="gam-input" id="app58-description" placeholder="A4 Size, 500 sheets/ream" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Unit of Measurement:</label>
                <input type="text" class="gam-input" id="app58-uom" placeholder="ream" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Re-order Point:</label>
                <input type="text" class="gam-input" id="app58-reorder-point" placeholder="100 reams" />
              </div>
            </td>
          </tr>
        </table>

        <!-- Stock Card Table -->
        <div class="gam-table-wrapper">
          <table class="gam-table gam-grid-table" id="app58-table">
            <thead>
              <tr>
                <th rowspan="2" class="col-action no-print" style="width: 34px;">Act</th>
                <th rowspan="2" style="width: 100px;">Date</th>
                <th rowspan="2" style="width: 130px;">Reference</th>
                <th class="text-center bg-emerald-50" style="width: 90px;">Receipt</th>
                <th colspan="2" class="text-center bg-amber-50">Issue</th>
                <th class="text-center bg-blue-50" style="width: 100px;">Balance</th>
                <th rowspan="2" style="width: 120px;">No. of Days to Consume</th>
              </tr>
              <tr>
                <th style="width: 90px;">Qty.</th>
                <th style="width: 90px;">Qty.</th>
                <th>Office</th>
                <th style="width: 100px;">Qty.</th>
              </tr>
            </thead>
            <tbody id="app58-tbody">
              <!-- Dynamic Stock Card Rows -->
            </tbody>
            <tfoot>
              <tr class="gam-total-row font-bold">
                <td class="no-print"></td>
                <td colspan="2" class="text-right">TOTAL RECEIPTS & ISSUES / CURRENT BALANCE:</td>
                <td class="text-right" id="app58-tot-rec-qty">0</td>
                <td class="text-right" id="app58-tot-iss-qty">0</td>
                <td></td>
                <td class="text-right" id="app58-curr-bal-qty">0</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div class="table-actions-bar no-print">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app58')">
            <i class="fas fa-plus-circle"></i> + Add Stock Card Entry
          </button>
        </div>
      </div>
    `;
  },

  // 8. APPENDIX 60: PURCHASE REQUEST
  renderApp60() {
    return `
      <div class="gam-sheet gam-sheet-portrait" id="sheet-app60">
        ${this.renderOfficialHeader('Appendix 60', 'PURCHASE REQUEST')}

        <!-- Header Information -->
        <table class="gam-table gam-border-collapse mb-2">
          <tr>
            <td style="width: 60%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">Entity Name:</label>
                <input type="text" class="gam-input" id="app60-entity" value="AGUSAN DEL SUR STATE UNIVERSITY" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Fund Cluster:</label>
                <input type="text" class="gam-input" id="app60-fund-cluster" placeholder="01 - Regular Agency Fund" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Office/Section:</label>
                <input type="text" class="gam-input" id="app60-office-section" placeholder="College / Department / Division" />
              </div>
            </td>
            <td style="width: 40%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold">PR No.:</label>
                <input type="text" class="gam-input" id="app60-pr-no" placeholder="2026-02-0182" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Date:</label>
                <input type="date" class="gam-input" id="app60-date" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Resp. Center Code:</label>
                <input type="text" class="gam-input" id="app60-resp-center" placeholder="19-001-03-0001" />
              </div>
            </td>
          </tr>
        </table>

        <!-- PR Items Table -->
        <table class="gam-table gam-grid-table" id="app60-table">
          <thead>
            <tr>
              <th class="col-action no-print" style="width: 36px;">Act</th>
              <th style="width: 120px;">Stock/Property No.</th>
              <th style="width: 75px;">Unit</th>
              <th>Item Description</th>
              <th style="width: 75px;">Quantity</th>
              <th style="width: 110px;">Unit Cost (₱)</th>
              <th style="width: 125px;">Total Cost (₱)</th>
            </tr>
          </thead>
          <tbody id="app60-tbody">
            <!-- Dynamic PR Rows -->
          </tbody>
          <tfoot>
            <tr class="gam-total-row">
              <td class="no-print"></td>
              <td colspan="5" class="text-right font-bold">TOTAL ESTIMATED COST:</td>
              <td class="text-right font-bold" id="app60-grand-total">₱ 0.00</td>
            </tr>
            <tr>
              <td class="no-print"></td>
              <td colspan="6" class="p-2 bg-slate-50">
                <div class="text-xs font-bold text-gray-700">Total Amount in Words:</div>
                <div class="font-bold text-emerald-900 text-sm mt-1 uppercase" id="app60-amount-in-words">ZERO PESOS ONLY</div>
              </td>
            </tr>
          </tfoot>
        </table>

        <div class="table-actions-bar no-print mb-3">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app60')">
            <i class="fas fa-plus-circle"></i> + Add PR Item Row
          </button>
        </div>

        <!-- Purpose Box -->
        <div class="gam-section-box p-2 mb-3">
          <div class="font-bold text-xs uppercase mb-1">Purpose:</div>
          <textarea class="gam-textarea" id="app60-purpose" rows="3" placeholder="State purpose of procurement..."></textarea>
        </div>

        <!-- Signatories Requested / Approved -->
        <table class="gam-table gam-border-collapse">
          <tr>
            <td style="width: 20%;" class="border-p1 p-2 font-bold bg-slate-50">Signatures:</td>
            <td style="width: 40%;" class="border-p1 p-2 font-bold text-center">Requested by:</td>
            <td style="width: 40%;" class="border-p1 p-2 font-bold text-center">Approved by:</td>
          </tr>
          <tr>
            <td class="border-p1 p-2 font-bold text-xs">Signature:</td>
            <td class="border-p1 p-2 text-center text-xs text-gray-400 h-10"></td>
            <td class="border-p1 p-2 text-center text-xs text-gray-400 h-10"></td>
          </tr>
          <tr>
            <td class="border-p1 p-2 font-bold text-xs">Printed Name:</td>
            <td class="border-p1 p-1">
              <input type="text" class="gam-input font-bold text-center" id="app60-req-name" placeholder="REQUESTING OFFICIAL" />
            </td>
            <td class="border-p1 p-1">
              <input type="text" class="gam-input font-bold text-center" id="app60-appr-name" placeholder="APPROVING OFFICIAL" />
            </td>
          </tr>
          <tr>
            <td class="border-p1 p-2 font-bold text-xs">Designation:</td>
            <td class="border-p1 p-1">
              <input type="text" class="gam-input text-center text-xs" id="app60-req-desig" placeholder="Dean / Head of Requesting Unit" />
            </td>
            <td class="border-p1 p-1">
              <input type="text" class="gam-input text-center text-xs" id="app60-appr-desig" placeholder="University President / Authorized Rep" />
            </td>
          </tr>
        </table>
      </div>
    `;
  },

  // 9. APPENDIX 61: PURCHASE ORDER
  renderApp61() {
    return `
      <div class="gam-sheet gam-sheet-portrait" id="sheet-app61">
        ${this.renderOfficialHeader('Appendix 61', 'PURCHASE ORDER')}

        <!-- PO Top Header Matrix -->
        <table class="gam-table gam-border-collapse mb-0">
          <tr>
            <td style="width: 55%; vertical-align: top;" class="border-p1 p-1">
              <div class="gam-field-row">
                <label class="field-label font-bold">Supplier:</label>
                <input type="text" class="gam-input font-bold" id="app61-supplier" placeholder="Supplier / Business Trade Name" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Address:</label>
                <input type="text" class="gam-input" id="app61-address" placeholder="Complete Business Address" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">TIN:</label>
                <input type="text" class="gam-input" id="app61-tin" placeholder="000-000-000-000" />
              </div>
            </td>
            <td style="width: 45%; vertical-align: top;" class="border-p1 p-1">
              <div class="gam-field-row">
                <label class="field-label font-bold">P.O. No.:</label>
                <input type="text" class="gam-input font-bold" id="app61-po-no" placeholder="2026-02-0098" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Date:</label>
                <input type="date" class="gam-input" id="app61-date" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Mode of Procurement:</label>
                <input type="text" class="gam-input" id="app61-proc-mode" placeholder="e.g. Public Bidding / Small Value" />
              </div>
            </td>
          </tr>
          <tr>
            <td colspan="2" class="border-p1 p-2 bg-slate-50 italic text-xs leading-relaxed">
              Gentlemen: Please furnish this Office the following articles subject to the terms and conditions contained herein:
            </td>
          </tr>
          <tr>
            <td style="width: 55%; vertical-align: top;" class="border-p1 p-1">
              <div class="gam-field-row">
                <label class="field-label font-bold">Place of Delivery:</label>
                <input type="text" class="gam-input" id="app61-place-delivery" placeholder="Supply Office, ADSSU Main Campus" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Date of Delivery:</label>
                <input type="text" class="gam-input" id="app61-date-delivery" placeholder="e.g. 30 calendar days upon receipt of NTP" />
              </div>
            </td>
            <td style="width: 45%; vertical-align: top;" class="border-p1 p-1">
              <div class="gam-field-row">
                <label class="field-label font-bold">Delivery Term:</label>
                <input type="text" class="gam-input" id="app61-delivery-term" placeholder="FOB Destination" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold">Payment Term:</label>
                <input type="text" class="gam-input" id="app61-payment-term" placeholder="Within 30 days after inspection" />
              </div>
            </td>
          </tr>
        </table>

        <!-- PO Items Table -->
        <table class="gam-table gam-grid-table" id="app61-table">
          <thead>
            <tr>
              <th class="col-action no-print" style="width: 36px;">Act</th>
              <th style="width: 120px;">Stock/Property No.</th>
              <th style="width: 65px;">Unit</th>
              <th>Description</th>
              <th style="width: 70px;">Quantity</th>
              <th style="width: 110px;">Unit Cost (₱)</th>
              <th style="width: 130px;">Amount (₱)</th>
            </tr>
          </thead>
          <tbody id="app61-tbody">
            <!-- Dynamic PO rows -->
          </tbody>
          <tfoot>
            <tr class="gam-total-row">
              <td class="no-print"></td>
              <td colspan="4" class="p-2 align-top">
                <div class="text-[11px] font-bold text-gray-700">(Total Amount in Words)</div>
                <div class="font-bold text-emerald-900 text-xs mt-1 uppercase" id="app61-amount-in-words">ZERO PESOS ONLY</div>
              </td>
              <td class="text-right font-bold align-middle">Total Amount:</td>
              <td class="text-right font-bold align-middle text-sm" id="app61-grand-total">₱ 0.00</td>
            </tr>
          </tfoot>
        </table>

        <div class="table-actions-bar no-print mb-2">
          <button type="button" class="btn btn-primary-add" onclick="window.GAMApp.addRow('app61')">
            <i class="fas fa-plus-circle"></i> + Add PO Item Row
          </button>
        </div>

        <!-- Penalty Clause -->
        <div class="gam-penalty-box p-2 text-xs leading-normal border-p1 mb-0 border-t-0">
          In case of failure to make the full delivery within the time specified above, a penalty of one-tenth (1/10) of one percent for every day of delay shall be imposed on the undelivered item/s.
        </div>

        <!-- Conforme and Authorization -->
        <table class="gam-table gam-border-collapse mb-0 border-t-0">
          <tr>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-3">
              <div class="font-bold text-xs mb-8">Conforme:</div>
              <div class="sig-line">
                <input type="text" class="gam-input-sig text-center font-bold" id="app61-conforme-name" placeholder="SUPPLIER AUTHORIZED SIGNATORY" />
              </div>
              <div class="sig-caption text-center">Signature over Printed Name of Supplier</div>
              <div class="flex items-center justify-between mt-3 text-xs">
                <span class="font-bold">Date:</span>
                <input type="date" class="gam-input text-xs" id="app61-conforme-date" style="width: 130px;" />
              </div>
            </td>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-3">
              <div class="font-bold text-xs mb-8">Very truly yours,</div>
              <div class="sig-line">
                <input type="text" class="gam-input-sig text-center font-bold" id="app61-auth-name" placeholder="AUTHORIZED OFFICIAL NAME" />
              </div>
              <div class="sig-caption text-center">Signature over Printed Name of Authorized Official</div>
              <input type="text" class="gam-input text-center text-xs text-gray-700 mt-1" id="app61-auth-desig" placeholder="University President" />
            </td>
          </tr>
        </table>

        <!-- Accounting / Funds Block -->
        <table class="gam-table gam-border-collapse border-t-0">
          <tr>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold text-xs">Fund Cluster:</label>
                <input type="text" class="gam-input text-xs" id="app61-fund-cluster" placeholder="01 - Regular Agency Fund" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold text-xs">Funds Available:</label>
                <input type="text" class="gam-input text-xs font-bold" id="app61-funds-available" placeholder="₱ 0.00" />
              </div>
              <div class="h-6"></div>
              <div class="sig-line">
                <input type="text" class="gam-input-sig text-center font-bold text-xs" id="app61-accountant-name" placeholder="CHIEF ACCOUNTANT NAME" />
              </div>
              <div class="sig-caption text-center text-[10px]">Signature over Printed Name of Chief Accountant/Head of Accounting Division/Unit</div>
            </td>
            <td style="width: 50%; vertical-align: top;" class="border-p1 p-2">
              <div class="gam-field-row">
                <label class="field-label font-bold text-xs">ORS/BURS No.:</label>
                <input type="text" class="gam-input text-xs" id="app61-ors-burs" placeholder="02-101101-2026-02-0215" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold text-xs">Date of the ORS/BURS:</label>
                <input type="date" class="gam-input text-xs" id="app61-ors-date" />
              </div>
              <div class="gam-field-row">
                <label class="field-label font-bold text-xs">Amount:</label>
                <input type="text" class="gam-input text-xs font-bold" id="app61-ors-amount" placeholder="₱ 0.00" />
              </div>
            </td>
          </tr>
        </table>
      </div>
    `;
  }
};

window.GAMTemplates = GAMTemplates;
