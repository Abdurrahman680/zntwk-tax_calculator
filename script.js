document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const incomeInput = document.getElementById('income');
    const resultBox = document.getElementById('resultBox');
    const taxAmountSpan = document.getElementById('taxAmount');
    const effectiveRateSpan = document.getElementById('effectiveRate');
    const netIncomeSpan = document.getElementById('netIncome');

    calculateBtn.addEventListener('click', () => {
        const income = parseFloat(incomeInput.value);

        if (isNaN(income) || income < 0) {
            alert('Please enter a valid positive income amount.');
            return;
        }

        const tax = window.calculateTax(income);
        const netIncome = income - tax;
        const effectiveRate = income > 0 ? ((tax / income) * 100).toFixed(2) : 0;

        // Format currency
        const formatCurrency = (num) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);

        taxAmountSpan.textContent = formatCurrency(tax);
        netIncomeSpan.textContent = formatCurrency(netIncome);
        effectiveRateSpan.textContent = `${effectiveRate}%`;

        resultBox.classList.add('visible');
    });
});
