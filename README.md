# ⚔️ SQL Sandbox Arena ⚔️
### *Premium Client-Side SQL Interview Practice Platform*

Welcome to the **SQL Sandbox Arena**, a client-side SQL preparation platform styled after LeetCode. It features a complete SQLite compiler running locally via WebAssembly, persistent tracking, detailed query evaluation, and **112 case-study style interview questions** covering every key SQL database topic.

---

## 🚀 Quick Start

To practice, you need to run the lightweight project server. Modern browsers restrict WebAssembly engines when running on raw local file paths (`file://`), so the server serves them properly over `http://localhost`.

### 1. Open Terminal/Command Prompt
Open your terminal and navigate to the project directory:
```bash
cd c:\Users\maila\Desktop\SQL
```

### 2. Start the Server
Run the zero-dependency Node.js HTTP server:
```bash
node server.js
```

### 3. Start Solving!
Open your web browser and go to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🎨 Key Features

*   **⚡ Client-Side WebAssembly Compiler (`sql.js`)**: Executes queries in real-time right in your browser. No database installation, logins, or cloud setups required!
*   **🛠️ Custom SQL Dialect Helpers**: SQLite is extended automatically with standard Postgres/MySQL functions like `CONCAT()`, `DATEDIFF()`, `NOW()`, and `IFNULL()`.
*   **📊 LeetCode-Style Split UI Panels**: Drag the divider handle to dynamically resize panels. Includes an integrated CodeMirror SQL editor with line numbers, bracket matching, and auto-completion.
*   **🔍 Live Database Schema Explorer**: Toggle tab to explore tables, columns, constraints, and browse sample rows instantly.
*   **⏱️ Individual Question Stopwatch**: Stopwatch starts ticking when you select a question, and pauses when you navigate away or complete it.
*   **💾 State and Progress Auto-Save**: Your solved questions, ticked checkboxes, stopwatch timers, and written queries automatically save to the browser's `localStorage`.
*   **🧪 Verification Diff Viewer**: Compares your query cell-by-cell. Mismatches display a side-by-side comparison of your query output against the expected correct output.

---

## 📂 File Architecture

*   📂 **`index.html`** - Main dashboard view, linking CodeMirror libraries and sql.js dependencies.
*   📂 **`style.css`** - Custom dark glassmorphic styling, custom scrollbars, layout rules, and keyframes.
*   📂 **`questions.js`** - Core dataset containing 5 mock databases (HR, E-Commerce, Web Analytics, Social Network, Finance) and 112 interview questions.
*   📂 **`app.js`** - Coordination scripts initializing the WebAssembly context, executing query runs, verifying correctness, and syncing local storage.
*   📂 **`server.js`** - A zero-dependency HTTP server utilizing Node.js native `http` module.

---

## 🎓 Practice Syllabus (12 Modules)

The syllabus contains **112 questions** categorized from Easy (basics) to Hard (advanced cohort analytics):

1.  **Basic SELECT & Filtering** - Projections, limits, filtering (`WHERE`, `IN`, `BETWEEN`, `LIKE`).
2.  **Aggregations & GROUP BY** - Column aggregates, grouping, and `HAVING` filters.
3.  **Joins & Multi-table Querying** - Inner, Left/Right Outer, Full, Cross, and Self-Joins.
4.  **Subqueries & Nested Queries** - Scalar, correlated, `EXISTS` checks, and nested divisions.
5.  **Common Table Expressions (CTEs)** - Multi-level CTEs and hierarchical Recursive CTEs.
6.  **Window Functions** - `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LEAD()`, `LAG()`, running sums, and moving averages.
7.  **CASE WHEN & Conditional Logic** - Conditional values, dynamic buckets, and data pivoting.
8.  **String & Text Manipulation** - Concatenation, domain parsing, length auditing, masking, and trims.
9.  **Date & Time Operations** - Date differences, anniversaries, weekday parsing, and cohort age calculations.
10. **Set Operations** - Combining datasets using `UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT`.
11. **Subqueries vs Joins Optimization** - Rewriting subqueries into joins and pre-aggregations.
12. **Advanced Analytics & Case Studies** - Cohorts, user sessionization (islands-gaps), Daily Active Users (DAU), LTV cohorts, and retention rates.

---

## ⚙️ How Query Verification Works

When you click **Run Code** or **Submit**:
1.  A fresh in-memory database instance is constructed.
2.  The schema and mock inserts for the current question are executed.
3.  The reference solution SQL runs to get the *Expected Output*.
4.  Your query executes to get the *User Output*.
5.  A validation script runs cell-by-cell:
    *   Verifies matching columns (case-insensitive checks).
    *   Verifies matching row counts.
    *   If sorted (`ORDER BY` questions), compares rows in order.
    *   If unsorted, compares rows as unordered sets.
6.  Successful evaluations log **Accepted**, while discrepancies trigger the **Diff Table Viewer**.

---
*Happy Coding! Prepare well for your SQL interview.*
