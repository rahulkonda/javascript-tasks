# 💰 Expense Dashboard Filter Task — Detailed Specification

**Duration:** 20 minutes  
**Level:** Post HTML/JS/CSS fundamentals  
**Topic Coverage:** Array methods, object operations, functional programming, data processing  
**Difficulty:** Medium

---

## 📖 Context & Scenario

You're a junior backend-for-frontend (BFF) engineer at a fintech startup. The backend team has built an expense tracking API that returns raw expense data. Your job is to **process and transform this data** for display in a dashboard UI.

The frontend needs:
1. **Filtered expenses** based on user selections (category, status)
2. **Sorted by date** (newest first)
3. **A summary** with totals and breakdowns

Instead of making the frontend do this work, you're building a **data processing function** that the frontend can call.

---

## 📋 Requirements

### **Function Signature**
```javascript
function processExpenses(expenses, filters) {
  // Your code here
}
```

### **Input Parameters**

**`expenses`** (Array of Objects)
- An array of expense records
- Each expense object has:
  - `id` (Number): Unique identifier
  - `category` (String): e.g., "food", "transport", "utilities", "entertainment"
  - `amount` (Number): Amount in rupees
  - `date` (String): ISO date format "YYYY-MM-DD"
  - `status` (String): Either "paid" or "pending"

**`filters`** (Object)
- Optional filters to apply
- Structure: `{ category?: string, status?: string }`
- Both properties are **optional**
- If a property is missing or empty, that filter should NOT be applied
- Example: `{ category: "food" }` filters only by category, ignoring status

### **Output / Return Value**

Must return an object with this exact structure:
```javascript
{
  filtered: [ /* array of matching expenses */ ],
  summary: {
    totalAmount: number,
    count: number,
    categoryBreakdown: { /* object mapping category -> total amount */ }
  }
}
```

#### **`filtered` Array**
- Contains all expenses that match the filter criteria
- **Sorted by date in descending order** (newest first)
- If no filters provided, return all expenses sorted by date

#### **`summary` Object**
- **`totalAmount`** (Number): Sum of all amounts in `filtered` array
- **`count`** (Number): Total number of expenses in `filtered` array
- **`categoryBreakdown`** (Object): 
  - Keys are category names
  - Values are total amounts for that category
  - **Only include categories that appear in the filtered results**
  - Example: If filtered data has only "food" and "transport", don't include "utilities"
  - If filtered data has zero "food" expenses, don't include "food" in breakdown

---

## 📊 Sample Data

```javascript
const expenses = [
  { id: 1, category: "food", amount: 450, date: "2024-01-15", status: "paid" },
  { id: 2, category: "transport", amount: 120, date: "2024-01-16", status: "pending" },
  { id: 3, category: "food", amount: 320, date: "2024-01-17", status: "paid" },
  { id: 4, category: "utilities", amount: 800, date: "2024-01-18", status: "paid" },
  { id: 5, category: "food", amount: 250, date: "2024-01-19", status: "pending" },
  { id: 6, category: "entertainment", amount: 500, date: "2024-01-20", status: "paid" },
];
```

---

## 🧪 Test Cases & Examples

### **Test Case 1: No Filters**
```javascript
const result = processExpenses(expenses, {});
```

**Expected Output:**
```javascript
{
  filtered: [
    { id: 6, category: "entertainment", amount: 500, date: "2024-01-20", status: "paid" },
    { id: 5, category: "food", amount: 250, date: "2024-01-19", status: "pending" },
    { id: 4, category: "utilities", amount: 800, date: "2024-01-18", status: "paid" },
    { id: 3, category: "food", amount: 320, date: "2024-01-17", status: "paid" },
    { id: 2, category: "transport", amount: 120, date: "2024-01-16", status: "pending" },
    { id: 1, category: "food", amount: 450, date: "2024-01-15", status: "paid" },
  ],
  summary: {
    totalAmount: 2840,
    count: 6,
    categoryBreakdown: {
      food: 1020,
      transport: 120,
      utilities: 800,
      entertainment: 500
    }
  }
}
```

---

### **Test Case 2: Filter by Category Only**
```javascript
const result = processExpenses(expenses, { category: "food" });
```

**Expected Output:**
```javascript
{
  filtered: [
    { id: 5, category: "food", amount: 250, date: "2024-01-19", status: "pending" },
    { id: 3, category: "food", amount: 320, date: "2024-01-17", status: "paid" },
    { id: 1, category: "food", amount: 450, date: "2024-01-15", status: "paid" },
  ],
  summary: {
    totalAmount: 1020,
    count: 3,
    categoryBreakdown: {
      food: 1020
    }
  }
}
```

**Why?**
- Only expenses with `category: "food"` are included
- Sorted by date descending (2024-01-19 → 2024-01-15)
- `categoryBreakdown` only has "food" (the only category in results)

---

### **Test Case 3: Filter by Status Only**
```javascript
const result = processExpenses(expenses, { status: "paid" });
```

**Expected Output:**
```javascript
{
  filtered: [
    { id: 6, category: "entertainment", amount: 500, date: "2024-01-20", status: "paid" },
    { id: 4, category: "utilities", amount: 800, date: "2024-01-18", status: "paid" },
    { id: 3, category: "food", amount: 320, date: "2024-01-17", status: "paid" },
    { id: 1, category: "food", amount: 450, date: "2024-01-15", status: "paid" },
  ],
  summary: {
    totalAmount: 2070,
    count: 4,
    categoryBreakdown: {
      entertainment: 500,
      utilities: 800,
      food: 770
    }
  }
}
```

**Why?**
- Only expenses with `status: "paid"` are included
- 4 out of 6 expenses match
- `categoryBreakdown` includes all 3 categories present in filtered results

---

### **Test Case 4: Filter by Both Category AND Status**
```javascript
const result = processExpenses(expenses, { category: "food", status: "paid" });
```

**Expected Output:**
```javascript
{
  filtered: [
    { id: 3, category: "food", amount: 320, date: "2024-01-17", status: "paid" },
    { id: 1, category: "food", amount: 450, date: "2024-01-15", status: "paid" },
  ],
  summary: {
    totalAmount: 770,
    count: 2,
    categoryBreakdown: {
      food: 770
    }
  }
}
```

**Why?**
- Both filters must be true: `category === "food"` AND `status === "paid"`
- Excludes id: 5 (food but pending)
- Only 2 expenses match both criteria

---

### **Test Case 5: Filter with No Matches**
```javascript
const result = processExpenses(expenses, { category: "medical" });
```

**Expected Output:**
```javascript
{
  filtered: [],
  summary: {
    totalAmount: 0,
    count: 0,
    categoryBreakdown: {}
  }
}
```

**Why?**
- No expenses have `category: "medical"`
- Empty filtered array
- Empty categoryBreakdown object

---

## ✅ Acceptance Criteria

Your solution must:

1. ✅ **Handle no filters** — return all expenses sorted by date (newest first)
2. ✅ **Filter by category** — apply the category filter if provided
3. ✅ **Filter by status** — apply the status filter if provided
4. ✅ **Apply both filters** — if both provided, apply both (AND logic, not OR)
5. ✅ **Sort by date descending** — newest date first
6. ✅ **Calculate totalAmount** — sum of all filtered amounts
7. ✅ **Calculate count** — number of filtered expenses
8. ✅ **Build categoryBreakdown** — sum by category, only for categories in filtered results
9. ✅ **Handle edge cases** — empty filters, no matches, single expense, etc.
10. ✅ **Return correct structure** — must match the `{ filtered, summary }` shape exactly

---

## 🎯 Topics You're Testing

| Topic | What We're Assessing |
|-------|----------------------|
| **Array Methods** | Can they use `filter()`, `sort()`, `reduce()`? |
| **Object Iteration** | Can they loop through objects to build breakdown? |
| **Sorting Logic** | Do they understand date comparison and reverse order? |
| **Conditionals** | Can they handle optional parameters correctly? |
| **Reduce Pattern** | Can they aggregate data into summaries? |
| **Function Design** | Is the function readable, organized, reusable? |
| **Edge Cases** | Did they think about empty data, missing filters? |

---

## 💡 Hints (If Needed)

**Hint 1:** Think about the order of operations:
1. Filter the array (use `.filter()`)
2. Sort the filtered array (use `.sort()`)
3. Calculate summary (use `.reduce()` or loops)

**Hint 2:** For date sorting, remember that string dates in "YYYY-MM-DD" format can be compared directly (e.g., `"2024-01-20" > "2024-01-15"` is `true`).

**Hint 3:** The `categoryBreakdown` can be built by reducing the filtered array into an object where keys are categories and values are amounts.

**Hint 4:** Optional filters mean you need to build the filter logic carefully. Don't filter by a property if it's not provided in the filters object.

---

## 🚀 Extension Questions (For Discussion After)

Once they complete the base task, ask:

1. **"What if we wanted to filter by a date range instead of just category/status?"**
   - Teaches them about extending functions with new parameters

2. **"How would you paginate the results? (e.g., show 5 per page)"**
   - Teaches them about practical UI patterns

3. **"What if someone passes an invalid category (one that doesn't exist)?"**
   - Teaches them about defensive programming and validation

4. **"How would you optimize this if `expenses` had 1 million records?"**
   - Teaches them about performance (early return, indexing, etc.)

5. **"Can you refactor this to use a more functional approach (chaining methods)?"**
   - Teaches them about code style and readability

---

## 📝 Evaluation Notes (For You)

**What to look for:**

| Good Signs ✅ | Red Flags 🚩 |
|---|---|
| Uses `.filter()` and `.sort()` appropriately | Uses nested `for` loops instead of array methods |
| Handles optional filters correctly | Assumes all filters are always provided |
| `categoryBreakdown` only includes filtered categories | Includes categories with 0 amount |
| Code is readable with clear variable names | Cryptic variable names (x, y, tmp, etc.) |
| Correctly sorts by date descending | Forgets sorting or sorts ascending |
| Handles empty results gracefully | Crashes or returns undefined on edge cases |
| Function is self-contained, no global state | Modifies input arrays or relies on external state |

---

## 🎬 Timing Guide

- **0-2 min:** Read and understand requirements
- **2-15 min:** Write and test solution
- **15-20 min:** Debug, refine, test edge cases
- **After:** Discuss approach and explore extensions

---

## 📚 JavaScript Concepts Used

- Array methods: `filter()`, `sort()`, `reduce()`
- Object operations: Creating, iterating, accessing keys
- String comparison (for date sorting)
- Function parameters and default values
- Control flow (if/else for optional filters)
- ES6+ features: Arrow functions (optional), object shorthand (optional)
