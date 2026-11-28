/**
 * Realistic Philippine Government Accounting Sample Data for ADSSU
 * Aligned with GAM for NGAs Prescribed Formats
 */

const GAMSampleData = {
  // Appendix 5: General Ledger
  'app5': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    accountTitle: 'Cash in Bank - Local Currency, Current Account',
    uacsObjectCode: '1010201000',
    rows: [
      { date: '2026-01-05', particulars: 'Receipt of Notice of Cash Allocation (NCA) for Q1 Operations', ref: 'JEV# 2026-01-0001', debit: 5000000.00, credit: 0.00 },
      { date: '2026-01-12', particulars: 'Payment of First Quindena Salaries & Wages (Regular Staff)', ref: 'JEV# 2026-01-0024', debit: 0.00, credit: 1245000.00 },
      { date: '2026-01-18', particulars: 'Procurement of Laboratory Consumables (College of Agriculture)', ref: 'JEV# 2026-01-0045', debit: 0.00, credit: 382450.00 },
      { date: '2026-01-25', particulars: 'Payment of Electric Utility Bills (Bunawan Campus)', ref: 'JEV# 2026-01-0062', debit: 0.00, credit: 165800.00 },
      { date: '2026-01-30', particulars: 'Remittance of Mandatory Deductions (GSIS, Pag-IBIG, PhilHealth)', ref: 'JEV# 2026-01-0088', debit: 0.00, credit: 412500.00 }
    ]
  },

  // Appendix 6: Subsidiary Ledger
  'app6': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    accountOf: 'Land Bank of the Philippines - Bunawan Branch (Operating Account)',
    officeAddress: 'Poblacion, Bunawan, Agusan del Sur, 8506',
    contactPerson: 'Honesto V. Perez (Branch Operations Head)',
    contactNumberEmail: '(085) 839-2188 / bunawan.branch@mail.landbank.com',
    glCode: '1-01-02-010',
    slCode: '1-01-02-010-01',
    rows: [
      { date: '2026-02-01', particulars: 'Beginning Balance forwarded from January 2026', ref: 'SL-2026-01-END', debit: 2794250.00, credit: 0.00 },
      { date: '2026-02-06', particulars: 'ADA Payment: Office IT Peripherals Delivery (DV# 2026-02-0145)', ref: 'JEV# 2026-02-0015', debit: 0.00, credit: 285400.00 },
      { date: '2026-02-14', particulars: 'ADA Payment: Mid-Month Payroll for Faculty & Personnel', ref: 'JEV# 2026-02-0042', debit: 0.00, credit: 1150000.00 },
      { date: '2026-02-20', particulars: 'Replenishment of Petty Cash Fund (Bunawan Campus)', ref: 'JEV# 2026-02-0065', debit: 0.00, credit: 50000.00 },
      { date: '2026-02-28', particulars: 'Bank Credit Memo: Interest Income (Net of 20% Final Withholding Tax)', ref: 'CM# 8847291', debit: 18450.00, credit: 0.00 }
    ]
  },

  // Appendix 32: Disbursement Voucher
  'app32': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    date: '2026-03-12',
    dvNo: '2026-03-0428',
    paymentMode: 'ada', // mds, commercial, ada, others
    paymentModeOther: '',
    payee: 'NORTHERN MINDANAO TECH SUPPLIES & SOLUTIONS INC.',
    tinEmployeeNo: '412-890-123-000',
    orsBursNo: '02-101101-2026-03-0512',
    address: 'Door 4, Commercial Center, J.C. Aquino Avenue, Butuan City',
    items: [
      {
        particulars: 'Payment for the delivery of ICT equipment & computer peripherals for the College of Computing and Information Sciences per PO No. 2026-02-0098 dated February 18, 2026 and Inspection & Acceptance Report (IAR) No. 2026-03-0071.',
        respCenter: '19-001-03-0001',
        mfoPap: '320100100001000',
        amount: 285400.00
      }
    ],
    supervisorName: 'DR. MARILOU C. FLORES',
    supervisorDesignation: 'Dean, College of Computing and Information Sciences',
    accountingEntries: [
      { accountTitle: 'Information and Communication Technology Equipment', uacsCode: '1060503000', debit: 285400.00, credit: 0.00 },
      { accountTitle: 'Due to BIR (Expanded Withholding Tax - 1% Goods)', uacsCode: '2020101000', debit: 0.00, credit: 2854.00 },
      { accountTitle: 'Due to BIR (Final Withholding VAT - 5%)', uacsCode: '2020101000', debit: 0.00, credit: 14270.00 },
      { accountTitle: 'Cash in Bank - Local Currency, Current Account', uacsCode: '1010201000', debit: 0.00, credit: 268276.00 }
    ],
    certifiedAccountantName: 'ATTY. GERALD M. DELA PEÑA, CPA',
    certifiedAccountantPosition: 'Head, Accounting Unit / Chief Accountant',
    certifiedAccountantDate: '2026-03-13',
    approverName: 'DR. JOY M. SORROSA',
    approverPosition: 'University President / Head of Procuring Entity',
    approverDate: '2026-03-14',
    receiptCheckAdaNo: 'ADA-LBP-2026-03-9182',
    receiptDate: '2026-03-15',
    receiptBankDetails: 'Land Bank of the Philippines - Bunawan Branch / Acct# 0842-1092-33',
    receiptSignature: 'Engr. Kenneth Ray Ramos',
    receiptSignDate: '2026-03-16',
    receiptPrintedName: 'ENGR. KENNETH RAY RAMOS (Authorized Liaison Officer)',
    receiptJevNo: '2026-03-0498',
    receiptJevDate: '2026-03-16',
    receiptOrNo: 'Official Receipt # 94812 dtd 03/16/2026'
  },

  // Appendix 36: Journal Entry Voucher
  'app36': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    jevNo: '2026-03-0498',
    date: '2026-03-16',
    entries: [
      {
        respCenter: '19-001-03-0001',
        accountsExplanation: 'Information and Communication Technology Equipment\n  To recognize receipt of ICT laboratory desktop workstations and network routers per PO# 2026-02-0098 and DV# 2026-03-0428.',
        uacsObjectCode: '1060503000',
        pRef: 'SL-10605',
        debit: 285400.00,
        credit: 0.00
      },
      {
        respCenter: '19-001-03-0001',
        accountsExplanation: 'Due to BIR - Creditable Withholding Tax (1% Income Tax)',
        uacsObjectCode: '2020101000',
        pRef: 'SL-BIR-01',
        debit: 0.00,
        credit: 2854.00
      },
      {
        respCenter: '19-001-03-0001',
        accountsExplanation: 'Due to BIR - Value Added Tax (5% Final VAT)',
        uacsObjectCode: '2020101000',
        pRef: 'SL-BIR-05',
        debit: 0.00,
        credit: 14270.00
      },
      {
        respCenter: '19-001-03-0001',
        accountsExplanation: 'Cash in Bank - Local Currency, Current Account (LBP Bunawan)\n  LDDAP-ADA No. 2026-03-9182',
        uacsObjectCode: '1010201000',
        pRef: 'SL-LBP-01',
        debit: 0.00,
        credit: 268276.00
      }
    ],
    preparedByName: 'MARIA CORAZON E. TOLENTINO, CPA',
    preparedByDesignation: 'Accountant II / Accounting Personnel',
    preparedByDate: '2026-03-16',
    certifiedCorrectName: 'ATTY. GERALD M. DELA PEÑA, CPA',
    certifiedCorrectDesignation: 'Head, Accounting Division / Chief Accountant',
    certifiedCorrectDate: '2026-03-16'
  },

  // Appendix 44: Liquidation Report
  'app44': {
    periodCovered: 'March 01, 2026 to March 05, 2026',
    serialNo: 'LR-2026-03-0029',
    date: '2026-03-08',
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    respCenterCode: '19-001-02-0004',
    particulars: [
      { item: 'Airfare: Davao - Manila - Davao (Philippine Airlines Ticket # 079-2491028401)', amount: 12450.00 },
      { item: 'Registration Fee: National Conference on Higher Education Research & Innovation (CHED/PASUC)', amount: 7500.00 },
      { item: 'Hotel Accommodation: Manila Prince Hotel (4 nights @ ₱2,500/night with Official Receipt # 7812)', amount: 10000.00 },
      { item: 'Per Diem / Daily Travel Allowance (5 days per Executive Order No. 77 standard rates)', amount: 9000.00 },
      { item: 'Local Terminal Fees, Airport Transfers, and Incidental Transportation Expenses', amount: 2850.00 }
    ],
    cashAdvanceDvNo: '2026-02-0310',
    cashAdvanceDate: '2026-02-26',
    cashAdvanceAmount: 45000.00,
    refundOrNo: 'OR# 839210',
    refundDate: '2026-03-08',
    refundAmount: 3200.00,
    claimantName: 'ENGR. RONALDO B. VILLANUEVA, Ph.D.',
    claimantTitle: 'Research Director / Associate Professor V',
    claimantDate: '2026-03-08',
    supervisorName: 'DR. BERNARDITA G. ALVIOLA',
    supervisorDesignation: 'Vice President for Research, Development and Extension',
    supervisorDate: '2026-03-09',
    accountingHeadName: 'ATTY. GERALD M. DELA PEÑA, CPA',
    accountingHeadDesignation: 'Head, Accounting Division',
    accountingJevNo: '2026-03-0518',
    accountingDate: '2026-03-10'
  },

  // Appendix 57: Supplies Ledger Card
  'app57': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    item: 'Copy Paper, Premium Multipurpose 80 GSM',
    itemCode: '14111507-PP-C01',
    description: 'A4 Size (210mm x 297mm), 500 sheets per ream, Ultra-White 98% brightness',
    reorderPoint: '100 reams',
    unitOfMeasurement: 'ream',
    rows: [
      { date: '2026-01-05', ref: 'PO# 2025-12-089', recQty: 500, recCost: 245.00, issQty: 0, issCost: 0, daysToConsume: '120 days' },
      { date: '2026-01-15', ref: 'RIS# 2026-01-012', recQty: 0, recCost: 0, issQty: 120, issCost: 245.00, daysToConsume: '90 days' },
      { date: '2026-01-28', ref: 'RIS# 2026-01-045', recQty: 0, recCost: 0, issQty: 80, issCost: 245.00, daysToConsume: '70 days' },
      { date: '2026-02-10', ref: 'PO# 2026-01-034', recQty: 300, recCost: 250.00, issQty: 0, issCost: 0, daysToConsume: '110 days' },
      { date: '2026-02-22', ref: 'RIS# 2026-02-088', recQty: 0, recCost: 0, issQty: 150, issCost: 247.50, daysToConsume: '60 days' }
    ]
  },

  // Appendix 58: Stock Card
  'app58': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    item: 'Copy Paper, Premium Multipurpose 80 GSM',
    stockNo: 'SC-2026-PAP-001',
    description: 'A4 Size (210mm x 297mm), 500 sheets per ream, Ultra-White',
    reorderPoint: '100 reams',
    unitOfMeasurement: 'ream',
    rows: [
      { date: '2026-01-05', ref: 'IAR# 2026-01-002', recQty: 500, issQty: 0, issOffice: '', daysToConsume: '120 days' },
      { date: '2026-01-15', ref: 'RIS# 2026-01-012', recQty: 0, issQty: 120, issOffice: 'College of Computing & Info Sciences', daysToConsume: '90 days' },
      { date: '2026-01-28', ref: 'RIS# 2026-01-045', recQty: 0, issQty: 80, issOffice: 'Office of the University Registrar', daysToConsume: '70 days' },
      { date: '2026-02-10', ref: 'IAR# 2026-02-019', recQty: 300, issQty: 0, issOffice: '', daysToConsume: '110 days' },
      { date: '2026-02-22', ref: 'RIS# 2026-02-088', recQty: 0, issQty: 150, issOffice: 'College of Agriculture & Forestry', daysToConsume: '60 days' }
    ]
  },

  // Appendix 60: Purchase Request
  'app60': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    fundCluster: '01 - Regular Agency Fund',
    officeSection: 'College of Computing and Information Sciences',
    prNo: '2026-02-0182',
    date: '2026-02-08',
    respCenterCode: '19-001-03-0001',
    purpose: 'For the upgrading of Computer Laboratory 3 hardware, multimedia projectors, and software instructional support equipment for BS Information Technology and BS Computer Science instruction.',
    items: [
      { stockNo: 'ITM-2026-001', unit: 'unit', description: 'Desktop Computer Workstations: Core i7 13th Gen, 32GB DDR5 RAM, 1TB NVMe SSD, 27" IPS Monitor 144Hz, Licensed OS & Office suite', qty: 6, unitCost: 42500.00 },
      { stockNo: 'ITM-2026-002', unit: 'unit', description: 'Interactive Smart Projector: 4500 ANSI Lumens, 4K UHD Support, Wireless Screen Casting & Ceiling Mount Kit', qty: 2, unitCost: 38500.00 },
      { stockNo: 'ITM-2026-003', unit: 'box', description: 'Cat6 UTP Cable 305m per roll, Pure Bare Copper, 23 AWG, High Speed Gigabit Compliant', qty: 3, unitCost: 6800.00 },
      { stockNo: 'ITM-2026-004', unit: 'unit', description: '24-Port Gigabit Managed POE+ Network Switch with 4 SFP 10G Uplink Slots', qty: 2, unitCost: 19800.00 }
    ],
    requestedByName: 'DR. MARILOU C. FLORES',
    requestedByDesignation: 'Dean, College of Computing and Information Sciences',
    approvedByName: 'DR. JOY M. SORROSA',
    approvedByDesignation: 'University President / Head of Procuring Entity'
  },

  // Appendix 61: Purchase Order
  'app61': {
    entityName: 'AGUSAN DEL SUR STATE UNIVERSITY',
    supplier: 'NORTHERN MINDANAO TECH SUPPLIES & SOLUTIONS INC.',
    poNo: '2026-02-0098',
    address: 'Door 4, Commercial Center, J.C. Aquino Avenue, Butuan City, Agusan del Norte',
    date: '2026-02-18',
    tin: '412-890-123-000',
    modeOfProcurement: 'Public Bidding (Section 10, RA 9184)',
    placeOfDelivery: 'Supply & Property Management Office, ADSSU Main Campus, San Teodoro, Bunawan, Agusan del Sur',
    deliveryTerm: 'Thirty (30) Calendar Days upon receipt of Notice to Proceed (NTP)',
    dateOfDelivery: 'March 20, 2026',
    paymentTerm: 'Thirty (30) Days after complete delivery, testing, and acceptance',
    items: [
      { stockNo: 'IT-EQ-001', unit: 'unit', description: 'Workstation Desktop PCs: Intel Core i7-13700, 32GB RAM DDR5, 1TB NVMe Gen4 SSD, 27-inch FHD IPS Display, Keyboard & Mouse Bundle, Win11 Pro 64-bit Genuine', qty: 6, unitCost: 42500.00 },
      { stockNo: 'IT-EQ-002', unit: 'unit', description: 'Multimedia Classroom Laser Projector: 4500 ANSI Lumens, WUXGA resolution, Dual HDMI, Built-in 16W Speaker with Ceiling Bracket', qty: 2, unitCost: 38500.00 },
      { stockNo: 'NW-CAB-003', unit: 'roll', description: 'Cat6 UTP Pure Copper Network Cable, 305 meters per box, Fluke Test Certified', qty: 3, unitCost: 6800.00 },
      { stockNo: 'NW-SW-004', unit: 'unit', description: '24-Port Gigabit Managed L2+ POE+ Enterprise Switch with 4x 10G SFP+ Uplinks, 370W PoE Budget', qty: 2, unitCost: 19800.00 }
    ],
    conformeSupplierName: 'ENGR. KENNETH RAY RAMOS',
    conformeDate: '2026-02-20',
    authorizedOfficialName: 'DR. JOY M. SORROSA',
    authorizedOfficialDesignation: 'University President',
    fundCluster: '01 - Regular Agency Fund',
    fundsAvailable: 391600.00,
    chiefAccountantName: 'ATTY. GERALD M. DELA PEÑA, CPA',
    orsBursNo: '02-101101-2026-02-0215',
    orsBursDate: '2026-02-18',
    orsBursAmount: 391600.00
  }
};

window.GAMSampleData = GAMSampleData;
