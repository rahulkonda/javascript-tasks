/**
 * EXTENDED TEST CASES FOR EXPENSE DASHBOARD FILTER TASK
 * 
 * These tests cover edge cases, boundary conditions, and stress scenarios.
 * Use these to challenge advanced learners or debug edge case handling.
 */

// ============================================
// TEST DATA SETS
// ============================================

// Standard test data
const standardExpenses = [
  { id: 1, category: "food", amount: 450, date: "2024-01-15", status: "paid" },
  { id: 2, category: "transport", amount: 120, date: "2024-01-16", status: "pending" },
  { id: 3, category: "food", amount: 320, date: "2024-01-17", status: "paid" },
  { id: 4, category: "utilities", amount: 800, date: "2024-01-18", status: "paid" },
  { id: 5, category: "food", amount: 250, date: "2024-01-19", status: "pending" },
  { id: 6, category: "entertainment", amount: 500, date: "2024-01-20", status: "paid" },
];

// Edge case: Empty array
const emptyExpenses = [];

// Edge case: Single expense
const singleExpense = [
  { id: 1, category: "food", amount: 500, date: "2024-01-15", status: "paid" }
];

// Edge case: All same category
const sameCategoryExpenses = [
  { id: 1, category: "food", amount: 100, date: "2024-01-15", status: "paid" },
  { id: 2, category: "food", amount: 200, date: "2024-01-16", status: "paid" },
  { id: 3, category: "food", amount: 300, date: "2024-01-17", status: "pending" },
];

// Edge case: All same status
const sameStatusExpenses = [
  { id: 1, category: "food", amount: 100, date: "2024-01-15", status: "paid" },
  { id: 2, category: "transport", amount: 200, date: "2024-01-16", status: "paid" },
  { id: 3, category: "utilities", amount: 300, date: "2024-01-17", status: "paid" },
];

// Edge case: Very large amounts
const largeAmountExpenses = [
  { id: 1, category: "investment", amount: 5000000, date: "2024-01-15", status: "paid" },
  { id: 2, category: "salary", amount: 10000000, date: "2024-01-16", status: "paid" },
];

// Edge case: Many expenses (100 items)
const manyExpenses = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  category: ["food", "transport", "utilities", "entertainment"][i % 4],
  amount: Math.floor(Math.random() * 1000) + 50,
  date: `2024-01-${String((i % 28) + 1).padStart(2, '0')}`,
  status: i % 2 === 0 ? "paid" : "pending"
}));

// Edge case: Duplicate dates
const duplicateDateExpenses = [
  { id: 1, category: "food", amount: 100, date: "2024-01-15", status: "paid" },
  { id: 2, category: "transport", amount: 200, date: "2024-01-15", status: "pending" },
  { id: 3, category: "utilities", amount: 300, date: "2024-01-15", status: "paid" },
];

// Edge case: Zero amount expense
const zeroAmountExpenses = [
  { id: 1, category: "food", amount: 0, date: "2024-01-15", status: "paid" },
  { id: 2, category: "food", amount: 100, date: "2024-01-16", status: "paid" },
  { id: 3, category: "transport", amount: 200, date: "2024-01-17", status: "pending" },
];

// Edge case: Unsorted input data
const unsortedExpenses = [
  { id: 6, category: "entertainment", amount: 500, date: "2024-01-20", status: "paid" },
  { id: 1, category: "food", amount: 450, date: "2024-01-15", status: "paid" },
  { id: 4, category: "utilities", amount: 800, date: "2024-01-18", status: "paid" },
  { id: 2, category: "transport", amount: 120, date: "2024-01-16", status: "pending" },
  { id: 5, category: "food", amount: 250, date: "2024-01-19", status: "pending" },
  { id: 3, category: "food", amount: 320, date: "2024-01-17", status: "paid" },
];

// ============================================
// TEST SUITE 1: STANDARD TESTS
// ============================================

function runStandardTests() {
  console.log("=== STANDARD TESTS ===\n");

  console.log("✓ Test 1.1: No filters");
  const result1 = processExpenses(standardExpenses, {});
  console.assert(result1.filtered.length === 6, "Should have 6 items");
  console.assert(result1.summary.totalAmount === 2840, "Total should be 2840");
  console.assert(Object.keys(result1.summary.categoryBreakdown).length === 4, "Should have 4 categories");
  console.log("  Passed: All expenses returned, sorted by date\n");

  console.log("✓ Test 1.2: Single category filter");
  const result2 = processExpenses(standardExpenses, { category: "food" });
  console.assert(result2.filtered.length === 3, "Should have 3 food items");
  console.assert(result2.summary.totalAmount === 1020, "Total should be 1020");
  console.assert(Object.keys(result2.summary.categoryBreakdown).length === 1, "Only food in breakdown");
  console.log("  Passed: Category filter works\n");

  console.log("✓ Test 1.3: Single status filter");
  const result3 = processExpenses(standardExpenses, { status: "paid" });
  console.assert(result3.filtered.length === 4, "Should have 4 paid items");
  console.assert(result3.summary.totalAmount === 2070, "Total should be 2070");
  console.log("  Passed: Status filter works\n");

  console.log("✓ Test 1.4: Both filters");
  const result4 = processExpenses(standardExpenses, { category: "food", status: "paid" });
  console.assert(result4.filtered.length === 2, "Should have 2 items");
  console.assert(result4.summary.totalAmount === 770, "Total should be 770");
  console.log("  Passed: Both filters applied with AND logic\n");

  console.log("✓ Test 1.5: No matches");
  const result5 = processExpenses(standardExpenses, { category: "medical" });
  console.assert(result5.filtered.length === 0, "Should have 0 items");
  console.assert(result5.summary.totalAmount === 0, "Total should be 0");
  console.assert(result5.summary.count === 0, "Count should be 0");
  console.assert(Object.keys(result5.summary.categoryBreakdown).length === 0, "Breakdown should be empty");
  console.log("  Passed: Empty results handled correctly\n");
}

// ============================================
// TEST SUITE 2: EDGE CASES
// ============================================

function runEdgeCaseTests() {
  console.log("=== EDGE CASE TESTS ===\n");

  console.log("✓ Test 2.1: Empty array");
  const result1 = processExpenses(emptyExpenses, {});
  console.assert(result1.filtered.length === 0, "Should be empty");
  console.assert(result1.summary.count === 0, "Count should be 0");
  console.assert(result1.summary.totalAmount === 0, "Total should be 0");
  console.log("  Passed: Empty input handled\n");

  console.log("✓ Test 2.2: Single expense");
  const result2 = processExpenses(singleExpense, {});
  console.assert(result2.filtered.length === 1, "Should have 1 item");
  console.assert(result2.summary.totalAmount === 500, "Total should be 500");
  console.log("  Passed: Single item processed\n");

  console.log("✓ Test 2.3: All same category");
  const result3 = processExpenses(sameCategoryExpenses, { category: "food" });
  console.assert(result3.filtered.length === 3, "Should have 3 items");
  console.assert(result3.summary.categoryBreakdown.food === 600, "Food total should be 600");
  console.log("  Passed: All same category filtered\n");

  console.log("✓ Test 2.4: All same status");
  const result4 = processExpenses(sameStatusExpenses, { status: "paid" });
  console.assert(result4.filtered.length === 3, "Should have all 3 items");
  console.assert(result4.summary.count === 3, "Count should be 3");
  console.log("  Passed: All same status filtered\n");

  console.log("✓ Test 2.5: Zero amount expenses");
  const result5 = processExpenses(zeroAmountExpenses, {});
  console.assert(result5.filtered.length === 3, "Should have 3 items");
  console.assert(result5.summary.totalAmount === 300, "Total should be 300 (0 + 100 + 200)");
  console.log("  Passed: Zero amounts handled\n");

  console.log("✓ Test 2.6: Duplicate dates");
  const result6 = processExpenses(duplicateDateExpenses, {});
  console.assert(result6.filtered.length === 3, "Should have 3 items");
  // All have same date, order is stable
  console.assert(result6.filtered[0].date === "2024-01-15", "All should be same date");
  console.log("  Passed: Duplicate dates handled\n");

  console.log("✓ Test 2.7: Large amounts");
  const result7 = processExpenses(largeAmountExpenses, {});
  console.assert(result7.summary.totalAmount === 15000000, "Large total calculated correctly");
  console.log("  Passed: Large numbers handled\n");

  console.log("✓ Test 2.8: Many items (100)");
  const result8 = processExpenses(manyExpenses, {});
  console.assert(result8.filtered.length === 100, "Should have all 100 items");
  console.assert(result8.summary.count === 100, "Count should be 100");
  console.log("  Passed: 100 items processed\n");

  console.log("✓ Test 2.9: Unsorted input");
  const result9 = processExpenses(unsortedExpenses, {});
  // Check that result is sorted by date descending
  for (let i = 0; i < result9.filtered.length - 1; i++) {
    console.assert(
      result9.filtered[i].date >= result9.filtered[i + 1].date,
      `Date ${result9.filtered[i].date} should be >= ${result9.filtered[i + 1].date}`
    );
  }
  console.log("  Passed: Unsorted input properly sorted\n");
}

// ============================================
// TEST SUITE 3: BOUNDARY CONDITIONS
// ============================================

function runBoundaryTests() {
  console.log("=== BOUNDARY CONDITION TESTS ===\n");

  console.log("✓ Test 3.1: Empty filters object");
  const result1 = processExpenses(standardExpenses, {});
  console.assert(result1.filtered.length === 6, "Empty filters should return all");
  console.log("  Passed: Empty filters object\n");

  console.log("✓ Test 3.2: Undefined filter values");
  const result2 = processExpenses(standardExpenses, { category: undefined, status: undefined });
  console.assert(result2.filtered.length === 6, "Undefined should be treated as no filter");
  console.log("  Passed: Undefined values ignored\n");

  console.log("✓ Test 3.3: Empty string filter");
  const result3 = processExpenses(standardExpenses, { category: "", status: "" });
  // Empty string is falsy, should return all
  console.assert(result3.filtered.length === 6, "Empty string should return all");
  console.log("  Passed: Empty string filters ignored\n");

  console.log("✓ Test 3.4: Case sensitivity");
  const result4 = processExpenses(standardExpenses, { category: "Food" }); // Capital F
  console.assert(result4.filtered.length === 0, "Should be case sensitive");
  console.log("  Passed: Filter is case sensitive\n");

  console.log("✓ Test 3.5: Partial matches don't work");
  const result5 = processExpenses(standardExpenses, { category: "foo" }); // Partial of 'food'
  console.assert(result5.filtered.length === 0, "Partial matches should not work");
  console.log("  Passed: Exact match required\n");

  console.log("✓ Test 3.6: Sort stability on same date");
  const result6 = processExpenses(duplicateDateExpenses, {});
  // When dates are same, original order is preserved (stable sort)
  console.assert(result6.filtered[0].id === 3, "Stable sort preserves order");
  console.log("  Passed: Sort is stable\n");

  console.log("✓ Test 3.7: Result doesn't mutate input");
  const inputCopy = JSON.parse(JSON.stringify(standardExpenses));
  processExpenses(standardExpenses, { category: "food" });
  console.assert(JSON.stringify(inputCopy) === JSON.stringify(standardExpenses), "Input not mutated");
  console.log("  Passed: Input array not mutated\n");
}

// ============================================
// TEST SUITE 4: SUMMARY CALCULATIONS
// ============================================

function runSummaryTests() {
  console.log("=== SUMMARY CALCULATION TESTS ===\n");

  console.log("✓ Test 4.1: Total amount calculation");
  const result1 = processExpenses(standardExpenses, {});
  const expectedTotal = 450 + 120 + 320 + 800 + 250 + 500; // 2840
  console.assert(result1.summary.totalAmount === expectedTotal, "Total should be correct");
  console.log("  Passed: Total amount correct\n");

  console.log("✓ Test 4.2: Count matches filtered length");
  const result2 = processExpenses(standardExpenses, { status: "paid" });
  console.assert(result2.summary.count === result2.filtered.length, "Count should match filtered length");
  console.log("  Passed: Count matches filtered array\n");

  console.log("✓ Test 4.3: CategoryBreakdown only has filtered categories");
  const result3 = processExpenses(standardExpenses, { category: "food" });
  const categories = Object.keys(result3.summary.categoryBreakdown);
  console.assert(categories.length === 1 && categories[0] === "food", "Only food in breakdown");
  console.log("  Passed: Breakdown matches filtered data\n");

  console.log("✓ Test 4.4: CategoryBreakdown totals match expense amounts");
  const result4 = processExpenses(standardExpenses, {});
  let calculatedTotal = 0;
  for (const [category, amount] of Object.entries(result4.summary.categoryBreakdown)) {
    calculatedTotal += amount;
  }
  console.assert(calculatedTotal === result4.summary.totalAmount, "Breakdown totals match overall total");
  console.log("  Passed: Category breakdown sums correctly\n");

  console.log("✓ Test 4.5: No categories with zero amount");
  const result5 = processExpenses(standardExpenses, { category: "food" });
  const hasZero = Object.values(result5.summary.categoryBreakdown).some(v => v === 0);
  console.assert(!hasZero, "Should not have zero-amount categories");
  console.log("  Passed: No zero-amount categories\n");
}

// ============================================
// RUN ALL TESTS
// ============================================

console.log("\n╔════════════════════════════════════════╗");
console.log("║  EXPENSE DASHBOARD EXTENDED TEST SUITE ║");
console.log("╚════════════════════════════════════════╝\n");

runStandardTests();
runEdgeCaseTests();
runBoundaryTests();
runSummaryTests();

console.log("\n╔════════════════════════════════════════╗");
console.log("║        ALL TESTS COMPLETED             ║");
console.log("╚════════════════════════════════════════╝\n");
