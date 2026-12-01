# BankTrends Analysis

An interactive banking dashboard that helps users compare transaction activity, deposits, withdrawals, and branch performance across multiple bank branches.

## The problem

Banking transaction data can be difficult to compare across multiple branches. This dashboard organizes transaction activity into clear performance indicators and rankings, making it easier to understand how branches compare.

## How to run it

You need nothing installed.

1. Open the [BankTrends Analysis live dashboard](https://richschumann.github.io/bank-transaction-analysis/).
2. North Branch is selected by default.
3. Use the branch dropdown to select another branch. The KPI cards update automatically to show that branch's totals.
4. View the Branch Performance Rankings to compare all three branches, ordered by net transaction activity from greatest to least.
5. If a branch has no transactions, the KPI cards remain blank and the reporting status displays "No transactions found."

 Test the empty-branch behavior:
   1. Select **Test Branch** from the dropdown.
   2. Verify that Total Deposits is blank.
   3. Verify that Total Withdrawals is blank.
   4. Verify that Net Transaction Activity is blank.
   5. Verify that the reporting status displays **"No transactions found."**
   6. Select a populated branch again and verify that its KPI values return.

Or click **Code**, then **Download ZIP**, unzip the folder, and open `index.html` in your browser.

## What it looks like when it works

Example output for North Branch:

```text
BankTrends Analysis

Branch Selection: North Branch

Total Deposits: $250,000.00
Total Withdrawals: $130,000.00
Net Transaction Activity: $120,000.00
```

Branch Performance Rankings:

1. Central Branch - $320,000.00
2. South Branch - $220,000.00
3. North Branch - $120,000.00

## How I built it

- Written in JavaScript, HTML, and CSS, first as a CodePen project, then moved to GitHub and published with GitHub Pages.
- All 300 transactions are invented sample data generated using JavaScript.
- I generated sample transactions across three branches to create enough data to compare branch performance and test dashboard calculations.
- AI use: My Code Coach helped me understand JavaScript concepts, troubleshoot errors, and think through development decisions. I wrote and tested my own code, reviewed suggestions, and made the final decisions about what to keep or change.

## What I would change next

- Add month filtering to let users examine transaction activity over different time periods.
- Add charts to visualize branch performance and transaction trends.
- Add individual transaction viewing.

## Files

- `index.html`: The page structure and links to the CSS and JavaScript files.
- `style.css`: Styles the dashboard layout, KPI cards, rankings, colors, and typography.
- `script.js`: Generates the sample transaction data, filters transactions by branch, calculates totals, updates KPIs, and displays branch rankings and reporting status.
- `plan.md`: My capstone plan from the course.

## Project Links

- [Live Dashboard](https://richschumann.github.io/bank-transaction-analysis/)
- [GitHub Repository](https://github.com/richschumann/bank-transaction-analysis)
