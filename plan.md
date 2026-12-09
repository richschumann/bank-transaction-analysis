# BankTrends Analysis — Project Plan

## 1. Project Overview

BankTrends Analysis is a JavaScript dashboard built in CodePen using invented banking transaction data. It helps regional bank managers and executive leadership monitor branch performance through key performance indicators (KPIs) and branch rankings.

## 2. Users and Objectives

**Primary users:** Regional bank managers and executive leadership.

**Objectives:**
- Monitor deposits and withdrawals.
- Compare branch performance.
- Identify high- and low-performing branches.
- Review net transaction activity.

## 3. Data and Scope

All transaction data is invented for security and privacy.

The dashboard generates 300 transactions across three populated branches:
- North Branch: 100 transactions.
- South Branch: 100 transactions.
- Central Branch: 100 transactions.

A fourth option, Test Branch, contains no transactions and is used to test empty-result handling.

### Transaction fields
- Transaction ID
- Transaction date
- Branch name
- Transaction amount
- Transaction type: Deposit or Withdrawal
- Transaction category: Personal banking, Business banking, Utilities, or Retail

The generated data covers all 12 months of 2026.

## 4. Dashboard Features

### Branch Selection
Users can select North Branch, South Branch, Central Branch, or Test Branch.

### Key Performance Indicators
The dashboard currently displays:
- Total Deposits
- Total Withdrawals
- Net Transaction Activity

Net transaction activity is calculated as:

`Total Deposits - Total Withdrawals`

### Branch Rankings
The dashboard calculates net transaction activity independently for the three populated branches and ranks them from highest to lowest.

Test Branch is excluded from rankings.

### Empty-Branch Handling
When a user selects Test Branch:
- The dashboard displays "No transactions found".
- All three KPI values are cleared so values from a previously selected branch are not left on screen.
- Branch rankings remain unchanged.

When a populated branch is selected again, its KPI values display normally.

## 5. Inputs

- Invented transaction records.
- User-selected branch.

## 6. Program Steps

1. Generate invented transaction records for three branches.
2. Store the records in a transaction array.
3. Read the selected branch.
4. Filter transactions by branch.
5. Check whether matching transactions exist.
6. If no transactions exist, clear the KPI values and display a message.
7. If transactions exist, calculate total deposits and withdrawals.
8. Calculate net transaction activity.
9. Display the three KPIs.
10. Calculate net transaction activity independently for each populated branch.
11. Sort and display branch rankings.
12. Repeat the KPI calculation when the user changes the selected branch.

## 7. Outputs

- Total deposits.
- Total withdrawals.
- Net transaction activity.
- Branch rankings.
- A message when no transactions are found.

## 8. Test Cases

### Illustrative Calculation Test

Use these sample values to verify the net transaction activity calculation and ranking:


| Branch | Deposits | Withdrawals | Net Activity |
|---|---:|---:|---:|
| North | $250,000 | $130,000 | $120,000 |
| South | $350,000 | $130,000 | $220,000 |
| Central | $450,000 | $130,000 | $320,000 |

Expected ranking:
1. Central Branch - $320,000.
2. South Branch - $220,000.
3. North Branch - $120,000

### Empty-Branch Test

When Test Branch is selected:
- Display "No transactions found".
- Clear all three KPI values.
- Do not display stale values from the previously selected branch.
- Keep branch rankings unchanged.
- Exclude Test Branch from rankings.

When a populated branch is selected again, its KPI values should display normally.

## 9. Current Limitations and Future Improvements

The following features are outside the scope of this version:
- Transaction count KPI.
- Transfers and payments.
- Monthly and quarterly reporting controls.
- All Branches dashboard view.
- Clickable KPI cards with detailed branch information.
- Trend visualizations.

These may be considered for future versions.

## 10. Development Progress

- Completed five variable-renaming refactoring commits to improve code readability without intentionally changing dashboard behavior.
- Added Test Branch to the HTML branch selector for empty-result testing.
- Completed empty-branch handling so all three KPI values clear when no transactions are found.
- Verified in CodePen that the KPIs clear for Test Branch and return when a populated branch is selected again.
