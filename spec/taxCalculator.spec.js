const { calculateTax } = require('../taxCalculator');

describe("Tax Calculator", () => {
    it("should return 0 for negative income", () => {
        expect(calculateTax(-500)).toBe(0);
    });

    it("should calculate correctly for the lowest bracket", () => {
        // Income: 10,000 (below 11,000 limit, rate 10%)
        // Tax = 10,000 * 0.10 = 1,000
        expect(calculateTax(10000)).toBe(1000);
    });

    it("should calculate correctly crossing into the second bracket", () => {
        // Income: 20,000
        // Bracket 1 (up to 11,000) = 11,000 * 0.10 = 1,100
        // Bracket 2 (remainder 9,000) = 9,000 * 0.12 = 1,080
        // Total = 2,180
        expect(calculateTax(20000)).toBe(2180);
    });

    it("should calculate correctly for the highest bracket", () => {
        // Income: 600,000
        // We know up to 578,125 has a fixed sum, and then 37% beyond.
        const tax = calculateTax(600000);
        expect(tax).toBeGreaterThan(0);
        // We just do a basic sanity check here or pre-calculate the exact math.
        // B1: 11000 * .1 = 1100
        // B2: (44725-11000) * .12 = 4047
        // B3: (95375-44725) * .22 = 11143
        // B4: (182100-95375) * .24 = 20814
        // B5: (231250-182100) * .32 = 15728
        // B6: (578125-231250) * .35 = 121406.25
        // B7: (600000-578125) * .37 = 8093.75
        // Total = 1100 + 4047 + 11143 + 20814 + 15728 + 121406.25 + 8093.75 = 182332
        expect(calculateTax(600000)).toBe(182332);
    });
});
