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



## 🎬 Timing Guide

- **0-2 min:** Read and understand requirements
- **2-15 min:** Write and test solution
- **15-20 min:** Debug, refine, test edge cases
- **After:** Discuss approach and explore extensions

---
