/**
 * ADSSU e-Forms — Government Financial Portal
 * Calculations & Philippine Peso Number-to-Words Converter
 * Aligned with Government Accounting Manual (GAM for NGAs) Standard
 */

const GAMCalculations = {
  /**
   * Format number as Philippine Peso currency string (e.g. 125,450.00)
   */
  formatCurrency(num) {
    if (isNaN(num) || num === null || num === undefined) return '0.00';
    return Number(num).toLocaleString('en-PH', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  },

  /**
   * Parse float from string or input value safely
   */
  parseNumber(val) {
    if (typeof val === 'number') return isNaN(val) ? 0 : val;
    if (!val) return 0;
    const clean = String(val).replace(/,/g, '').trim();
    const num = parseFloat(clean);
    return isNaN(num) ? 0 : num;
  },

  /**
   * Convert number to words in Philippine Pesos format
   * Example: 125450.75 => "ONE HUNDRED TWENTY-FIVE THOUSAND FOUR HUNDRED FIFTY PESOS & 75/100 ONLY"
   */
  numberToPesoWords(amount) {
    const num = this.parseNumber(amount);
    if (num === 0) return 'ZERO PESOS ONLY';
    if (num < 0) return 'NEGATIVE ' + this.numberToPesoWords(Math.abs(num));

    const ones = [
      '', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE',
      'TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN',
      'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'
    ];

    const tens = [
      '', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY'
    ];

    const scales = ['', 'THOUSAND', 'MILLION', 'BILLION', 'TRILLION'];

    function convertGroup(val) {
      let str = '';
      const h = Math.floor(val / 100);
      const rem = val % 100;

      if (h > 0) {
        str += ones[h] + ' HUNDRED';
        if (rem > 0) str += ' ';
      }

      if (rem > 0) {
        if (rem < 20) {
          str += ones[rem];
        } else {
          const t = Math.floor(rem / 10);
          const u = rem % 10;
          str += tens[t];
          if (u > 0) {
            str += '-' + ones[u];
          }
        }
      }
      return str;
    }

    const wholePart = Math.floor(num);
    const decimalPart = Math.round((num - wholePart) * 100);

    let words = '';
    let temp = wholePart;
    let scaleIndex = 0;

    if (temp === 0) {
      words = 'ZERO';
    } else {
      const groups = [];
      while (temp > 0) {
        groups.push(temp % 1000);
        temp = Math.floor(temp / 1000);
      }

      for (let i = groups.length - 1; i >= 0; i--) {
        const groupVal = groups[i];
        if (groupVal > 0) {
          const groupWord = convertGroup(groupVal);
          if (scales[i]) {
            words += (words ? ' ' : '') + groupWord + ' ' + scales[i];
          } else {
            words += (words ? ' ' : '') + groupWord;
          }
        }
      }
    }

    const pesoUnit = wholePart === 1 ? 'PESO' : 'PESOS';
    words += ' ' + pesoUnit;

    if (decimalPart > 0) {
      const centavos = String(decimalPart).padStart(2, '0');
      words += ' & ' + centavos + '/100 ONLY';
    } else {
      words += ' ONLY';
    }

    return words.toUpperCase().trim();
  }
};

window.GAMCalculations = GAMCalculations;
