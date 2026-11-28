/**
 * ADSSU e-Forms — Government Financial Portal
 * Dedicated Export Engine for Microsoft Word (.doc) and Microsoft Excel (.xls)
 * Solves layout scrambling and embeds university logo via Base64.
 */

const GAMExporter = {
  getLogo() {
    return (typeof window !== 'undefined' && window.ADSSU_LOGO_BASE64) ? window.ADSSU_LOGO_BASE64 : '';
  },

  /**
   * Helper to clean values from inputs or textareas
   */
  getVal(id) {
    const el = document.getElementById(id);
    if (!el) return '';
    return (el.value || '').trim();
  },

  isRadioChecked(name, val) {
    const el = document.querySelector(`input[name="${name}"][value="${val}"]`);
    return el && el.checked;
  },

  /**
   * Main Export to Microsoft Excel
   */
  exportExcel(formKey, formConfig) {
    const logoBase64 = this.getLogo();
    const isLandscape = ['app5', 'app6', 'app57', 'app58'].includes(formKey);
    const title = formConfig.title || 'GOVERNMENT ACCOUNTING MANUAL FORM';
    const appendix = formConfig.appendix || '';

    // Build Form-Specific Table Rows
    const formContentHtml = this.buildExcelContent(formKey);

    const excelTemplate = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:x="urn:schemas-microsoft-com:office:excel"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>${appendix || 'GAM Form'}</x:Name>
                <x:WorksheetOptions>
                  <x:Print>
                    <x:ValidPrinterInfo/>
                    <x:PaperSizeIndex>9</x:PaperSizeIndex>
                    <x:HorizontalResolution>600</x:HorizontalResolution>
                    <x:VerticalResolution>600</x:VerticalResolution>
                  </x:Print>
                  <x:Selected/>
                  <x:DoNotDisplayGridlines/>
                </x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <style>
          body { font-family: Calibri, Arial, sans-serif; font-size: 10pt; }
          table { border-collapse: collapse; width: 100%; table-layout: auto; }
          td, th { padding: 4px 6px; vertical-align: middle; }
          .border-all { border: 0.5pt solid #000000; }
          .border-b { border-bottom: 0.5pt solid #000000; }
          .border-t { border-top: 0.5pt solid #000000; }
          .border-l { border-left: 0.5pt solid #000000; }
          .border-r { border-right: 0.5pt solid #000000; }
          .bg-header { background-color: #f1f5f9; font-weight: bold; }
          .bg-total { background-color: #f8fafc; font-weight: bold; }
          .text-center { text-align: center; }
          .text-right { text-align: right; }
          .text-left { text-align: left; }
          .font-bold { font-weight: bold; }
          .num-currency { mso-number-format:"\\₱\\ #\\,\\#\\#0\\.00"; text-align: right; }
          .num-qty { mso-number-format:"\\#\\,\\#\\#0"; text-align: right; }
          .text-date { mso-number-format:"yyyy-mm-dd"; text-align: center; }
        </style>
      </head>
      <body>
        <table border="0" cellspacing="0" cellpadding="0">
          <!-- Official University Header -->
          <tr>
            <td colspan="2" rowspan="4" align="center" valign="middle" style="padding: 6px;">
              ${logoBase64 ? `<img src="${logoBase64}" width="60" height="60" />` : ''}
            </td>
            <td colspan="4" align="left" style="font-size: 9pt; color: #1e293b; font-weight: bold;">
              Republic of the Philippines
            </td>
            <td colspan="2" align="right" valign="top" style="font-size: 11pt; font-style: italic; font-weight: bold;">
              ${appendix}
            </td>
          </tr>
          <tr>
            <td colspan="6" align="left" style="font-size: 13pt; font-weight: bold; color: #000000;">
              AGUSAN DEL SUR STATE UNIVERSITY
            </td>
          </tr>
          <tr>
            <td colspan="6" align="left" style="font-size: 9pt; color: #475569;">
              San Teodoro, Bunawan, Agusan del Sur, Philippines 8506
            </td>
          </tr>
          <tr>
            <td colspan="6" align="left" style="font-size: 8pt; color: #64748b; font-style: italic;">
              Government Accounting Manual (GAM for NGAs) Prescribed Form
            </td>
          </tr>

          <tr><td colspan="8" style="height: 10px;"></td></tr>

          <!-- Form Title Banner -->
          <tr>
            <td colspan="8" align="center" style="font-size: 14pt; font-weight: bold; padding: 8px; border-top: 1pt solid #000000; border-bottom: 2pt solid #000000; background: #e2e8f0; text-transform: uppercase;">
              ${title}
            </td>
          </tr>

          <tr><td colspan="8" style="height: 10px;"></td></tr>

          <!-- Form Body -->
          ${formContentHtml}
        </table>
      </body>
      </html>
    `;

    const fileName = `ADSSU_${formKey.toUpperCase()}_${new Date().toISOString().slice(0, 10)}.xls`;
    this.downloadFile(excelTemplate, fileName, 'application/vnd.ms-excel;charset=utf-8');
  },

  /**
   * Main Export to Microsoft Word
   */
  exportWord(formKey, formConfig) {
    const logoBase64 = this.getLogo();
    const isLandscape = ['app5', 'app6', 'app57', 'app58'].includes(formKey);
    const title = formConfig.title || 'GOVERNMENT ACCOUNTING MANUAL FORM';
    const appendix = formConfig.appendix || '';

    const formContentHtml = this.buildWordContent(formKey);

    const wordTemplate = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <title>${title}</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page Section1 {
            size: ${isLandscape ? '11.0in 8.5in' : '8.5in 11.0in'};
            mso-page-orientation: ${isLandscape ? 'landscape' : 'portrait'};
            margin: 0.6in 0.6in 0.6in 0.6in;
            mso-header-margin: 0.3in;
            mso-footer-margin: 0.3in;
          }
          div.Section1 { page: Section1; }
          body { font-family: 'Times New Roman', serif; font-size: 10pt; color: #000; line-height: 1.2; }
          table { border-collapse: collapse; width: 100%; margin-bottom: 8pt; mso-table-layout-alt: fixed; }
          td, th { padding: 4pt 6pt; vertical-align: top; font-size: 9.5pt; }
          .border-all { border: 1pt solid #000000; }
          .border-b { border-bottom: 1pt solid #000000; }
          .border-t { border-top: 1pt solid #000000; }
          .border-l { border-left: 1pt solid #000000; }
          .border-r { border-right: 1pt solid #000000; }
          .bg-header { background-color: #f1f5f9; font-weight: bold; text-align: center; }
          .bg-total { background-color: #fafaf9; font-weight: bold; }
          .text-center { text-align: center; }
          .text-right { text-align: right; }
          .text-left { text-align: left; }
          .font-bold { font-weight: bold; }
          .sig-line { border-bottom: 1pt solid #000; width: 80%; margin: 25pt auto 4pt auto; }
        </style>
      </head>
      <body>
        <div class="Section1">
          <!-- Official University Header -->
          <table border="0" style="margin-bottom: 12pt;">
            <tr>
              <td width="75" style="border: none; vertical-align: middle; padding-right: 10pt;">
                ${logoBase64 ? `<img src="${logoBase64}" width="65" height="65" />` : ''}
              </td>
              <td style="border: none; vertical-align: middle;">
                <div style="font-size: 9.5pt; font-weight: bold; color: #1e293b;">Republic of the Philippines</div>
                <div style="font-size: 13pt; font-weight: bold; color: #000000; letter-spacing: 0.5pt;">AGUSAN DEL SUR STATE UNIVERSITY</div>
                <div style="font-size: 8.5pt; color: #475569;">San Teodoro, Bunawan, Agusan del Sur, Philippines 8506</div>
                <div style="font-size: 8pt; color: #64748b; font-style: italic;">Government Accounting Manual (GAM for NGAs) Prescribed Form</div>
              </td>
              <td width="130" style="border: none; vertical-align: top; text-align: right;">
                <div style="font-size: 11pt; font-style: italic; font-weight: bold;">${appendix}</div>
              </td>
            </tr>
            <tr>
              <td colspan="3" style="border: none; border-bottom: 2pt solid #000; padding: 10pt 0 4pt 0; text-align: center;">
                <div style="font-size: 15pt; font-weight: bold; text-transform: uppercase;">${title}</div>
              </td>
            </tr>
          </table>

          <!-- Form Body Content -->
          ${formContentHtml}
        </div>
      </body>
      </html>
    `;

    const fileName = `ADSSU_${formKey.toUpperCase()}_${new Date().toISOString().slice(0, 10)}.doc`;
    this.downloadFile(wordTemplate, fileName, 'application/msword;charset=utf-8');
  },

  /**
   * Helper to trigger download
   */
  downloadFile(content, fileName, mimeType) {
    const blob = new Blob(['\ufeff' + content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // ==========================================================================
  // Form Content Builders (Structured HTML Tables for Word and Excel)
  // ==========================================================================

  buildExcelContent(formKey) {
    // Both Word and Excel can share the structured table builder, with Excel-friendly classes
    return this.generateStructuredTables(formKey, true);
  },

  buildWordContent(formKey) {
    return this.generateStructuredTables(formKey, false);
  },

  generateStructuredTables(formKey, isExcel = false) {
    const sheet = document.getElementById(`sheet-${formKey}`);
    if (!sheet) return '<tr><td>Form content not found.</td></tr>';

    switch (formKey) {
      // ----------------------------------------------------------------------
      // 1. APPENDIX 61: PURCHASE ORDER
      // ----------------------------------------------------------------------
      case 'app61': {
        const supplier = this.getVal('app61-supplier');
        const poNo = this.getVal('app61-po-no');
        const address = this.getVal('app61-address');
        const date = this.getVal('app61-date');
        const tin = this.getVal('app61-tin');
        const procMode = this.getVal('app61-proc-mode');
        const placeDel = this.getVal('app61-place-delivery');
        const dateDel = this.getVal('app61-date-delivery');
        const delTerm = this.getVal('app61-delivery-term');
        const payTerm = this.getVal('app61-payment-term');

        // Rows
        let itemRows = '';
        document.querySelectorAll('#app61-tbody .po-item-row').forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const stockNo = inputs[0]?.value || '';
          const unit = inputs[1]?.value || '';
          const desc = inputs[2]?.value || '';
          const qty = inputs[3]?.value || '';
          const unitCost = inputs[4]?.value || '';
          const rowAmt = tr.querySelector('.calc-row-amount')?.textContent || '';

          itemRows += `
            <tr>
              <td class="border-all text-center">${stockNo}</td>
              <td class="border-all text-center">${unit}</td>
              <td class="border-all">${desc}</td>
              <td class="border-all text-right ${isExcel ? 'num-qty' : ''}">${qty}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${unitCost}</td>
              <td class="border-all text-right font-bold ${isExcel ? 'num-currency' : ''}">${rowAmt}</td>
            </tr>
          `;
        });

        const grandTotal = document.getElementById('app61-grand-total')?.textContent || '₱ 0.00';
        const words = document.getElementById('app61-amount-in-words')?.textContent || '';
        const conformeName = this.getVal('app61-conforme-name');
        const conformeDate = this.getVal('app61-conforme-date');
        const authName = this.getVal('app61-auth-name');
        const authDesig = this.getVal('app61-auth-desig') || 'University President';
        const fundCluster = this.getVal('app61-fund-cluster');
        const fundsAvail = this.getVal('app61-funds-available');
        const accountantName = this.getVal('app61-accountant-name');
        const orsBurs = this.getVal('app61-ors-burs');
        const orsDate = this.getVal('app61-ors-date');
        const orsAmount = this.getVal('app61-ors-amount');

        return `
          <!-- Header Meta Info -->
          <tr>
            <td colspan="3" class="border-all font-bold" style="width: 50%;">Supplier: <span style="font-weight: normal;">${supplier}</span></td>
            <td colspan="3" class="border-all font-bold" style="width: 50%;">P.O. No.: <span style="font-weight: normal;">${poNo}</span></td>
          </tr>
          <tr>
            <td colspan="3" class="border-all font-bold">Address: <span style="font-weight: normal;">${address}</span></td>
            <td colspan="3" class="border-all font-bold">Date: <span style="font-weight: normal;">${date}</span></td>
          </tr>
          <tr>
            <td colspan="3" class="border-all font-bold">TIN: <span style="font-weight: normal;">${tin}</span></td>
            <td colspan="3" class="border-all font-bold">Mode of Procurement: <span style="font-weight: normal;">${procMode}</span></td>
          </tr>
          <tr>
            <td colspan="6" class="border-all" style="font-style: italic; font-size: 8.5pt; padding: 6px;">
              Gentlemen: Please furnish this Office the following articles subject to the terms and conditions contained herein:
            </td>
          </tr>
          <tr>
            <td colspan="3" class="border-all font-bold">Place of Delivery: <span style="font-weight: normal;">${placeDel}</span></td>
            <td colspan="3" class="border-all font-bold">Delivery Term: <span style="font-weight: normal;">${delTerm}</span></td>
          </tr>
          <tr>
            <td colspan="3" class="border-all font-bold">Date of Delivery: <span style="font-weight: normal;">${dateDel}</span></td>
            <td colspan="3" class="border-all font-bold">Payment Term: <span style="font-weight: normal;">${payTerm}</span></td>
          </tr>

          <!-- Table Header -->
          <tr class="bg-header">
            <th class="border-all" style="width: 14%;">Stock/Property No.</th>
            <th class="border-all" style="width: 8%;">Unit</th>
            <th class="border-all" style="width: 44%;">Description</th>
            <th class="border-all" style="width: 10%;">Quantity</th>
            <th class="border-all" style="width: 12%;">Unit Cost (₱)</th>
            <th class="border-all" style="width: 12%;">Amount (₱)</th>
          </tr>

          <!-- Dynamic Item Rows -->
          ${itemRows}

          <!-- Total Row -->
          <tr class="bg-total">
            <td colspan="4" class="border-all" style="vertical-align: top; padding: 6px;">
              <div style="font-size: 8pt; font-weight: bold; color: #475569;">(Total Amount in Words)</div>
              <div style="font-weight: bold; color: #064e3b; font-size: 9pt; margin-top: 4px;">${words}</div>
            </td>
            <td class="border-all text-right font-bold" style="vertical-align: middle;">Total Amount:</td>
            <td class="border-all text-right font-bold" style="vertical-align: middle; font-size: 11pt;">${grandTotal}</td>
          </tr>

          <!-- Penalty Clause -->
          <tr>
            <td colspan="6" class="border-all" style="font-size: 8pt; padding: 6px; font-style: italic;">
              In case of failure to make the full delivery within the time specified above, a penalty of one-tenth (1/10) of one percent for every day of delay shall be imposed on the undelivered item/s.
            </td>
          </tr>

          <!-- Conforme & Authorized Official -->
          <tr>
            <td colspan="3" class="border-all" style="padding: 12px; vertical-align: top;">
              <div class="font-bold" style="font-size: 8.5pt;">Conforme:</div>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 30px;">${conformeName}</div>
              <div style="text-align: center; font-size: 8pt; color: #475569;">Signature over Printed Name of Supplier</div>
              <div style="margin-top: 8px; font-size: 8.5pt;"><b>Date:</b> ${conformeDate}</div>
            </td>
            <td colspan="3" class="border-all" style="padding: 12px; vertical-align: top;">
              <div class="font-bold" style="font-size: 8.5pt;">Very truly yours,</div>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 30px;">${authName}</div>
              <div style="text-align: center; font-size: 8pt; color: #475569;">Signature over Printed Name of Authorized Official</div>
              <div style="text-align: center; font-size: 8pt; color: #475569;">${authDesig}</div>
            </td>
          </tr>

          <!-- Accounting / Funds Block -->
          <tr>
            <td colspan="3" class="border-all" style="padding: 8px; vertical-align: top;">
              <div><b>Fund Cluster:</b> ${fundCluster}</div>
              <div style="margin-top: 4px;"><b>Funds Available:</b> ${fundsAvail}</div>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${accountantName}</div>
              <div style="text-align: center; font-size: 7.5pt; color: #475569;">Signature over Printed Name of Chief Accountant/Head of Accounting Division/Unit</div>
            </td>
            <td colspan="3" class="border-all" style="padding: 8px; vertical-align: top;">
              <div><b>ORS/BURS No.:</b> ${orsBurs}</div>
              <div style="margin-top: 4px;"><b>Date of the ORS/BURS:</b> ${orsDate}</div>
              <div style="margin-top: 4px;"><b>Amount:</b> ${orsAmount}</div>
            </td>
          </tr>
        `;
      }

      // ----------------------------------------------------------------------
      // 2. APPENDIX 60: PURCHASE REQUEST
      // ----------------------------------------------------------------------
      case 'app60': {
        const entity = this.getVal('app60-entity') || 'AGUSAN DEL SUR STATE UNIVERSITY';
        const fundCluster = this.getVal('app60-fund-cluster');
        const officeSection = this.getVal('app60-office-section');
        const prNo = this.getVal('app60-pr-no');
        const date = this.getVal('app60-date');
        const respCenter = this.getVal('app60-resp-center');
        const purpose = this.getVal('app60-purpose');
        const grandTotal = document.getElementById('app60-grand-total')?.textContent || '₱ 0.00';
        const words = document.getElementById('app60-amount-in-words')?.textContent || '';
        const reqName = this.getVal('app60-req-name');
        const reqDesig = this.getVal('app60-req-desig');
        const apprName = this.getVal('app60-appr-name');
        const apprDesig = this.getVal('app60-appr-desig');

        let itemRows = '';
        document.querySelectorAll('#app60-tbody .pr-item-row').forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const stockNo = inputs[0]?.value || '';
          const unit = inputs[1]?.value || '';
          const desc = inputs[2]?.value || '';
          const qty = inputs[3]?.value || '';
          const unitCost = inputs[4]?.value || '';
          const rowAmt = tr.querySelector('.calc-row-amount')?.textContent || '';

          itemRows += `
            <tr>
              <td class="border-all text-center">${stockNo}</td>
              <td class="border-all text-center">${unit}</td>
              <td class="border-all">${desc}</td>
              <td class="border-all text-right ${isExcel ? 'num-qty' : ''}">${qty}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${unitCost}</td>
              <td class="border-all text-right font-bold ${isExcel ? 'num-currency' : ''}">${rowAmt}</td>
            </tr>
          `;
        });

        return `
          <tr>
            <td colspan="4" class="border-all font-bold">Entity Name: <span style="font-weight: normal;">${entity}</span></td>
            <td colspan="2" class="border-all font-bold">Fund Cluster: <span style="font-weight: normal;">${fundCluster}</span></td>
          </tr>
          <tr>
            <td colspan="3" class="border-all font-bold">Office/Section: <span style="font-weight: normal;">${officeSection}</span></td>
            <td colspan="3" class="border-all font-bold">
              PR No.: <span style="font-weight: normal;">${prNo}</span> &nbsp;&nbsp;|&nbsp;&nbsp; 
              Date: <span style="font-weight: normal;">${date}</span>
            </td>
          </tr>
          <tr>
            <td colspan="6" class="border-all font-bold">Responsibility Center Code: <span style="font-weight: normal;">${respCenter}</span></td>
          </tr>
          <tr class="bg-header">
            <th class="border-all" style="width: 14%;">Stock/Property No.</th>
            <th class="border-all" style="width: 8%;">Unit</th>
            <th class="border-all" style="width: 44%;">Item Description</th>
            <th class="border-all" style="width: 10%;">Quantity</th>
            <th class="border-all" style="width: 12%;">Unit Cost (₱)</th>
            <th class="border-all" style="width: 12%;">Total Cost (₱)</th>
          </tr>
          ${itemRows}
          <tr class="bg-total">
            <td colspan="5" class="border-all text-right font-bold">TOTAL ESTIMATED COST:</td>
            <td class="border-all text-right font-bold">${grandTotal}</td>
          </tr>
          <tr>
            <td colspan="6" class="border-all" style="padding: 6px;">
              <div style="font-size: 8pt; font-weight: bold; color: #475569;">Total Amount in Words:</div>
              <div style="font-weight: bold; color: #064e3b; font-size: 9pt; margin-top: 2px;">${words}</div>
            </td>
          </tr>
          <tr>
            <td colspan="6" class="border-all" style="padding: 8px;">
              <b>Purpose:</b><br />
              <div style="padding-top: 4px;">${purpose.replace(/\n/g, '<br>')}</div>
            </td>
          </tr>
          <tr>
            <td colspan="3" class="border-all" style="padding: 10px; vertical-align: top;">
              <div class="font-bold">Requested by:</div>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 30px;">${reqName}</div>
              <div style="text-align: center; font-size: 8pt;">${reqDesig}</div>
            </td>
            <td colspan="3" class="border-all" style="padding: 10px; vertical-align: top;">
              <div class="font-bold">Approved by:</div>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 30px;">${apprName}</div>
              <div style="text-align: center; font-size: 8pt;">${apprDesig}</div>
            </td>
          </tr>
        `;
      }

      // ----------------------------------------------------------------------
      // 3. APPENDIX 32: DISBURSEMENT VOUCHER
      // ----------------------------------------------------------------------
      case 'app32': {
        const entity = this.getVal('app32-entity') || 'AGUSAN DEL SUR STATE UNIVERSITY';
        const fundCluster = this.getVal('app32-fund-cluster');
        const date = this.getVal('app32-date');
        const dvNo = this.getVal('app32-dv-no');
        const payee = this.getVal('app32-payee');
        const tin = this.getVal('app32-tin');
        const orsBurs = this.getVal('app32-ors-burs');
        const address = this.getVal('app32-address');
        const mdsChecked = this.isRadioChecked('app32-payment-mode', 'mds') ? '☑' : '☐';
        const commChecked = this.isRadioChecked('app32-payment-mode', 'commercial') ? '☑' : '☐';
        const adaChecked = this.isRadioChecked('app32-payment-mode', 'ada') ? '☑' : '☐';
        const otherChecked = this.isRadioChecked('app32-payment-mode', 'others') ? '☑' : '☐';
        const otherText = this.getVal('app32-payment-other');

        let partRows = '';
        document.querySelectorAll('#app32-particulars-tbody .dv-item-row').forEach(tr => {
          const txt = tr.querySelector('textarea')?.value || '';
          const inputs = tr.querySelectorAll('input');
          const resp = inputs[0]?.value || '';
          const mfo = inputs[1]?.value || '';
          const amt = inputs[2]?.value || '';

          partRows += `
            <tr>
              <td colspan="3" class="border-all">${txt.replace(/\n/g, '<br>')}</td>
              <td class="border-all text-center">${resp}</td>
              <td class="border-all text-center">${mfo}</td>
              <td class="border-all text-right font-bold ${isExcel ? 'num-currency' : ''}">${amt}</td>
            </tr>
          `;
        });

        const amountDue = document.getElementById('app32-amount-due')?.textContent || '₱ 0.00';
        const supervisorName = this.getVal('app32-supervisor-name');
        const supervisorDesig = this.getVal('app32-supervisor-desig');

        let entryRows = '';
        document.querySelectorAll('#app32-entries-tbody .dv-entry-row').forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const title = inputs[0]?.value || '';
          const uacs = inputs[1]?.value || '';
          const dr = inputs[2]?.value || '';
          const cr = inputs[3]?.value || '';

          entryRows += `
            <tr>
              <td colspan="3" class="border-all">${title}</td>
              <td class="border-all text-center">${uacs}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${dr}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${cr}</td>
            </tr>
          `;
        });

        const totDr = document.getElementById('app32-entries-total-debit')?.textContent || '₱ 0.00';
        const totCr = document.getElementById('app32-entries-total-credit')?.textContent || '₱ 0.00';
        const certName = this.getVal('app32-cert-name');
        const certDate = this.getVal('app32-cert-date');
        const apprName = this.getVal('app32-appr-name');
        const apprDate = this.getVal('app32-appr-date');

        return `
          <tr>
            <td colspan="3" class="border-all"><b>Entity Name:</b> ${entity}<br><b>Fund Cluster:</b> ${fundCluster}</td>
            <td colspan="3" class="border-all"><b>Date:</b> ${date}<br><b>DV No.:</b> ${dvNo}</td>
          </tr>
          <tr>
            <td colspan="6" class="border-all">
              <b>Mode of Payment:</b> &nbsp;&nbsp;
              ${mdsChecked} MDS Check &nbsp;&nbsp;
              ${commChecked} Commercial Check &nbsp;&nbsp;
              ${adaChecked} ADA &nbsp;&nbsp;
              ${otherChecked} Others: ${otherText}
            </td>
          </tr>
          <tr>
            <td colspan="4" class="border-all"><b>Payee:</b> ${payee}</td>
            <td class="border-all"><b>TIN:</b> ${tin}</td>
            <td class="border-all"><b>ORS/BURS:</b> ${orsBurs}</td>
          </tr>
          <tr>
            <td colspan="6" class="border-all"><b>Address:</b> ${address}</td>
          </tr>
          <tr class="bg-header">
            <th colspan="3" class="border-all">Particulars</th>
            <th class="border-all">Responsibility Center</th>
            <th class="border-all">MFO/PAP</th>
            <th class="border-all">Amount (₱)</th>
          </tr>
          ${partRows}
          <tr class="bg-total">
            <td colspan="5" class="border-all text-right font-bold">Amount Due:</td>
            <td class="border-all text-right font-bold">${amountDue}</td>
          </tr>
          <tr>
            <td colspan="6" class="border-all" style="padding: 10px;">
              <b>A. Certified:</b> Expenses/Cash Advance necessary, lawful and incurred under my direct supervision.<br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${supervisorName}</div>
              <div style="text-align: center; font-size: 8pt;">Printed Name, Designation and Signature of Supervisor (${supervisorDesig})</div>
            </td>
          </tr>
          <tr class="bg-header">
            <th colspan="3" class="border-all">B. Accounting Entry: Account Title</th>
            <th class="border-all">UACS Code</th>
            <th class="border-all">Debit (₱)</th>
            <th class="border-all">Credit (₱)</th>
          </tr>
          ${entryRows}
          <tr class="bg-total">
            <td colspan="4" class="border-all text-right font-bold">Totals:</td>
            <td class="border-all text-right font-bold">${totDr}</td>
            <td class="border-all text-right font-bold">${totCr}</td>
          </tr>
          <tr>
            <td colspan="3" class="border-all" style="padding: 8px; vertical-align: top;">
              <b>C. Certified:</b><br>
              ☑ Cash available<br>
              ☑ Subject to Authority to Debit Account<br>
              ☑ Supporting documents complete<br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${certName}</div>
              <div style="text-align: center; font-size: 8pt;">Head, Accounting Unit / Authorized Representative</div>
              <div style="margin-top: 6px;"><b>Date:</b> ${certDate}</div>
            </td>
            <td colspan="3" class="border-all" style="padding: 8px; vertical-align: top;">
              <b>D. Approved for Payment:</b><br><br><br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${apprName}</div>
              <div style="text-align: center; font-size: 8pt;">Agency Head / Authorized Representative</div>
              <div style="margin-top: 6px;"><b>Date:</b> ${apprDate}</div>
            </td>
          </tr>
        `;
      }

      // ----------------------------------------------------------------------
      // 4. APPENDIX 36: JOURNAL ENTRY VOUCHER
      // ----------------------------------------------------------------------
      case 'app36': {
        const entity = this.getVal('app36-entity') || 'AGUSAN DEL SUR STATE UNIVERSITY';
        const fundCluster = this.getVal('app36-fund-cluster');
        const jevNo = this.getVal('app36-jev-no');
        const date = this.getVal('app36-date');

        let rows = '';
        document.querySelectorAll('#app36-tbody .jev-item-row').forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const txt = tr.querySelector('textarea')?.value || '';
          const resp = inputs[0]?.value || '';
          const uacs = inputs[1]?.value || '';
          const pRef = inputs[2]?.value || '';
          const dr = inputs[3]?.value || '';
          const cr = inputs[4]?.value || '';

          rows += `
            <tr>
              <td class="border-all text-center">${resp}</td>
              <td colspan="2" class="border-all">${txt.replace(/\n/g, '<br>')}</td>
              <td class="border-all text-center">${uacs}</td>
              <td class="border-all text-center">${pRef}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${dr}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${cr}</td>
            </tr>
          `;
        });

        const totDr = document.getElementById('app36-total-debit')?.textContent || '₱ 0.00';
        const totCr = document.getElementById('app36-total-credit')?.textContent || '₱ 0.00';
        const prepName = this.getVal('app36-prep-name');
        const prepDesig = this.getVal('app36-prep-desig') || 'Accounting Personnel';
        const certName = this.getVal('app36-cert-name');
        const certDesig = this.getVal('app36-cert-desig') || 'Head, Accounting Division/Unit';

        return `
          <tr>
            <td colspan="4" class="border-all"><b>Entity Name:</b> ${entity}<br><b>Fund Cluster:</b> ${fundCluster}</td>
            <td colspan="3" class="border-all"><b>JEV No.:</b> ${jevNo}<br><b>Date:</b> ${date}</td>
          </tr>
          <tr class="bg-header">
            <th class="border-all" rowspan="2">Responsibility Center</th>
            <th class="border-all" colspan="4">ACCOUNTING ENTRIES</th>
            <th class="border-all" colspan="2">AMOUNT (₱)</th>
          </tr>
          <tr class="bg-header">
            <th class="border-all" colspan="2">Accounts and Explanation</th>
            <th class="border-all">UACS Code</th>
            <th class="border-all">P</th>
            <th class="border-all">Debit</th>
            <th class="border-all">Credit</th>
          </tr>
          ${rows}
          <tr class="bg-total">
            <td colspan="5" class="border-all text-right font-bold">TOTAL:</td>
            <td class="border-all text-right font-bold">${totDr}</td>
            <td class="border-all text-right font-bold">${totCr}</td>
          </tr>
          <tr>
            <td colspan="3" class="border-all" style="padding: 10px;">
              <b>Prepared by:</b><br><br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${prepName}</div>
              <div style="text-align: center; font-size: 8pt;">${prepDesig}</div>
            </td>
            <td colspan="4" class="border-all" style="padding: 10px;">
              <b>Certified Correct:</b><br><br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${certName}</div>
              <div style="text-align: center; font-size: 8pt;">${certDesig}</div>
            </td>
          </tr>
        `;
      }

      // ----------------------------------------------------------------------
      // 5. APPENDIX 44: LIQUIDATION REPORT
      // ----------------------------------------------------------------------
      case 'app44': {
        const entity = this.getVal('app44-entity') || 'AGUSAN DEL SUR STATE UNIVERSITY';
        const fundCluster = this.getVal('app44-fund-cluster');
        const period = this.getVal('app44-period');
        const serialNo = this.getVal('app44-serial-no');
        const date = this.getVal('app44-date');
        const respCenter = this.getVal('app44-resp-center');

        let partRows = '';
        document.querySelectorAll('#app44-tbody .lr-item-row').forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const item = inputs[0]?.value || '';
          const amt = inputs[1]?.value || '';

          partRows += `
            <tr>
              <td colspan="4" class="border-all">${item}</td>
              <td class="border-all text-right font-bold ${isExcel ? 'num-currency' : ''}">${amt}</td>
            </tr>
          `;
        });

        const totSpent = document.getElementById('app44-total-spent')?.textContent || '₱ 0.00';
        const advDv = this.getVal('app44-adv-dv');
        const advDate = this.getVal('app44-adv-date');
        const advAmt = this.getVal('app44-adv-amount');
        const refOr = this.getVal('app44-ref-or');
        const refDate = this.getVal('app44-ref-date');
        const refAmt = this.getVal('app44-ref-amount');
        const netAmt = document.getElementById('app44-net-amount')?.textContent || '₱ 0.00';
        const reimbLabel = document.getElementById('app44-reimb-label')?.textContent || 'AMOUNT TO BE REIMBURSED:';

        const claimantName = this.getVal('app44-claimant-name');
        const claimantTitle = this.getVal('app44-claimant-title');
        const supName = this.getVal('app44-sup-name');
        const supDesig = this.getVal('app44-sup-desig');
        const acctName = this.getVal('app44-acct-name');

        return `
          <tr>
            <td colspan="3" class="border-all"><b>Entity Name:</b> ${entity}<br><b>Fund Cluster:</b> ${fundCluster}<br><b>Period:</b> ${period}</td>
            <td colspan="2" class="border-all"><b>Serial No.:</b> ${serialNo}<br><b>Date:</b> ${date}<br><b>Resp. Center:</b> ${respCenter}</td>
          </tr>
          <tr class="bg-header">
            <th colspan="4" class="border-all">PARTICULARS</th>
            <th class="border-all" style="width: 25%;">AMOUNT (₱)</th>
          </tr>
          ${partRows}
          <tr class="bg-total">
            <td colspan="4" class="border-all text-right font-bold">TOTAL AMOUNT SPENT:</td>
            <td class="border-all text-right font-bold">${totSpent}</td>
          </tr>
          <tr>
            <td colspan="4" class="border-all">AMOUNT OF CASH ADVANCE PER DV NO. ${advDv} DTD. ${advDate}</td>
            <td class="border-all text-right font-bold">${advAmt}</td>
          </tr>
          <tr>
            <td colspan="4" class="border-all">AMOUNT REFUNDED PER OR NO. ${refOr} DTD. ${refDate}</td>
            <td class="border-all text-right font-bold">${refAmt}</td>
          </tr>
          <tr class="bg-total">
            <td colspan="4" class="border-all text-right font-bold">${reimbLabel}</td>
            <td class="border-all text-right font-bold" style="color: #064e3b; font-size: 11pt;">${netAmt}</td>
          </tr>
          <tr>
            <td colspan="2" class="border-all" style="padding: 8px; vertical-align: top;">
              <b>A. Claimant:</b><br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${claimantName}</div>
              <div style="text-align: center; font-size: 8pt;">${claimantTitle}</div>
            </td>
            <td colspan="2" class="border-all" style="padding: 8px; vertical-align: top;">
              <b>B. Supervisor:</b><br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${supName}</div>
              <div style="text-align: center; font-size: 8pt;">${supDesig}</div>
            </td>
            <td class="border-all" style="padding: 8px; vertical-align: top;">
              <b>C. Accounting:</b><br>
              <div class="sig-line" style="text-align: center; font-weight: bold; margin-top: 25px;">${acctName}</div>
              <div style="text-align: center; font-size: 8pt;">Head, Accounting Unit</div>
            </td>
          </tr>
        `;
      }

      // ----------------------------------------------------------------------
      // 6. APPENDIX 57: SUPPLIES LEDGER CARD
      // ----------------------------------------------------------------------
      case 'app57': {
        const entity = this.getVal('app57-entity') || 'AGUSAN DEL SUR STATE UNIVERSITY';
        const fundCluster = this.getVal('app57-fund-cluster');
        const item = this.getVal('app57-item');
        const itemCode = this.getVal('app57-item-code');
        const desc = this.getVal('app57-description');
        const uom = this.getVal('app57-uom');
        const reorder = this.getVal('app57-reorder-point');

        let rows = '';
        document.querySelectorAll('#app57-tbody .slc-item-row').forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const date = inputs[0]?.value || '';
          const ref = inputs[1]?.value || '';
          const recQty = inputs[2]?.value || '';
          const recCost = inputs[3]?.value || '';
          const recTot = tr.querySelector('.calc-rec-total')?.textContent || '';
          const issQty = inputs[4]?.value || '';
          const issCost = inputs[5]?.value || '';
          const issTot = tr.querySelector('.calc-iss-total')?.textContent || '';
          const balQty = tr.querySelector('.calc-bal-qty')?.textContent || '';
          const balCost = tr.querySelector('.calc-bal-cost')?.textContent || '';
          const balTot = tr.querySelector('.calc-bal-total')?.textContent || '';
          const days = inputs[6]?.value || '';

          rows += `
            <tr>
              <td class="border-all text-center">${date}</td>
              <td class="border-all">${ref}</td>
              <td class="border-all text-right">${recQty}</td>
              <td class="border-all text-right">${recCost}</td>
              <td class="border-all text-right">${recTot}</td>
              <td class="border-all text-right">${issQty}</td>
              <td class="border-all text-right">${issCost}</td>
              <td class="border-all text-right">${issTot}</td>
              <td class="border-all text-right font-bold">${balQty}</td>
              <td class="border-all text-right">${balCost}</td>
              <td class="border-all text-right font-bold">${balTot}</td>
              <td class="border-all text-center">${days}</td>
            </tr>
          `;
        });

        return `
          <tr>
            <td colspan="6" class="border-all"><b>Entity:</b> ${entity}<br><b>Item:</b> ${item} (${itemCode})</td>
            <td colspan="6" class="border-all"><b>Fund Cluster:</b> ${fundCluster}<br><b>UOM:</b> ${uom} | <b>Re-order Point:</b> ${reorder}</td>
          </tr>
          <tr class="bg-header">
            <th class="border-all" rowspan="2">Date</th>
            <th class="border-all" rowspan="2">Reference</th>
            <th class="border-all" colspan="3">Receipt</th>
            <th class="border-all" colspan="3">Issue</th>
            <th class="border-all" colspan="3">Balance</th>
            <th class="border-all" rowspan="2">Days to Consume</th>
          </tr>
          <tr class="bg-header">
            <th class="border-all">Qty</th><th class="border-all">Cost</th><th class="border-all">Total</th>
            <th class="border-all">Qty</th><th class="border-all">Cost</th><th class="border-all">Total</th>
            <th class="border-all">Qty</th><th class="border-all">Cost</th><th class="border-all">Total</th>
          </tr>
          ${rows}
        `;
      }

      // ----------------------------------------------------------------------
      // 7. APPENDIX 58: STOCK CARD
      // ----------------------------------------------------------------------
      case 'app58': {
        const entity = this.getVal('app58-entity') || 'AGUSAN DEL SUR STATE UNIVERSITY';
        const fundCluster = this.getVal('app58-fund-cluster');
        const item = this.getVal('app58-item');
        const stockNo = this.getVal('app58-stock-no');
        const desc = this.getVal('app58-description');
        const uom = this.getVal('app58-uom');
        const reorder = this.getVal('app58-reorder-point');

        let rows = '';
        document.querySelectorAll('#app58-tbody .sc-item-row').forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const date = inputs[0]?.value || '';
          const ref = inputs[1]?.value || '';
          const recQty = inputs[2]?.value || '';
          const issQty = inputs[3]?.value || '';
          const office = inputs[4]?.value || '';
          const balQty = tr.querySelector('.calc-bal-qty')?.textContent || '';
          const days = inputs[5]?.value || '';

          rows += `
            <tr>
              <td class="border-all text-center">${date}</td>
              <td class="border-all">${ref}</td>
              <td class="border-all text-right">${recQty}</td>
              <td class="border-all text-right">${issQty}</td>
              <td class="border-all">${office}</td>
              <td class="border-all text-right font-bold">${balQty}</td>
              <td class="border-all text-center">${days}</td>
            </tr>
          `;
        });

        return `
          <tr>
            <td colspan="4" class="border-all"><b>Entity:</b> ${entity}<br><b>Item:</b> ${item} (${stockNo})</td>
            <td colspan="3" class="border-all"><b>Fund Cluster:</b> ${fundCluster}<br><b>UOM:</b> ${uom} | <b>Re-order:</b> ${reorder}</td>
          </tr>
          <tr class="bg-header">
            <th class="border-all" rowspan="2">Date</th>
            <th class="border-all" rowspan="2">Reference</th>
            <th class="border-all">Receipt</th>
            <th class="border-all" colspan="2">Issue</th>
            <th class="border-all">Balance</th>
            <th class="border-all" rowspan="2">Days to Consume</th>
          </tr>
          <tr class="bg-header">
            <th class="border-all">Qty</th>
            <th class="border-all">Qty</th>
            <th class="border-all">Office</th>
            <th class="border-all">Qty</th>
          </tr>
          ${rows}
        `;
      }

      // ----------------------------------------------------------------------
      // 8 & 9. APPENDIX 5 (GL) & APPENDIX 6 (SL)
      // ----------------------------------------------------------------------
      case 'app5':
      case 'app6': {
        const isGL = formKey === 'app5';
        const entity = this.getVal(`${formKey}-entity`) || 'AGUSAN DEL SUR STATE UNIVERSITY';
        const fundCluster = this.getVal(`${formKey}-fund-cluster`);
        const headerInfo = isGL
          ? `<b>Account Title:</b> ${this.getVal('app5-account-title')} &nbsp;|&nbsp; <b>UACS:</b> ${this.getVal('app5-uacs-code')}`
          : `<b>Account of:</b> ${this.getVal('app6-account-of')}<br><b>GL Code:</b> ${this.getVal('app6-gl-code')} | <b>SL Code:</b> ${this.getVal('app6-sl-code')}`;

        let rows = '';
        document.querySelectorAll(`#${formKey}-tbody .${isGL ? 'gl' : 'sl'}-item-row`).forEach(tr => {
          const inputs = tr.querySelectorAll('input');
          const date = inputs[0]?.value || '';
          const part = inputs[1]?.value || '';
          const ref = inputs[2]?.value || '';
          const dr = inputs[3]?.value || '';
          const cr = inputs[4]?.value || '';
          const bal = tr.querySelector('.calc-balance')?.textContent || '';

          rows += `
            <tr>
              <td class="border-all text-center">${date}</td>
              <td colspan="2" class="border-all">${part}</td>
              <td class="border-all text-center">${ref}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${dr}</td>
              <td class="border-all text-right ${isExcel ? 'num-currency' : ''}">${cr}</td>
              <td class="border-all text-right font-bold ${isExcel ? 'num-currency' : ''}">${bal}</td>
            </tr>
          `;
        });

        const totDr = document.getElementById(`${formKey}-total-debit`)?.textContent || '₱ 0.00';
        const totCr = document.getElementById(`${formKey}-total-credit`)?.textContent || '₱ 0.00';
        const endBal = document.getElementById(`${formKey}-ending-balance`)?.textContent || '₱ 0.00';

        return `
          <tr>
            <td colspan="4" class="border-all"><b>Entity Name:</b> ${entity}<br><b>Fund Cluster:</b> ${fundCluster}</td>
            <td colspan="3" class="border-all">${headerInfo}</td>
          </tr>
          <tr class="bg-header">
            <th class="border-all" style="width: 12%;">Date</th>
            <th class="border-all" colspan="2" style="width: 40%;">Particulars</th>
            <th class="border-all" style="width: 14%;">Ref.</th>
            <th class="border-all" style="width: 11%;">Debit (₱)</th>
            <th class="border-all" style="width: 11%;">Credit (₱)</th>
            <th class="border-all" style="width: 12%;">Balance (₱)</th>
          </tr>
          ${rows}
          <tr class="bg-total">
            <td colspan="4" class="border-all text-right font-bold">TOTALS / ENDING BALANCE:</td>
            <td class="border-all text-right font-bold">${totDr}</td>
            <td class="border-all text-right font-bold">${totCr}</td>
            <td class="border-all text-right font-bold" style="color: #064e3b;">${endBal}</td>
          </tr>
        `;
      }

      default:
        return '<tr><td>No template available for export.</td></tr>';
    }
  }
};

window.GAMExporter = GAMExporter;
