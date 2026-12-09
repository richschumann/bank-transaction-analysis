const transactions = [ ];
const transactionCategories = [ "Personal banking", "Business banking", "Utilities", "Retail" ];
const transactionMonths = [1, 2, 3, 4, 1, 5, 6, 1, 7, 8, 9, 10, 11, 12];

for ( let branchTransactionIndex = 0; branchTransactionIndex < 100; branchTransactionIndex++) { 
let transactionType = "";
let amount = 0;
const transactionCategory = transactionCategories[branchTransactionIndex % 4];
  
if (branchTransactionIndex % 2 === 0) {
  transactionType = "Deposit";
} else { 
  transactionType = "Withdrawal"; }

if (transactionType === "Deposit") {
  amount = 500 + ( branchTransactionIndex % 20 ) * 500;
} else {
  amount = 100 + ( branchTransactionIndex % 50 ) * 100;
}
  
 transactions.push( {
  date: `2026-${String(transactionMonths[branchTransactionIndex % 14]).padStart(2, "0")}-15`,
  transactionId: `TXN-${String(branchTransactionIndex + 1).padStart(3, "0")}`,
  branchName: "North Branch",
  amount: amount,
  transactionType: transactionType,
  transactionCategory: transactionCategory
  });
}

for ( let branchTransactionIndex = 100; branchTransactionIndex < 200; branchTransactionIndex++) { 
let transactionType = "";
let amount = 0;
const transactionCategory = transactionCategories[branchTransactionIndex % 4];
  
if (branchTransactionIndex % 2 === 0) {
  transactionType = "Deposit";
} else { 
  transactionType = "Withdrawal"; }

if (transactionType === "Deposit") {
  amount = 500 + ( branchTransactionIndex % 20 ) * 500 + 2000;
} else {
  amount = 100 + ( branchTransactionIndex % 50 ) * 100;
}
  
 transactions.push( {
  date: `2026-${String(transactionMonths[branchTransactionIndex % 14]).padStart(2, "0")}-15`,
  transactionId: `TXN-${String(branchTransactionIndex + 1).padStart(3, "0")}`,
  branchName: "South Branch",
  amount: amount,
  transactionType: transactionType,
  transactionCategory: transactionCategory
  });
}

for ( let branchTransactionIndex = 200; branchTransactionIndex < 300; branchTransactionIndex++) { 
let transactionType = "";
let amount = 0;
const transactionCategory = transactionCategories[branchTransactionIndex % 4];
  
if (branchTransactionIndex % 2 === 0) {
  transactionType = "Deposit";
} else { 
  transactionType = "Withdrawal"; }

if (transactionType === "Deposit") {
  amount = 500 + ( branchTransactionIndex % 20 ) * 500 + 4000;
} else {
  amount = 100 + ( branchTransactionIndex % 50 ) * 100;
}
  
 transactions.push( {
  date: `2026-${String(transactionMonths[branchTransactionIndex % 14]).padStart(2, "0")}-15`,
  transactionId: `TXN-${String(branchTransactionIndex + 1).padStart(3, "0")}`,
  branchName: "Central Branch",
  amount: amount,
  transactionType: transactionType,
  transactionCategory: transactionCategory
  });
}

const branchSelect = document.getElementById("branch-select");

const totalDepositsElement = document.getElementById("total-deposits");
const totalWithdrawalsElement = document.getElementById("total-withdrawals");
const netTransactionActivityElement = document.getElementById("net-transaction-activity");
const reportingMessage = document.getElementById("report-message");
const selectedBranch = branchSelect.value;

function filterTransactions(selectedBranch) {

const branchTransactions = transactions.filter(function(transaction) {
  return transaction.branchName === selectedBranch;
});   
 if (branchTransactions.length === 0) {
    totalDepositsElement.textContent = "";
    totalWithdrawalsElement.textContent = "";
    netTransactionActivityElement.textContent = "";
    reportingMessage.textContent = "No transactions found"; 
    return;
 }
reportingMessage.textContent = ""
let totalDeposits = 0;
  
for (let filteredBranchTransactionIndex = 0; filteredBranchTransactionIndex < branchTransactions.length; filteredBranchTransactionIndex++) { 
  if (branchTransactions[filteredBranchTransactionIndex].transactionType === "Deposit") { 
  totalDeposits += branchTransactions[ filteredBranchTransactionIndex ].amount; 
  } 
}
  let totalWithdrawals = 0;

for (let filteredBranchTransactionIndex = 0; filteredBranchTransactionIndex < branchTransactions.length; filteredBranchTransactionIndex++) { 
  if (branchTransactions[ filteredBranchTransactionIndex ].transactionType === "Withdrawal") { totalWithdrawals += branchTransactions[ filteredBranchTransactionIndex ].amount; 
 } 
}
const netTransactionActivity = totalDeposits - totalWithdrawals;

totalDepositsElement.textContent = totalDeposits.toLocaleString("en-US", { style: "currency", currency: "USD" });
totalWithdrawalsElement.textContent = totalWithdrawals.toLocaleString("en-US", { style: "currency", currency: "USD" });
netTransactionActivityElement.textContent = netTransactionActivity.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
branchSelect.addEventListener("change", function(event) { 
  let selectedBranch = branchSelect.value;
  filterTransactions(selectedBranch);
});
filterTransactions(selectedBranch);
  
const branchNames = [ "North Branch", "South Branch", "Central Branch" ];
const branchRankings = [];

for (let rankingBranchIndex = 0; rankingBranchIndex < branchNames.length; rankingBranchIndex++) { let netTransactionActivity = 0;
  const currentBranch = branchNames[rankingBranchIndex];
const branchTransactions = transactions.filter(function(transaction) {
  return transaction.branchName === currentBranch;
  });
let totalDeposits = 0;
let totalWithdrawals = 0;
                                               
for (let currentBranchTransactionIndex = 0; currentBranchTransactionIndex < branchTransactions.length; currentBranchTransactionIndex++) {
  if (branchTransactions[currentBranchTransactionIndex].transactionType === "Deposit") { totalDeposits += branchTransactions[currentBranchTransactionIndex].amount;}
  if (branchTransactions[currentBranchTransactionIndex].transactionType === "Withdrawal") { totalWithdrawals += branchTransactions[currentBranchTransactionIndex].amount;}
}
netTransactionActivity = totalDeposits - totalWithdrawals;
                                               
branchRankings.push({ branchName: currentBranch, netTransactionActivity: netTransactionActivity
  });
}
branchRankings.sort(function(branchA, branchB) {            
  return branchB.netTransactionActivity - branchA.netTransactionActivity;
  });

const branchRankingsElement = document.getElementById("branch-rankings");

for (let branchRankIndex = 0; branchRankIndex < branchRankings.length; branchRankIndex++) {
  const rankingItem = document.createElement("li");                                               
rankingItem.textContent = branchRankings[branchRankIndex].branchName  + " - " + branchRankings[branchRankIndex].netTransactionActivity.toLocaleString("en-US", { style: "currency", currency: "USD"});    branchRankingsElement.appendChild(rankingItem); 
}
