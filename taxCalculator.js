/**
 * Core tax calculation logic.
 * Structured to be testable via Jasmine in Node as well as running in the browser.
 */

const taxBrackets = [
    { limit: 11000, rate: 0.10 },
    { limit: 44725, rate: 0.12 },
    { limit: 95375, rate: 0.22 },
    { limit: 182100, rate: 0.24 },
    { limit: 231250, rate: 0.32 },
    { limit: 578125, rate: 0.35 },
    { limit: Infinity, rate: 0.37 }
];

function calculateTax(income) {
    if (income < 0) return 0;
    
    let tax = 0;
    let previousLimit = 0;

    for (const bracket of taxBrackets) {
        if (income > previousLimit) {
            const taxableAmountInBracket = Math.min(income, bracket.limit) - previousLimit;
            tax += taxableAmountInBracket * bracket.rate;
            previousLimit = bracket.limit;
        } else {
            break;
        }
    }

    return parseFloat(tax.toFixed(2));
}

// Export for Node.js environments (Jasmine tests), otherwise attach to window (Browser)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateTax, taxBrackets };
} else {
    window.calculateTax = calculateTax;
}
