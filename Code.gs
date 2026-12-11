// ============ ORODHA YA "SHUGHULI ZA MSINGI" (Zinazohitaji Plan Hai) ============
// Hizi ni "actions" PEKEE zinazozuiwa endapo "Plan" ya Akaunti imeisha muda -
// kila kitu kingine (kuingia, kuona/kupakua data, Developer Panel, mabadiliko
// ya akaunti binafsi kama nenosiri) kinaendelea kufanya kazi bila kizuizi
var PLAN_PROTECTED_ACTIONS = {
  "registerMember": true,
  "editMember": true,
  "deleteMember": true,
  "bulkRegisterMembers": true,
  "bulkUpdateMemberDetails": true,
  "registerTransaction": true,
  "registerLeaderPortalContribution": true,
  "recordSavingsTransaction": true,
  "editTransaction": true,
  "deleteTransaction": true,
  "disburseLoan": true,
  "recordLoanRepayment": true,
  "approveLoanRequest": true,
  "rejectLoanRequest": true,
  "requestLoanAsMember": true,
  "completeLoanRequestDocuments": true,
  "cancelLoanRequestByMember": true,
  "deleteLoanRequest": true,
  "addOrganizationLeader": true,
  "removeOrganizationLeader": true,
  "addPendingTransaction": true,
  "approvePendingTransaction": true,
  "denyPendingTransaction": true,
  "deletePendingTransaction": true,
  "addCustomIncomeCategory": true,
  "addCustomExpenseCategory": true,
  "removeSavingsCategory": true,
  "editSavingsCategory": true
};

function doGet(e) {
  return HtmlService.createHtmlOutput("Financial System is running. Connect via index.html frontend.");
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var action = data.action;

    // FINANCIAL SYSTEM EASY PAY: independent subscription-payment routes.
    // These routes use a separate payment ledger and never write to financial ledgers.
    if (action === "financialEasyPayInitiate") {
      return ContentService.createTextOutput(JSON.stringify(financialEasyPayInitiate_(data)))
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (action === "financialEasyPayWebhookProxy") {
      return ContentService.createTextOutput(JSON.stringify(financialEasyPayWebhookProxy_(data, e)))
        .setMimeType(ContentService.MimeType.JSON);
    }
    // Developer-only EasyPay configuration. Secrets are written directly to
    // Script Properties and are never returned to the browser.
    if (action === "getFinancialEasyPayDeveloperConfig") {
      return ContentService.createTextOutput(JSON.stringify(financialEasyPayGetDeveloperConfig_(data)))
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (action === "saveFinancialEasyPayDeveloperConfig") {
      return ContentService.createTextOutput(JSON.stringify(financialEasyPaySaveDeveloperConfig_(data)))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Financial System SMS + developer pricing controls
    if (action === "financialSmsSend") return ContentService.createTextOutput(JSON.stringify(financialSmsSend_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsAudience") return ContentService.createTextOutput(JSON.stringify(financialSmsAudience_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsAccountInfo") return ContentService.createTextOutput(JSON.stringify(financialSmsAccountInfo_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsPaymentStatus") return ContentService.createTextOutput(JSON.stringify(financialSmsPaymentStatus_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsHistory") return ContentService.createTextOutput(JSON.stringify(financialSmsHistory_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsDeveloperGet") return ContentService.createTextOutput(JSON.stringify(financialSmsDeveloperGet_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsDeveloperSave") return ContentService.createTextOutput(JSON.stringify(financialSmsDeveloperSave_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsDeveloperFetchSenders") return ContentService.createTextOutput(JSON.stringify(financialSmsDeveloperFetchSenders_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsDeveloperHistory") return ContentService.createTextOutput(JSON.stringify(financialSmsDeveloperHistory_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialSmsDeveloperGrantFree") return ContentService.createTextOutput(JSON.stringify(financialSmsDeveloperGrantFree_(data))).setMimeType(ContentService.MimeType.JSON);
    if (action === "financialGetPublicPrices") return ContentService.createTextOutput(JSON.stringify(financialGetPublicPrices_())).setMimeType(ContentService.MimeType.JSON);
    // Map ya vitendo vyote
    var actionHandlers = {
      // Authentication
      "register": registerUser,
      "login": loginUser,
      "getAccountType": getAccountType,
      
      // Members Management (FOR ORGANIZATIONS ONLY)
      "registerMember": registerMember,
      "listMembers": listMembers,
      "editMember": editMember,
      "deleteMember": deleteMember,
      
      // Transactions Management
      "registerTransaction": registerTransaction,
      "listTransactions": listTransactions,
      "editTransaction": editTransaction,
      "deleteTransaction": deleteTransaction,
      
      // Financial Reports
      "generateFinancialReport": generateFinancialReport,
      "generateTypeReport": generateTypeReport,
      "getTransactionSummary": getTransactionSummary,
      "getTransactionDetails": getTransactionDetails,
      
      // System Functions
      "getSystemSettings": getSystemSettings,
      "updateSystemSettings": updateSystemSettings,
      "updateSystemSettingsWithValidation": updateSystemSettingsWithValidation,
      "deleteAccount": deleteAccount,
      "verifySystemSecurity": verifySystemSecurity,
      
      // Auto increment functions
      "checkMemberStatus": checkMemberStatusAgainstMinimum,
      "checkAllMembersStatus": checkAllMembersStatus,
      "checkAutoIncrement": checkAndApplyAutoIncrement,
      "applyAutoIncrement": applyAutoIncrement,
      "checkAutoIncrementV2": checkAndApplyAutoIncrementV2,
      "applyAutoIncrementV2": applyAutoIncrementV2,
      
      // Member Accounts (FOR PERSONAL ACCOUNTS)
      "getMemberAccounts": getMemberAccounts,
      "getMemberAccountTransactions": getMemberAccountTransactions,
      "getAllMemberTransactions": getAllMemberTransactions,
      
      // Organization Leaders (FOR ORGANIZATIONS ONLY)
      "addOrganizationLeader": addOrganizationLeader,
      "getOrganizationLeaders": getOrganizationLeaders,
      "getOrganizationPositions": getOrganizationPositions,
      "saveOrganizationPosition": saveOrganizationPosition,
      "updateOrganizationLeaderPermissions": updateOrganizationLeaderPermissions,
      "removeOrganizationLeader": removeOrganizationLeader,
      
      // Pending Transactions (FOR ORGANIZATIONS ONLY)
      "addPendingTransaction": addPendingTransaction,
      "getPendingTransactions": getPendingTransactions,
      "approvePendingTransaction": approvePendingTransaction,
      "denyPendingTransaction": denyPendingTransaction,
      "deletePendingTransaction": deletePendingTransaction,
      "checkUserLeadership": checkUserLeadership,
      "getMemberPendingMessages": getMemberPendingMessages,
      
      // Password Recovery
      "recoverPassword": recoverPassword,
       "changeAccountType": changeAccountType,
       "deleteAllMembers": deleteAllMembers,
       
       // Shirika/Kikundi (Akiba, Hisa na Mikopo) - FUNCTIONS MPYA
       "getFundsSummary": getFundsSummary,
       "getFundDetails": getFundDetails,
       "recordSavingsTransaction": recordSavingsTransaction,
       "disburseLoan": disburseLoan,
       "recordLoanRepayment": recordLoanRepayment,
       "listLoans": listLoans,
       "getMemberHistory": getMemberHistory,
       "addCustomIncomeCategory": addCustomIncomeCategory,
       "addCustomExpenseCategory": addCustomExpenseCategory,
       "generateSavingsGroupFullReport": generateSavingsGroupFullReport,
       "generateSavingsGroupTypeReport": generateSavingsGroupTypeReport,
       "addFineType": addFineType,
       "deleteFineType": deleteFineType,
       "generateLoanApplicationForm": generateLoanApplicationForm,
       "generateLoanContract": generateLoanContract,
       "getLoanDocumentTemplates": getLoanDocumentTemplates,
       "updateLoanDocumentTemplates": updateLoanDocumentTemplates,
       "saveLoanInterestDurationRates": saveLoanInterestDurationRates,
       "updateOrganizationLogo": updateOrganizationLogo,
       "deleteOrganizationLogo": deleteOrganizationLogo,
       "updateOrganizationStamp": updateOrganizationStamp,
       "deleteOrganizationStamp": deleteOrganizationStamp,
       "updateLoanOfficerSignature": updateLoanOfficerSignature,
       "deleteLoanOfficerSignature": deleteLoanOfficerSignature,
       "getMemberFundContribution": getMemberFundContribution,
       "getSavingsCategoriesFull": getSavingsCategoriesFull,
       "updateCategoryDiscoverVisibility": updateCategoryDiscoverVisibility,
       "removeSavingsCategory": removeSavingsCategory,
       "editSavingsCategory": editSavingsCategory,
       "editInterestFundNameIcon": editInterestFundNameIcon,
       "getLoanDocumentFile": getLoanDocumentFile,
       "bulkRegisterMembers": bulkRegisterMembers,
      "bulkUpdateMemberDetails": bulkUpdateMemberDetails,
       "uploadGeneratedXlsxToDrive": uploadGeneratedXlsxToDrive,
       "registerMemberAccount": registerMemberAccount,
       "loginMemberAccount": loginMemberAccount,
       "getMemberSelfServiceData": getMemberSelfServiceData,
       "getLeaderPortalTransactionHistory": getLeaderPortalTransactionHistory,
       "manageLeaderPortalHistory": manageLeaderPortalHistory,
      "registerLeaderPortalContribution": registerLeaderPortalContribution,
      "generateMemberPortalFinancialReport": generateMemberPortalFinancialReport,
      "electionGetManagementData": electionGetManagementData,
      "electionDeleteDraft": electionDeleteDraft,
      "electionSaveDraftCandidates": electionSaveDraftCandidates,
      "electionSubmitCandidates": electionSubmitCandidates,
      "electionChairRejectCandidates": electionChairRejectCandidates,
      "electionChairCreateLink": electionChairCreateLink,
      "electionChairAdjustTime": electionChairAdjustTime,
      "electionChairReset": electionChairReset,
      "electionPublicGet": electionPublicGet,
      "electionShareMetaGet": electionShareMetaGet,
      "electionCastVote": electionCastVote,
      "getOrganizationLeaderHistory": getOrganizationLeaderHistory,
       "updateMemberSelfServiceInfo": updateMemberSelfServiceInfo,
       "changeMemberAccountPassword": changeMemberAccountPassword,
       "updateMemberOwnProfilePicture": updateMemberOwnProfilePicture,
       "requestLoanAsMember": requestLoanAsMember,
       "listLoanRequests": listLoanRequests,
       "approveLoanRequest": approveLoanRequest,
       "rejectLoanRequest": rejectLoanRequest,
       "completeLoanRequestDocuments": completeLoanRequestDocuments,
       "deleteLoanRequest": deleteLoanRequest,
       "previewLoanSummary": previewLoanSummary,
       "cancelLoanRequestByMember": cancelLoanRequestByMember,
       "findAllOrgsForMemberEmail": findAllOrgsForMemberEmail,
       "quickAddMemberAccount": quickAddMemberAccount,
       "getDeveloperAccountsList": getDeveloperAccountsList,
       "getDeveloperAccountDetails": getDeveloperAccountDetails,
       "developerDeleteAccount": developerDeleteAccount,
       "developerResetAccountPassword": developerResetAccountPassword,
       "changeDeveloperPassword": changeDeveloperPassword,
       "getDeveloperActivityFeed": getDeveloperActivityFeed,
       "logOwnerLogoutActivity": logOwnerLogoutActivity,
       "logMemberLogoutActivity": logMemberLogoutActivity,
       "getDeveloperRecycleBin": getDeveloperRecycleBin,
       "developerRestoreAccount": developerRestoreAccount,
       "developerGrantPlanTime": developerGrantPlanTime,
       "developerResetPlanToTrial": developerResetPlanToTrial,
       "developerRevokePlanTime": developerRevokePlanTime,
       "getAccountPlanStatus": getAccountPlanStatus
    };
    
    // Tafuta handler
    var handler = actionHandlers[action];
    if (handler) {
      // ============ UKAGUZI WA "PLAN" (kituo kimoja kikuu) ============
      // Endapo "action" hii ni "shughuli ya msingi" (angalia orodha
      // PLAN_PROTECTED_ACTIONS chini), na Akaunti husika (dbId) haina "Plan"
      // hai, zuia kitendo hicho MOJA - kila kitu kingine (kuingia, kuona
      // data, Developer Panel, n.k) kinaendelea kufanya kazi kama kawaida
      if (PLAN_PROTECTED_ACTIONS[action] && data.dbId) {
        var planStatus = _checkPlanActive(data.dbId);
        if (!planStatus.active) {
          return ContentService.createTextOutput(JSON.stringify({
            status: "error",
            message: "Muda wa matumizi ya bure umeisha. Tafadhali fanya malipo ili kuendelea kutumia mfumo.",
            planExpired: true
          })).setMimeType(ContentService.MimeType.JSON);
        }
      }
      
      var result = handler(data);
      return ContentService.createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    } else {
      return ContentService.createTextOutput(JSON.stringify({
        status: "error", 
        message: "Action not recognized: " + action
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error", 
      message: "System error: " + error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}



// Function to delete all members
function deleteAllMembers(data) {
  var dbId = data.dbId;
  var password = data.password;
  var confirmText = data.confirmText || '';
  
  // Verify password first
  var usersSheet = getUsersSheet();
  var usersData = usersSheet.getDataRange().getValues();
  
  // Verify credentials
  var verified = false;
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] === dbId) {
      var vr = _verifyPassword(password, usersData[i][1]);
      if (vr.valid) {
        verified = true;
        if (vr.upgradedHash) usersSheet.getRange(i + 1, 2).setValue(vr.upgradedHash);
      }
      break;
    }
  }
  
  if (!verified) {
    return {status: "error", message: "Nenosiri si sahihi"};
  }
  
  // Verify confirmation text
  if (confirmText !== "NAKUBALI KUFUTA WANACHAMA WOTE") {
    return {status: "error", message: "Tafadhali andika 'NAKUBALI KUFUTA WANACHAMA WOTE' kuthibitisha"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  // Get member count before deletion
  var values = membersSheet.getDataRange().getValues();
  var totalMembers = Math.max(0, values.length - 1); // Exclude header
  
  if (totalMembers === 0) {
    return {status: "error", message: "Hakuna wanachama waliopo kufutwa"};
  }
  
  // Get all members details for logging
  var membersDetails = [];
  for (var i = 1; i < values.length; i++) {
    var member = {};
    for (var j = 0; j < values[0].length; j++) {
      member[values[0][j]] = values[i][j];
    }
    _decryptMemberFields(member);
    membersDetails.push(member);
  }
  
  // Clear all members (keep header row)
  membersSheet.getRange(2, 1, membersSheet.getLastRow() - 1, membersSheet.getLastColumn()).clearContent();
  
  // Delete rows after row 1
  if (membersSheet.getLastRow() > 1) {
    membersSheet.deleteRows(2, membersSheet.getLastRow() - 1);
  }
  
  return {
    status: "success",
    message: "Wanachama wote (" + totalMembers + ") wamefutwa kikamilifu",
    deletedCount: totalMembers,
    membersDetails: membersDetails
  };
}


// Salama, non-destructive conversion: Shirika (Mchango na Matumizi) ->
// Shirika/Kikundi (Akiba, Hisa na Mikopo).
// Existing Members and Transactions rows are deliberately never cleared,
// rewritten, sorted, or deleted. New schema is appended only where missing.
function _convertOrganizationToSavingsGroup_(dbId, usersSheet, userRow, usersData) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    return {status:"error", message:"Kuna mabadiliko mengine ya akaunti yanayoendelea. Tafadhali jaribu tena."};
  }
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    var membersSheet = ss.getSheetByName("Members");
    var transactionsSheet = ss.getSheetByName("Transactions");
    var categoriesSheet = ss.getSheetByName("Categories");
    if (!settingsSheet || !membersSheet || !transactionsSheet || !categoriesSheet) {
      return {status:"error", message:"Muundo wa akaunti haujakamilika. Hakuna data iliyobadilishwa."};
    }

    var settings = getSettings(settingsSheet);
    var orgName = settings["Organization Name"] || _decryptPII(usersData[userRow][3]) || "Shirika/Kikundi";

    // 1) Ensure transaction schema by adding ONLY missing columns at the end.
    var txLastCol = Math.max(1, transactionsSheet.getLastColumn());
    var txHeaders = transactionsSheet.getRange(1,1,1,txLastCol).getValues()[0].map(function(v){return String(v||"").trim();});
    ["Fund", "Fine Amount"].forEach(function(header) {
      if (txHeaders.indexOf(header) === -1) {
        var newCol = transactionsSheet.getLastColumn() + 1;
        transactionsSheet.getRange(1,newCol).setValue(header);
        txHeaders.push(header);
      }
    });

    // 2) Create savings-group sheets only when absent. Existing sheets survive.
    function ensureSheet(name, headers) {
      var sh = ss.getSheetByName(name);
      if (!sh) {
        sh = ss.insertSheet(name);
        sh.getRange(1,1,1,headers.length).setValues([headers]);
      } else if (sh.getLastRow() === 0 || sh.getLastColumn() === 0) {
        sh.getRange(1,1,1,headers.length).setValues([headers]);
      }
      return sh;
    }
    var fundsSheet = ensureSheet("Funds", ["Fund ID","Fund Name","Icon","Total Amount","Description"]);
    ensureSheet("Loans", ["Loan ID","Member ID","Member Name","Principal Amount","Interest Rate","Interest Amount","Total To Pay","Amount Paid","Balance","Status","Disbursed Date","Due Date","Notes","Source Fund","Loan Term Months","Application Form URL","Contract URL"]);
    ensureSheet("LoanPayments", ["Payment ID","Loan ID","Member ID","Member Name","Principal Portion","Interest Portion","Amount","Date","Notes"]);
    ensureSheet("MemberActivity", ["ID","Member ID","Member Name","Action","Details","Date"]);

    // 3) Add default funds only if a fund with that name is not already present.
    var fundValues = fundsSheet.getDataRange().getValues();
    var fundHeaders = fundValues.length ? fundValues[0] : [];
    var fundNameCol = fundHeaders.indexOf("Fund Name");
    if (fundNameCol === -1) {
      // Preserve existing content: add expected columns, do not replace header row.
      var expectedFundHeaders = ["Fund ID","Fund Name","Icon","Total Amount","Description"];
      var existingFundHeaders = fundsSheet.getLastColumn() ? fundsSheet.getRange(1,1,1,fundsSheet.getLastColumn()).getValues()[0] : [];
      expectedFundHeaders.forEach(function(h){ if (existingFundHeaders.indexOf(h)===-1) fundsSheet.getRange(1,fundsSheet.getLastColumn()+1).setValue(h); });
      fundValues = fundsSheet.getDataRange().getValues();
      fundHeaders = fundValues[0] || [];
      fundNameCol = fundHeaders.indexOf("Fund Name");
    }
    var existingFundNames = {};
    for (var fi=1; fi<fundValues.length; fi++) {
      var fn = fundNameCol >= 0 ? String(fundValues[fi][fundNameCol]||"").trim() : "";
      if (fn) existingFundNames[fn.toLowerCase()] = true;
    }
    var defaultFunds = [
      ["FUND001","Akiba","fa-piggy-bank",0,"Fedha za akiba za wanachama"],
      ["FUND002","Hisa","fa-chart-pie",0,"Fedha za hisa za wanachama"],
      ["FUND003","Faini","fa-exclamation-triangle",0,"Faini zilizokusanywa"],
      ["FUND004","Ada ya Uanachama","fa-id-card",0,"Ada za uanachama zilizokusanywa"],
      ["FUND005","Riba ya Mkopo","fa-percentage",0,"Riba iliyokusanywa kutoka kwenye mikopo"]
    ];
    defaultFunds.forEach(function(row){ if (!existingFundNames[row[1].toLowerCase()]) fundsSheet.appendRow(row); });

    // 4) Preserve existing categories and append only missing savings categories.
    var catValues = categoriesSheet.getDataRange().getValues();
    if (!catValues.length || !catValues[0].length) {
      categoriesSheet.getRange(1,1,1,3).setValues([["Category Name","Type","Description"]]);
      catValues = categoriesSheet.getDataRange().getValues();
    }
    var catHeaders = catValues[0].map(function(v){return String(v||"").trim();});
    var catNameIdx = catHeaders.indexOf("Category Name");
    if (catNameIdx === -1) {
      return {status:"error", message:"Muundo wa Categories haujatambulika. Hakuna data iliyobadilishwa kuwa aina mpya."};
    }
    var knownCats = {};
    for (var ci=1; ci<catValues.length; ci++) {
      var cn = String(catValues[ci][catNameIdx]||"").trim();
      if (cn) knownCats[cn.toLowerCase()] = true;
    }
    var savingsCats = [
      ["Akiba","Income","Mchango wa akiba"], ["Hisa","Income","Mchango wa hisa"],
      ["Ada ya Uanachama","Income","Ada ya uanachama"], ["Malipo ya Mkopo","Income","Marejesho ya mkopo"],
      ["Uendeshaji","Expense","Gharama za uendeshaji wa kikundi"], ["Mikutano","Expense","Gharama za mikutano"],
      ["Vifaa vya Ofisi","Expense","Vifaa na vitendea kazi"], ["Mengineyo","Expense","Matumizi mengineyo"]
    ];
    savingsCats.forEach(function(row){ if (!knownCats[row[0].toLowerCase()]) categoriesSheet.appendRow(row); });

    // 5) Add savings-group settings without overwriting any current setting.
    var savingsDefaults = initializeSettingsSheet(orgName, "savings_group");
    // Angalia majina ya settings kwenye column A, hata thamani ikiwa tupu,
    // ili migration isiongeze duplicate keys kwa settings za zamani.
    var settingsLastRow = settingsSheet.getLastRow();
    var existingSettingKeys = {};
    if (settingsLastRow > 0) {
      settingsSheet.getRange(1,1,settingsLastRow,1).getValues().forEach(function(row){
        var settingKey = String(row[0] || "").trim();
        if (settingKey) existingSettingKeys[settingKey] = true;
      });
    }
    for (var si=1; si<savingsDefaults.length; si++) {
      var key = savingsDefaults[si][0];
      if (key === "Account Type") continue;
      if (!existingSettingKeys[key]) {
        settingsSheet.appendRow(savingsDefaults[si]);
        existingSettingKeys[key] = true;
      }
    }

    // 6) Commit the type change LAST, after all schema preparation succeeds.
    updateSetting(settingsSheet, "Account Type", "savings_group");
    usersSheet.getRange(userRow + 1, 5).setValue("savings_group");

    try { _logDevActivity("Aina ya Akaunti Imebadilishwa", "Organization -> savings_group; dbId: " + dbId); } catch (logErr) {}
    return {
      status:"success",
      message:"Akaunti imebadilishwa kuwa Shirika/Kikundi (Akiba, Hisa na Mikopo). Wanachama, taarifa zao na historia yote ya michango vimehifadhiwa bila kufutwa.",
      oldAccountType:"organization",
      newAccountType:"savings_group",
      membersPreserved:true,
      transactionsPreserved:true,
      organizationName:orgName
    };
  } catch (err) {
    return {status:"error", message:"Mabadiliko hayajakamilika: " + (err && err.message ? err.message : err) + ". Data zilizokuwepo hazikufutwa. Tafadhali wasiliana na msimamizi wa mfumo kabla ya kujaribu tena."};
  } finally {
    lock.releaseLock();
  }
}

// Function to change account type
function changeAccountType(data) {
  var dbId = data.dbId;
  var newAccountType = data.newAccountType;
  var password = data.password;
  
  // Verify password
  var usersSheet = getUsersSheet();
  var usersData = usersSheet.getDataRange().getValues();
  var userRow = -1;
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] === dbId) {
      var vr = _verifyPassword(password, usersData[i][1]);
      if (vr.valid) {
        userRow = i;
        if (vr.upgradedHash) usersSheet.getRange(i + 1, 2).setValue(vr.upgradedHash);
      }
      break;
    }
  }
  
  if (userRow === -1) {
    return {status: "error", message: "Nenosiri si sahihi"};
  }
  
  var oldAccountType = usersData[userRow][4] || 'organization';

  // Mabadiliko yasiyo-haribu data: Organization -> Savings Group.
  // Hii ni migration ya kuongeza muundo tu; hakuna sheet/row iliyopo inayofutwa.
  if (oldAccountType === 'organization' && newAccountType === 'savings_group') {
    return _convertOrganizationToSavingsGroup_(dbId, usersSheet, userRow, usersData);
  }
  
  if (oldAccountType === newAccountType) {
    return {status: "error", message: "Akaunti tayari ni ya aina hii"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  var transactionsSheet = ss.getSheetByName("Transactions");
  var categoriesSheet = ss.getSheetByName("Categories");
  
  if (!settingsSheet || !transactionsSheet || !categoriesSheet) {
    return {status: "error", message: "Hakuna karatasi muhimu za database"};
  }
  
  // ============ UPDATE SETTINGS ============
  var settings = getSettings(settingsSheet);
  var oldOrganizationName = settings["Organization Name"] || "Shirika";
  var newOrganizationName = newAccountType === 'personal' ? "Akaunti Binafsi" : oldOrganizationName;
  
  // Update account type in settings
  updateSetting(settingsSheet, "Account Type", newAccountType);
  updateSetting(settingsSheet, "Organization Name", _encryptPII(newOrganizationName));
  
  // ============ UPDATE TRANSACTIONS SHEET STRUCTURE ============
  if (newAccountType === 'personal') {
    // Change from organization to personal
    // Remove member columns from transactions sheet
    var transactionsHeaders = transactionsSheet.getRange(1, 1, 1, transactionsSheet.getLastColumn()).getValues()[0];
    
    // Find member columns
    var memberIdIndex = transactionsHeaders.indexOf("Member ID");
    var memberNameIndex = transactionsHeaders.indexOf("Member Name");
    
    if (memberIdIndex !== -1 && memberNameIndex !== -1) {
      // Delete member columns
      transactionsSheet.deleteColumn(memberNameIndex + 1);
      transactionsSheet.deleteColumn(memberIdIndex + 1);
      
      // Update headers for personal account
      transactionsSheet.getRange(1, 1, 1, 8).setValues([[
        "Transaction ID",
        "Transaction Type",
        "Amount",
        "Currency",
        "Description",
        "Date",
        "Category",
        "Status"
      ]]);
    }
  } else {
    // Change from personal to organization
    // Add member columns to transactions sheet
    var currentHeaders = transactionsSheet.getRange(1, 1, 1, transactionsSheet.getLastColumn()).getValues()[0];
    
    // Check if already has member columns
    if (!currentHeaders.includes("Member ID")) {
      // Insert member columns
      transactionsSheet.insertColumnsAfter(1, 2);
      
      // Update headers for organization account
      transactionsSheet.getRange(1, 1, 1, 10).setValues([[
        "Transaction ID",
        "Member ID",
        "Member Name",
        "Transaction Type",
        "Amount",
        "Currency",
        "Description",
        "Date",
        "Category",
        "Status"
      ]]);
    }
  }
  
  // ============ UPDATE CATEGORIES ============
  if (newAccountType === 'personal') {
    // Change to personal categories
    categoriesSheet.clearContents();
    categoriesSheet.appendRow(["Category Name", "Type", "Description"]);
    
    var personalCategories = [
      ["Salary", "Income", "Salary income"],
      ["Business", "Income", "Business income"],
      ["Investment", "Income", "Investment returns"],
      ["Gift", "Income", "Gifts received"],
      ["Food", "Expense", "Food and groceries"],
      ["Transport", "Expense", "Transportation costs"],
      ["Rent", "Expense", "Rent payments"],
      ["Utilities", "Expense", "Electricity, water, internet"],
      ["Entertainment", "Expense", "Entertainment expenses"],
      ["Shopping", "Expense", "Shopping expenses"],
      ["Healthcare", "Expense", "Medical expenses"],
      ["Education", "Expense", "Education costs"],
      ["Savings", "Expense", "Savings"],
      ["Investment", "Expense", "Investments made"],
      ["Other", "Expense", "Other expenses"]
    ];
    
    personalCategories.forEach(function(category) {
      categoriesSheet.appendRow(category);
    });
  } else {
    // Change to organization categories
    categoriesSheet.clearContents();
    categoriesSheet.appendRow(["Category Name", "Type", "Description"]);
    
    var organizationCategories = [
      ["Membership Fee", "Income", "Membership subscription fees"],
      ["Donation", "Income", "Charitable donations"],
      ["Event Registration", "Income", "Event participation fees"],
      ["Rental Income", "Income", "Property rental income"],
      ["Salary", "Expense", "Staff salaries"],
      ["Utilities", "Expense", "Electricity, water, internet"],
      ["Office Supplies", "Expense", "Office materials and supplies"],
      ["Marketing", "Expense", "Advertising and promotion"],
      ["Loan", "Loan", "Borrowed funds"],
      ["Repayment", "Repayment", "Loan repayments"],
      ["Other", "Other", "Other categories"]
    ];
    
    organizationCategories.forEach(function(category) {
      categoriesSheet.appendRow(category);
    });
  }
  
  // ============ CREATE OR REMOVE MEMBERS SHEET ============
  var membersSheet = ss.getSheetByName("Members");
  
  if (newAccountType === 'organization' && !membersSheet) {
    // Create Members sheet for organization
    membersSheet = ss.insertSheet();
    membersSheet.setName("Members");
    membersSheet.appendRow([
      "Member ID", 
      "Full Name", 
      "Email", 
      "Phone", 
      "Address", 
      "Join Date", 
      "Status",
      "NIDA Number",
      "Profile Picture"
    ]);
  } else if (newAccountType === 'personal' && membersSheet) {
    // Remove Members sheet for personal account
    ss.deleteSheet(membersSheet);
  }
  
  // ============ CREATE OR REMOVE PENDING TRANSACTIONS SHEET ============
  var pendingSheet = ss.getSheetByName("PendingTransactions");
  
  if (newAccountType === 'organization' && !pendingSheet) {
    // Create PendingTransactions sheet for organization
    pendingSheet = ss.insertSheet();
    pendingSheet.setName("PendingTransactions");
    pendingSheet.appendRow([
      "Pending ID",
      "Member ID",
      "Member Name", 
      "Transaction Type",
      "Amount",
      "Currency",
      "Description",
      "Category",
      "Date",
      "Added By",
      "Added Date",
      "Status",
      "Notes"
    ]);
  } else if (newAccountType === 'personal' && pendingSheet) {
    // Remove PendingTransactions sheet for personal account
    ss.deleteSheet(pendingSheet);
  }
  
  // ============ CREATE OR REMOVE LEADERS SHEET ============
  var leadersSheet = ss.getSheetByName("Leaders");
  
  if (newAccountType === 'organization' && !leadersSheet) {
    // Create Leaders sheet for organization
    leadersSheet = ss.insertSheet();
    leadersSheet.setName("Leaders");
    leadersSheet.appendRow([
      "Leader ID",
      "Member ID", 
      "Member Name", 
      "Email", 
      "Phone", 
      "Position",
      "Added Date", 
      "Added By",
      "Status"
    ]);
  } else if (newAccountType === 'personal' && leadersSheet) {
    // Remove Leaders sheet for personal account
    ss.deleteSheet(leadersSheet);
  }
  
  // ============ UPDATE USERS DATABASE ============
  usersSheet.getRange(userRow + 1, 5).setValue(newAccountType);
  
  // Update organization name in users database
  var currentOrgName = usersSheet.getRange(userRow + 1, 4).getValue();
  if (newAccountType === 'personal') {
    usersSheet.getRange(userRow + 1, 4).setValue("Akaunti Binafsi");
  } else if (currentOrgName === "Akaunti Binafsi") {
    // If changing from personal to organization, ask for new name later
    usersSheet.getRange(userRow + 1, 4).setValue("Shirika Jipya");
  }
  
  // ============ RENAME SPREADSHEET FILE ============
  var file = DriveApp.getFileById(ss.getId());
  var email = usersData[userRow][0];
  
  if (newAccountType === 'personal') {
    var newFileName = "PersonalFinance_" + email.replace(/[@.]/g, "_");
  } else {
    var newFileName = "FinancialDB_" + email.replace(/[@.]/g, "_");
  }
  
  file.setName(newFileName);
  
  return {
    status: "success",
    message: "Akaunti imebadilishwa kutoka " + 
             (oldAccountType === 'personal' ? 'Binafsi' : 'Shirika') + 
             " hadi " + 
             (newAccountType === 'personal' ? 'Binafsi' : 'Shirika') + 
             " kikamilifu",
    newAccountType: newAccountType,
    newOrganizationName: newOrganizationName
  };
}

function registerUser(data) {
  var email = data.email;
  var password = data.password;
  var organizationName = data.organizationName;
  var accountType = data.accountType || 'organization'; // 'personal', 'organization', or 'savings_group'
  
  // Item 1: "Free Plan" ya siku 30 kiotomatiki kwa kila Akaunti MPYA
  var trialExpiry = new Date();
  trialExpiry.setDate(trialExpiry.getDate() + 30);
  var trialExpiryStr = trialExpiry.getTime();
  
  if (!email || !password) {
    return {status: "error", message: "Email na nenosiri vinahitajika"};
  }
  if (_isEmailInDevRecycleBin(email)) {
    return {status: "error", message: "Barua pepe hii haiwezi kutumika kusajili akaunti mpya. Wasiliana na msaada endapo unaamini hii ni hitilafu."};
  }
  if (!_isStrongPassword(password)) {
    return {status: "error", message: _passwordStrengthMessage()};
  }
  
  // Kwa akaunti binafsi, organization name si lazima
  if ((accountType === 'organization' || accountType === 'savings_group') && !organizationName) {
    return {status: "error", message: "Jina la shirika/klkundi linahitajika kwa akaunti ya shirika"};
  }
  
  var usersSheet = getUsersSheet();
  var user = findUser(email, usersSheet);
  
  if (user) {
    return {status: "error", message: "Email tayari imesajiliwa"};
  }
  
  if (accountType === 'savings_group') {
    // ============ SHIRIKA/KIKUNDI (AKIBA, HISA NA MIKOPO) ACCOUNT CREATION ============
    var ss = SpreadsheetApp.create("SavingsGroupDB_" + email.replace(/[@.]/g, "_"));
    
    // Create Members sheet (same structure as organization accounts)
    var membersSheet = ss.insertSheet();
    membersSheet.setName("Members");
    membersSheet.appendRow([
      "Member ID",
      "Full Name",
      "Email",
      "Phone",
      "Address",
      "Join Date",
      "Status",
      "NIDA Number",
      "Profile Picture"
    ]);
    
    // Create Transactions sheet (adds Fund + Fine Amount columns)
    var transactionsSheet = ss.insertSheet();
    transactionsSheet.setName("Transactions");
    transactionsSheet.appendRow([
      "Transaction ID",
      "Member ID",
      "Member Name",
      "Transaction Type",
      "Amount",
      "Currency",
      "Description",
      "Date",
      "Category",
      "Status",
      "Fund",
      "Fine Amount"
    ]);
    
    // Create Funds sheet - tracks running totals for each "mfuko" (Akiba, Hisa, Faini, n.k.)
    var fundsSheet = ss.insertSheet();
    fundsSheet.setName("Funds");
    fundsSheet.appendRow(["Fund ID", "Fund Name", "Icon", "Total Amount", "Description"]);
    
    var defaultFunds = [
      ["FUND001", "Akiba", "fa-piggy-bank", 0, "Fedha za akiba za wanachama"],
      ["FUND002", "Hisa", "fa-chart-pie", 0, "Fedha za hisa za wanachama"],
      ["FUND003", "Faini", "fa-exclamation-triangle", 0, "Faini zilizokusanywa"],
      ["FUND004", "Ada ya Uanachama", "fa-id-card", 0, "Ada za uanachama zilizokusanywa"],
      ["FUND005", "Riba ya Mkopo", "fa-percentage", 0, "Riba iliyokusanywa kutoka kwenye mikopo"]
    ];
    defaultFunds.forEach(function(fund) {
      fundsSheet.appendRow(fund);
    });
    
    // Create Loans sheet
    var loansSheet = ss.insertSheet();
    loansSheet.setName("Loans");
    loansSheet.appendRow([
      "Loan ID", "Member ID", "Member Name", "Principal Amount", "Interest Rate",
      "Interest Amount", "Total To Pay", "Amount Paid", "Balance", "Status",
      "Disbursed Date", "Due Date", "Notes", "Source Fund", "Loan Term Months",
      "Application Form URL", "Contract URL"
    ]);
    
    // Create LoanPayments sheet
    var loanPaymentsSheet = ss.insertSheet();
    loanPaymentsSheet.setName("LoanPayments");
    loanPaymentsSheet.appendRow([
      "Payment ID", "Loan ID", "Member ID", "Member Name",
      "Principal Portion", "Interest Portion", "Amount", "Date", "Notes"
    ]);
    
    // Create MemberActivity sheet - historia ya kila kitendo kilichofanyika kwa mwanachama
    var memberActivitySheet = ss.insertSheet();
    memberActivitySheet.setName("MemberActivity");
    memberActivitySheet.appendRow(["ID", "Member ID", "Member Name", "Action", "Details", "Date"]);
    
    // Create Categories sheet (used for Expense transactions)
    var categoriesSheet = ss.insertSheet();
    categoriesSheet.setName("Categories");
    categoriesSheet.appendRow(["Category Name", "Type", "Description"]);
    
    var defaultCategories = [
      ["Akiba", "Income", "Mchango wa akiba"],
      ["Hisa", "Income", "Mchango wa hisa"],
      ["Ada ya Uanachama", "Income", "Ada ya uanachama"],
      ["Malipo ya Mkopo", "Income", "Marejesho ya mkopo"],
      ["Uendeshaji", "Expense", "Gharama za uendeshaji wa kikundi"],
      ["Mikutano", "Expense", "Gharama za mikutano"],
      ["Vifaa vya Ofisi", "Expense", "Vifaa na vitendea kazi"],
      ["Mengineyo", "Expense", "Matumizi mengineyo"]
    ];
    defaultCategories.forEach(function(category) {
      categoriesSheet.appendRow(category);
    });
    
    // Create Settings sheet
    var settingsSheet = ss.insertSheet();
    settingsSheet.setName("Settings");
    var defaultSettings = initializeSettingsSheet(organizationName, accountType);
    defaultSettings.forEach(function(row) {
      settingsSheet.appendRow(row);
    });
    
    // Remove the default blank "Sheet1" created automatically, if present
    var blankSheet = ss.getSheetByName("Sheet1");
    if (blankSheet) {
      ss.deleteSheet(blankSheet);
    }
    
    // Register user in USERS_DB
    _ensurePlanColumns(usersSheet);
    usersSheet.appendRow([_encryptPII(email), _hashPassword(password), ss.getId(), _encryptPII(organizationName), accountType, new Date().toISOString(), trialExpiryStr, "Trial"]);
    _logDevActivity("Akaunti Mpya Imesajiliwa", "Aina: " + accountType + ", dbId: " + ss.getId());
    
    return {
      status: "success",
      message: "Akaunti ya Shirika/Kikundi (Akiba, Hisa na Mikopo) imeundwa kikamilifu",
      accountType: accountType
    };
  }
  
  if (accountType === 'organization') {
    // Create database for organization (existing code)
    var ss = SpreadsheetApp.create("FinancialDB_" + email.replace(/[@.]/g, "_"));
    
    // Create Members sheet
    var membersSheet = ss.insertSheet();
    membersSheet.setName("Members");
    membersSheet.appendRow([
      "Member ID", 
      "Full Name", 
      "Email", 
      "Phone", 
      "Address", 
      "Join Date", 
      "Status",
      "NIDA Number",
      "Profile Picture"
    ]);
    
    // Create Transactions sheet (WITH MEMBER COLUMNS)
    var transactionsSheet = ss.insertSheet();
    transactionsSheet.setName("Transactions");
    transactionsSheet.appendRow([
      "Transaction ID",
      "Member ID",
      "Member Name",
      "Transaction Type",
      "Amount",
      "Currency",
      "Description",
      "Date",
      "Category",
      "Status"
    ]);
    
    // Create Categories sheet
    var categoriesSheet = ss.insertSheet();
    categoriesSheet.setName("Categories");
    categoriesSheet.appendRow(["Category Name", "Type", "Description"]);
    
    // Add default categories
    var defaultCategories = [
      ["Membership Fee", "Income", "Membership subscription fees"],
      ["Donation", "Income", "Charitable donations"],
      ["Event Registration", "Income", "Event participation fees"],
      ["Rental Income", "Income", "Property rental income"],
      ["Salary", "Expense", "Staff salaries"],
      ["Utilities", "Expense", "Electricity, water, internet"],
      ["Office Supplies", "Expense", "Office materials and supplies"],
      ["Marketing", "Expense", "Advertising and promotion"],
      ["Loan", "Loan", "Borrowed funds"],
      ["Repayment", "Repayment", "Loan repayments"]
    ];
    
    defaultCategories.forEach(function(category) {
      categoriesSheet.appendRow(category);
    });
    
    // Create Settings sheet
    var settingsSheet = ss.insertSheet();
    settingsSheet.setName("Settings");
    
    // Use the new initialization function
    var defaultSettings = initializeSettingsSheet(organizationName, accountType);
    defaultSettings.forEach(function(row) {
      settingsSheet.appendRow(row);
    });
    
    // Register user in USERS_DB
    _ensurePlanColumns(usersSheet);
    usersSheet.appendRow([_encryptPII(email), _hashPassword(password), ss.getId(), _encryptPII(organizationName), accountType, new Date().toISOString(), trialExpiryStr, "Trial"]);
    _logDevActivity("Akaunti Mpya Imesajiliwa", "Aina: " + accountType + ", dbId: " + ss.getId());
    
    return {
      status: "success", 
      message: "Akaunti ya shirika imeundwa kikamilifu",
      accountType: accountType
    };
    
  } else {
    // ============ PERSONAL ACCOUNT CREATION ============
    var ss = SpreadsheetApp.create("PersonalFinance_" + email.replace(/[@.]/g, "_"));
    
    // Create Transactions sheet (WITHOUT MEMBER COLUMNS)
    var transactionsSheet = ss.insertSheet();
    transactionsSheet.setName("Transactions");
    transactionsSheet.appendRow([
      "Transaction ID",
      "Transaction Type",
      "Amount",
      "Currency",
      "Description",
      "Date",
      "Category",
      "Status"
    ]);
    
    // Create Categories sheet
    var categoriesSheet = ss.insertSheet();
    categoriesSheet.setName("Categories");
    categoriesSheet.appendRow(["Category Name", "Type", "Description"]);
    
    // Add default categories for personal use
    var defaultCategories = [
      ["Salary", "Income", "Salary income"],
      ["Business", "Income", "Business income"],
      ["Investment", "Income", "Investment returns"],
      ["Gift", "Income", "Gifts received"],
      ["Food", "Expense", "Food and groceries"],
      ["Transport", "Expense", "Transportation costs"],
      ["Rent", "Expense", "Rent payments"],
      ["Utilities", "Expense", "Electricity, water, internet"],
      ["Entertainment", "Expense", "Entertainment expenses"],
      ["Shopping", "Expense", "Shopping expenses"],
      ["Healthcare", "Expense", "Medical expenses"],
      ["Education", "Expense", "Education costs"],
      ["Savings", "Expense", "Savings"],
      ["Investment", "Expense", "Investments made"]
    ];
    
    defaultCategories.forEach(function(category) {
      categoriesSheet.appendRow(category);
    });
    
    // Create Settings sheet
    var settingsSheet = ss.insertSheet();
    settingsSheet.setName("Settings");
    
    // Initialize with personal settings
    var defaultSettings = initializeSettingsSheet(organizationName || "Akaunti Yangu", accountType);
    defaultSettings.forEach(function(row) {
      settingsSheet.appendRow(row);
    });
    
    // Register user in USERS_DB
    _ensurePlanColumns(usersSheet);
    usersSheet.appendRow([_encryptPII(email), _hashPassword(password), ss.getId(), _encryptPII(organizationName || "Akaunti Binafsi"), accountType, new Date().toISOString(), trialExpiryStr, "Trial"]);
    _logDevActivity("Akaunti Mpya Imesajiliwa", "Aina: " + accountType + ", dbId: " + ss.getId());
    
    return {
      status: "success", 
      message: "Akaunti binafsi imeundwa kikamilifu",
      accountType: accountType
    };
  }
}

// ============ MWANACHAMA (Member Self-Service) ACCOUNT SYSTEM - Item 1-7 ============
// Aina mpya ya akaunti - "member" - kwa Wanachama binafsi kufikia taarifa zao za
// kifedha moja kwa moja. MUHIMU (Item 7): Akaunti hii HAINA Database yake yenyewe -
// "DB_ID" yake kwenye Master Database inaelekeza kwenye Database ya Kikundi/Shirika
// ALIKO Mwanachama huyo (parent), SIYO database mpya.

// Item 3: Tafuta Kikundi/Shirika lolote lililosajiliwa ambalo mtu huyu (kwa Email au
// Member ID) TAYARI ni Mwanachama wake - inatafuta kwenye Database za akaunti ZOTE
// za "organization"/"savings_group" zilizosajiliwa
function _findParentOrgForMember(identifier) {
  var usersSheet = getUsersSheet();
  var values = usersSheet.getDataRange().getValues();
  var normIdentifier = identifier.toString().trim().toLowerCase();
  
  for (var i = 1; i < values.length; i++) {
    var accountType = values[i][4];
    // Item 2 (rekebisho la uhakika): tafuta kwenye akaunti ZOTE ISIPOKUWA "personal"
    // na "member" (ambazo HAZINA "Members" sheet kabisa) - badala ya kutegemea
    // ulinganifu kamili wa "organization"/"savings_group" pekee, ili kuepuka
    // hitilafu yoyote ya siri ya jinsi "Account_Type" ilivyohifadhiwa
    if (accountType === 'personal' || accountType === 'member') continue;
    
    var dbId = values[i][2];
    try {
      var ss = SpreadsheetApp.openById(dbId);
      var membersSheet = ss.getSheetByName("Members");
      if (!membersSheet) continue;
      
      var memberValues = membersSheet.getDataRange().getValues();
      var memberHeaders = memberValues[0];
      var emailIdx = memberHeaders.indexOf("Email");
      var nameIdx = memberHeaders.indexOf("Full Name");
      
      for (var m = 1; m < memberValues.length; m++) {
        var rowId = (memberValues[m][0] || "").toString().trim().toLowerCase();
        var rowEmailRaw = emailIdx !== -1 ? _decryptPII(memberValues[m][emailIdx]) : "";
        var rowEmail = (rowEmailRaw || "").toString().trim().toLowerCase();
        
        if (rowId === normIdentifier || (rowEmail && rowEmail === normIdentifier)) {
          return {
            dbId: dbId,
            memberId: memberValues[m][0],
            memberName: nameIdx !== -1 ? _decryptPII(memberValues[m][nameIdx]) : "",
            memberEmail: rowEmailRaw,
            accountType: accountType,
            organizationName: _decryptPII(values[i][3])
          };
        }
      }
    } catch (e) {
      continue; // akaunti moja ikishindikana, endelea kutafuta kwenye nyingine
    }
  }
  
  return null;
}

// Item 2/3: Sajili akaunti mpya ya "Mwanachama" - lazima awe TAYARI ni mwanachama
// wa Kikundi/Shirika fulani (kwa Email au Member ID), na akubali Vigezo na Masharti
function registerMemberAccount(data) {
  var identifier = (data.identifier || "").toString().trim();
  var password = data.password;
  var agreedToTerms = data.agreedToTerms === true;
  
  if (!identifier || !password) {
    return {status: "error", message: "Email/Namba ya Mwanachama na Nenosiri vinahitajika"};
  }
  if (!_isStrongPassword(password)) {
    return {status: "error", message: _passwordStrengthMessage()};
  }
  if (!agreedToTerms) {
    return {status: "error", message: "Lazima ukubali Vigezo na Masharti kuendelea"};
  }
  
  // Item 2: sasa tunatumia Sheet YA PEKEE ya "Members" (siyo "Users" iliyokuwa
  // ikichanganya na akaunti za Kikundi/Shirika)
  var membersIndexSheet = getMembersIndexSheet();
  var existingValues = membersIndexSheet.getDataRange().getValues();
  _autoMigrateEncryption(membersIndexSheet, existingValues[0], existingValues.slice(1), ["Identifier_Email", "Member_Name"]);
  var normIdentifier = identifier.toLowerCase();
  
  for (var i = 1; i < existingValues.length; i++) {
    var existingEmail = (_decryptPII(existingValues[i][0]) || "").toString().trim().toLowerCase();
    var existingMemberId = (existingValues[i][1] || "").toString().trim().toLowerCase();
    if (existingEmail === normIdentifier || existingMemberId === normIdentifier) {
      return {status: "error", message: "Umeshajisajili tayari. Tafadhali Ingia badala yake."};
    }
  }
  
  // Item 3: hakiki ni Mwanachama wa Kikundi/Shirika fulani lililosajiliwa
  var match = _findParentOrgForMember(identifier);
  if (!match) {
    return {status: "error", message: "Hatujakupata kama Mwanachama wa Kikundi/Shirika lolote lililosajiliwa. Hakikisha umeweka Email au Namba ya Mwanachama sahihi."};
  }
  
  // Item 1 (rekebisho la uhakika): andika safu moja kwa moja kwa "column" zilizowekwa
  // wazi (bila "column index" kutafutwa kwa jina), ili kuepuka hitilafu za mpangilio
  membersIndexSheet.appendRow([
    _encryptPII((match.memberEmail || "").toString().trim()),
    (match.memberId || "").toString().trim(),
    _hashPassword(password),
    match.dbId,
    _encryptPII(match.memberName),
    new Date().toISOString()
  ]);
  
  return {status: "success", message: "Usajili umefanikiwa. Sasa unaweza kuingia."};
}

// Item 4: Ingia kama Mwanachama - kwa Email AU Member ID + Nenosiri
function loginMemberAccount(data) {
  var identifier = (data.identifier || "").toString().trim().toLowerCase();
  var password = data.password;
  var dbIdHint = (data.dbId || "").toString().trim();
  
  var membersIndexSheet = getMembersIndexSheet();
  var values = membersIndexSheet.getDataRange().getValues();
  
  // Item 1: Mwanachama anaweza kuwa na akaunti za Vikundi kadhaa zenye Nenosiri
  // sawa - endapo "dbIdHint" imetolewa (kwa mfano kutoka "Badilisha Akaunti"),
  // tafuta MOJA KWA MOJA kwa Kikundi HICHO maalum kwanza, ili tusirudishe Kikundi
  // kingine kwa bahati mbaya
  if (dbIdHint) {
    for (var h = 1; h < values.length; h++) {
      var hRowEmailRaw = values[h][0];
      var hRowEmail = (_decryptPII(hRowEmailRaw) || "").toString().trim().toLowerCase();
      var hRowMemberId = (values[h][1] || "").toString().trim().toLowerCase();
      var hMatches = (hRowEmail && hRowEmail === identifier) || (hRowMemberId && hRowMemberId === identifier);
      var hDbId = (values[h][3] || "").toString().trim();
      
      if (hMatches && hDbId === dbIdHint) {
        var hVr = _verifyPassword(password, values[h][2]);
        if (hVr.valid) {
          if (hVr.upgradedHash) membersIndexSheet.getRange(h + 1, 3).setValue(hVr.upgradedHash);
          // Item: Sasisha Email/Jina la ZAMANI (maandishi ya wazi) kiotomatiki
          if (hRowEmailRaw && hRowEmailRaw.toString().indexOf("ENC:") !== 0) {
            membersIndexSheet.getRange(h + 1, 1).setValue(_encryptPII(hRowEmailRaw));
          }
          if (values[h][4] && values[h][4].toString().indexOf("ENC:") !== 0) {
            membersIndexSheet.getRange(h + 1, 5).setValue(_encryptPII(values[h][4]));
          }
          _logDevActivity("Mwanachama Ameingia (Login)", _decryptPII(values[h][4]), "Mwanachama", _decryptPII(values[h][4]), values[h][3]);
          return {
            status: "success",
            message: "Umeingia kikamilifu",
            dbId: values[h][3],
            memberId: values[h][1],
            memberName: _decryptPII(values[h][4]),
            memberEmail: hRowEmail,
            accountType: "member"
          };
        }
      }
    }
    // Endapo hakuna inayolingana kabisa na "dbIdHint", endelea kutafuta kwa
    // ujumla hapa chini (kama ilivyokuwa awali) - kwa uhakika wa kubaki na
    // uwezo wa kuingia hata endapo taarifa za "hint" hazikuwa sahihi kabisa
  }
  
  for (var i = 1; i < values.length; i++) {
    var rowEmailRaw = values[i][0];
    var rowEmail = (_decryptPII(rowEmailRaw) || "").toString().trim().toLowerCase();
    var rowMemberId = (values[i][1] || "").toString().trim().toLowerCase();
    var matches = (rowEmail && rowEmail === identifier) || (rowMemberId && rowMemberId === identifier);
    
    if (matches) {
      var vr = _verifyPassword(password, values[i][2]);
      if (vr.valid) {
        if (vr.upgradedHash) membersIndexSheet.getRange(i + 1, 3).setValue(vr.upgradedHash);
        // Item: Sasisha Email/Jina la ZAMANI (maandishi ya wazi) kiotomatiki
        if (rowEmailRaw && rowEmailRaw.toString().indexOf("ENC:") !== 0) {
          membersIndexSheet.getRange(i + 1, 1).setValue(_encryptPII(rowEmailRaw));
        }
        if (values[i][4] && values[i][4].toString().indexOf("ENC:") !== 0) {
          membersIndexSheet.getRange(i + 1, 5).setValue(_encryptPII(values[i][4]));
        }
        _logDevActivity("Mwanachama Ameingia (Login)", _decryptPII(values[i][4]), "Mwanachama", _decryptPII(values[i][4]), values[i][3]);
        return {
          status: "success",
          message: "Umeingia kikamilifu",
          dbId: values[i][3],
          memberId: values[i][1],
          memberName: _decryptPII(values[i][4]),
          memberEmail: rowEmail,
          accountType: "member"
        };
      }
    }
  }
  
  return {status: "error", message: "Taarifa za kuingia si sahihi"};
}

// Item 5/6: Taarifa za Mwanachama kwa "portal" yake ya kibinafsi (mtindo wa
// ki-bank/kifedha) - inasoma Database ya Kikundi (PARENT), siyo yake mwenyewe (Item 7)
function getMemberSelfServiceData(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  var memberValues = membersSheet.getDataRange().getValues();
  var memberHeaders = memberValues[0];
  var memberRow = -1;
  for (var i = 1; i < memberValues.length; i++) {
    if (memberValues[i][0] === memberId) { memberRow = i; break; }
  }
  if (memberRow === -1) {
    return {status: "error", message: "Taarifa za mwanachama hazikupatikana"};
  }
  
  var member = {};
  for (var j = 0; j < memberHeaders.length; j++) {
    member[memberHeaders[j]] = memberValues[memberRow][j];
  }
  _autoMigrateEncryption(membersSheet, memberHeaders, [memberValues[memberRow]], ["Full Name", "NIDA Number", "Email", "Phone", "Address"], memberRow + 1);
  _decryptMemberFields(member);
  
  var settingsSheet = ss.getSheetByName("Settings");
  var organizationName = "Kikundi";
  var isSavingsGroup = false;
  var isOrganizationAccount = true;
  if (settingsSheet) {
    var settings = getSettings(settingsSheet);
    organizationName = settings["Organization Name"] || "Kikundi";
    isOrganizationAccount = (settings["Account Type"] || "organization") === "organization";
    // Item 3: tumia Setting halisi "Account Type" (badala ya kukisia kwa uwepo wa
    // "Loans" sheet) - njia ya moja kwa moja na ya uhakika zaidi ya kutambua kama
    // Kikundi hiki ni cha "Akiba, Hisa na Mikopo"
    isSavingsGroup = settings["Account Type"] === "savings_group";
  }
  
  var result = {
    status: "success",
    member: member,
    organizationName: organizationName,
    isSavingsGroup: isSavingsGroup,
    isOrganization: isOrganizationAccount
  };
  
  // Item 3/4: Miamala/Michango ya Mwanachama mwenyewe pekee - "Mapato" (Income)
  // TU, "Matumizi" (Expense) YAMEONDOLEWA kabisa kwa makusudi (Item 4) - haya ni
  // taarifa za Kikundi kwa ujumla, siyo za mwanachama binafsi kuziona
  //
  // Item 4 (Utendaji/Kasi): Hesabu hii NA "Michango kwenye Mifuko" (chini) ZOTE
  // zinatumia "pass" MOJA TU juu ya "Transactions" - badala ya kuita
  // getMemberFundContribution mara 4 tofauti (kila mmoja akifungua Spreadsheet na
  // kusoma Sheet nzima ya "Transactions" upya - jambo lililokuwa likisababisha
  // mfumo kuwa mzito, hasa kwenye mtandao hafifu)
  var fundsContribution = { "Akiba": 0, "Hisa": 0, "Faini": 0, "Ada ya Uanachama": 0 };
  var splitConfiguredCache = {};
  ["Akiba", "Hisa", "Faini", "Ada ya Uanachama"].forEach(function(fn) {
    splitConfiguredCache[fn] = (fn === "Ada ya Uanachama") || _isCategorySplitConfigured(ss, fn);
  });
  
  var transactionsSheet = ss.getSheetByName("Transactions");
  if (transactionsSheet) {
    var txValues = transactionsSheet.getDataRange().getValues();
    var txHeaders = txValues.shift();
    var memberTransactions = [];
    var catIdx = txHeaders.indexOf("Category");
    var fundIdx = txHeaders.indexOf("Fund");
    var amountIdx = txHeaders.indexOf("Amount");
    
    for (var t = 0; t < txValues.length; t++) {
      if (txValues[t][txHeaders.indexOf("Member ID")] !== memberId) continue;
      var memberTxnType = txValues[t][txHeaders.indexOf("Transaction Type")];
      if (memberTxnType !== "Income" && !(isOrganizationAccount && memberTxnType === "Expense")) continue;
      
      var tx = {};
      for (var tj = 0; tj < txHeaders.length; tj++) {
        tx[txHeaders[tj]] = txValues[t][tj];
      }
      tx["Member Name"] = _decryptPII(tx["Member Name"]);
      memberTransactions.push(tx);
      
      // Item 6: changanya hesabu ya Mfuko kwenye "pass" hii hii
      var amountVal = parseFloat(txValues[t][amountIdx]) || 0;
      var categoryVal = txValues[t][catIdx];
      var fundCellVal = String(txValues[t][fundIdx] || "");
      
      if (memberTxnType !== "Income") continue;
      Object.keys(fundsContribution).forEach(function(fundName) {
        if (splitConfiguredCache[fundName]) {
          if (categoryVal === fundName) {
            fundsContribution[fundName] += amountVal;
          }
        } else {
          if (fundCellVal.indexOf(fundName) === -1) return;
          var portionAmount = amountVal;
          var escapedFundName = fundName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          var portionMatch = fundCellVal.match(new RegExp(escapedFundName + ':([0-9.]+)(%?)'));
          if (portionMatch) {
            var portionValue = parseFloat(portionMatch[1]) || 0;
            var isPercent = portionMatch[2] === '%';
            portionAmount = isPercent ? (amountVal * (portionValue / 100)) : portionValue;
          }
          fundsContribution[fundName] += portionAmount;
        }
      });
    }
    memberTransactions.reverse(); // mapya kwanza
    result.transactions = memberTransactions;
  }
  // Historia ya miamala iliyoongezwa na viongozi; mwanachama anaona rekodi zake pekee.
  result.leaderPortalHistory = [];
  var leaderHistorySheet = ss.getSheetByName("Leader_Portal_Transaction_History");
  if (leaderHistorySheet && leaderHistorySheet.getLastRow() > 1) {
    var leaderHistoryValues = leaderHistorySheet.getDataRange().getValues();
    var leaderHistoryHeaders = leaderHistoryValues.shift().map(function(v){ return String(v || "").trim(); });
    var historyMemberIdx = leaderHistoryHeaders.indexOf("Target Member ID");
    for (var hi = 0; hi < leaderHistoryValues.length; hi++) {
      if (historyMemberIdx < 0 || String(leaderHistoryValues[hi][historyMemberIdx] || "") !== String(memberId)) continue;
      var historyItem = {};
      for (var hj = 0; hj < leaderHistoryHeaders.length; hj++) historyItem[leaderHistoryHeaders[hj]] = leaderHistoryValues[hi][hj];
      result.leaderPortalHistory.push(historyItem);
    }
    result.leaderPortalHistory.sort(function(a,b){ return new Date(b.Timestamp || b["Transaction Date"] || 0).getTime() - new Date(a.Timestamp || a["Transaction Date"] || 0).getTime(); });
  }
  
  result.managerActivityHistory=[];
  var managerActivitySheet=ss.getSheetByName('Member_Transaction_Activity_History');
  if(managerActivitySheet&&managerActivitySheet.getLastRow()>1){
    var mav=managerActivitySheet.getDataRange().getValues(),mah=mav.shift().map(function(v){return String(v||'').trim();}),mmi=mah.indexOf('Member ID');
    for(var ma=0;ma<mav.length;ma++){if(mmi<0||String(mav[ma][mmi]||'')!==String(memberId))continue;var ao={};mah.forEach(function(h,j){ao[h]=mav[ma][j];});result.managerActivityHistory.push(ao);}
    result.managerActivityHistory.sort(function(a,b){return new Date(b.Timestamp||0)-new Date(a.Timestamp||0);});
  }

  // Organization Member Portal: viongozi hai pekee wanaona muhtasari wa jumla
  // na ruhusa ya kuwasilisha mchango mpya. Hii haisambazwi kwa akaunti binafsi
  // wala savings_group.
  if (isOrganizationAccount && !isSavingsGroup) {
    var leadershipCheck = checkUserLeadership({dbId: dbId, memberId: memberId});
    result.isLeader = !!(leadershipCheck && leadershipCheck.status === "success" && leadershipCheck.isLeader);
    result.leaderPosition = result.isLeader && leadershipCheck.leaderData
      ? String(leadershipCheck.leaderData.position || "").trim()
      : "";
    result.canAddTransaction = !!(result.isLeader && leadershipCheck.canAddTransaction);
    result.canGenerateReports = !!(result.isLeader && leadershipCheck.canGenerateReports);
    {
      var txSummaryResult = getTransactionSummary({dbId: dbId, period: "all"});
      var membersResult = listMembers({dbId: dbId});
      var allMembers = (membersResult && membersResult.status === "success") ? (membersResult.members || []) : [];
      var activeMembers = allMembers.filter(function(m) { return String(m.Status || "").toLowerCase() === "active"; }).length;
      result.leaderSummary = {
        totalIncome: txSummaryResult && txSummaryResult.status === "success" ? (txSummaryResult.summary.totalIncome || 0) : 0,
        totalExpense: txSummaryResult && txSummaryResult.status === "success" ? (txSummaryResult.summary.totalExpense || 0) : 0,
        netBalance: txSummaryResult && txSummaryResult.status === "success" ? (txSummaryResult.summary.netBalance || 0) : 0,
        totalMembers: allMembers.length,
        activeMembers: activeMembers,
        inactiveMembers: Math.max(0, allMembers.length - activeMembers),
        // Orodha ya wanachama inabaki kwa viongozi tu; muhtasari wa fedha ni wa kila mwanachama.
        members: result.isLeader ? allMembers.map(function(m) { return { memberId: m["Member ID"] || m["ID"] || m[memberHeaders[0]], fullName: m["Full Name"] || "", status: m.Status || "" }; }) : []
      };
    }
  } else {
    result.isLeader = false;
  }

  if (isSavingsGroup) {
    result.fundsContribution = fundsContribution;
    
    var loansResult = listLoans({dbId: dbId});
    if (loansResult.status === 'success') {
      result.loans = (loansResult.loans || []).filter(function(l) { return l['Member ID'] === memberId; });
      result.loans.reverse(); // Item 3: mapya kwanza
      result.penaltyPercent = loansResult.penaltyPercent || 0;
    }
    
    // Item 3: Maombi yake ya Mkopo (Pending/Approved/Rejected) - ili aone hali na
    // apakue Fomu iliyosainiwa mara ombi likiidhinishwa
    var requestsResult = listLoanRequests({dbId: dbId});
    if (requestsResult.status === 'success') {
      result.loanRequests = (requestsResult.requests || []).filter(function(r) { return r['Member ID'] === memberId; });
    }
  }
  
  return result;
}

// Item 6: Mwanachama anaweza KUONGEZA taarifa zisizopo (NIDA, Simu, Email) LAKINI
// HAWEZI kuhariri baada ya kuhifadhi - hakiki kila sehemu ni TUPU kabla ya kuruhusu
// Kiongozi wa Organization anaweza kuongeza mchango wake kupitia Member Portal.
// Endpoint hii ni append-only: haihariri wala kujumlisha rekodi iliyopo.
// ==================== UCHAGUZI WA VIONGOZI ====================
// Kura zinahifadhiwa server-side; ScriptLock hulinda unique-vote check + append.
function _electionHeaders_(sh, headers) {
  if (sh.getLastRow() === 0) sh.getRange(1,1,1,headers.length).setValues([headers]);
  var current=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){return String(x||'').trim();});
  headers.forEach(function(h){if(current.indexOf(h)<0){sh.getRange(1,sh.getLastColumn()+1).setValue(h);current.push(h);}});
  return current;
}
function _electionSheets_(ss) {
  var specs={Election_Metadata:['Election No','Status','Prepared By','Prepared At','Submitted At','Created By','Created At','Starts At','Ends At','Updated At','Finalized At','Rejected By','Rejected At','Rejection Reason','Submitted By','Election Link','Account ID'],Election_Candidates:['Election No','Position','Candidate Member ID','Candidate Name','Photo','Submitted By','Submitted At','Position ID'],Election_Votes:['Election No','Position','Candidate Member ID','Voted At','Request ID'],Election_Voter_Receipts:['Election No','Position','Voter Member ID','Voted At','Request ID'],Election_Results:['Election No','Position','Candidate Member ID','Candidate Name','Votes','Result','Finalized At','Candidate Photo','Position ID'],Election_Summary:['Election No','Election Year','Active Members','Voted Active Members','Not Voted Active Members','Finalized At'],Leader_History:['Leader ID','Member ID','Member Name','Email','Phone','Position','Started At','Ended At','End Reason','Election No','Can Add Transaction','Can Generate Reports','Archived At']};
  var out={}; Object.keys(specs).forEach(function(n){var sh=ss.getSheetByName(n)||ss.insertSheet(n);_electionHeaders_(sh,specs[n]);out[n]=sh;});return out;
}
// ==================== ORGANIZATION POSITIONS (OWNER-MANAGED) ====================
function _positionNormalizeName_(value){
  return String(value==null?'':value).normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase();
}
function _organizationPositionsSheet_(ss){
  var sh=ss.getSheetByName('Organization_Positions');
  if(!sh)sh=ss.insertSheet('Organization_Positions');
  _electionHeaders_(sh,['Position ID','Position Name','Normalized Name','Role Type','Status','Created At','Created By','Updated At','Updated By']);
  return sh;
}
function _organizationPositionRows_(ss,includeInactive){
  var sh=_organizationPositionsSheet_(ss),v=sh.getDataRange().getValues(),h=v[0].map(String),out=[];
  for(var i=1;i<v.length;i++){
    var o={};h.forEach(function(k,j){o[k]=v[i][j];});
    if(!o['Position ID']||!o['Position Name'])continue;
    if(!includeInactive&&String(o.Status||'Active')!=='Active')continue;
    out.push(o);
  }
  return out;
}
function _organizationPositionById_(ss,positionId,includeInactive){
  positionId=String(positionId||'').trim();if(!positionId)return null;
  var list=_organizationPositionRows_(ss,!!includeInactive);
  for(var i=0;i<list.length;i++)if(String(list[i]['Position ID'])===positionId)return list[i];
  return null;
}
function _organizationPositionByName_(ss,name,includeInactive){
  var key=_positionNormalizeName_(name);if(!key)return null;
  var list=_organizationPositionRows_(ss,!!includeInactive),found=null;
  for(var i=0;i<list.length;i++)if(String(list[i]['Normalized Name'])===key){if(found)return null;found=list[i];}
  return found;
}
function _positionRoleTypeFor_(ss,positionId,positionName){
  var p=positionId?_organizationPositionById_(ss,positionId,true):null;
  if(!p&&positionName)p=_organizationPositionByName_(ss,positionName,true);
  return p?String(p['Role Type']||'General'):'General';
}
// A member may hold several offices, but never two active offices of the same Role Type.
// Existing legacy rows are resolved by exact normalized title only; History is never read.
function _memberActiveRoleTypeConflict_(ss,memberId,targetPositionId,targetRoleType){
  // Role Type is for access/permissions, NOT a uniqueness bucket.
  // A member may hold multiple distinct positions, including several General positions.
  // Only the exact same active Position ID is a conflict.
  var sh=ss.getSheetByName('Leaders');if(!sh||sh.getLastRow()<2)return null;
  var v=sh.getDataRange().getValues(),h=v[0].map(String),mi=h.indexOf('Member ID'),si=h.indexOf('Status'),pi=h.indexOf('Position'),pid=h.indexOf('Position ID'),li=h.indexOf('Leader ID');
  for(var i=1;i<v.length;i++){
    if(String(v[i][mi]||'')!==String(memberId)||String(v[i][si]||'')!=='Active')continue;
    var existingId=pid>=0?String(v[i][pid]||''):'';
    if(!existingId&&pi>=0){var legacy=_organizationPositionByName_(ss,String(v[i][pi]||''),true);if(legacy)existingId=String(legacy['Position ID']);}
    if(existingId&&String(existingId)===String(targetPositionId))return {leaderId:li>=0?String(v[i][li]||''): '',position:pi>=0?String(v[i][pi]||''):'' ,roleType:_positionRoleTypeFor_(ss,existingId,pi>=0?String(v[i][pi]||''):'')};
  }
  return null;
}
// Returns every CURRENT active holder of an exact position. Role Type and Leader_History are intentionally ignored.
function _activeLeadersForPosition_(ss,targetPositionId,targetPositionName){
  var sh=ss.getSheetByName('Leaders');if(!sh||sh.getLastRow()<2)return [];
  var v=sh.getDataRange().getValues(),h=v[0].map(String),si=h.indexOf('Status'),pi=h.indexOf('Position'),pid=h.indexOf('Position ID'),mi=h.indexOf('Member ID'),li=h.indexOf('Leader ID'),out=[];
  var target=String(targetPositionId||'');
  if(!target&&targetPositionName){var targetRecord=_organizationPositionByName_(ss,targetPositionName,true);if(targetRecord)target=String(targetRecord['Position ID']||'');}
  for(var i=1;i<v.length;i++){
    if(String(v[i][si]||'')!=='Active')continue;
    var existing=pid>=0?String(v[i][pid]||''):'';
    if(!existing&&pi>=0){var legacy=_organizationPositionByName_(ss,String(v[i][pi]||''),true);if(legacy)existing=String(legacy['Position ID']||'');}
    if(target&&existing===target)out.push({leaderId:li>=0?String(v[i][li]||''):'',memberId:mi>=0?String(v[i][mi]||''):'',position:pi>=0?String(v[i][pi]||''):'',row:i+1});
  }
  return out;
}
function _assertPositionManagerOwner_(dbId,email,password){
  email=String(email||'').trim();if(!dbId||!email||!password)return {ok:false,message:'Thibitisha barua pepe na nenosiri la Mmiliki'};
  try{var user=findUser(email,getUsersSheet());if(!user||String(user.dbId)!==String(dbId)||['organization','savings_group'].indexOf(String(user.accountType||'organization'))<0)return {ok:false,message:'Akaunti ya Mmiliki haijathibitishwa'};var check=_verifyPassword(password,user.password);if(!check.valid)return {ok:false,message:'Nenosiri la Mmiliki si sahihi'};if(check.upgradedHash){var rows=getUsersSheet().getDataRange().getValues();for(var i=1;i<rows.length;i++)if(_decryptPII(rows[i][0])===email){getUsersSheet().getRange(i+1,2).setValue(check.upgradedHash);break;}}return {ok:true,email:email};}catch(e){return {ok:false,message:'Imeshindwa kuthibitisha Mmiliki: '+e.message};}
}
function getOrganizationPositions(data){
  var dbId=String(data.dbId||'');if(!dbId)return {status:'error',message:'Akaunti haijathibitishwa'};
  var ownerEmail=String(data.ownerEmail||'').trim(),ownerUser=ownerEmail?findUser(ownerEmail,getUsersSheet()):null;
  if(!ownerUser||String(ownerUser.dbId)!==dbId||['organization','savings_group'].indexOf(String(ownerUser.accountType||'organization'))<0)return {status:'error',message:'Orodha ya vyeo inapatikana kwa Mmiliki wa akaunti hii pekee'};
  var ss=SpreadsheetApp.openById(dbId),list=_organizationPositionRows_(ss,true);
  return {status:'success',positions:list};
}
function saveOrganizationPosition(data){
  var dbId=String(data.dbId||''),auth=_assertPositionManagerOwner_(dbId,data.ownerEmail,data.ownerPassword);
  if(!auth.ok)return {status:'error',message:auth.message};
  var action=String(data.mode||'create').toLowerCase(),name=String(data.positionName||'').trim(),roleType=String(data.roleType||'General');
  if(!['create','update','deactivate','activate'].includes(action))return {status:'error',message:'Kitendo cha cheo si sahihi'};
  var allowedRoles=['General','Secretary','Chair'];if(allowedRoles.indexOf(roleType)<0)return {status:'error',message:'Aina ya cheo si sahihi'};
  if(action==='create'&&(!name||name.length>80))return {status:'error',message:'Jina la cheo linahitajika na lisizidi herufi 80'};
  var lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    var ss=SpreadsheetApp.openById(dbId),sh=_organizationPositionsSheet_(ss),h=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String),v=sh.getDataRange().getValues(),id=String(data.positionId||'').trim(),row=-1;
    for(var i=1;i<v.length;i++)if(String(v[i][h.indexOf('Position ID')])===id&&id){row=i+1;break;}
    if(action==='create'){
      var norm=_positionNormalizeName_(name);if(!norm)return {status:'error',message:'Jina la cheo si sahihi'};
      for(var j=1;j<v.length;j++){if(_positionNormalizeName_(v[j][h.indexOf('Position Name')])===norm)return {status:'error',message:'Cheo hiki tayari kipo. Mfumo haukubali majina yanayojirudia.'};if(roleType!=='General'&&String(v[j][h.indexOf('Role Type')])===roleType&&String(v[j][h.indexOf('Status')])==='Active')return {status:'error',message:'Tayari kuna cheo hai cha aina hii. Kwa nafasi nyingine tumia Cheo cha kawaida.'};}
      var pid='POS_'+Utilities.getUuid().replace(/-/g,'').substring(0,20).toUpperCase(),r=new Array(h.length).fill('');
      function put(k,x){var ix=h.indexOf(k);if(ix>=0)r[ix]=x;}
      put('Position ID',pid);put('Position Name',name);put('Normalized Name',norm);put('Role Type',roleType);put('Status','Active');put('Created At',new Date());put('Created By',auth.email);put('Updated At',new Date());put('Updated By',auth.email);sh.appendRow(r);SpreadsheetApp.flush();
      return {status:'success',message:'Cheo kimeongezwa kikamilifu',positionId:pid};
    }
    if(row<0)return {status:'error',message:'Cheo hakikupatikana'};
    var old=v[row-1],oldName=String(old[h.indexOf('Position Name')]||'');
    if(action==='update'){
      var normalized=_positionNormalizeName_(name);if(!normalized)return {status:'error',message:'Jina la cheo linahitajika'};
      for(var k=1;k<v.length;k++){if(k!==row-1&&_positionNormalizeName_(v[k][h.indexOf('Position Name')])===normalized)return {status:'error',message:'Jina hili tayari limetumika kwenye cheo kingine'};if(k!==row-1&&roleType!=='General'&&String(v[k][h.indexOf('Role Type')])===roleType&&String(v[k][h.indexOf('Status')])==='Active')return {status:'error',message:'Tayari kuna cheo hai cha aina hii. Zima au badilisha cheo kingine kwanza.'};}
      // Freeze title/role edits while a draft, submitted, scheduled, open or ended election references this position.
      var electionSheets=_electionSheets_(ss),metaValues=electionSheets.Election_Metadata.getDataRange().getValues(),metaHeaders=metaValues[0].map(String),mNo=metaHeaders.indexOf('Election No'),mStatus=metaHeaders.indexOf('Status'),candidateValues=electionSheets.Election_Candidates.getDataRange().getValues(),candidateHeaders=candidateValues[0].map(String),candidateNo=candidateHeaders.indexOf('Election No'),candidatePosition=candidateHeaders.indexOf('Position ID'),activeElectionNos={};
      for(var me=1;me<metaValues.length;me++)if(['Draft','Submitted','Scheduled','Open','Ended'].indexOf(String(metaValues[me][mStatus]))>=0)activeElectionNos[String(metaValues[me][mNo])]=true;
      for(var ce=1;ce<candidateValues.length;ce++)if(String(candidateValues[ce][candidatePosition])===id&&activeElectionNos[String(candidateValues[ce][candidateNo])])return {status:'error',message:'Jina au aina ya cheo haliwezi kubadilishwa wakati kinatumika kwenye uchaguzi unaoendelea au rasimu.'};
      var leaders=ss.getSheetByName('Leaders');if(leaders&&leaders.getLastRow()>1){var lh=leaders.getDataRange().getValues(),hh=lh[0].map(String),pi=hh.indexOf('Position ID'),si=hh.indexOf('Status'),pname=hh.indexOf('Position');for(var z=1;z<lh.length;z++)if(pi>=0&&String(lh[z][pi])===id&&String(lh[z][si]||'')==='Active'&&String(old[h.indexOf('Role Type')])!==roleType)return {status:'error',message:'Aina ya cheo haiwezi kubadilishwa wakati kina kiongozi hai. Badilisha baada ya kipindi cha uongozi kuisha.'};}
      sh.getRange(row,h.indexOf('Position Name')+1).setValue(name);sh.getRange(row,h.indexOf('Normalized Name')+1).setValue(normalized);sh.getRange(row,h.indexOf('Role Type')+1).setValue(roleType);sh.getRange(row,h.indexOf('Updated At')+1).setValue(new Date());sh.getRange(row,h.indexOf('Updated By')+1).setValue(auth.email);
      // Keep the current-leader display synchronized by Position ID; historical snapshots remain unchanged.
      if(leaders&&leaders.getLastRow()>1){var posIdCol=hh.indexOf('Position ID'),posNameCol=hh.indexOf('Position');if(posIdCol>=0&&posNameCol>=0)for(var zz=1;zz<lh.length;zz++)if(String(lh[zz][posIdCol])===id&&String(lh[zz][hh.indexOf('Status')]||'')==='Active')leaders.getRange(zz+1,posNameCol+1).setValue(name);} 
      
      SpreadsheetApp.flush();return {status:'success',message:'Jina la cheo limesasishwa. Utambulisho wake umehifadhiwa.',positionId:id,previousName:oldName};
    }
    var nextStatus=action==='deactivate'?'Inactive':'Active';
    if(nextStatus==='Inactive'){
      var live=_electionSheets_(ss).Election_Metadata.getDataRange().getValues(),mh=live[0].map(String),statusCol=mh.indexOf('Status'),noCol=mh.indexOf('Election No');
      var candidate=_electionSheets_(ss).Election_Candidates.getDataRange().getValues(),ch=candidate[0].map(String),cno=ch.indexOf('Election No'),cpos=ch.indexOf('Position ID');
      var liveNos={};for(var q=1;q<live.length;q++)if(['Draft','Submitted','Scheduled','Open','Ended'].indexOf(String(live[q][statusCol]))>=0)liveNos[String(live[q][noCol])]=true;
      for(var x=1;x<candidate.length;x++)if(String(candidate[x][cpos])===id&&liveNos[String(candidate[x][cno])])return {status:'error',message:'Cheo hiki kinatumika kwenye uchaguzi ambao bado haujakamilika. Kamilisha uchaguzi kwanza.'};
      var leaders2=ss.getSheetByName('Leaders');if(leaders2&&leaders2.getLastRow()>1){var l2=leaders2.getDataRange().getValues(),l2h=l2[0].map(String),lpi=l2h.indexOf('Position ID'),lsi=l2h.indexOf('Status');for(var y=1;y<l2.length;y++)if(lpi>=0&&String(l2[y][lpi])===id&&String(l2[y][lsi])==='Active')return {status:'error',message:'Cheo hiki bado kina kiongozi hai. Hamisha uongozi wake kwa utaratibu rasmi kwanza.'};}
    }
    sh.getRange(row,h.indexOf('Status')+1).setValue(nextStatus);sh.getRange(row,h.indexOf('Updated At')+1).setValue(new Date());sh.getRange(row,h.indexOf('Updated By')+1).setValue(auth.email);SpreadsheetApp.flush();
    return {status:'success',message:nextStatus==='Active'?'Cheo kimewashwa tena':'Cheo kimesimamishwa bila kufuta historia yake',positionId:id};
  }finally{lock.releaseLock();}
}

function _migrateActiveLeaderPositionIds_(ss){
  var leaders=ss.getSheetByName('Leaders');if(!leaders||leaders.getLastRow()<2)return;
  var h=_ensureLeaderPermissionColumns_(leaders);if(h.indexOf('Position ID')<0){leaders.getRange(1,leaders.getLastColumn()+1).setValue('Position ID');h.push('Position ID');}
  var pids=_organizationPositionRows_(ss,true),byName={};pids.forEach(function(p){var key=String(p['Normalized Name']||_positionNormalizeName_(p['Position Name']));if(!byName[key])byName[key]=[];byName[key].push(p);});
  var v=leaders.getDataRange().getValues(),ix=h.indexOf('Position ID'),nameIx=h.indexOf('Position'),statusIx=h.indexOf('Status');
  for(var i=1;i<v.length;i++){
    if(String(v[i][statusIx]||'')!=='Active'||String(v[i][ix]||''))continue;
    var matches=byName[_positionNormalizeName_(v[i][nameIx])];
    if(matches&&matches.length===1)leaders.getRange(i+1,ix+1).setValue(matches[0]['Position ID']);
  }
}

function _electionRole_(dbId, memberId) {
  var ss=SpreadsheetApp.openById(dbId);_migrateActiveLeaderPositionIds_(ss);var sh=ss.getSheetByName('Leaders');
  if(!sh||sh.getLastRow()<2)return {ok:false,secretary:false,chair:false};
  var v=sh.getDataRange().getValues(),h=v[0].map(function(x){return String(x||'').trim();}),mi=h.indexOf('Member ID'),pi=h.indexOf('Position'),si=h.indexOf('Status'),pidIx=h.indexOf('Position ID');
  var secretary=false,chair=false,positions=[],ids=[];
  for(var i=1;i<v.length;i++){
    if(String(v[i][mi>=0?mi:1]||'')!==String(memberId))continue;
    var st=String(v[i][si>=0?si:8]||'Active').trim().toLowerCase();if(!/^(active|hai|approved|approved member|active member|mwanachama hai)$/.test(st))continue;
    var p=String(v[i][pi>=0?pi:5]||'').trim();if(!p)continue;positions.push(p);
    var position=null;if(pidIx>=0&&v[i][pidIx])position=_organizationPositionById_(ss,String(v[i][pidIx]),true);
    if(position){if(String(position.Status)==='Active'){if(position['Role Type']==='Secretary')secretary=true;if(position['Role Type']==='Chair')chair=true;}}
    else {
      // Backward compatibility for legacy leaders without Position ID. New leaders never use name guessing.
      if(/katibu|secretary|sekretar|scribe|mwandishi/i.test(p))secretary=true;
      if(/mwenyekiti|m\/kiti|chairman|chairwoman|chairperson|\bchair\b|president|rais|spika/i.test(p))chair=true;
    }
    if(pidIx>=0&&v[i][pidIx])ids.push(String(v[i][pidIx]));
  }
  return {ok:secretary||chair,position:positions.join(' / ').toLowerCase(),positions:positions,positionIds:ids,secretary:secretary,chair:chair};
}
function _electionIsActiveStatus_(value){var s=String(value==null?'Active':value).trim().toLowerCase();return !s||/^(active|hai|approved|approved member|active member|mwanachama hai)$/.test(s);}

function _electionMember_(ss, memberId) {
  var sh=ss.getSheetByName('Members'); if(!sh||sh.getLastRow()<2)return null;
  var v=sh.getDataRange().getValues(),h=v[0].map(function(x){return String(x||'').trim();});
  var id=h.indexOf('Member ID'),name=h.indexOf('Full Name'),email=h.indexOf('Email'),status=h.indexOf('Status'),photo=h.indexOf('Profile Picture');
  for(var i=1;i<v.length;i++) if(String(v[i][id>=0?id:0]||'')===String(memberId)){
    var st=status>=0?v[i][status]:'Active';
    if(!_electionIsActiveStatus_(st))return null;
    return {id:String(v[i][id>=0?id:0]),name:String(_decryptPII(v[i][name>=0?name:1])||''),email:email>=0?String(_decryptPII(v[i][email])||''):'',photo:photo>=0?String(v[i][photo]||''):''};
  } return null;
}
// Canonical election number: accept legacy /1/election and current /01/election,
// but store and publish one stable representation (01). This also handles
// Google Sheets cells that were auto-coerced from text '01' to numeric 1.
function _electionNormalizeNo_(value){var raw=String(value==null?'':value).trim();if(!/^\d{1,8}$/.test(raw))return '';var n=String(Number(raw));if(!/^\d+$/.test(n)||Number(n)<1)return '';return n.padStart(2,'0');}
function _electionSameNo_(a,b){var x=_electionNormalizeNo_(a),y=_electionNormalizeNo_(b);return !!x&&x===y;}
// Central Election Registry: data zote za utambulisho/viungo huhifadhiwa kwenye
// FINANCIAL_SYSTEM_USERS spreadsheet. Script Properties hutumika kwa migration
// ya legacy pekee; si chanzo cha sasa cha Token au Registry.
function _electionCentralSpreadsheet_(){var cache=CacheService.getScriptCache(),id=cache.get('FINANCIAL_ELECTION_CENTRAL_SSID');if(!id){id=getUsersSheet().getParent().getId();cache.put('FINANCIAL_ELECTION_CENTRAL_SSID',id,21600);}return SpreadsheetApp.openById(id);}
function _electionCentralSheets_(){
  var ss=_electionCentralSpreadsheet_();
  var specs={
    Election_Accounts:['Account ID','Account Token','Public Token','Account Status','Created At','Updated At'],
    Election_Registry:['Election ID','Account ID','Election No','Election Token','Public Token','Election Year','Election Link','Status','Starts At','Ends At','Created At','Updated At','Finalized At'],
    Election_System_Log:['Log ID','Account ID','Election No','Action','Actor Member ID','Details','Created At']
  };
  var out={};Object.keys(specs).forEach(function(n){var sh=ss.getSheetByName(n)||ss.insertSheet(n);_electionHeaders_(sh,specs[n]);out[n]=sh;});
  return out;
}
function _electionCentralRows_(sh){var v=sh.getDataRange().getValues();return {values:v,headers:v.length?v[0].map(function(x){return String(x||'').trim();}):[]};}
function _electionCell_(row,headers,name){var i=headers.indexOf(name);return i<0?'':row[i];}
function _electionCentralLog_(dbId,no,action,actor,details){try{var sh=_electionCentralSheets_().Election_System_Log;sh.appendRow(['ELG'+Utilities.getUuid().replace(/-/g,''),String(dbId||''),_electionNormalizeNo_(no),String(action||''),String(actor||''),String(details||'').substring(0,1500),new Date()]);}catch(ignore){}}
function _electionAccountRow_(dbId){
  var sh=_electionCentralSheets_().Election_Accounts,d=_electionCentralRows_(sh),ix=d.headers.indexOf('Account ID');
  for(var i=1;i<d.values.length;i++)if(String(d.values[i][ix]||'')===String(dbId))return {row:i+1,values:d.values[i],headers:d.headers};return null;
}
// Legacy Script Properties key helpers retained only for one-time migration.
// Current Token and Registry records are stored in the central Google Sheets database.
function _electionTokenByDbKey_(dbId){return 'FINANCIAL_ELECTION_TOKEN_BY_DB_'+String(dbId||'').trim();}
function _electionTokenOwnerKey_(token){return 'FINANCIAL_ELECTION_TOKEN_OWNER_'+String(token||'').trim().toLowerCase();}
function _electionRegistryKey_(no){var canonical=_electionNormalizeNo_(no);return 'FINANCIAL_ELECTION_'+(canonical||String(no||'').trim());}
function _electionCreateAccountToken_(dbId){
  dbId=String(dbId||'').trim();if(!dbId)throw new Error('Akaunti haijatambulika.');
  var sh=_electionCentralSheets_().Election_Accounts,found=_electionAccountRow_(dbId),now=new Date();
  if(found){var token=String(_electionCell_(found.values,found.headers,'Account Token')||'').trim().toLowerCase();if(/^[a-f0-9]{64}$/.test(token))return token;}
  // Reuse the old token during one-time migration, if it is still owned by this DB.
  var props=PropertiesService.getScriptProperties(),legacyKey=_electionTokenByDbKey_(dbId),legacy=String(props.getProperty(legacyKey)||'').trim().toLowerCase();
  if(legacy&&(!props.getProperty(_electionTokenOwnerKey_(legacy))||String(props.getProperty(_electionTokenOwnerKey_(legacy)))===dbId)){
    var used=false,d=_electionCentralRows_(sh),ti=d.headers.indexOf('Account Token');for(var j=1;j<d.values.length;j++)if(String(d.values[j][ti]||'').toLowerCase()===legacy&&String(d.values[j][d.headers.indexOf('Account ID')]||'')!==dbId)used=true;if(used)legacy='';
  }else legacy='';
  var token=legacy;
  for(var a=0;!token&&a<10;a++){var candidate=(Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,'').toLowerCase(),exists=false,d2=_electionCentralRows_(sh),tix=d2.headers.indexOf('Account Token');for(var k=1;k<d2.values.length;k++)if(String(d2.values[k][tix]||'').toLowerCase()===candidate){exists=true;break;}if(!exists)token=candidate;}
  if(!token)throw new Error('Imeshindikana kutengeneza Token ya kipekee.');
  var h=_electionCentralRows_(sh).headers,row=new Array(h.length).fill('');function put(n,v){var i=h.indexOf(n);if(i>=0)row[i]=v;}put('Account ID',dbId);put('Account Token',token);put('Account Status','Active');put('Created At',found?_electionCell_(found.values,found.headers,'Created At')||now:now);put('Updated At',now);
  if(found)sh.getRange(found.row,1,1,h.length).setValues([row]);else sh.appendRow(row);return token;
}
function _electionPublicToken_(dbId,fullToken){
  var sh=_electionCentralSheets_().Election_Accounts,found=_electionAccountRow_(dbId),d=_electionCentralRows_(sh),pi=d.headers.indexOf('Public Token'),ai=d.headers.indexOf('Account ID');
  if(found){var saved=String(_electionCell_(found.values,found.headers,'Public Token')||'').toLowerCase();if(/^[a-f0-9]{16}$/.test(saved))return saved;}
  var short='';for(var a=0;a<20&&!short;a++){var candidate=String(Utilities.getUuid()).replace(/-/g,'').substring(0,16).toLowerCase(),used=false;for(var i=1;i<d.values.length;i++)if(String(d.values[i][pi]||'').toLowerCase()===candidate&&String(d.values[i][ai]||'')!==String(dbId)){used=true;break;}if(!used)short=candidate;}
  if(!short)throw new Error('Imeshindikana kutengeneza kiungo kifupi cha kipekee.');
  if(found){var row=found.values.slice();row[pi]=short;var ti=found.headers.indexOf('Updated At');if(ti>=0)row[ti]=new Date();sh.getRange(found.row,1,1,row.length).setValues([row]);}
  else {var row2=new Array(d.headers.length).fill('');row2[d.headers.indexOf('Account ID')]=dbId;row2[d.headers.indexOf('Account Token')]=fullToken;row2[pi]=short;row2[d.headers.indexOf('Account Status')]='Active';row2[d.headers.indexOf('Created At')]=new Date();row2[d.headers.indexOf('Updated At')]=new Date();sh.appendRow(row2);}
  return short;
}
function _electionResolveAccountToken_(token){
  token=String(token||'').trim().toLowerCase();if(!/^(?:[a-f0-9]{64}|[a-f0-9]{16})$/.test(token))return null;
  var cache=CacheService.getScriptCache(),ck='ELECT_ACCT_'+token,cached=cache.get(ck);if(cached){try{return JSON.parse(cached);}catch(ignore){}}
  var sh=_electionCentralSheets_().Election_Accounts,d=_electionCentralRows_(sh),ti=d.headers.indexOf('Account Token'),pi=d.headers.indexOf('Public Token'),ai=d.headers.indexOf('Account ID'),si=d.headers.indexOf('Account Status');
  for(var i=1;i<d.values.length;i++){var full=String(d.values[i][ti]||'').toLowerCase(),short=String(d.values[i][pi]||'').toLowerCase();if((full===token||short===token)&&String(d.values[i][si]||'Active')!=='Disabled'){var result={token:full,publicToken:short,dbId:String(d.values[i][ai]||'')};cache.put(ck,JSON.stringify(result),300);return result;}}return null;
}
function _electionTokenRegistryKey_(token,no){return String(token||'').toLowerCase()+'_'+_electionNormalizeNo_(no);}
function _electionFindByToken_(token,no,year){
  var account=_electionResolveAccountToken_(token),canonical=_electionNormalizeNo_(no);if(!account||!canonical)return null;
  var sh=_electionCentralSheets_().Election_Registry,d=_electionCentralRows_(sh),ni=d.headers.indexOf('Election No'),ai=d.headers.indexOf('Account ID'),ti=d.headers.indexOf('Election Token'),pi=d.headers.indexOf('Public Token'),yi=d.headers.indexOf('Election Year');
  for(var i=1;i<d.values.length;i++)if(String(d.values[i][ai]||'')===account.dbId&&_electionSameNo_(d.values[i][ni],canonical)){
    var savedYear=yi>=0?String(d.values[i][yi]||''):'';if(year&&savedYear&&String(year)!==savedYear)return null;
    if(String(d.values[i][ti]||'').toLowerCase()!==account.token)return null;
    var o={};d.headers.forEach(function(h,j){o[h]=d.values[i][j];});o.dbId=account.dbId;o.accountId=account.dbId;o.electionNo=canonical;o.token=account.token;o.publicToken=account.publicToken;o.electionYear=savedYear||String(year||'');return o;
  }return null;
}
function _electionFind_(no){
  var canonical=_electionNormalizeNo_(no);if(!canonical)return null;var sh=_electionCentralSheets_().Election_Registry,d=_electionCentralRows_(sh),ni=d.headers.indexOf('Election No'),matches=[];
  for(var i=1;i<d.values.length;i++)if(_electionSameNo_(d.values[i][ni],canonical)){var o={};d.headers.forEach(function(h,j){o[h]=d.values[i][j];});o.dbId=String(o['Account ID']||'');o.accountId=o.dbId;o.electionNo=canonical;o.token=String(o['Election Token']||'');matches.push(o);}
  if(matches.length===1)return matches[0];if(matches.length>1)return null;
  var props=PropertiesService.getScriptProperties(),keys=[_electionRegistryKey_(canonical),'FINANCIAL_ELECTION_'+String(no||'').trim()];for(var k=0;k<keys.length;k++){var raw=props.getProperty(keys[k]);if(!raw)continue;try{var reg=JSON.parse(raw);if(reg&&reg.dbId&&_electionSameNo_(reg.electionNo||no,canonical)){reg.electionNo=canonical;reg.accountId=String(reg.accountId||reg.dbId);return reg;}}catch(e){}}return null;
}
function _electionSaveRegistry_(no,dbId,token,year){
  var canonical=_electionNormalizeNo_(no);if(!canonical)throw new Error('Namba ya uchaguzi si sahihi.');
  token=String(token||_electionCreateAccountToken_(dbId)).trim().toLowerCase();var account=_electionResolveAccountToken_(token);if(!account||account.dbId!==String(dbId))throw new Error('Token hii haimiliki akaunti inayounda uchaguzi.');
  year=String(year||Utilities.formatDate(new Date(),'Africa/Dar_es_Salaam','yyyy'));if(!/^20\d{2}$/.test(year))throw new Error('Mwaka wa uchaguzi si sahihi.');
  var publicToken=_electionPublicToken_(dbId,account.token),central=_electionCentralSheets_(),sh=central.Election_Registry,d=_electionCentralRows_(sh),ai=d.headers.indexOf('Account ID'),ni=d.headers.indexOf('Election No'),ti=d.headers.indexOf('Election Token'),match=null;
  for(var i=1;i<d.values.length;i++)if(String(d.values[i][ai]||'')===String(dbId)&&_electionSameNo_(d.values[i][ni],canonical)){match={row:i+1,values:d.values[i]};break;}
  var link='https://financial.siwitisoftware.com/'+publicToken+'/'+canonical+'/'+year+'/election',now=new Date(),row=new Array(d.headers.length).fill('');function put(n,v){var x=d.headers.indexOf(n);if(x>=0)row[x]=v;}
  put('Election ID',String(dbId)+'_'+canonical);put('Account ID',dbId);put('Election No',canonical);put('Election Token',account.token);put('Public Token',publicToken);put('Election Year',year);put('Election Link',link);put('Status',match?_electionCell_(match.values,d.headers,'Status')||'Scheduled':'Scheduled');put('Starts At',match?_electionCell_(match.values,d.headers,'Starts At'):'');put('Ends At',match?_electionCell_(match.values,d.headers,'Ends At'):'');put('Created At',match?_electionCell_(match.values,d.headers,'Created At')||now:now);put('Updated At',now);put('Finalized At',match?_electionCell_(match.values,d.headers,'Finalized At'):'');
  if(match)sh.getRange(match.row,1,1,row.length).setValues([row]);else sh.appendRow(row);return link;
}
function _electionNo_(dbId){
  var noMax=0;if(dbId){var ss=SpreadsheetApp.openById(dbId),sh=ss.getSheetByName('Election_Metadata');if(sh&&sh.getLastRow()>1){var v=sh.getDataRange().getValues(),h=v[0].map(String),ix=h.indexOf('Election No');for(var i=1;i<v.length;i++){var n=_electionNormalizeNo_(v[i][ix]);if(n)noMax=Math.max(noMax,Number(n));}}}
  var next=noMax+1;return _electionNormalizeNo_(next);
}
function _electionCentralUpdateStatus_(dbId,no,status,start,end,finalized){var sh=_electionCentralSheets_().Election_Registry,d=_electionCentralRows_(sh),ai=d.headers.indexOf('Account ID'),ni=d.headers.indexOf('Election No');for(var i=1;i<d.values.length;i++)if(String(d.values[i][ai]||'')===String(dbId)&&_electionSameNo_(d.values[i][ni],no)){var row=d.values[i].slice();function set(n,v){var x=d.headers.indexOf(n);if(x>=0&&v!==undefined)row[x]=v;}set('Status',status);set('Starts At',start);set('Ends At',end);set('Finalized At',finalized);set('Updated At',new Date());sh.getRange(i+1,1,1,row.length).setValues([row]);return true;}return false;}
function _electionRow_(sh,no){var canonical=_electionNormalizeNo_(no);if(!canonical)return null;var v=sh.getDataRange().getValues(),h=v[0].map(String),ni=h.indexOf('Election No');if(ni<0)return null;for(var i=1;i<v.length;i++)if(_electionSameNo_(v[i][ni],canonical))return {row:i+1,values:v[i],headers:h};return null;}
function _electionStatus_(meta){var now=Date.now(),start=new Date(meta['Starts At']).getTime(),end=new Date(meta['Ends At']).getTime();if(meta.Status==='Finalized')return 'Finalized';if(isFinite(end)&&now>=end)return 'Ended';if(isFinite(start)&&now<start)return 'Scheduled';if(isFinite(start)&&isFinite(end)&&now>=start&&now<end)return 'Open';return meta.Status||'Draft';}
function _electionMetaObject_(row){var o={};row.headers.forEach(function(h,i){o[h]=row.values[i];});return o;}

function _electionMigrateExistingLinks_(dbId,ss,s){
  var sh=s.Election_Metadata,values=sh.getDataRange().getValues();if(values.length<2)return;
  var headers=values[0].map(String),noIx=headers.indexOf('Election No'),linkIx=headers.indexOf('Election Link'),accountIx=headers.indexOf('Account ID');
  if(noIx<0||linkIx<0)return;
  var rows=[];
  for(var i=1;i<values.length;i++){
    var link=String(values[i][linkIx]||'').trim(),no=_electionNormalizeNo_(values[i][noIx]);
    if(no&&link&&(!accountIx||accountIx<0||!values[i][accountIx]||String(values[i][accountIx])===String(dbId)))rows.push({row:i+1,no:no,link:link});
  }
  if(!rows.length)return;
  var token=_electionCreateAccountToken_(dbId);
  rows.forEach(function(item){
    var startIx=headers.indexOf('Starts At'),yearValue=startIx>=0&&values[item.row-1][startIx]?Utilities.formatDate(new Date(values[item.row-1][startIx]),'Africa/Dar_es_Salaam','yyyy'):Utilities.formatDate(new Date(),'Africa/Dar_es_Salaam','yyyy');
    var newLink=_electionSaveRegistry_(item.no,dbId,token,yearValue);
    var sourceRow=values[item.row-1],statusIx=headers.indexOf('Status'),startIx=headers.indexOf('Starts At'),endIx=headers.indexOf('Ends At'),finalIx=headers.indexOf('Finalized At');
    _electionCentralUpdateStatus_(dbId,item.no,statusIx>=0?String(sourceRow[statusIx]||'Scheduled'):'Scheduled',startIx>=0?sourceRow[startIx]:'',endIx>=0?sourceRow[endIx]:'',finalIx>=0?sourceRow[finalIx]:'');
    if(item.link!==newLink)sh.getRange(item.row,linkIx+1).setValue(newLink);
    if(accountIx>=0&&!values[item.row-1][accountIx])sh.getRange(item.row,accountIx+1).setValue(dbId);
    // Remove per-account legacy token properties only after central mapping is written.
    try{var props=PropertiesService.getScriptProperties();props.deleteProperty(_electionTokenByDbKey_(dbId));props.deleteProperty(_electionTokenOwnerKey_(token));props.deleteProperty(_electionTokenRegistryKey_(token,item.no));}catch(ignore){}
  });
  try{var props=PropertiesService.getScriptProperties(),all=props.getProperties();Object.keys(all).forEach(function(k){if(k.indexOf('FINANCIAL_ELECTION_')!==0||k.indexOf('FINANCIAL_ELECTION_TOKEN_')===0||k.indexOf('FINANCIAL_ELECTION_ACCOUNT_TOKEN_')===0)return;try{var obj=JSON.parse(all[k]);if(obj&&String(obj.dbId||obj.accountId||'')===String(dbId))props.deleteProperty(k);}catch(ignore){}});}catch(cleanupError){}
  SpreadsheetApp.flush();
}

function _electionManagerData_(data){
  var dbId=String(data.dbId||''),memberId=String(data.memberId||'');
  if(!dbId||!memberId)return {status:'error',message:'Taarifa za akaunti hazijakamilika'};
  var role=_electionRole_(dbId,memberId);
  if(!role.ok)return {status:'error',message:'Huduma hii inapatikana kwa viongozi husika pekee'};
  var ss=SpreadsheetApp.openById(dbId),s=_electionSheets_(ss);
  _electionMigrateExistingLinks_(dbId,ss,s);

  // Finalize only elections whose end time has passed.
  var mv=s.Election_Metadata.getDataRange().getValues(),mh=mv[0].map(String);
  for(var fi=1;fi<mv.length;fi++){
    var fm={};mh.forEach(function(h,j){fm[h]=mv[fi][j];});
    if(fm['Account ID']&&String(fm['Account ID'])!==dbId)continue;
    if(!fm['Account ID']){var ac=mh.indexOf('Account ID');if(ac>=0)s.Election_Metadata.getRange(fi+1,ac+1).setValue(dbId);fm['Account ID']=dbId;}
    if(_electionStatus_(fm)==='Ended'&&String(fm.Status)!=='Finalized')_electionFinalize_(dbId,String(fm['Election No']));
  }

  mv=s.Election_Metadata.getDataRange().getValues();mh=mv[0].map(String);
  var cv=s.Election_Candidates.getDataRange().getValues(),ch=cv[0].map(String),candidateMap={};
  var cNo=ch.indexOf('Election No');
  for(var c=1;c<cv.length;c++){
    var electionKey=_electionNormalizeNo_(cv[c][cNo])||String(cv[c][cNo]);
    if(!candidateMap[electionKey])candidateMap[electionKey]=[];
    var candidate={};ch.forEach(function(h,j){candidate[h]=cv[c][j];});
    candidateMap[electionKey].push(candidate);
  }
  var out=[];
  for(var i=1;i<mv.length;i++){
    var o={};mh.forEach(function(h,j){o[h]=mv[i][j];});if(mh.indexOf('Election No')>=0)o['Election No']=_electionNormalizeNo_(o['Election No'])||String(o['Election No']);
    if(o['Account ID'] && String(o['Account ID'])!==dbId)continue;
    if(!o['Account ID']){var accountCol=mh.indexOf('Account ID');if(accountCol>=0)s.Election_Metadata.getRange(i+1,accountCol+1).setValue(dbId);o['Account ID']=dbId;}
    // Preserve the exact stored Election Link. Never rewrite tokenized links to a legacy numeric URL.
    o.Status=_electionStatus_(o);o.Candidates=candidateMap[String(o['Election No'])]||[];
    out.push(o);
  }

  // Read Members once. The previous implementation re-read the whole Members
  // sheet once for every member, which could exceed the portal's request timeout.
  var memberChoices=[];
  if(role.secretary){
    var membersSh=ss.getSheetByName('Members');
    if(membersSh&&membersSh.getLastRow()>1){
      var mvals=membersSh.getDataRange().getValues(),mheaders=mvals[0].map(function(x){return String(x||'').trim();});
      var idCol=mheaders.indexOf('Member ID'),nameCol=mheaders.indexOf('Full Name'),emailCol=mheaders.indexOf('Email'),statusCol=mheaders.indexOf('Status'),photoCol=mheaders.indexOf('Profile Picture');
      for(var mi=1;mi<mvals.length;mi++){
        var rawId=String(mvals[mi][idCol>=0?idCol:0]||'');
        if(!rawId||!_electionIsActiveStatus_(statusCol>=0?mvals[mi][statusCol]:'Active'))continue;
        memberChoices.push({
          id:rawId,
          name:String(_decryptPII(mvals[mi][nameCol>=0?nameCol:1])||''),
          email:emailCol>=0?String(_decryptPII(mvals[mi][emailCol])||''):'',
          photo:photoCol>=0?String(mvals[mi][photoCol]||''):''
        });
      }
    }
  }
  var leaderHistory=[];var lhist=ss.getSheetByName('Leader_History');if(lhist&&lhist.getLastRow()>1){var hv=lhist.getDataRange().getValues(),hh=hv[0].map(String);for(var hi=1;hi<hv.length;hi++){var ho={};hh.forEach(function(k,j){ho[k]=hv[hi][j];});leaderHistory.push(ho);}}
  return {status:'success',role:role,secretary:role.secretary,chair:role.chair,members:memberChoices,elections:out,leaderHistory:leaderHistory,positions:role.secretary?_organizationPositionRows_(ss,false):[]};
}
function electionGetManagementData(data){return _electionManagerData_(data);}
function electionSaveDraftCandidates(data){
  var dbId=String(data.dbId||''),memberId=String(data.memberId||''),role=_electionRole_(dbId,memberId);
  if(!role.ok||!role.secretary)return {status:'error',message:'Ni Katibu pekee anayeruhusiwa kuandaa wagombea'};
  var positions=data.positions||[];
  if(!Array.isArray(positions)||!positions.length)return {status:'error',message:'Ongeza angalau nafasi moja'};
  var lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    var ss=SpreadsheetApp.openById(dbId),s=_electionSheets_(ss),no=data.electionNo?_electionNormalizeNo_(data.electionNo):'',mr=null,isNew=!no;
    var candidateHeaders=_electionHeaders_(s.Election_Candidates,['Election No','Position','Candidate Member ID','Candidate Name','Photo','Submitted By','Submitted At','Position ID']);
    if(no){
      mr=_electionRow_(s.Election_Metadata,no);
      if(!mr||String(mr.values[mr.headers.indexOf('Status')])!=='Draft')
        return {status:'error',message:'Rasimu hii haipo au imefungwa. Fungua rasimu iliyoandaliwa au tengeneza maandalizi mapya.'};
    }else no=_electionNo_(dbId);

    // Validate the complete replacement before touching any saved candidate rows.
    var rows=[],seen={},uploadedPhotos=data.candidatePhotos||{};
    positions.forEach(function(p){
      var positionId=String(p.positionId||'').trim(),positionRecord=_organizationPositionById_(ss,positionId,false);
      if(!positionRecord)throw new Error('Chagua nafasi hai iliyoundwa na Mmiliki. Nafasi iliyoandikwa kwa mkono hairuhusiwi.');
      var title=String(positionRecord['Position Name']),ids=p.candidates||[],key=positionId;
      if(!Array.isArray(ids)||ids.length!==2)throw new Error('Kila nafasi lazima iwe na wagombea wawili tu: '+title);
      if(seen[key])throw new Error('Nafasi imechaguliwa zaidi ya mara moja: '+title);seen[key]=true;
      var local={};
      ids.forEach(function(id){
        id=String(id||'').trim();if(!id)throw new Error('Chagua wagombea wawili kwa nafasi '+title);
        if(local[id])throw new Error('Mgombea amejirudia kwenye nafasi '+title);local[id]=true;
        var m=_electionMember_(ss,id);if(!m)throw new Error('Mwanachama '+id+' hakupatikana au si hai');
        // Kiongozi wa sasa anaruhusiwa kugombea tena cheo hicho; ushindi wake utaendeleza kipindi chake.
        var candidatePhoto=String(uploadedPhotos[id]||m.photo||'').trim();
        if(!candidatePhoto)throw new Error('Picha ya '+m.name+' ni lazima. Tumia picha ya wasifu au pakia picha ya mgombea.');
        if(candidatePhoto.length>50000)throw new Error('Picha ya '+m.name+' ni kubwa. Mfumo umeshindwa kuibana chini ya kikomo cha hifadhi.');
        var row=new Array(candidateHeaders.length).fill('');
        function putCandidate(k,v){var ix=candidateHeaders.indexOf(k);if(ix>=0)row[ix]=v;}
        putCandidate('Election No',no);putCandidate('Position',title);putCandidate('Candidate Member ID',m.id);putCandidate('Candidate Name',m.name);putCandidate('Photo',candidatePhoto);putCandidate('Submitted By',memberId);putCandidate('Submitted At',new Date());putCandidate('Position ID',positionId);rows.push(row);
      });
    });
    if(!rows.length)throw new Error('Orodha haina wagombea');

    var metaHeaders=s.Election_Metadata.getDataRange().getValues()[0].map(String);
    if(isNew){
      var newMeta=new Array(metaHeaders.length).fill('');
      function setMeta(k,v){var ix=metaHeaders.indexOf(k);if(ix>=0)newMeta[ix]=v;}
      setMeta('Election No',no);setMeta('Status','Draft');setMeta('Prepared By',memberId);
      setMeta('Prepared At',new Date());setMeta('Created At',new Date());setMeta('Account ID',dbId);
      s.Election_Metadata.appendRow(newMeta);
      mr=_electionRow_(s.Election_Metadata,no);
    }

    var oldRows=[],all=s.Election_Candidates.getDataRange().getValues(),eh=all[0].map(String),eNo=eh.indexOf('Election No');
    for(var r=1;r<all.length;r++)if(_electionSameNo_(all[r][eNo],no))oldRows.push(all[r]);
    // Delete old rows bottom-up only after all input has passed validation.
    for(var rr=all.length-1;rr>=1;rr--)if(_electionSameNo_(all[rr][eNo],no))s.Election_Candidates.deleteRow(rr+1);
    try{
      if(rows.length)s.Election_Candidates.getRange(s.Election_Candidates.getLastRow()+1,1,rows.length,candidateHeaders.length).setValues(rows);
      mr=_electionRow_(s.Election_Metadata,no);
      var updated=mr.values.slice();
      function setField(k,v){var ix=mr.headers.indexOf(k);if(ix>=0)updated[ix]=v;}
      setField('Prepared By',memberId);setField('Prepared At',new Date());
      s.Election_Metadata.getRange(mr.row,1,1,mr.headers.length).setValues([updated]);
      SpreadsheetApp.flush();
    }catch(writeError){
      // Restore the previous candidate list if replacement failed.
      var current=s.Election_Candidates.getDataRange().getValues(),hh=current[0].map(String),ni=hh.indexOf('Election No');
      for(var cr=current.length-1;cr>=1;cr--)if(_electionSameNo_(current[cr][ni],no))s.Election_Candidates.deleteRow(cr+1);
      if(oldRows.length){var restore=oldRows.map(function(r){var x=r.slice();while(x.length<candidateHeaders.length)x.push('');return x;});s.Election_Candidates.getRange(s.Election_Candidates.getLastRow()+1,1,restore.length,candidateHeaders.length).setValues(restore);}
      if(isNew){var newRow=_electionRow_(s.Election_Metadata,no);if(newRow)s.Election_Metadata.deleteRow(newRow.row);}
      throw writeError;
    }
    return {status:'success',electionNo:no,message:'Rasimu imehifadhiwa kikamilifu. Unaweza kuendelea kuihariri au kuiwasilisha kwa Mwenyekiti.'};
  }catch(e){return {status:'error',message:e.message||'Imeshindikana kuhifadhi wagombea'};}
  finally{lock.releaseLock();}
}
function _electionValidateCandidates_(sheet,no){
  var v=sheet.getDataRange().getValues(),h=v[0].map(String),ni=h.indexOf('Election No'),pi=h.indexOf('Position'),pid=h.indexOf('Position ID'),mi=h.indexOf('Candidate Member ID'),ph=h.indexOf('Photo'),by={},seen={},ss=sheet.getParent();
  for(var i=1;i<v.length;i++){
    if(!_electionSameNo_(v[i][ni],no))continue;
    var pos=String(v[i][pi]||'').trim(),id=String(v[i][mi]||'').trim(),photo=String(v[i][ph]||'').trim(),positionId=pid>=0?String(v[i][pid]||'').trim():'';
    if(!pos||!id||!photo)return {ok:false,message:'Kila mgombea lazima awe na nafasi, namba ya mwanachama na picha'};
    var pr=positionId?_organizationPositionById_(ss,positionId,false):_organizationPositionByName_(ss,pos,false);
    if(positionId&&(!pr||String(pr['Position Name'])!==pos))return {ok:false,message:'Cheo cha mgombea hakipo au kimebadilishwa. Rasimu inahitaji kurekebishwa kwa cheo hai.'};
    if(!pr)return {ok:false,message:'Cheo '+pos+' hakipo kwenye orodha hai ya Mmiliki.'};
    var key=positionId||String(pr['Position ID']);if(!by[key])by[key]={name:pos,ids:[],positionId:key};by[key].ids.push(id);
    // Mwanachama anaruhusiwa kugombea tena hata kama tayari ni kiongozi wa nafasi hii.
  }
  var keys=Object.keys(by);if(!keys.length)return {ok:false,message:'Orodha haina wagombea'};
  for(var p=0;p<keys.length;p++){var ids=by[keys[p]].ids;if(ids.length!==2||ids[0]===ids[1])return {ok:false,message:'Kila nafasi lazima iwe na wagombea wawili tofauti tu: '+by[keys[p]].name};}
  return {ok:true,positions:keys.map(function(k){return by[k].name;})};
}
function electionSubmitCandidates(data){
  var dbId=String(data.dbId||''),memberId=String(data.memberId||''),no=_electionNormalizeNo_(data.electionNo),role=_electionRole_(dbId,memberId);
  if(!role.ok||!role.secretary)return {status:'error',message:'Katibu pekee anaweza kuwasilisha orodha'};
  if(data.confirmedAgreement!==true)return {status:'error',message:'Thibitisha kwanza kuwa majina yamekubaliwa na wanachama kwa ujumla'};
  if(!no)return {status:'error',message:'Namba ya rasimu haijapatikana. Fungua rasimu iliyohifadhiwa kisha ujaribu tena.'};
  var lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    var ss=SpreadsheetApp.openById(dbId),s=_electionSheets_(ss),mr=_electionRow_(s.Election_Metadata,no);
    if(!mr||String(mr.values[mr.headers.indexOf('Status')])!=='Draft')
      return {status:'error',message:'Rasimu haipo au tayari imewasilishwa/imefungwa. Pakia upya orodha uone hali yake.'};
    var validation=_electionValidateCandidates_(s.Election_Candidates,no);
    if(!validation.ok)return {status:'error',message:validation.message};
    // Write the complete metadata row in one operation. Status changes only with the
    // submission audit fields, so a failed write leaves the record as Draft.
    var updated=mr.values.slice();
    function put(k,v){var ix=mr.headers.indexOf(k);if(ix<0)throw new Error('Safu ya mfumo haipo: '+k);updated[ix]=v;}
    put('Submitted By',memberId);put('Submitted At',new Date());put('Status','Submitted');
    var submittedAtIndex=mr.headers.indexOf('Submitted At');
    if(submittedAtIndex<0)throw new Error('Safu ya muda wa kuwasilisha haipo');
    s.Election_Metadata.getRange(mr.row,1,1,mr.headers.length).setValues([updated]);
    _electionCentralLog_(dbId,no,'Candidates Submitted',memberId,'Orodha ya wagombea imewasilishwa kwa Mwenyekiti');
    SpreadsheetApp.flush();
    return {status:'success',message:'Orodha imewasilishwa kwa Mwenyekiti na imefungwa. Huwezi tena kuibadilisha.',electionNo:no};
  }finally{lock.releaseLock();}
}
function electionDeleteDraft(data){
  var dbId=String(data.dbId||''),memberId=String(data.memberId||''),no=_electionNormalizeNo_(data.electionNo),role=_electionRole_(dbId,memberId);
  if(!role.ok||!role.secretary)return {status:'error',message:'Katibu pekee anaweza kufuta rasimu zake'};
  var lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    var ss=SpreadsheetApp.openById(dbId),s=_electionSheets_(ss),mr=_electionRow_(s.Election_Metadata,no);
    if(!mr||String(mr.values[mr.headers.indexOf('Status')])!=='Draft')return {status:'error',message:'Rasimu hii haipo au tayari imewasilishwa; haiwezi kufutwa'};
    var cv=s.Election_Candidates.getDataRange().getValues(),ch=cv[0].map(String),ni=ch.indexOf('Election No');
    for(var r=cv.length-1;r>=1;r--)if(_electionSameNo_(cv[r][ni],no))s.Election_Candidates.deleteRow(r+1);
    s.Election_Metadata.deleteRow(mr.row);SpreadsheetApp.flush();
    return {status:'success',message:'Rasimu imeondolewa kabisa. Rasimu zilizowasilishwa haziwezi kufutwa.'};
  }finally{lock.releaseLock();}
}

function electionChairRejectCandidates(data){var dbId=String(data.dbId||''),memberId=String(data.memberId||''),no=_electionNormalizeNo_(data.electionNo),reason=String(data.reason||'').trim(),role=_electionRole_(dbId,memberId);if(!role.ok||!role.chair)return {status:'error',message:'Mwenyekiti pekee anaweza kukataa orodha'};if(reason.length<5)return {status:'error',message:'Andika sababu ya kukataa kwa angalau herufi 5'};if(reason.length>1000)return {status:'error',message:'Sababu imezidi urefu unaoruhusiwa'};var lock=LockService.getScriptLock();lock.waitLock(30000);try{var s=_electionSheets_(SpreadsheetApp.openById(dbId)),mr=_electionRow_(s.Election_Metadata,no);if(!mr||String(mr.values[mr.headers.indexOf('Status')])!=='Submitted')return {status:'error',message:'Orodha haipo kwenye hatua ya kusubiri mapitio'};var validation=_electionValidateCandidates_(s.Election_Candidates,no);if(!validation.ok)return {status:'error',message:'Orodha ina kasoro: '+validation.message};var headers=mr.headers;function put(name,value){var ix=headers.indexOf(name);if(ix>=0)s.Election_Metadata.getRange(mr.row,ix+1).setValue(value);}put('Status','Rejected');put('Rejected By',memberId);put('Rejected At',new Date());put('Rejection Reason',reason);put('Updated At',new Date());_electionCentralLog_(dbId,no,'Candidates Rejected',memberId,reason);return {status:'success',message:'Orodha imekataliwa. Katibu ataona sababu na anaweza kuandaa orodha mpya.',electionNo:no};}finally{lock.releaseLock();}}
function electionChairCreateLink(data){var dbId=String(data.dbId||''),memberId=String(data.memberId||''),no=_electionNormalizeNo_(data.electionNo),role=_electionRole_(dbId,memberId);if(!role.ok||!role.chair)return {status:'error',message:'Mwenyekiti pekee anaweza kuunda kiungo cha uchaguzi'};var start=new Date(data.startsAt),end=new Date(data.endsAt);if(!isFinite(start.getTime())||!isFinite(end.getTime())||end<=start)return {status:'error',message:'Weka muda sahihi wa kuanza na kumaliza'};var lock=LockService.getScriptLock();lock.waitLock(30000);try{var ss=SpreadsheetApp.openById(dbId),s=_electionSheets_(ss),mr=_electionRow_(s.Election_Metadata,no);if(!mr||String(mr.values[mr.headers.indexOf('Status')])!=='Submitted')return {status:'error',message:'Orodha ya Katibu haijawasilishwa au haipo'};var submittedIx=mr.headers.indexOf('Submitted By'),preparedIx=mr.headers.indexOf('Prepared By'),submittedBy=String((submittedIx>=0&&mr.values[submittedIx])||(preparedIx>=0?mr.values[preparedIx]:''));var samePersonApproval=!!submittedBy&&submittedBy===memberId;if(samePersonApproval&&data.samePersonApprovalConfirmed!==true)return {status:'error',message:'Kwa kuwa wewe ni Katibu na Mwenyekiti wa kikundi hiki, thibitisha wazi kuwa unaelewa kuwa unakagua na kuidhinisha orodha uliyoandaa mwenyewe.'};var validation=_electionValidateCandidates_(s.Election_Candidates,no);if(!validation.ok)return {status:'error',message:validation.message};var accountIx=mr.headers.indexOf('Account ID');if(accountIx>=0&&mr.values[accountIx]&&String(mr.values[accountIx])!==dbId)return {status:'error',message:'Uchaguzi huu si wa akaunti hii'};no=_electionNormalizeNo_(no);var accountToken=_electionCreateAccountToken_(dbId),electionYear=Utilities.formatDate(start,'Africa/Dar_es_Salaam','yyyy');var link=_electionSaveRegistry_(no,dbId,accountToken,electionYear);s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Created By')+1).setValue(memberId);s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Starts At')+1).setValue(start);s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Ends At')+1).setValue(end);var linkIx=mr.headers.indexOf('Election Link');if(linkIx>=0)s.Election_Metadata.getRange(mr.row,linkIx+1).setValue(link);if(accountIx>=0)s.Election_Metadata.getRange(mr.row,accountIx+1).setValue(dbId);_electionCentralUpdateStatus_(dbId,no,'Scheduled',start,end,'');_electionCentralLog_(dbId,no,'Election Link Created',memberId,(samePersonApproval?'SELF-REVIEW: Katibu na Mwenyekiti ni mwanachama mmoja; uthibitisho wa kuidhinisha orodha yake mwenyewe umepokelewa. ':'Independent Chair review. ')+link);s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Status')+1).setValue('Scheduled');try{ScriptApp.newTrigger('electionAutoFinalizeSweep').timeBased().after(Math.max(60000,end.getTime()-Date.now())).create();}catch(triggerError){}SpreadsheetApp.flush();return {status:'success',electionNo:no,url:link,message:'Kiungo cha uchaguzi kimeundwa na kuhifadhiwa kwenye historia ya akaunti'};}finally{lock.releaseLock();}}
function electionChairAdjustTime(data){var dbId=String(data.dbId||''),memberId=String(data.memberId||''),no=_electionNormalizeNo_(data.electionNo),role=_electionRole_(dbId,memberId);if(!role.ok||!role.chair)return {status:'error',message:'Mwenyekiti pekee anaweza kubadili muda'};var lock=LockService.getScriptLock();lock.waitLock(30000);try{var s=_electionSheets_(SpreadsheetApp.openById(dbId)),mr=_electionRow_(s.Election_Metadata,no);if(!mr)return {status:'error',message:'Uchaguzi haupo'};var status=_electionStatus_(_electionMetaObject_(mr));if(status==='Ended'||status==='Finalized')return {status:'error',message:'Uchaguzi umeshaisha'};var start=new Date(data.startsAt||mr.values[mr.headers.indexOf('Starts At')]),end=new Date(data.endsAt);if(!isFinite(start.getTime())||!isFinite(end.getTime())||end<=start)return {status:'error',message:'Muda si sahihi'};if(status==='Open'&&start.getTime()!==new Date(mr.values[mr.headers.indexOf('Starts At')]).getTime())return {status:'error',message:'Muda wa kuanza hauwezi kubadilishwa baada ya uchaguzi kuanza'};if(status==='Open'&&end.getTime()<=Date.now())return {status:'error',message:'Muda mpya wa mwisho lazima uwe mbele ya muda wa sasa'};s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Starts At')+1).setValue(start);s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Ends At')+1).setValue(end);s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Updated At')+1).setValue(new Date());_electionCentralUpdateStatus_(dbId,no,status,start,end,'');_electionCentralLog_(dbId,no,'Election Time Adjusted',memberId,'Start: '+start.toISOString()+'; End: '+end.toISOString());try{ScriptApp.newTrigger('electionAutoFinalizeSweep').timeBased().after(Math.max(60000,end.getTime()-Date.now())).create();}catch(triggerError){}return {status:'success',message:'Muda wa uchaguzi umesasishwa'};}finally{lock.releaseLock();}}
function electionChairReset(data){var dbId=String(data.dbId||''),memberId=String(data.memberId||''),no=_electionNormalizeNo_(data.electionNo),role=_electionRole_(dbId,memberId);if(!role.ok||!role.chair)return {status:'error',message:'Mwenyekiti pekee anaweza kufanya reset'};var lock=LockService.getScriptLock();lock.waitLock(30000);try{var s=_electionSheets_(SpreadsheetApp.openById(dbId)),mr=_electionRow_(s.Election_Metadata,no);if(!mr)return {status:'error',message:'Uchaguzi haupo'};var meta=_electionMetaObject_(mr),start=new Date(meta['Starts At']).getTime();if(meta.Status!=='Scheduled'||Date.now()>=start)return {status:'error',message:'Reset inaruhusiwa kabla ya uchaguzi kuanza pekee'};s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Status')+1).setValue('Submitted');s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Starts At')+1).clearContent();s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Ends At')+1).clearContent();s.Election_Metadata.getRange(mr.row,mr.headers.indexOf('Updated At')+1).setValue(new Date());_electionCentralUpdateStatus_(dbId,no,'Submitted','','','');_electionCentralLog_(dbId,no,'Election Reset',memberId,'Uchaguzi umewekwa upya kabla ya kuanza');return {status:'success',message:'Uchaguzi ume-reset kabla ya kuanza. Kiungo chake kimehifadhiwa kwenye historia; unaweza kupanga muda upya.'};}finally{lock.releaseLock();}}
function electionAutoFinalizeSweep(){var sh=_electionCentralSheets_().Election_Registry,d=_electionCentralRows_(sh),ai=d.headers.indexOf('Account ID'),ni=d.headers.indexOf('Election No'),ei=d.headers.indexOf('Ends At');var done=0;for(var i=1;i<d.values.length;i++){var dbId=String(d.values[i][ai]||''),no=_electionNormalizeNo_(d.values[i][ni]),end=new Date(d.values[i][ei]).getTime();if(dbId&&no&&isFinite(end)&&Date.now()>=end){var r=_electionFinalize_(dbId,no);if(r&&r.status==='success')done++;}}return {status:'success',finalized:done};}
function _electionIso_(value){if(value instanceof Date)return value.toISOString();var d=new Date(value);return isFinite(d.getTime())?d.toISOString():'';}
function _electionSwahiliDate_(value){var d=value instanceof Date?value:new Date(value);if(!isFinite(d.getTime()))return '';var tz='Africa/Dar_es_Salaam',day=Number(Utilities.formatDate(d,tz,'u'))%7,days=['Jumapili','Jumatatu','Jumanne','Jumatano','Alhamisi','Ijumaa','Jumamosi'],date=Utilities.formatDate(d,tz,'dd/MM/yyyy');return days[day]+', '+date;}
function _electionPublicData_(no,token,year){
  no=_electionNormalizeNo_(no);if(!no)return {status:'error',message:'Namba ya uchaguzi si sahihi'};
  var reg=token?_electionFindByToken_(token,no,year):_electionFind_(no);if(!reg||!reg.dbId||!_electionSameNo_(reg.electionNo,no)||String(reg.accountId||reg.dbId)!==String(reg.dbId))return {status:'error',message:'Kiungo cha uchaguzi hakipo au hakijathibitishwa'};
  var ss=SpreadsheetApp.openById(reg.dbId),s=_electionSheets_(ss),mr=_electionRow_(s.Election_Metadata,no);if(!mr)return {status:'error',message:'Uchaguzi haupo kwenye akaunti iliyounganishwa na kiungo hiki'};
  var meta=_electionMetaObject_(mr);if(String(meta['Account ID']||reg.accountId||reg.dbId)!==String(reg.dbId))return {status:'error',message:'Kiungo hiki si cha akaunti iliyosajiliwa'};
  var settingsSh=ss.getSheetByName('Settings'),settings=settingsSh?getSettings(settingsSh):{},accountName=String(settings['Organization Name']||'Akaunti ya Shirika').trim();
  var state=_electionStatus_(meta),cv=s.Election_Candidates.getDataRange().getValues(),ch=cv[0].map(String),positions={};
  for(var i=1;i<cv.length;i++)if(_electionSameNo_(cv[i][ch.indexOf('Election No')],no)){var p=String(cv[i][ch.indexOf('Position')]);(positions[p]||(positions[p]=[])).push({id:String(cv[i][ch.indexOf('Candidate Member ID')]),name:String(cv[i][ch.indexOf('Candidate Name')]),photo:String(cv[i][ch.indexOf('Photo')])});}
  if(state==='Ended'&&meta.Status!=='Finalized'){var finalized=_electionFinalize_(reg.dbId,no);if(!finalized||finalized.status!=='success')return {status:'success',electionNo:no,state:'Finalizing',accountName:accountName,positions:{},results:[],serverNow:new Date().toISOString(),message:'Muda umeisha. Matokeo yanakamilishwa.'};return _electionPublicData_(no,token);}
  var electionYear=String(reg.electionYear||reg['Election Year']||Utilities.formatDate(new Date(meta['Starts At']||meta['Created At']||new Date()),'Africa/Dar_es_Salaam','yyyy'));var result={status:'success',electionNo:no,electionYear:electionYear,state:state,accountName:accountName,positions:positions,startsAt:_electionIso_(meta['Starts At']),endsAt:_electionIso_(meta['Ends At']),serverNow:new Date().toISOString()};
  if(state==='Finalized'){
    var vv=s.Election_Votes.getDataRange().getValues(),vh=vv[0].map(String),counts={},positionTotals={};
    for(var v=1;v<vv.length;v++)if(_electionSameNo_(vv[v][vh.indexOf('Election No')],no)){var vp=String(vv[v][vh.indexOf('Position')]),key=vp+'|'+String(vv[v][vh.indexOf('Candidate Member ID')]);counts[key]=(counts[key]||0)+1;positionTotals[vp]=(positionTotals[vp]||0)+1;}
    result.results=[];Object.keys(positions).forEach(function(pos){var arr=positions[pos].map(function(c){var n=counts[pos+'|'+c.id]||0,total=positionTotals[pos]||0;return {Position:pos,'Candidate Member ID':c.id,'Candidate Name':c.name,'Candidate Photo':c.photo,Votes:n,'Total Position Votes':total,Percentage:total?Math.round(n/total*1000)/10:0};}),max=Math.max.apply(null,arr.map(function(x){return x.Votes;})),winners=arr.filter(function(x){return x.Votes===max;});arr.forEach(function(c){c.Result=winners.length===1?(c===winners[0]?'Winner':'Candidate'):'Tie - Runoff Required';result.results.push(c);});});
    var sumSh=s.Election_Summary,sv=sumSh.getDataRange().getValues(),shh=sv[0].map(String),summaryRow=null;for(var si=1;si<sv.length;si++)if(_electionSameNo_(sv[si][shh.indexOf('Election No')],no)){summaryRow=sv[si];break;}if(summaryRow){result.summary={activeMembers:Number(summaryRow[shh.indexOf('Active Members')]||0),votedMembers:Number(summaryRow[shh.indexOf('Voted Active Members')]||0),notVotedMembers:Number(summaryRow[shh.indexOf('Not Voted Active Members')]||0)};result.finalizedAt=_electionIso_(summaryRow[shh.indexOf('Finalized At')]);result.finalizedDateSw=_electionSwahiliDate_(summaryRow[shh.indexOf('Finalized At')]);}
    else { // Backward-compatible summary for elections finalized before this release.
      var membersSheet=ss.getSheetByName('Members'),activeMap={},activeTotal=0,voterMap={};if(membersSheet&&membersSheet.getLastRow()>1){var mdata=membersSheet.getDataRange().getValues(),mhead=mdata[0].map(String),midix=mhead.indexOf('Member ID'),msix=mhead.indexOf('Status');for(var mi=1;mi<mdata.length;mi++){var aid=String(mdata[mi][midix>=0?midix:0]||'');if(aid&&_electionIsActiveStatus_(msix>=0?mdata[mi][msix]:'Active')){activeMap[aid]=true;activeTotal++;}}}var receiptsSheet=s.Election_Voter_Receipts,rd=receiptsSheet.getDataRange().getValues(),rhead=rd[0].map(String),rni=rhead.indexOf('Election No'),rmi=rhead.indexOf('Voter Member ID');for(var ri=1;ri<rd.length;ri++)if(_electionSameNo_(rd[ri][rni],no)){var rid=String(rd[ri][rmi]||'');if(activeMap[rid])voterMap[rid]=true;}var voterTotal=Object.keys(voterMap).length;result.summary={activeMembers:activeTotal,votedMembers:voterTotal,notVotedMembers:Math.max(0,activeTotal-voterTotal)};result.finalizedAt=_electionIso_(meta['Finalized At']);result.finalizedDateSw=_electionSwahiliDate_(meta['Finalized At']);
    }
  }
  return result;
}


function electionPublicGet(data){return _electionPublicData_(String(data.electionNo||''),String(data.electionToken||''),String(data.electionYear||''));}

// Lightweight, read-only metadata endpoint for social link previews.
// Deliberately does not call _electionPublicData_ because that function may
// finalize an expired election; a WhatsApp crawler must never trigger that work.
function electionShareMetaGet(data){
  var no=_electionNormalizeNo_(data.electionNo),token=String(data.electionToken||'').trim().toLowerCase(),year=String(data.electionYear||'').trim();
  if(!no||!/^[a-f0-9]{16}$/.test(token)||!/^20\d{2}$/.test(year))return {status:'error',message:'Kiungo si sahihi'};
  var reg=_electionFindByToken_(token,no,year);
  if(!reg||!reg.dbId||String(reg.electionYear||year)!==year)return {status:'error',message:'Uchaguzi haupatikani'};
  var ss=SpreadsheetApp.openById(reg.dbId),s=_electionSheets_(ss),mr=_electionRow_(s.Election_Metadata,no);
  if(!mr)return {status:'error',message:'Uchaguzi haupatikani'};
  var meta=_electionMetaObject_(mr);
  if(String(meta['Account ID']||reg.accountId||reg.dbId)!==String(reg.dbId))return {status:'error',message:'Akaunti haijathibitishwa'};
  var settingsSh=ss.getSheetByName('Settings'),settings=settingsSh?getSettings(settingsSh):{};
  var accountName=String(settings['Organization Name']||'').trim();
  if(!accountName)return {status:'error',message:'Jina la kikundi halijapatikana'};
  return {status:'success',accountName:accountName,electionNo:no,electionYear:year};
}



function electionCastVote(data){
 var no=_electionNormalizeNo_(data.electionNo),identifier=String(data.identifier||'').trim(),position=String(data.position||''),candidate=String(data.candidateMemberId||''),request=String(data.requestId||'');
 if(!no||!identifier||!position||!candidate)return {status:'error',message:'Kamilisha taarifa za mpiga kura na mgombea.'};
 var reg=data.electionToken?_electionFindByToken_(String(data.electionToken),no,String(data.electionYear||'')):_electionFind_(no);
 if(!reg||!_electionSameNo_(reg.electionNo,no)||String(reg.accountId||reg.dbId)!==String(reg.dbId))return {status:'error',message:'Kiungo cha uchaguzi hakijathibitishwa'};
 var lock=LockService.getScriptLock();lock.waitLock(30000);
 try{
  var ss=SpreadsheetApp.openById(reg.dbId),s=_electionSheets_(ss),mr=_electionRow_(s.Election_Metadata,no);if(!mr)return {status:'error',message:'Uchaguzi haupo kwenye akaunti hii'};
  var meta=_electionMetaObject_(mr),state=_electionStatus_(meta);if(String(meta['Account ID']||reg.accountId||reg.dbId)!==String(reg.dbId))return {status:'error',message:'Akaunti ya uchaguzi haijalingana na kiungo'};if(state!=='Open')return {status:'error',message:state==='Scheduled'?'Uchaguzi bado haujaanza':'Muda wa uchaguzi umeisha'};
  // One pass over Members: resolve ID/email and active status without a second full-sheet read.
  var members=ss.getSheetByName('Members');if(!members||members.getLastRow()<2)return {status:'error',message:'Orodha ya wanachama wa akaunti hii haipatikani'};
  var v=members.getDataRange().getValues(),h=v[0].map(function(x){return String(x||'').trim();}),id=h.indexOf('Member ID'),email=h.indexOf('Email'),status=h.indexOf('Status'),needle=identifier.toLowerCase(),memberId='',matches=0;
  for(var i=1;i<v.length;i++){var mid=String(v[i][id>=0?id:0]||'').trim(),em=email>=0?String(_decryptPII(v[i][email])||'').trim().toLowerCase():'';if((mid.toLowerCase()===needle||(em&&em===needle))&&_electionIsActiveStatus_(status>=0?v[i][status]:'Active')){memberId=mid;matches++;if(matches>1)break;}}
  if(matches>1)return {status:'error',message:'Email hii inahusishwa na wanachama zaidi ya mmoja. Tumia namba ya mwanachama.'};if(matches!==1)return {status:'error',message:'Taarifa hizi hazipo kwenye orodha hai ya wanachama wa akaunti hii'};
  // Validate candidate from a single candidate-sheet read.
  var candidates=s.Election_Candidates.getDataRange().getValues(),ch=candidates[0].map(String),cNo=ch.indexOf('Election No'),cPos=ch.indexOf('Position'),cId=ch.indexOf('Candidate Member ID'),valid=false;
  for(var c=1;c<candidates.length;c++)if(_electionSameNo_(candidates[c][cNo],no)&&String(candidates[c][cPos])===position&&String(candidates[c][cId])===candidate){valid=true;break;}
  if(!valid)return {status:'error',message:'Mgombea au nafasi si sahihi kwa uchaguzi huu'};
  // Search only matching voter-ID cells; the unique check remains protected by ScriptLock.
  var receipts=s.Election_Voter_Receipts,rlast=receipts.getLastRow(),rh=receipts.getRange(1,1,1,receipts.getLastColumn()).getValues()[0].map(String),rei=rh.indexOf('Election No'),rpi=rh.indexOf('Position'),rvi=rh.indexOf('Voter Member ID'),rqi=rh.indexOf('Request ID');
  if(rlast>1&&rvi>=0){var matchesInColumn=receipts.getRange(2,rvi+1,rlast-1,1).createTextFinder(memberId).matchEntireCell(true).findAll()||[];for(var z=0;z<matchesInColumn.length;z++){var rr=matchesInColumn[z].getRow(),existing=receipts.getRange(rr,1,1,rh.length).getValues()[0];if(_electionSameNo_(existing[rei],no)&&String(existing[rpi])===position){if(request&&rqi>=0&&String(existing[rqi]||'')===request)return {status:'success',message:'Kura yako ilikuwa imehifadhiwa tayari.',duplicate:true};return {status:'error',message:'Tayari umepiga kura kwenye nafasi hii. Huwezi kurudia kura.'};}}}
  var now=new Date(),receiptRow=new Array(rh.length).fill('');receiptRow[rei]=no;receiptRow[rpi]=position;receiptRow[rvi]=memberId;receiptRow[rh.indexOf('Voted At')]=now;if(rqi>=0)receiptRow[rqi]=request;
  var voteSheet=s.Election_Votes,vh=voteSheet.getRange(1,1,1,voteSheet.getLastColumn()).getValues()[0].map(String),voteRow=new Array(vh.length).fill('');voteRow[vh.indexOf('Election No')]=no;voteRow[vh.indexOf('Position')]=position;voteRow[vh.indexOf('Candidate Member ID')]=candidate;voteRow[vh.indexOf('Voted At')]=now;if(vh.indexOf('Request ID')>=0)voteRow[vh.indexOf('Request ID')]=request;
  var receiptRowNo=rlast+1;receipts.getRange(receiptRowNo,1,1,receiptRow.length).setValues([receiptRow]);try{voteSheet.getRange(voteSheet.getLastRow()+1,1,1,voteRow.length).setValues([voteRow]);SpreadsheetApp.flush();}catch(err){receipts.deleteRow(receiptRowNo);throw err;}
  return {status:'success',message:'Kura yako imepokelewa na kuhifadhiwa. Huwezi kubadilisha au kurudia kura ya nafasi hii.'};
 }finally{lock.releaseLock();}
}
function _ensureLeaderHistorySheet_(ss){
  var sh=ss.getSheetByName('Leader_History')||ss.insertSheet('Leader_History');
  _electionHeaders_(sh,['Leader ID','Member ID','Member Name','Email','Phone','Position','Started At','Ended At','End Reason','Election No','Can Add Transaction','Can Generate Reports','Archived At']);
  return sh;
}
function _electionFinalize_(dbId,no){
  no=_electionNormalizeNo_(no);
  if(!no)return {status:'error',message:'Namba ya uchaguzi si sahihi'};
  var lock=LockService.getScriptLock();
  if(!lock.tryLock(30000))return {status:'error',message:'Uchaguzi unafungwa; jaribu tena'};
  try{
    var ss=SpreadsheetApp.openById(dbId),s=_electionSheets_(ss),mr=_electionRow_(s.Election_Metadata,no);
    if(!mr)return {status:'error',message:'Uchaguzi haupo'};
    var meta=_electionMetaObject_(mr);
    if(String(meta['Account ID']||dbId)!==String(dbId))return {status:'error',message:'Uchaguzi si wa akaunti hii'};
    if(String(meta.Status)==='Finalized')return {status:'success',message:'Uchaguzi umeshakamilika'};
    var endAt=new Date(meta['Ends At']).getTime();
    if(!isFinite(endAt)||Date.now()<endAt)return {status:'error',message:'Muda wa uchaguzi haujaisha'};
    var validation=_electionValidateCandidates_(s.Election_Candidates,no);
    if(!validation.ok)return {status:'error',message:'Uchaguzi hauwezi kufungwa kwa sababu orodha ya wagombea ina kasoro: '+validation.message};

    var cv=s.Election_Candidates.getDataRange().getValues(),ch=cv[0].map(String),candidatePidIx=ch.indexOf('Position ID');
    var vv=s.Election_Votes.getDataRange().getValues(),vh=vv[0].map(String),counts={},by={};
    for(var i=1;i<vv.length;i++){
      if(_electionSameNo_(vv[i][vh.indexOf('Election No')],no)){
        var key=String(vv[i][vh.indexOf('Position')])+'|'+String(vv[i][vh.indexOf('Candidate Member ID')]);
        counts[key]=(counts[key]||0)+1;
      }
    }
    for(var c=1;c<cv.length;c++){
      if(_electionSameNo_(cv[c][ch.indexOf('Election No')],no)){
        var p=String(cv[c][ch.indexOf('Position')]),id=String(cv[c][ch.indexOf('Candidate Member ID')]),positionId=candidatePidIx>=0?String(cv[c][candidatePidIx]||''):'';
        (by[p]||(by[p]=[])).push({id:id,name:String(cv[c][ch.indexOf('Candidate Name')]),photo:String(cv[c][ch.indexOf('Photo')]||''),votes:counts[p+'|'+id]||0,positionId:positionId});
      }
    }
    if(!Object.keys(by).length)return {status:'error',message:'Hakuna wagombea wa kutathmini uchaguzi huu'};

    var now=new Date(),results=[];
    Object.keys(by).forEach(function(position){
      var a=by[position],max=Math.max.apply(null,a.map(function(x){return x.votes;}));
      var positionTotal=a.reduce(function(n,x){return n+x.votes;},0),winners=a.filter(function(x){return x.votes===max;}),tied=winners.length!==1;
      a.forEach(function(candidate){
        var state=positionTotal===0?'No Votes - No Winner':(tied?'Tie - Runoff Required':(candidate===winners[0]?'Winner':'Candidate'));
        results.push([no,position,candidate.id,candidate.name,candidate.votes,state,now,candidate.photo,candidate.positionId||'']);
      });
    });

    // Final safeguard: uniqueness is per exact position, never per Role Type.
    var winningPositions={};
    results.forEach(function(r){if(r[5]!=='Winner')return;var pid=String(r[8]||''),pr=pid?_organizationPositionById_(ss,pid,false):_organizationPositionByName_(ss,r[1],false);if(!pr)throw new Error('Cheo cha mshindi '+r[1]+' hakipo tena kwenye orodha hai.');var key=String(r[2])+'|'+String(pr['Position ID']);if(winningPositions[key])throw new Error('Mshindi '+r[3]+' ameshinda nafasi ileile zaidi ya mara moja.');winningPositions[key]=true;});

    // Rekodi za viongozi wa sasa hazizuii kufungwa kwa uchaguzi. Kwa kila cheo chenye mshindi,
    // mshindi atakuwa ndiye kiongozi pekee hai wa cheo hicho. Vyeo visivyo na mshindi havitaguswa.
    Object.keys(by).forEach(function(positionName){
      var positionCandidates=by[positionName],pid=String(positionCandidates[0].positionId||''),pr=pid?_organizationPositionById_(ss,pid,false):_organizationPositionByName_(ss,positionName,false);
      if(!pr)throw new Error('Cheo '+positionName+' hakipatikani kwenye orodha hai.');
    });

    var er=s.Election_Results.getDataRange().getValues(),erh=er[0].map(String),eno=erh.indexOf('Election No');
    for(var erow=er.length-1;erow>=1;erow--)if(_electionSameNo_(er[erow][eno],no))s.Election_Results.deleteRow(erow+1);
    if(results.length)s.Election_Results.getRange(s.Election_Results.getLastRow()+1,1,results.length,9).setValues(results);

    var members=ss.getSheetByName('Members');
    if(!members||members.getLastRow()<2)return {status:'error',message:'Jedwali la wanachama halipatikani; viongozi hawajahifadhiwa'};
    var mv=members.getDataRange().getValues(),mh=mv[0].map(String);
    var mid=mh.indexOf('Member ID'),mname=mh.indexOf('Full Name'),memail=mh.indexOf('Email'),mphone=mh.indexOf('Phone'),mStatus=mh.indexOf('Status');
    var memberById={},activeSet={},activeCount=0;
    for(var am=1;am<mv.length;am++){
      var aid=String(mv[am][mid>=0?mid:0]||'');
      if(aid){memberById[aid]=mv[am];if(_electionIsActiveStatus_(mStatus>=0?mv[am][mStatus]:'Active')){activeSet[aid]=true;activeCount++;}}
    }

    var leaders=ss.getSheetByName('Leaders');
    if(!leaders){leaders=ss.insertSheet('Leaders');leaders.appendRow(['Leader ID','Member ID','Member Name','Email','Phone','Position','Added Date','Added By','Status']);}
    var lh=_ensureLeaderPermissionColumns_(leaders);if(lh.indexOf('Position ID')<0){leaders.getRange(1,leaders.getLastColumn()+1).setValue('Position ID');lh.push('Position ID');}var leaderRows=leaders.getDataRange().getValues();
    var leaderIdIx=lh.indexOf('Leader ID'),memberIdIx=lh.indexOf('Member ID'),positionIx=lh.indexOf('Position'),statusIx=lh.indexOf('Status');
    var addIx=lh.indexOf('Can Add Transaction'),repIx=lh.indexOf('Can Generate Reports');
    var winnerByPosition={},retainedLeaderByPosition={};
    var positionIdIx=lh.indexOf('Position ID'),nameIx=lh.indexOf('Member Name'),emailIx=lh.indexOf('Email'),phoneIx=lh.indexOf('Phone'),addedDateIx=lh.indexOf('Added Date');

    // STEP 1: Tengeneza ramani ya washindi kwa cheo halisi. Mwanachama mmoja anaweza
    // kushinda vyeo vingi; kila cheo kinashughulikiwa kivyake kwa Position ID yake.
    results.forEach(function(r){
      if(r[5]!=='Winner')return;
      var member=memberById[String(r[2])];
      if(!member)throw new Error('Mshindi '+r[3]+' hakupatikana kwenye jedwali la wanachama');
      var posKey=String(r[8]||('LEGACY:'+_positionNormalizeName_(r[1])));
      if(winnerByPosition[posKey])throw new Error('Cheo '+r[1]+' kina zaidi ya mshindi mmoja. Hakuna mabadiliko ya viongozi yaliyofanywa.');
      winnerByPosition[posKey]={memberId:String(r[2]),position:r[1],positionId:String(r[8]||'')};
    });

    // STEP 2: Kwa kila cheo chenye mshindi, hifadhi rekodi moja tu ya mshindi kama Active.
    // Ikiwa tayari ni kiongozi wa cheo hicho, tunahifadhi rekodi yake na Added Date ya awali.
    // Ikiwa ana vyeo vingine, havibadilishwi hapa.
    Object.keys(winnerByPosition).forEach(function(posKey){
      var winning=winnerByPosition[posKey],keptId='';
      for(var q=1;q<leaderRows.length;q++){
        var rowPos=positionIdIx>=0?String(leaderRows[q][positionIdIx]||''):'';
        if(!rowPos){var legacy=_organizationPositionByName_(ss,String(leaderRows[q][positionIx]||''),false);rowPos=legacy?String(legacy['Position ID']):('LEGACY:'+_positionNormalizeName_(leaderRows[q][positionIx]));}
        if(String(leaderRows[q][statusIx]||'')==='Active'&&rowPos===posKey&&String(leaderRows[q][memberIdIx]||'')===winning.memberId){
          keptId=String(leaderRows[q][leaderIdIx]||'');break;
        }
      }
      if(!keptId){
        var member=memberById[winning.memberId],winnerId='EL'+no+'_'+String(winning.position).replace(/[^A-Za-z0-9_-]/g,'_').substring(0,35)+'_'+winning.memberId;
        var row=new Array(lh.length).fill('');
        function setLeader(k,v){var ix=lh.indexOf(k);if(ix>=0)row[ix]=v;}
        setLeader('Leader ID',winnerId);setLeader('Member ID',winning.memberId);
        setLeader('Member Name',_decryptPII(member[mname>=0?mname:1]));
        setLeader('Email',memail>=0?_decryptPII(member[memail]):'');
        setLeader('Phone',mphone>=0?_decryptPII(member[mphone]):'');
        setLeader('Position',winning.position);setLeader('Position ID',winning.positionId);
        setLeader('Added Date',now);setLeader('Added By','Election '+no);setLeader('Status','Active');
        setLeader('Can Add Transaction',false);setLeader('Can Generate Reports',false);
        leaders.appendRow(row);keptId=winnerId;
      }
      retainedLeaderByPosition[posKey]=keptId;
    });
    SpreadsheetApp.flush();

    // STEP 3: Hamisha Historia viongozi wa zamani wa vyeo vilivyopata mshindi pekee.
    // Nafasi yenye Tie/No Winner haipo kwenye winnerByPosition, hivyo kiongozi wake anaendelea.
    // Kwa cheo chenye mshindi, rekodi yake moja tu inabaki Active; viongozi wengine wote
    // wa cheo hicho (hata rekodi rudufu za mshindi) huhamishwa Historia. Vyeo vingine vyao hubaki.
    var freshRows=leaders.getDataRange().getValues(),history=_ensureLeaderHistorySheet_(ss),hh=history.getRange(1,1,1,history.getLastColumn()).getValues()[0].map(String);
    var archiveFlagIx=lh.indexOf('History Archived');
    if(archiveFlagIx<0){leaders.getRange(1,lh.length+1).setValue('History Archived');lh=_ensureLeaderPermissionColumns_(leaders);archiveFlagIx=lh.indexOf('History Archived');}
    for(var li=1;li<freshRows.length;li++){
      var oldId=String(freshRows[li][leaderIdIx]||''),oldPositionId=positionIdIx>=0?String(freshRows[li][positionIdIx]||''):'',legacyPosition=oldPositionId?'':_organizationPositionByName_(ss,freshRows[li][positionIx],false),oldPos=oldPositionId||(legacyPosition?String(legacyPosition['Position ID']):('LEGACY:'+_positionNormalizeName_(freshRows[li][positionIx])));
      if(!oldId||String(freshRows[li][statusIx])!=='Active'||!winnerByPosition[oldPos])continue;
      if(oldId===retainedLeaderByPosition[oldPos])continue;
      var flagVal=String(freshRows[li][archiveFlagIx]||'').toUpperCase();
      if(flagVal!=='TRUE'){
        var histRow=new Array(hh.length).fill('');
        function putHistory(k,v){var ix=hh.indexOf(k);if(ix>=0)histRow[ix]=v;}
        putHistory('Leader ID',oldId);putHistory('Member ID',freshRows[li][memberIdIx]);
        putHistory('Member Name',nameIx>=0?freshRows[li][nameIx]:'');
        putHistory('Email',emailIx>=0?freshRows[li][emailIx]:'');putHistory('Phone',phoneIx>=0?freshRows[li][phoneIx]:'');
        putHistory('Position',freshRows[li][positionIx]);putHistory('Started At',addedDateIx>=0?freshRows[li][addedDateIx]:'');
        putHistory('Ended At',now);putHistory('End Reason','Kiongozi amebadilishwa baada ya Uchaguzi '+no);
        putHistory('Election No',no);putHistory('Can Add Transaction',addIx>=0?freshRows[li][addIx]:false);
        putHistory('Can Generate Reports',repIx>=0?freshRows[li][repIx]:false);putHistory('Archived At',now);
        history.appendRow(histRow);
      }
      leaders.getRange(li+1,statusIx+1).setValue('Inactive - Term Ended');
      if(addIx>=0)leaders.getRange(li+1,addIx+1).setValue(false);
      if(repIx>=0)leaders.getRange(li+1,repIx+1).setValue(false);
      leaders.getRange(li+1,archiveFlagIx+1).setValue(true);
    }
    // STEP 4: Hifadhi takwimu za ushiriki wa uchaguzi.
    var rv=s.Election_Voter_Receipts.getDataRange().getValues(),rrh=rv[0].map(String);
    var rno=rrh.indexOf('Election No'),rmember=rrh.indexOf('Voter Member ID'),votedSet={};
    for(var vr=1;vr<rv.length;vr++)if(_electionSameNo_(rv[vr][rno],no)){
      var voter=String(rv[vr][rmember]||'');if(activeSet[voter])votedSet[voter]=true;
    }
    var votedCount=Object.keys(votedSet).length,summary=s.Election_Summary,summaryData=summary.getDataRange().getValues();
    var summaryHeaders=summaryData[0].map(String),summaryNo=summaryHeaders.indexOf('Election No'),existingSummaryRow=0;
    for(var sr=1;sr<summaryData.length;sr++)if(_electionSameNo_(summaryData[sr][summaryNo],no)){existingSummaryRow=sr+1;break;}
    var summaryRow=new Array(summaryHeaders.length).fill('');
    function putSummary(k,val){var ix=summaryHeaders.indexOf(k);if(ix>=0)summaryRow[ix]=val;}
    var electionYear=Utilities.formatDate(new Date(meta['Starts At']||now),'Africa/Dar_es_Salaam','yyyy');
    putSummary('Election No',no);putSummary('Election Year',electionYear);putSummary('Active Members',activeCount);
    putSummary('Voted Active Members',votedCount);putSummary('Not Voted Active Members',Math.max(0,activeCount-votedCount));putSummary('Finalized At',now);
    if(existingSummaryRow)summary.getRange(existingSummaryRow,1,1,summaryRow.length).setValues([summaryRow]);else summary.appendRow(summaryRow);

    var fresh=_electionRow_(s.Election_Metadata,no),fh=fresh.headers,st=fh.indexOf('Status'),fin=fh.indexOf('Finalized At');
    if(st>=0)s.Election_Metadata.getRange(fresh.row,st+1).setValue('Finalized');
    if(fin>=0)s.Election_Metadata.getRange(fresh.row,fin+1).setValue(now);
    SpreadsheetApp.flush();
    return {status:'success',message:'Uchaguzi umekamilika. Washindi wamehifadhiwa kwanza kwenye Viongozi wa Sasa; viongozi waliobadilishwa wamehamishiwa Historia.'};
  }catch(err){
    return {status:'error',message:'Hitilafu wakati wa kukamilisha uchaguzi: '+String(err&&err.message||err)};
  }finally{lock.releaseLock();}
}
function generateMemberPortalFinancialReport(data) {
  var dbId = String(data.dbId || '');
  var memberId = String(data.memberId || '');
  if (!dbId || !memberId) return {status:'error', message:'Taarifa za akaunti hazijakamilika'};
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName('Settings');
  var settings = settingsSheet ? getSettings(settingsSheet) : {};
  if (String(settings['Account Type'] || 'organization').toLowerCase() !== 'organization') {
    return {status:'error', message:'Ripoti kupitia Member Portal inapatikana kwa Viongozi wa Organization pekee'};
  }
  var leaderCheck = checkUserLeadership({dbId:dbId, memberId:memberId});
  if (!leaderCheck || leaderCheck.status !== 'success' || !leaderCheck.isLeader || !leaderCheck.canGenerateReports) {
    return {status:'error', message:'Huna ruhusa ya kutengeneza ripoti. Mmiliki hajakuruhusu huduma hii'};
  }
  var startDate = data.startDate || 'all';
  var endDate = data.endDate || 'all';
  if (data.reportKind === 'type') {
    var reportType = String(data.reportType || '');
    if (reportType !== 'Income' && reportType !== 'Expense') return {status:'error', message:'Aina ya ripoti si sahihi'};
    return generateTypeReport({dbId:dbId, reportType:reportType, startDate:startDate, endDate:endDate, accountType:'organization'});
  }
  return generateFinancialReport({dbId:dbId, startDate:startDate, endDate:endDate, accountType:'organization'});
}

function registerLeaderPortalContribution(data) {
  var dbId = data.dbId;
  var leaderId = data.leaderId || data.memberId;
  var tx = data.transactionData || {};
  var type = String(tx.transactionType || '');
  var memberId = String(data.targetMemberId || data.memberId || '').trim();
  var amount = parseFloat(tx.amount);
  if (!dbId || !leaderId) return {status:'error', message:'Taarifa za akaunti hazijakamilika'};
  if (type !== 'Income' && type !== 'Expense') return {status:'error', message:'Aina ya muamala si sahihi'};
  if (!isFinite(amount) || amount <= 0 || !tx.date) return {status:'error', message:'Kiasi na tarehe ni lazima'};
  var transactionDescription = String(tx.description || '').trim();
  if (type === 'Income' && !memberId) return {status:'error', message:'Chagua mwanachama kwa mapato'};
  if (type === 'Expense' && !memberId && !transactionDescription) return {status:'error', message:'Kwa MATUMIZI, chagua mwanachama au jaza maelezo; huwezi kuacha vyote wazi'};

  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName('Settings');
  var settings = settingsSheet ? getSettings(settingsSheet) : {};
  if (String(settings['Account Type'] || 'organization').toLowerCase() !== 'organization') {
    return {status:'error', message:'Ruhusa hii inapatikana kwenye akaunti za Organization pekee'};
  }
  var leaderCheck = checkUserLeadership({dbId:dbId, memberId:leaderId});
  if (!leaderCheck || leaderCheck.status !== 'success' || !leaderCheck.isLeader || !leaderCheck.canAddTransaction) {
    return {status:'error', message:'Huna ruhusa ya kuongeza muamala. Mmiliki hajakuruhusu huduma hii'};
  }

  var membersSheet = ss.getSheetByName('Members');
  var membersValues = membersSheet ? membersSheet.getDataRange().getValues() : [];
  if (membersValues.length < 2) return {status:'error', message:'Taarifa za wanachama hazikupatikana'};
  var mh = membersValues[0];
  var midx = mh.indexOf('Member ID'); if (midx < 0) midx = 0;
  var nidx = mh.indexOf('Full Name'); if (nidx < 0) nidx = 1;
  var leaderName = '', targetName = '';
  for (var mi=1; mi<membersValues.length; mi++) {
    var id = String(membersValues[mi][midx] || '');
    if (id === String(leaderId)) leaderName = _decryptPII(membersValues[mi][nidx]);
    if (memberId && id === memberId) targetName = _decryptPII(membersValues[mi][nidx]);
  }
  if (!leaderName) return {status:'error', message:'Taarifa za kiongozi hazikupatikana'};
  if (memberId && !targetName) return {status:'error', message:'Mwanachama aliyechaguliwa hakupatikana'};

  var sheet = ss.getSheetByName('Transactions');
  if (!sheet) return {status:'error', message:'Transactions sheet not found'};
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  var rollbackTransactionRow=-1, rollbackAmountBefore=null, rollbackDescriptionBefore=null;
  var rollbackNewTransaction=false, historyCommitted=false;
  try {
    // Re-check after acquiring the global financial lock so a just-revoked permission cannot slip through.
    var lockedLeaderCheck=checkUserLeadership({dbId:dbId,memberId:leaderId});
    if(!lockedLeaderCheck || !lockedLeaderCheck.isLeader || !lockedLeaderCheck.canAddTransaction) return {status:'error',message:'Ruhusa ya kuongeza muamala haipo tena'};
    var requestId=String(data.requestId||'').trim();
    var preHistory=ss.getSheetByName('Leader_Portal_Transaction_History');
    if(requestId && preHistory && preHistory.getLastRow()>1){
      var preValues=preHistory.getDataRange().getValues(),preHeaders=preValues[0].map(function(v){return String(v||'').trim();}),requestIdx=preHeaders.indexOf('Request ID'),preTxnIdx=preHeaders.indexOf('Transaction ID');
      if(requestIdx>=0){
        for(var pr=1;pr<preValues.length;pr++){
          if(String(preValues[pr][requestIdx]||'')===requestId){
            return {status:'success',message:'Ombi hili lilikuwa limehifadhiwa tayari; halijaongezwa mara ya pili',transactionId:preTxnIdx>=0?preValues[pr][preTxnIdx]:'',duplicate:true};
          }
        }
      }
    }
    var values = sheet.getDataRange().getValues();
    if (!values.length) return {status:'error', message:'Vichwa vya Transactions havipo'};
    var headers = values[0].map(function(v){return String(v || '').trim();});
    var idx = {
      id: headers.indexOf('Transaction ID'), member: headers.indexOf('Member ID'), memberName: headers.indexOf('Member Name'),
      type: headers.indexOf('Transaction Type'), amount: headers.indexOf('Amount'), currency: headers.indexOf('Currency'),
      description: headers.indexOf('Description'), date: headers.indexOf('Date'), category: headers.indexOf('Category'), status: headers.indexOf('Status')
    };
    if (idx.id < 0) idx.id = headers.indexOf('ID');
    if (idx.id < 0 || idx.type < 0 || idx.amount < 0 || idx.date < 0 || idx.category < 0 || idx.member < 0) {
      return {status:'error', message:'Muundo wa Transactions hauendani na mfumo'};
    }
    var category = 'Membership Fee';
    var transactionId = '';
    var operation = 'NEW_TRANSACTION';
    var rowNumber = -1;
    var baseAmountBeforeHistory = 0;

    // Ada ya uanachama: jumlisha kwenye rekodi iliyopo ya mwanachama huyo.
    // Kila ongezeko lina audit trail yake kwenye Leader_Portal_Transaction_History.
    if (type === 'Income') {
      for (var r=1; r<values.length; r++) {
        if (String(values[r][idx.member] || '') === memberId &&
            String(values[r][idx.type] || '') === 'Income' &&
            ['Ada ya Uanachama','Membership Fee'].indexOf(String(values[r][idx.category] || '')) >= 0) {
          rowNumber = r + 1;
          transactionId = String(values[r][idx.id] || '');
          var amountBeforeAdd = parseFloat(values[r][idx.amount]) || 0;
          var newTotal = amountBeforeAdd + amount;
          rollbackTransactionRow=rowNumber;
          rollbackAmountBefore=amountBeforeAdd;
          rollbackDescriptionBefore=idx.description>=0?String(values[r][idx.description]||''):null;
          sheet.getRange(rowNumber, idx.amount + 1).setValue(newTotal);
          baseAmountBeforeHistory = amountBeforeAdd;
          if (idx.description >= 0 && tx.description) {
            var oldDesc = String(values[r][idx.description] || '');
            var addDesc = 'Ongezeko ' + amount + ' TZS (' + tx.date + ') - limeongezwa na ' + leaderName;
            sheet.getRange(rowNumber, idx.description + 1).setValue(oldDesc ? oldDesc + '; ' + addDesc : addDesc);
          }
          operation = 'MEMBERSHIP_FEE_AGGREGATED';
          break;
        }
      }
    }

    if (rowNumber < 0) {
      transactionId = 'TXN' + new Date().getTime().toString().slice(-8) + Math.floor(Math.random()*1000).toString().padStart(3,'0');
      var existingIds = {};
      for (var q=1; q<values.length; q++) existingIds[String(values[q][idx.id])] = true;
      while (existingIds[transactionId]) transactionId = 'TXN' + new Date().getTime().toString().slice(-8) + Math.floor(Math.random()*1000).toString().padStart(3,'0');
      var row = new Array(headers.length).fill('');
      function put(col, value) { if (col >= 0) row[col] = value; }
      put(idx.id, transactionId);
      put(idx.member, memberId || '');
      put(idx.memberName, memberId ? _encryptPII(targetName) : '');
      put(idx.type, type);
      put(idx.amount, amount);
      put(idx.currency, 'TZS');
      put(idx.description, String(tx.description || (type === 'Income' ? 'Ada ya Uanachama imeongezwa na ' + leaderName : 'Matumizi yameongezwa na ' + leaderName)));
      put(idx.date, tx.date);
      put(idx.category, category);
      put(idx.status, 'Completed');
      rollbackTransactionRow=sheet.getLastRow()+1;
      rollbackNewTransaction=true;
      sheet.appendRow(row);
    }

    var historyName = 'Leader_Portal_Transaction_History';
    var history = ss.getSheetByName(historyName);
    var historyHeaders = ['History ID','Timestamp','Transaction ID','Operation','Transaction Type','Category','Target Member ID','Target Member Name','Amount Added (TZS)','Transaction Date','Description','Added By Member ID','Added By Name','Status','Base Amount Before History','Edited At','Edited By','Deleted At','Deleted By','Request ID'];
    if (!history) history = ss.insertSheet(historyName);
    if (history.getLastRow() === 0) history.getRange(1,1,1,historyHeaders.length).setValues([historyHeaders]);
    else {
      var hh = history.getRange(1,1,1,history.getLastColumn()).getValues()[0].map(String);
      historyHeaders.forEach(function(header){ if (hh.indexOf(header) < 0) { history.getRange(1, history.getLastColumn()+1).setValue(header); hh.push(header); } });
    }
    // Andika kwa kufuata majina halisi ya vichwa (si kutegemea mpangilio wa columns),
    // ili historia ibaki sahihi hata kama sheet ya zamani ina columns za ziada.
    var finalHistoryHeaders = history.getRange(1, 1, 1, history.getLastColumn()).getValues()[0].map(function(v){ return String(v || '').trim(); });
    if (rowNumber > 0) {
      var existingHistoryRows = history.getLastRow() > 1 ? history.getRange(2,1,history.getLastRow()-1,history.getLastColumn()).getValues() : [];
      var existingHistoryTotal = 0;
      var hIdIdx = finalHistoryHeaders.indexOf('Transaction ID'), hAmountIdx = finalHistoryHeaders.indexOf('Amount Added (TZS)'), hStatusIdx = finalHistoryHeaders.indexOf('Status');
      existingHistoryRows.forEach(function(hr) {
        if (hIdIdx >= 0 && String(hr[hIdIdx] || '') === transactionId && (hStatusIdx < 0 || String(hr[hStatusIdx] || 'ACTIVE').toUpperCase() !== 'DELETED') && hAmountIdx >= 0) existingHistoryTotal += Number(hr[hAmountIdx]) || 0;
      });
      baseAmountBeforeHistory = Math.max(0, amountBeforeAdd - existingHistoryTotal);
    }
    var historyRow = new Array(finalHistoryHeaders.length).fill('');
    var historyRecord = {
      'History ID': Utilities.getUuid(),
      'Timestamp': new Date(),
      'Transaction ID': transactionId,
      'Operation': operation,
      'Transaction Type': type,
      'Category': category,
      'Target Member ID': memberId || '',
      'Target Member Name': memberId ? targetName : '',
      'Amount Added (TZS)': amount,
      'Transaction Date': tx.date,
      'Description': transactionDescription,
      'Added By Member ID': leaderId,
      'Added By Name': leaderName,
      'Status': 'ACTIVE',
      'Base Amount Before History': baseAmountBeforeHistory,
      'Request ID': requestId
    };
    Object.keys(historyRecord).forEach(function(key) {
      var historyColumn = finalHistoryHeaders.indexOf(key);
      if (historyColumn >= 0) historyRow[historyColumn] = historyRecord[key];
    });
    history.appendRow(historyRow);
    SpreadsheetApp.flush();
    historyCommitted=true;

    var statusCheck = type === 'Income' ? checkMemberStatusAgainstMinimum({dbId:dbId, memberId:memberId}) : null;
    return {status:'success', message: operation === 'MEMBERSHIP_FEE_AGGREGATED' ? 'Ada ya Uanachama imeongezwa kwenye jumla iliyokuwepo; historia imehifadhiwa' : 'Muamala umeongezwa kikamilifu; historia imehifadhiwa', transactionId:transactionId, operation:operation, memberStatusUpdate:statusCheck && statusCheck.details ? statusCheck.details : null};
  } catch(e) {
    if(!historyCommitted && rollbackTransactionRow>0){
      try {
        if(rollbackNewTransaction){
          if(rollbackTransactionRow<=sheet.getLastRow()) sheet.deleteRow(rollbackTransactionRow);
        } else {
          if(rollbackAmountBefore!==null) sheet.getRange(rollbackTransactionRow,idx.amount+1).setValue(rollbackAmountBefore);
          if(idx.description>=0 && rollbackDescriptionBefore!==null) sheet.getRange(rollbackTransactionRow,idx.description+1).setValue(rollbackDescriptionBefore);
        }
        SpreadsheetApp.flush();
      } catch(rollbackError) {
        return {status:'error',message:'Hitilafu imetokea na mfumo umeshindwa kuthibitisha urejeshaji wa hesabu. Usirudie muamala; wasiliana na Msimamizi akague Transaction ID. Maelezo: '+e.message+' | Rollback: '+rollbackError.message};
      }
    }
    return {status:'error',message:'Muamala haujakamilika; mfumo umejaribu kurejesha hali ya awali. '+e.message};
  } finally {
    lock.releaseLock();
  }
}


// Historia ya miamala kwa Msimamizi wa Akaunti. Hurejesha audit trail ya Transaction ID moja.
function _assertHistoryOwner_(dbId, actorEmail) {
  actorEmail=String(actorEmail||'').trim().toLowerCase();
  if(!dbId||!actorEmail)return {ok:false,message:'Taarifa za msimamizi hazijakamilika'};
  var users=getUsersSheet().getDataRange().getValues();
  for(var i=1;i<users.length;i++){
    var email=String(_decryptPII(users[i][0])||users[i][0]||'').trim().toLowerCase();
    if(String(users[i][2]||'').trim()===String(dbId)&&email===actorEmail)return {ok:true,name:String(_decryptPII(users[i][3])||users[i][3]||email)};
  }
  return {ok:false,message:'Ruhusa imekataliwa. Mmiliki/Msimamizi wa akaunti pekee ndiye anayeruhusiwa'};
}
function _ensureLeaderHistorySchema_(sheet) {
  var required=['History ID','Status','Base Amount Before History','Edited At','Edited By','Deleted At','Deleted By'];
  if(sheet.getLastRow()===0){sheet.getRange(1,1,1,required.length).setValues([required]);}
  var headers=sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
  required.forEach(function(h){if(headers.indexOf(h)<0){sheet.getRange(1,sheet.getLastColumn()+1).setValue(h);headers.push(h);}});
  var idIdx=headers.indexOf('History ID'),stIdx=headers.indexOf('Status');
  if(sheet.getLastRow()>1){var rows=sheet.getRange(2,1,sheet.getLastRow()-1,sheet.getLastColumn()).getValues();for(var i=0;i<rows.length;i++){if(idIdx>=0&&!rows[i][idIdx])sheet.getRange(i+2,idIdx+1).setValue(Utilities.getUuid());if(stIdx>=0&&!rows[i][stIdx])sheet.getRange(i+2,stIdx+1).setValue('ACTIVE');}}
  return sheet.getRange(1,1,1,sheet.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
}
function getLeaderPortalTransactionHistory(data) {
  var dbId = String(data.dbId || '');
  var txnId = String(data.transactionId || '');
  if (!dbId || !txnId) return {status:'error', message:'Taarifa za muamala hazijakamilika'};

  var auth = _assertHistoryOwner_(dbId, data.actorEmail);
  if (!auth.ok) return {status:'error', message:auth.message};

  var ss = SpreadsheetApp.openById(dbId);
  var settings = ss.getSheetByName('Settings');
  var cfg = settings ? getSettings(settings) : {};
  if (String(cfg['Account Type'] || 'organization').toLowerCase() !== 'organization') {
    return {status:'error', message:'Historia hii inapatikana kwenye akaunti za Organization pekee'};
  }

  var txSheet = ss.getSheetByName('Transactions');
  if (!txSheet || txSheet.getLastRow() < 2) return {status:'error', message:'Muamala haukupatikana'};
  var txValues = txSheet.getDataRange().getValues();
  var txHeaders = txValues.shift().map(function(v){ return String(v || '').trim(); });
  var txIdCol = txHeaders.indexOf('Transaction ID');
  if (txIdCol < 0) txIdCol = txHeaders.indexOf('ID');
  var txRow = null;
  txValues.some(function(row) {
    if (txIdCol >= 0 && String(row[txIdCol] || '') === txnId) {
      txRow = row;
      return true;
    }
    return false;
  });
  if (!txRow) return {status:'error', message:'Muamala haukupatikana'};

  var history = [];
  var leaderSheet = ss.getSheetByName('Leader_Portal_Transaction_History');
  if (leaderSheet && leaderSheet.getLastRow() > 1) {
    var leaderHeaders = _ensureLeaderHistorySchema_(leaderSheet);
    var leaderRows = leaderSheet.getRange(2,1,leaderSheet.getLastRow()-1,leaderSheet.getLastColumn()).getValues();
    var leaderTxnCol = leaderHeaders.indexOf('Transaction ID');
    leaderRows.forEach(function(row) {
      if (leaderTxnCol < 0 || String(row[leaderTxnCol] || '') !== txnId) return;
      var item = {};
      leaderHeaders.forEach(function(header, index) { item[header] = row[index]; });
      item.Audit = [];
      item['History Source'] = 'LEADER_PORTAL';
      history.push(item);
    });
  }

  // Ongeza matukio ya Mmiliki/Msimamizi kwa Transaction ID hiyo hiyo.
  // Hizi ni audit events, si miamala mipya; hazibadilishi jumla za fedha.
  var activitySheet = ss.getSheetByName('Member_Transaction_Activity_History');
  if (activitySheet && activitySheet.getLastRow() > 1) {
    var activityValues = activitySheet.getDataRange().getValues();
    var activityHeaders = activityValues.shift().map(function(v){ return String(v || '').trim(); });
    var activityTxnCol = activityHeaders.indexOf('Transaction ID');
    activityValues.forEach(function(row) {
      if (activityTxnCol < 0 || String(row[activityTxnCol] || '') !== txnId) return;
      var activity = {};
      activityHeaders.forEach(function(header, index) { activity[header] = row[index]; });

      var action = String(activity.Action || 'SHUGHULI YA MUAMALA');
      var amountBefore = Number(activity['Amount Before']) || 0;
      var amountAfter = Number(activity['Amount After']) || 0;
      var isDeleted = action.toUpperCase().indexOf('IMEFUTWA') !== -1;
      var isOwnerAddition = action.toUpperCase().indexOf('MUAMALA UMEONGEZWA') === 0;
      var incrementalAmount = isOwnerAddition ? Math.max(0, amountAfter - amountBefore) : (isDeleted ? amountBefore : (amountAfter || amountBefore));
      var displayAmount = incrementalAmount;

      history.push({
        'History ID': activity['Activity ID'] || '',
        'Timestamp': activity.Timestamp || '',
        'Transaction ID': txnId,
        'Operation': action,
        'Transaction Type': activity['Transaction Type'] || '',
        'Category': activity.Category || '',
        'Target Member ID': activity['Member ID'] || '',
        'Target Member Name': '',
        'Amount Added (TZS)': displayAmount,
        'Transaction Date': activity['Transaction Date'] || activity.Timestamp || '',
        'Description': isDeleted
          ? (activity['Description Before'] || activity['Description After'] || 'Muamala umefutwa')
          : (activity['Description After'] || activity['Description Before'] || ''),
        'Added By Member ID': '',
        'Added By Name': activity['Actor Name'] || activity['Actor Email'] || 'Mmiliki/Msimamizi',
        'Status': String(activity.Status || (isDeleted ? 'DELETED' : 'ACTIVE')),
        'Edited By': activity['Edited By'] || (action.toUpperCase().indexOf('UMEHARIRIWA') !== -1 ? (activity['Actor Name'] || activity['Actor Email'] || '') : ''),
        'Edited At': activity['Edited At'] || (action.toUpperCase().indexOf('UMEHARIRIWA') !== -1 ? activity.Timestamp : ''),
        'Deleted By': activity['Deleted By'] || (isDeleted ? (activity['Actor Name'] || activity['Actor Email'] || '') : ''),
        'Deleted At': activity['Deleted At'] || (isDeleted ? activity.Timestamp : ''),
        'Can Manage': isOwnerAddition && String(activity.Status || 'ACTIVE').toUpperCase() !== 'DELETED',
        'Audit': [{
          'Timestamp': activity.Timestamp || '',
          'Action': action,
          'Actor Name': activity['Actor Name'] || '',
          'Actor Email': activity['Actor Email'] || '',
          'Before Amount': amountBefore,
          'After Amount': amountAfter
        }],
        'History Source': 'OWNER_ADMIN_ACTIVITY'
      });
    });
  }

  // Panga kwa muda mpya kwanza na zuia kurudia event ileile endapo data
  // imeingizwa kwenye zaidi ya chanzo kimoja.
  var seen = {};
  history = history.filter(function(item) {
    var key = String(item['History ID'] || '') + '|' +
      String(item['History Source'] || '') + '|' +
      String(item.Timestamp || '');
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  });
  history.sort(function(a,b) {
    return new Date(b.Timestamp || b['Transaction Date'] || 0).getTime() -
      new Date(a.Timestamp || a['Transaction Date'] || 0).getTime();
  });

  var transaction = {};
  txHeaders.forEach(function(header, index) { transaction[header] = txRow[index]; });
  return {status:'success', history:history, transaction:transaction};
}
function manageLeaderPortalHistory(data) {
  var dbId=String(data.dbId||''),email=String(data.actorEmail||'').trim().toLowerCase(),historyId=String(data.historyId||''),action=String(data.historyAction||'').toLowerCase();
  if(!dbId||!historyId||['edit','delete'].indexOf(action)<0)return {status:'error',message:'Ombi la historia halijakamilika'};
  var auth=_assertHistoryOwner_(dbId,email);if(!auth.ok)return {status:'error',message:auth.message};
  var ss=SpreadsheetApp.openById(dbId),settings=ss.getSheetByName('Settings'),cfg=settings?getSettings(settings):{};if(String(cfg['Account Type']||'organization').toLowerCase()!=='organization')return {status:'error',message:'Ruhusa hii ni ya Organization pekee'};

  // Owner/admin top-ups are separate activity records. Edit/delete only their
  // delta, never the full accumulated Transactions.Amount.
  var ownerActivitySheet=ss.getSheetByName('Member_Transaction_Activity_History');
  if(ownerActivitySheet && ownerActivitySheet.getLastRow()>1){
    var ownerActivityLock=LockService.getScriptLock();ownerActivityLock.waitLock(30000);
    try{
    var activityHeaders=ownerActivitySheet.getRange(1,1,1,ownerActivitySheet.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
    var activityData=ownerActivitySheet.getDataRange().getValues(),activityCols={};
    activityHeaders.forEach(function(h,i){activityCols[h]=i;});
    var activityRow=-1,activityRecord=null;
    for(var oi=1;oi<activityData.length;oi++){
      if(String(activityData[oi][activityCols['Activity ID']]||'')===historyId){activityRow=oi+1;activityRecord=activityData[oi];break;}
    }
    if(activityRow>0){
      var actionName=String(activityRecord[activityCols.Action]||'').toUpperCase();
      if(actionName.indexOf('MUAMALA UMEONGEZWA')!==0)return {status:'error',message:'Shughuli hii ni kumbukumbu ya ukaguzi tu; haiwezi kuhaririwa au kufutwa kama nyongeza ya fedha'};
      var statusCol=activityCols.Status;
      if(statusCol===undefined){statusCol=activityHeaders.length;ownerActivitySheet.getRange(1,statusCol+1).setValue('Status');activityHeaders.push('Status');activityCols.Status=statusCol;}
      ['Edited At','Edited By','Deleted At','Deleted By'].forEach(function(h){
        if(activityCols[h]===undefined){activityCols[h]=activityHeaders.length;ownerActivitySheet.getRange(1,activityHeaders.length+1).setValue(h);activityHeaders.push(h);}
      });
      if(String(activityRecord[activityCols.Status]||'ACTIVE').toUpperCase()==='DELETED')return {status:'error',message:'Nyongeza hii tayari imefutwa kwenye hesabu'};
      var txnId=String(activityRecord[activityCols['Transaction ID']]||'');
      var txSheet=ss.getSheetByName('Transactions');
      if(!txSheet || txSheet.getLastRow()<2)return {status:'error',message:'Muamala mkuu haukupatikana'};
      var txValues=txSheet.getDataRange().getValues(),txHeaders=txValues[0].map(function(v){return String(v||'').trim();});
      var txnCol=txHeaders.indexOf('Transaction ID');if(txnCol<0)txnCol=txHeaders.indexOf('ID');
      var amountCol=txHeaders.indexOf('Amount'),txRow=-1;
      if(txnCol<0 || amountCol<0)return {status:'error',message:'Safu za Transaction ID au Amount hazikupatikana'};
      for(var ti=1;ti<txValues.length;ti++){if(String(txValues[ti][txnCol]||'')===txnId){txRow=ti+1;break;}}
      if(txRow<0)return {status:'error',message:'Muamala mkuu haukupatikana'};
      var oldBefore=Number(activityRecord[activityCols['Amount Before']])||0;
      var oldAfter=Number(activityRecord[activityCols['Amount After']])||0;
      var oldDelta=Math.max(0,oldAfter-oldBefore);
      var currentTotal=Number(txSheet.getRange(txRow,amountCol+1).getValue())||0;
      var actorLabel=auth.name+' ('+email+')';
      var oldActivityDate=activityRecord[activityCols.Timestamp]||new Date();
      var auditSheet=ss.getSheetByName('Member_Transaction_Activity_Audit');
      var auditHeaders=['Timestamp','Activity ID','Transaction ID','Action','Actor Email','Actor Name','Before Increment','After Increment','Transaction Total Before','Transaction Total After','Before Description','After Description'];
      if(!auditSheet)auditSheet=ss.insertSheet('Member_Transaction_Activity_Audit');
      if(auditSheet.getLastRow()===0)auditSheet.getRange(1,1,1,auditHeaders.length).setValues([auditHeaders]);
      var auditExisting=auditSheet.getRange(1,1,1,auditSheet.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
      auditHeaders.forEach(function(h){if(auditExisting.indexOf(h)<0){auditSheet.getRange(1,auditSheet.getLastColumn()+1).setValue(h);auditExisting.push(h);}});
      var newDelta=oldDelta,newTotal=currentTotal,newDescription=String(activityRecord[activityCols['Description After']]||'');
      if(action==='edit'){
        newDelta=Number(data.amount);
        if(!isFinite(newDelta)||newDelta<=0)return {status:'error',message:'Kiasi kipya cha nyongeza si sahihi'};
        newTotal=currentTotal-oldDelta+newDelta;
        if(newTotal<0)return {status:'error',message:'Mabadiliko haya yatasababisha salio hasi'};
        if(data.description!==undefined)newDescription=String(data.description);
        txSheet.getRange(txRow,amountCol+1).setValue(newTotal);
        ownerActivitySheet.getRange(activityRow,activityCols['Amount After']+1).setValue(oldBefore+newDelta);
        if(activityCols['Description After']!==undefined)ownerActivitySheet.getRange(activityRow,activityCols['Description After']+1).setValue(newDescription);
        if(data.date!==undefined && activityCols['Transaction Date']!==undefined)ownerActivitySheet.getRange(activityRow,activityCols['Transaction Date']+1).setValue(data.date);
        ownerActivitySheet.getRange(activityRow,activityCols['Edited At']+1).setValue(new Date());
        ownerActivitySheet.getRange(activityRow,activityCols['Edited By']+1).setValue(actorLabel);
      }else{
        newDelta=0;newTotal=currentTotal-oldDelta;
        if(newTotal<0)return {status:'error',message:'Haiwezekani kufuta nyongeza: kiasi cha muamala mkuu hakilingani'};
        txSheet.getRange(txRow,amountCol+1).setValue(newTotal);
        ownerActivitySheet.getRange(activityRow,activityCols.Status+1).setValue('DELETED');
        ownerActivitySheet.getRange(activityRow,activityCols['Deleted At']+1).setValue(new Date());
        ownerActivitySheet.getRange(activityRow,activityCols['Deleted By']+1).setValue(actorLabel);
      }
      var auditObj={'Timestamp':new Date(),'Activity ID':historyId,'Transaction ID':txnId,'Action':action.toUpperCase(),'Actor Email':email,'Actor Name':auth.name,'Before Increment':oldDelta,'After Increment':newDelta,'Transaction Total Before':currentTotal,'Transaction Total After':newTotal,'Before Description':activityRecord[activityCols['Description After']]||'','After Description':newDescription};
      var auditRow=new Array(auditExisting.length).fill('');Object.keys(auditObj).forEach(function(k){var ai=auditExisting.indexOf(k);if(ai>=0)auditRow[ai]=auditObj[k];});auditSheet.appendRow(auditRow);
      return {status:'success',message:action==='edit'?'Nyongeza imehaririwa; kiasi tofauti pekee kimebadilishwa':'Nyongeza imefutwa; kiasi chake pekee kimekatwa kwenye muamala mkuu',newTransactionAmount:newTotal,adjustedIncrement:newDelta};
    }
    }finally{ownerActivityLock.releaseLock();}
  }

  var sh=ss.getSheetByName('Leader_Portal_Transaction_History');if(!sh||sh.getLastRow()<2)return {status:'error',message:'Historia haikupatikana'};
  var lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    var headers=_ensureLeaderHistorySchema_(sh),values=sh.getDataRange().getValues(),c={};headers.forEach(function(h,i){c[h]=i;});var rn=-1,rec=null;
    for(var i=1;i<values.length;i++){if(String(values[i][c['History ID']]||'')===historyId){rn=i+1;rec=values[i];break;}}if(rn<0)return {status:'error',message:'Historia haikupatikana'};
    if(String(rec[c.Status]||'ACTIVE').toUpperCase()==='DELETED')return {status:'error',message:'Historia hii tayari imefutwa'};
    var txnId=String(rec[c['Transaction ID']]||''),tx=ss.getSheetByName('Transactions'),tv=tx.getDataRange().getValues(),th=tv[0].map(function(v){return String(v||'').trim();}),idc=th.indexOf('Transaction ID');if(idc<0)idc=th.indexOf('ID');var amountc=th.indexOf('Amount'),tr=-1,trow=null;
    for(var t=1;t<tv.length;t++){if(idc>=0&&String(tv[t][idc]||'')===txnId){tr=t+1;trow=tv[t];break;}}if(tr<0)return {status:'error',message:'Muamala mkuu haupo'};
    var before={};headers.forEach(function(h,j){before[h]=rec[j];});var sum=0;
    for(var k=1;k<values.length;k++){if(String(values[k][c['Transaction ID']]||'')===txnId&&String(values[k][c.Status]||'ACTIVE').toUpperCase()!=='DELETED')sum+=Number(values[k][c['Amount Added (TZS)']])||0;}
    var base=Number(rec[c['Base Amount Before History']]);if(!rec[c['Base Amount Before History']]&&isFinite(Number(trow[amountc])))base=Math.max(0,Number(trow[amountc])-sum);
    if(action==='edit'){
      var amount=Number(data.amount);if(!isFinite(amount)||amount<=0)return {status:'error',message:'Kiasi kipya si sahihi'};
      sh.getRange(rn,c['Amount Added (TZS)']+1).setValue(amount);if(data.date!==undefined)sh.getRange(rn,c['Transaction Date']+1).setValue(data.date);if(data.description!==undefined)sh.getRange(rn,c.Description+1).setValue(String(data.description));
      sh.getRange(rn,c['Edited At']+1).setValue(new Date());sh.getRange(rn,c['Edited By']+1).setValue(auth.name+' ('+email+')');
    }else{
      sh.getRange(rn,c.Status+1).setValue('DELETED');sh.getRange(rn,c['Deleted At']+1).setValue(new Date());sh.getRange(rn,c['Deleted By']+1).setValue(auth.name+' ('+email+')');
    }
    var after=sh.getDataRange().getValues(),ah=after.shift().map(function(v){return String(v||'').trim();}),ix={};ah.forEach(function(h,j){ix[h]=j;});var active=0;
    after.forEach(function(r){if(String(r[ix['Transaction ID']]||'')===txnId&&String(r[ix.Status]||'ACTIVE').toUpperCase()!=='DELETED')active+=Number(r[ix['Amount Added (TZS)']])||0;});
    var newTotal=base+active;tx.getRange(tr,amountc+1).setValue(newTotal);
    var audit=ss.getSheetByName('Leader_Portal_History_Audit');var auditHeaders=['Timestamp','History ID','Transaction ID','Action','Actor Email','Actor Name','Before Amount','After Amount','Before Date','After Date','Before Description','After Description','Before Status','After Status'];if(!audit)audit=ss.insertSheet('Leader_Portal_History_Audit');if(audit.getLastRow()===0)audit.getRange(1,1,1,auditHeaders.length).setValues([auditHeaders]);
    var aheaders=audit.getRange(1,1,1,audit.getLastColumn()).getValues()[0].map(String);auditHeaders.forEach(function(h){if(aheaders.indexOf(h)<0){audit.getRange(1,audit.getLastColumn()+1).setValue(h);aheaders.push(h);}});
    var afterRow=sh.getRange(rn,1,1,sh.getLastColumn()).getValues()[0],afterObj={};headers.forEach(function(h,j){afterObj[h]=afterRow[j];});var ar=new Array(aheaders.length).fill('');var auditObj={'Timestamp':new Date(),'History ID':historyId,'Transaction ID':txnId,'Action':action.toUpperCase(),'Actor Email':email,'Actor Name':auth.name,'Before Amount':before['Amount Added (TZS)'],'After Amount':afterObj['Amount Added (TZS)'],'Before Date':before['Transaction Date'],'After Date':afterObj['Transaction Date'],'Before Description':before.Description||'','After Description':afterObj.Description||'','Before Status':before.Status||'ACTIVE','After Status':afterObj.Status||'ACTIVE'};Object.keys(auditObj).forEach(function(k){var j=aheaders.indexOf(k);if(j>=0)ar[j]=auditObj[k];});audit.appendRow(ar);
    return {status:'success',message:action==='edit'?'Historia imehaririwa na hesabu imesasishwa':'Historia imefutwa kwenye hesabu; kumbukumbu imehifadhiwa',newTransactionAmount:newTotal};
  }finally{lock.releaseLock();}
}


function updateMemberSelfServiceInfo(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var updates = data.updates || {};
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  var values = membersSheet.getDataRange().getValues();
  var headers = values[0];
  var memberRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === memberId) { memberRow = i; break; }
  }
  if (memberRow === -1) {
    return {status: "error", message: "Mwanachama hakupatikana"};
  }
  
  var allowedFields = ["Phone", "Email", "NIDA Number", "Address"];
  var updatedFields = [];
  
  for (var field in updates) {
    if (allowedFields.indexOf(field) === -1) continue;
    var colIdx = headers.indexOf(field);
    if (colIdx === -1) continue;
    
    var currentValue = (values[memberRow][colIdx] || "").toString().trim();
    if (currentValue !== "") continue; // TAYARI ina thamani - HAIWEZI kuhaririwa (Item 6)
    
    var newValue = (updates[field] || "").toString().trim();
    if (!newValue) continue;
    
    if (field === "NIDA Number" && !_isValidNidaFormat(newValue)) {
      return {status: "error", message: "Namba ya NIDA siyo sahihi/kamili"};
    }
    
    membersSheet.getRange(memberRow + 1, colIdx + 1).setValue(
      (field === "Phone" || field === "Email" || field === "NIDA Number" || field === "Address") ? _encryptPII(newValue) : newValue
    );
    updatedFields.push(field);
  }
  
  if (updatedFields.length === 0) {
    return {status: "error", message: "Hakuna taarifa mpya zilizoongezwa (sehemu hizo tayari zina thamani, au hazikujazwa)"};
  }
  
  _logDevActivity("Taarifa Zimebadilishwa", "Sehemu: " + updatedFields.join(", "), "Mwanachama", _decryptPII(values[memberRow][headers.indexOf("Full Name")]), dbId);
  
  return {status: "success", message: "Taarifa zimeongezwa kikamilifu", updatedFields: updatedFields};
}

// Item 6: Mwanachama anabadilisha Nenosiri lake mwenyewe
function changeMemberAccountPassword(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var currentPassword = data.currentPassword;
  var newPassword = data.newPassword;
  
  if (!_isStrongPassword(newPassword)) {
    return {status: "error", message: _passwordStrengthMessage()};
  }
  
  var membersIndexSheet = getMembersIndexSheet();
  var values = membersIndexSheet.getDataRange().getValues();
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][3] === dbId && (values[i][1] || "").toString() === memberId.toString()) {
      var vr = _verifyPassword(currentPassword, values[i][2]);
      if (!vr.valid) {
        return {status: "error", message: "Nenosiri la sasa si sahihi"};
      }
      membersIndexSheet.getRange(i + 1, 3).setValue(_hashPassword(newPassword));
      _logDevActivity("Nenosiri Limebadilishwa", "", "Mwanachama", _decryptPII(values[i][4]), dbId);
      return {status: "success", message: "Nenosiri limebadilishwa kikamilifu"};
    }
  }
  
  return {status: "error", message: "Akaunti haikupatikana"};
}

// Item 6: Mwanachama anabadilisha Picha yake ya Wasifu mwenyewe
function updateMemberOwnProfilePicture(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var profilePicture = data.profilePicture || "";
  
  var pictureSizeError = _checkCellSizeLimit(profilePicture, "Wasifu");
  if (pictureSizeError) {
    return {status: "error", message: pictureSizeError};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  _ensureProfilePictureColumn(membersSheet);
  
  var values = membersSheet.getDataRange().getValues();
  var headers = values[0];
  var photoColIdx = headers.indexOf("Profile Picture");
  var memberRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === memberId) { memberRow = i; break; }
  }
  if (memberRow === -1) {
    return {status: "error", message: "Mwanachama hakupatikana"};
  }
  
  membersSheet.getRange(memberRow + 1, photoColIdx + 1).setValue(profilePicture);
  return {status: "success", message: "Picha ya Wasifu imesasishwa"};
}

// Item 6: Mwanachama anaomba Mkopo (Akiba/Hisa/Mikopo pekee) - hii INAUNDA OMBI
// (Pending) kwenye Sheet mpya "LoanRequests", SIYO kutoa mkopo moja kwa moja -
// Afisa/Msimamizi ataithibitisha baadaye kupitia Dashboard ya kawaida ya Mikopo
// Item 1-5: Sheet ya "LoanRequests" - self-healing, ikiwa na "columns" zote
// zinazohitajika kwa mchakato mzima wa Ombi->Idhinisho->Fomu iliyosainiwa
function _ensureLoanRequestsSheet(ss) {
  var requestsSheet = ss.getSheetByName("LoanRequests");
  if (!requestsSheet) {
    requestsSheet = ss.insertSheet();
    requestsSheet.setName("LoanRequests");
    requestsSheet.appendRow(["Request ID", "Member ID", "Member Name", "Principal Amount",
      "Loan Term Months", "Reason", "Status", "Requested Date", "Phone", "NIDA Number",
      "Occupation", "Monthly Income", "Guarantor Name", "Guarantor Phone",
      "Guarantor Relationship", "Approved Date", "Signed Form URL", "Loan ID",
      "Uploaded Form URL", "Uploaded Contract URL", "Rejection Reason",
      "Cancellation Reason", "Cancelled Date", "Disbursement Method",
      "Mobile Money Number", "Bank Name", "Bank Account Number", "Recipient Name"]);
    return requestsSheet;
  }
  // Self-healing: ongeza "columns" zozote zinazokosekana kwa akaunti za zamani
  var headers = requestsSheet.getRange(1, 1, 1, requestsSheet.getLastColumn()).getValues()[0];
  var required = ["Request ID", "Member ID", "Member Name", "Principal Amount",
    "Loan Term Months", "Reason", "Status", "Requested Date", "Phone", "NIDA Number",
    "Occupation", "Monthly Income", "Guarantor Name", "Guarantor Phone",
    "Guarantor Relationship", "Approved Date", "Signed Form URL", "Loan ID",
    "Uploaded Form URL", "Uploaded Contract URL", "Rejection Reason",
    "Cancellation Reason", "Cancelled Date", "Disbursement Method",
    "Mobile Money Number", "Bank Name", "Bank Account Number", "Recipient Name"];
  required.forEach(function(col) {
    if (headers.indexOf(col) === -1) {
      requestsSheet.getRange(1, requestsSheet.getLastColumn() + 1).setValue(col);
      headers.push(col);
    }
  });
  return requestsSheet;
}

// Item 1/2: Orodha ya Maombi ya Mkopo - kwa "tabs" za Inayosubiri/Iliyoidhinishwa
function listLoanRequests(data) {
  var dbId = data.dbId;
  var statusFilter = data.status || null; // "Pending" | "Approved" | "Rejected" | null (zote)
  
  var ss = SpreadsheetApp.openById(dbId);
  var requestsSheet = _ensureLoanRequestsSheet(ss);
  
  var values = requestsSheet.getDataRange().getValues();
  var headers = values.shift();
  var requests = [];
  
  // Item 1: Sasisha data za ZAMANI kiotomatiki
  _autoMigrateEncryption(requestsSheet, headers, values, ["Member Name", "Phone", "NIDA Number",
    "Guarantor Name", "Guarantor Phone", "Mobile Money Number", "Bank Account Number", "Recipient Name"]);
  
  for (var i = 0; i < values.length; i++) {
    var req = {};
    for (var j = 0; j < headers.length; j++) {
      req[headers[j]] = values[i][j];
    }
    _decryptLoanRequestFields(req);
    if (!statusFilter || req["Status"] === statusFilter) {
      requests.push(req);
    }
  }
  
  // Mapya kwanza
  requests.reverse();
  
  return {status: "success", requests: requests};
}

// Item 2/4/5: Idhinisha Ombi la Mkopo - hii inatoa mkopo halisi (kwa kutumia
// disburseLoan iliyopo), kisha inatengeneza Fomu ya Maombi ya Mkopo iliyosainiwa
// (Muhuri/Sahihi endapo vipo kwenye mfumo) na KUDUMU (haifutwi na usafishaji wa
// kiotomatiki), ili Mwanachama aweze kuipakua wakati wowote baadaye.
function approveLoanRequest(data) {
  return _runSerializedFinancialMutation_(_approveLoanRequestUnlocked_, data, 'Kuidhinisha na kutoa mkopo');
}

function _approveLoanRequestUnlocked_(data) {
  var dbId = data.dbId;
  var requestId = data.requestId;
  var sourceFund = data.sourceFund;
  
  if (!sourceFund) {
    return {status: "error", message: "Tafadhali chagua mfuko unaotoa mkopo huu"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var requestsSheet = _ensureLoanRequestsSheet(ss);
  var values = requestsSheet.getDataRange().getValues();
  var headers = values[0];
  
  var reqRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === requestId) { reqRow = i; break; }
  }
  if (reqRow === -1) {
    return {status: "error", message: "Ombi hili halikupatikana"};
  }
  
  var req = {};
  for (var j = 0; j < headers.length; j++) {
    req[headers[j]] = values[reqRow][j];
  }
  _decryptLoanRequestFields(req);
  
  if (req["Status"] !== "Pending") {
    return {status: "error", message: "Ombi hili tayari limeshughulikiwa"};
  }
  
  // Hatua 1: Toa mkopo halisi (kwa kutumia mfumo uliopo wa disburseLoan)
  var disburseResult = _disburseLoanUnlocked_({
    dbId: dbId,
    memberId: req["Member ID"],
    principalAmount: req["Principal Amount"],
    loanTermMonths: req["Loan Term Months"],
    notes: "Kutoka Ombi la Mwanachama: " + req["Reason"],
    sourceFund: sourceFund,
    disbursementMethod: req["Disbursement Method"],
    mobileMoneyNumber: req["Mobile Money Number"],
    bankName: req["Bank Name"],
    bankAccountNumber: req["Bank Account Number"],
    recipientName: req["Recipient Name"]
  });
  
  if (disburseResult.status !== "success") {
    return {status: "error", message: "Imeshindwa kutoa mkopo: " + disburseResult.message};
  }
  
  // Item 1/2: Unganisha Mkopo mpya na Fomu/Mkataba ALIVYOPAKIA Mwanachama tayari
  // (wakati wa kuomba) - moja kwa moja kwenye rekodi ya Mkopo, bila kupakia tena
  // (kuepuka hatari ya kuharibu faili endapo siyo PDF halisi, mfano picha ya skani)
  try {
    var loansSheetForDocs = ss.getSheetByName("Loans");
    if (loansSheetForDocs && disburseResult.loanId) {
      _ensureLoanDocumentColumns(loansSheetForDocs);
      var loanValues = loansSheetForDocs.getDataRange().getValues();
      var loanHeaders = loanValues[0];
      var loanIdColIdx = loanHeaders.indexOf("Loan ID");
      var appFormColIdx = loanHeaders.indexOf("Application Form URL");
      var contractColIdx = loanHeaders.indexOf("Contract URL");
      
      for (var lr = 1; lr < loanValues.length; lr++) {
        if (loanValues[lr][loanIdColIdx] === disburseResult.loanId) {
          if (req["Uploaded Form URL"]) {
            loansSheetForDocs.getRange(lr + 1, appFormColIdx + 1).setValue(req["Uploaded Form URL"]);
          }
          if (req["Uploaded Contract URL"]) {
            loansSheetForDocs.getRange(lr + 1, contractColIdx + 1).setValue(req["Uploaded Contract URL"]);
          }
          break;
        }
      }
    }
  } catch (e) {
    // Endapo kuunganisha nyaraka kumeshindwa, Mkopo bado umeshatolewa kikamilifu
  }
  
  // Hatua 2: Tengeneza Fomu ya Maombi ya Mkopo iliyosainiwa (Item 4/5) - KUDUMU
  var formUrl = "";
  try {
    var settingsSheet = ss.getSheetByName("Settings");
    var settings = getSettings(settingsSheet);
    var organizationName = settings["Organization Name"] || "Kikundi";
    
    var membersSheet = ss.getSheetByName("Members");
    var borrowerInfo = _resolveBorrowerInfo({
      isMember: true,
      memberId: req["Member ID"],
      borrowerOccupation: req["Occupation"],
      guarantorName: req["Guarantor Name"],
      guarantorPhone: req["Guarantor Phone"],
      guarantorRelationship: req["Guarantor Relationship"],
      borrowerIdNumber: req["NIDA Number"]
    }, membersSheet);
    
    if (!borrowerInfo.error) {
      var financials = _computeLoanDocFinancials(req["Principal Amount"], req["Loan Term Months"], settings);
      var repaymentPeriod = req["Loan Term Months"] + " Miezi";
      var customDeclaration = settings["Loan Form Declaration"] || "";
      var logoHtml = _getLogoHeaderHtml(settings, 'form');
      
      var htmlContent = createLoanApplicationFormHTML(organizationName, borrowerInfo, req["Principal Amount"],
        req["Reason"], repaymentPeriod, financials, customDeclaration, logoHtml, settings);
      
      var timestamp = new Date().getTime();
      var safeName = borrowerInfo.name.replace(/[^a-zA-Z0-9]/g, "_");
      // Item 5: "LOANDOC_" prefix - inalinda faili hili KUDUMU dhidi ya usafishaji
      // wa kiotomatiki (tofauti na PDF za "muda mfupi" za Ripoti/Fomu za kawaida),
      // kwa sababu Mwanachama anahitaji kuifikia wakati wowote baadaye
      var reportName = "LOANDOC_" + organizationName.replace(/[^a-zA-Z0-9]/g, "_") + "_Fomu_ya_Mkopo_" + safeName + "_" + timestamp + ".pdf";
      
      var blob = createPDF(htmlContent, reportName);
      var uploadResult = _uploadGeneratedPdfToDrive(blob);
      formUrl = uploadResult.downloadUrl;
    }
  } catch (e) {
    // Endapo kutengeneza fomu kumeshindwa, mkopo bado umeshatolewa kikamilifu -
    // usizuie mchakato, mwacha Msimamizi ajue kupitia ujumbe
  }
  
  // Hatua 3: Sasisha Ombi liwe "Approved"
  var statusColIdx = headers.indexOf("Status");
  var approvedDateColIdx = headers.indexOf("Approved Date");
  var signedFormColIdx = headers.indexOf("Signed Form URL");
  var loanIdColIdx = headers.indexOf("Loan ID");
  
  requestsSheet.getRange(reqRow + 1, statusColIdx + 1).setValue("Approved");
  requestsSheet.getRange(reqRow + 1, approvedDateColIdx + 1).setValue(new Date().toISOString());
  requestsSheet.getRange(reqRow + 1, signedFormColIdx + 1).setValue(formUrl);
  if (disburseResult.loanId) {
    requestsSheet.getRange(reqRow + 1, loanIdColIdx + 1).setValue(disburseResult.loanId);
  }
  
  var message = formUrl
    ? "Mkopo umetolewa na Fomu iliyosainiwa imetengenezwa kikamilifu"
    : "Mkopo umetolewa kikamilifu, lakini Fomu haikutengenezwa (angalia mipangilio ya Muhuri/Sahihi)";
  
  return {status: "success", message: message, formUrl: formUrl};
}

// Item 2: Kataa Ombi la Mkopo
function rejectLoanRequest(data) {
  var dbId = data.dbId;
  var requestId = data.requestId;
  var reason = (data.reason || "").toString().trim();
  
  var ss = SpreadsheetApp.openById(dbId);
  var requestsSheet = _ensureLoanRequestsSheet(ss);
  var values = requestsSheet.getDataRange().getValues();
  var headers = values[0];
  
  var reqRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === requestId) { reqRow = i; break; }
  }
  if (reqRow === -1) {
    return {status: "error", message: "Ombi hili halikupatikana"};
  }
  if (values[reqRow][headers.indexOf("Status")] !== "Pending") {
    return {status: "error", message: "Ombi hili tayari limeshughulikiwa"};
  }
  
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Status") + 1).setValue("Rejected");
  if (reason) {
    requestsSheet.getRange(reqRow + 1, headers.indexOf("Rejection Reason") + 1).setValue(reason);
  }
  
  // Item 2: Futa Fomu na Mkataba alivyopakia Mwanachama kwenye "folder" - hazihitajiki
  // tena kwa kuwa ombi limekataliwa
  var uploadedFormUrl = values[reqRow][headers.indexOf("Uploaded Form URL")];
  var uploadedContractUrl = values[reqRow][headers.indexOf("Uploaded Contract URL")];
  [uploadedFormUrl, uploadedContractUrl].forEach(function(url) {
    if (!url) return;
    try {
      var match = url.toString().match(/\/d\/([^\/]+)/);
      if (match) {
        DriveApp.getFileById(match[1]).setTrashed(true);
      }
    } catch (e) {
      // Endapo kufuta faili kumeshindwa, haizuii mchakato wa kukataa ombi
    }
  });
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Uploaded Form URL") + 1).setValue("");
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Uploaded Contract URL") + 1).setValue("");
  
  var rejectedMemberName = _decryptPII(values[reqRow][headers.indexOf("Member Name")]);
  _logDevActivity("Ombi la Mkopo Limekataliwa", "Mwanachama: " + rejectedMemberName + (reason ? " - Sababu: " + reason : ""), "Msimamizi", _getOrgNameForDbId(dbId), dbId);
  
  return {status: "success", message: "Ombi limekataliwa"};
}

// Item 1: "Preview" nyepesi ya muhtasari wa mkopo (Kiasi, Muda, Jumla ya Kulipa,
// Tarehe ya Kurejesha) - HAIONESHI asilimia ya riba wala hesabu za ndani, ni
// matokeo ya mwisho pekee, kwa Mwanachama anapojaza fomu ya Kuomba Mkopo
function previewLoanSummary(data) {
  var dbId = data.dbId;
  var principalAmount = parseFloat(data.principalAmount) || 0;
  var loanTermMonths = parseFloat(data.loanTermMonths) || 0;
  
  if (principalAmount <= 0 || loanTermMonths <= 0) {
    return {status: "error", message: "Kiasi na Muda ni lazima viwe zaidi ya sifuri"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Mipangilio haikupatikana"};
  }
  var settings = getSettings(settingsSheet);
  
  var financials = _computeLoanDocFinancials(principalAmount, loanTermMonths, settings);
  if (financials.error) {
    return {status: "error", message: financials.error};
  }
  
  return {
    status: "success",
    principalAmount: principalAmount,
    loanTermMonths: loanTermMonths,
    interestAmount: financials.interestAmount,
    totalToPay: financials.totalToPay
  };
}

// Item 6: Mwanachama anafuta Ombi lake mwenyewe lililokwisha kutumwa ("Pending")
// - lazima aweke sababu. Nyaraka zilizopakiwa zinafutwa kwenye "folder", lakini
// REKODI YENYEWE inabaki (ikiwa "Cancelled") ili Mmiliki aone historia
function cancelLoanRequestByMember(data) {
  var dbId = data.dbId;
  var requestId = data.requestId;
  var memberId = data.memberId;
  var reason = (data.reason || "").toString().trim();
  
  if (!reason) {
    return {status: "error", message: "Tafadhali eleza sababu ya kufuta ombi"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var requestsSheet = _ensureLoanRequestsSheet(ss);
  var values = requestsSheet.getDataRange().getValues();
  var headers = values[0];
  
  var reqRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === requestId && values[i][headers.indexOf("Member ID")] === memberId) {
      reqRow = i;
      break;
    }
  }
  if (reqRow === -1) {
    return {status: "error", message: "Ombi hili halikupatikana"};
  }
  if (values[reqRow][headers.indexOf("Status")] !== "Pending") {
    return {status: "error", message: "Ombi hili si \"Inasubiri\" tena, haliwezi kufutwa kwa njia hii"};
  }
  
  // Futa Fomu/Mkataba zilizopakiwa kwenye "folder" (hazihitajiki tena)
  var uploadedFormUrl = values[reqRow][headers.indexOf("Uploaded Form URL")];
  var uploadedContractUrl = values[reqRow][headers.indexOf("Uploaded Contract URL")];
  [uploadedFormUrl, uploadedContractUrl].forEach(function(url) {
    if (!url) return;
    try {
      var match = url.toString().match(/\/d\/([^\/]+)/);
      if (match) {
        DriveApp.getFileById(match[1]).setTrashed(true);
      }
    } catch (e) {
      // Endapo kufuta faili kumeshindwa, haizuii mchakato wa kughairi
    }
  });
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Uploaded Form URL") + 1).setValue("");
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Uploaded Contract URL") + 1).setValue("");
  
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Status") + 1).setValue("Cancelled");
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Cancellation Reason") + 1).setValue(reason);
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Cancelled Date") + 1).setValue(new Date().toISOString());
  
  var cancelledMemberName = _decryptPII(values[reqRow][headers.indexOf("Member Name")]);
  _logDevActivity("Ombi la Mkopo Limeghairiwa", reason, "Mwanachama", cancelledMemberName, dbId);
  
  return {status: "success", message: "Ombi lako limefutwa kikamilifu"};
}

function requestLoanAsMember(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var memberName = data.memberName;
  var principalAmount = parseFloat(data.principalAmount) || 0;
  var loanTermMonths = parseFloat(data.loanTermMonths) || 0;
  var reason = (data.reason || "").toString().trim();
  var phone = (data.phone || "").toString().trim();
  var nida = (data.nida || "").toString().trim();
  var occupation = (data.occupation || "").toString().trim();
  var monthlyIncome = parseFloat(data.monthlyIncome) || 0;
  var guarantorName = (data.guarantorName || "").toString().trim();
  var guarantorPhone = (data.guarantorPhone || "").toString().trim();
  var guarantorRelationship = (data.guarantorRelationship || "").toString().trim();
  // Item 3: Njia ya Kupokea Mkopo anayopendekeza Mwanachama
  var disbursementMethod = (data.disbursementMethod || "").toString().trim();
  var mobileMoneyNumber = (data.mobileMoneyNumber || "").toString().trim();
  var bankName = (data.bankName || "").toString().trim();
  var bankAccountNumber = (data.bankAccountNumber || "").toString().trim();
  var recipientName = (data.recipientName || "").toString().trim();
  
  if (principalAmount <= 0) {
    return {status: "error", message: "Kiasi cha mkopo ni lazima kiwe zaidi ya sifuri"};
  }
  if (!phone) {
    return {status: "error", message: "Namba ya Simu ni lazima"};
  }
  if (!occupation) {
    return {status: "error", message: "Kazi/Shughuli ya Kiuchumi ni lazima"};
  }
  if (!guarantorName || !guarantorPhone || !guarantorRelationship) {
    return {status: "error", message: "Taarifa za Mdhamini (Jina, Simu, Uhusiano) ni lazima"};
  }
  if (!disbursementMethod) {
    return {status: "error", message: "Tafadhali chagua njia ya kupokea mkopo"};
  }
  if (disbursementMethod === "Simu" && !mobileMoneyNumber) {
    return {status: "error", message: "Tafadhali weka namba ya simu ya kupokelea mkopo"};
  }
  if (disbursementMethod === "Bank" && (!bankName || !bankAccountNumber)) {
    return {status: "error", message: "Tafadhali chagua Benki na uweke Namba ya Akaunti"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  
  // Item 4: Endapo Mwanachama alijaza Simu/NIDA ambayo bado haipo kwenye rekodi
  // yake (Item 6 - "ongeza-tu-kama-hazipo"), zihifadhi papo hapo pia
  var membersSheet = ss.getSheetByName("Members");
  if (membersSheet) {
    var updates = {};
    if (phone) updates["Phone"] = phone;
    if (nida) updates["NIDA Number"] = nida;
    if (Object.keys(updates).length > 0) {
      try {
        updateMemberSelfServiceInfo({dbId: dbId, memberId: memberId, updates: updates});
      } catch (e) {
        // Endapo kushindwa kuhifadhi taarifa hizi, hakuzuii ombi la mkopo kutumwa
      }
    }
  }
  
  var requestsSheet = _ensureLoanRequestsSheet(ss);
  
  var timestamp = new Date().getTime();
  var requestId = "REQ" + timestamp.toString().slice(-8);
  
  // Item 1: Hii ni "Hatua ya 1" PEKEE - inahifadhi taarifa za msingi kama "Incomplete"
  // (Rasimu). Mwanachama atarudi BAADAYE (baada ya kuchapisha, kusainiwa, na
  // kupiga picha/skani ya Fomu na Mkataba) kukamilisha kupitia
  // completeLoanRequestDocuments - HAKUNA nyaraka zinazohitajika hapa kabisa.
  requestsSheet.appendRow([requestId, memberId, _encryptPII(memberName), principalAmount, loanTermMonths,
    reason, "Incomplete", new Date().toISOString(), _encryptPII(phone), _encryptPII(nida), _encryptPII(occupation), _encryptPII(monthlyIncome),
    _encryptPII(guarantorName), _encryptPII(guarantorPhone), guarantorRelationship, "", "", "", "", "", "", "", "",
    disbursementMethod, _encryptPII(mobileMoneyNumber), bankName, _encryptPII(bankAccountNumber), _encryptPII(recipientName)]);
  
  _logDevActivity("Ombi la Mkopo Limetumwa", memberName + " - " + formatCurrencyTZS(principalAmount), "Mwanachama", memberName, dbId);
  
  return {status: "success", message: "Taarifa za ombi zimehifadhiwa. Sasa pakua na usainishe Fomu na Mkataba, kisha rudi kukamilisha.", requestId: requestId};
}

// Item 1: "Hatua ya 2" - Mwanachama anarudi (wakati wowote baadaye) kupakia Fomu na
// Mkataba vilivyosainiwa kwa Ombi lake lililokwisha kuhifadhiwa - hii ndiyo
// inayokamilisha Ombi na kulibadilisha kuwa "Pending" (tayari kwa Msimamizi kuona)
function completeLoanRequestDocuments(data) {
  var dbId = data.dbId;
  var requestId = data.requestId;
  var applicationFormBase64 = data.applicationFormBase64 || "";
  var contractBase64 = data.contractBase64 || "";
  
  if (!applicationFormBase64) {
    return {status: "error", message: "Tafadhali pakia Fomu ya Maombi iliyosainiwa"};
  }
  if (!contractBase64) {
    return {status: "error", message: "Tafadhali pakia Mkataba uliosainiwa"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var requestsSheet = _ensureLoanRequestsSheet(ss);
  var values = requestsSheet.getDataRange().getValues();
  var headers = values[0];
  
  var reqRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === requestId) { reqRow = i; break; }
  }
  if (reqRow === -1) {
    return {status: "error", message: "Ombi hili halikupatikana"};
  }
  if (values[reqRow][headers.indexOf("Status")] !== "Incomplete") {
    return {status: "error", message: "Ombi hili tayari lina nyaraka au limeshughulikiwa"};
  }
  
  var memberName = _decryptPII(values[reqRow][headers.indexOf("Member Name")]);
  var safeMemberName = (memberName || "Mwanachama").toString().replace(/[^a-zA-Z0-9]/g, "_");
  
  var uploadedFormUrl = "";
  var uploadedContractUrl = "";
  try {
    var formUpload = _uploadMemberDocumentToDrive(applicationFormBase64, "Fomu_" + safeMemberName);
    uploadedFormUrl = formUpload.url;
  } catch (e) {
    return {status: "error", message: "Imeshindwa kupakia Fomu iliyosainiwa: " + e.message};
  }
  try {
    var contractUpload = _uploadMemberDocumentToDrive(contractBase64, "Mkataba_" + safeMemberName);
    uploadedContractUrl = contractUpload.url;
  } catch (e) {
    return {status: "error", message: "Imeshindwa kupakia Mkataba uliosainiwa: " + e.message};
  }
  
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Uploaded Form URL") + 1).setValue(uploadedFormUrl);
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Uploaded Contract URL") + 1).setValue(uploadedContractUrl);
  requestsSheet.getRange(reqRow + 1, headers.indexOf("Status") + 1).setValue("Pending");
  
  return {status: "success", message: "Ombi lako la mkopo limetumwa kikamilifu. Utaarifiwa endapo limekubaliwa."};
}

// Item 3: Futa Ombi la Mkopo (Mwanachama anaweza kufuta ombi lililokataliwa, au
// rasimu isiyokamilika, endapo hatakitaki kutuma tena)
function deleteLoanRequest(data) {
  var dbId = data.dbId;
  var requestId = data.requestId;
  var memberId = data.memberId;
  
  var ss = SpreadsheetApp.openById(dbId);
  var requestsSheet = _ensureLoanRequestsSheet(ss);
  var values = requestsSheet.getDataRange().getValues();
  var headers = values[0];
  
  var reqRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === requestId && values[i][headers.indexOf("Member ID")] === memberId) {
      reqRow = i;
      break;
    }
  }
  if (reqRow === -1) {
    return {status: "error", message: "Ombi hili halikupatikana"};
  }
  if (values[reqRow][headers.indexOf("Status")] === "Approved") {
    return {status: "error", message: "Ombi lililokwisha kuidhinishwa haliwezi kufutwa"};
  }
  
  // Sawa na rejectLoanRequest: futa Fomu/Mkataba zilizopakiwa (endapo zipo) kabla
  // ya kufuta ombi lenyewe
  var uploadedFormUrlDel = values[reqRow][headers.indexOf("Uploaded Form URL")];
  var uploadedContractUrlDel = values[reqRow][headers.indexOf("Uploaded Contract URL")];
  [uploadedFormUrlDel, uploadedContractUrlDel].forEach(function(url) {
    if (!url) return;
    try {
      var match = url.toString().match(/\/d\/([^\/]+)/);
      if (match) {
        DriveApp.getFileById(match[1]).setTrashed(true);
      }
    } catch (e) {
      // Endapo kufuta faili kumeshindwa, haizuii kufuta ombi
    }
  });
  
  var deletedMemberName = _decryptPII(values[reqRow][headers.indexOf("Member Name")]);
  var deletedStatus = values[reqRow][headers.indexOf("Status")];
  
  requestsSheet.deleteRow(reqRow + 1);
  
  _logDevActivity("Ombi la Mkopo Limefutwa", "Hali ya awali: " + deletedStatus, "Mwanachama", deletedMemberName, dbId);
  
  return {status: "success", message: "Ombi limefutwa"};
}

function loginUser(data) {
  var email = data.email;
  var password = data.password;
  
  // ============ DEVELOPER PANEL (siri kabisa) ============
  // Item: Barua pepe ya Developer HAIONEKANI kwenye "frontend" popote - inalinganishwa
  // HAPA TU (upande wa "server"). Endapo email/nenosiri vinalingana, Developer
  // anaingia kwenye "portal" yake maalum (siyo Dashboard ya kawaida ya Mmiliki wowote).
  var devLoginResult = _tryDeveloperLogin(email, password);
  if (devLoginResult) return devLoginResult;
  
  var usersSheet = getUsersSheet();
  var user = findUser(email, usersSheet);
  
  if (user) {
    var verifyResult = _verifyPassword(password, user.password);
    if (verifyResult.valid) {
      // Item 2/3: Nenosiri la ZAMANI (maandishi ya wazi) - lisasishwe kiotomatiki
      // kuwa "hash" sasa (uhamiaji taratibu, bila kuvunja akaunti)
      if (verifyResult.upgradedHash) {
        try {
          var usersData = usersSheet.getDataRange().getValues();
          for (var i = 1; i < usersData.length; i++) {
            if (_decryptPII(usersData[i][0]) === email) {
              usersSheet.getRange(i + 1, 2).setValue(verifyResult.upgradedHash);
              break;
            }
          }
        } catch (e) {
          // Endapo kusasisha kumeshindwa, haizuii kuingia kikamilifu
        }
      }
      _logDevActivity("Ameingia (Login)", user.email, "Msimamizi", user.organizationName, user.dbId);
      return {
        status: "success", 
        message: "Login successful", 
        dbId: user.dbId, 
        organizationName: user.organizationName,
        accountType: user.accountType,
        userType: (user.accountType === 'organization' || user.accountType === 'savings_group') ? "owner" : "personal"
      };
    }
  }
  
  return _isEmailInDevRecycleBin(email)
    ? {status: "error", message: "Akaunti hii imeondolewa na Msimamizi wa Mfumo. Wasiliana na msaada endapo unaamini hii ni hitilafu."}
    : {status: "error", message: "Email au nenosiri si sahihi"};
}

// ============ MEMBERS MANAGEMENT FUNCTIONS ============

// Kwa akaunti za ZAMANI zilizoundwa kabla ya "NIDA Number" kuongezwa kwenye Members
// sheet - ongeza column hiyo kiotomatiki endapo bado haipo, bila kugusa data
// iliyokuwepo tayari (Item 4/5: usalama wa akaunti za zamani)
function _ensureNidaColumn(membersSheet) {
  var headers = membersSheet.getRange(1, 1, 1, membersSheet.getLastColumn()).getValues()[0];
  var nidaIdx = headers.indexOf("NIDA Number");
  if (nidaIdx === -1) {
    membersSheet.getRange(1, headers.length + 1).setValue("NIDA Number");
    return headers.length; // index (0-based) ya column mpya
  }
  return nidaIdx;
}

// Item 2: Kwa akaunti za ZAMANI zilizoundwa kabla ya "Profile Picture" kuongezwa
// kwenye Members sheet - ongeza column hiyo kiotomatiki endapo bado haipo
function _ensureProfilePictureColumn(membersSheet) {
  var headers = membersSheet.getRange(1, 1, 1, membersSheet.getLastColumn()).getValues()[0];
  var idx = headers.indexOf("Profile Picture");
  if (idx === -1) {
    membersSheet.getRange(1, headers.length + 1).setValue("Profile Picture");
    return headers.length;
  }
  return idx;
}

// Kwa akaunti za ZAMANI zilizoundwa kabla ya "Loan Term Months" kuongezwa kwenye
// Loans sheet - ongeza column hiyo kiotomatiki endapo bado haipo, bila kugusa data
// iliyokuwepo tayari (Item 2: usalama wa akaunti za zamani)
function _ensureLoanTermMonthsColumn(loansSheet) {
  var headers = loansSheet.getRange(1, 1, 1, loansSheet.getLastColumn()).getValues()[0];
  var idx = headers.indexOf("Loan Term Months");
  if (idx === -1) {
    loansSheet.getRange(1, headers.length + 1).setValue("Loan Term Months");
    return headers.length;
  }
  return idx;
}

// Item 1: Kwa akaunti za ZAMANI - ongeza columns za "Application Form URL" na
// "Contract URL" kwenye Loans sheet endapo bado hazipo, bila kugusa data iliyopo
function _ensureLoanDocumentColumns(loansSheet) {
  var headers = loansSheet.getRange(1, 1, 1, loansSheet.getLastColumn()).getValues()[0];
  if (headers.indexOf("Application Form URL") === -1) {
    loansSheet.getRange(1, headers.length + 1).setValue("Application Form URL");
    headers.push("Application Form URL");
  }
  if (headers.indexOf("Contract URL") === -1) {
    loansSheet.getRange(1, headers.length + 1).setValue("Contract URL");
    headers.push("Contract URL");
  }
  // Item 3: Njia ya Kupokea Mkopo (Cash/Simu/Bank) na taarifa zake
  ["Disbursement Method", "Mobile Money Number", "Bank Name", "Bank Account Number", "Recipient Name"].forEach(function(col) {
    if (headers.indexOf(col) === -1) {
      loansSheet.getRange(1, headers.length + 1).setValue(col);
      headers.push(col);
    }
  });
}

// Item 2: PDF za Fomu/Mkataba zilizopakiwa na mtumiaji (siyo zilizotengenezwa na mfumo)
// zinahifadhiwa Google Drive - SIYO kwenye "cell" ya Google Sheets - hivyo kikomo cha
// herufi 50,000 HAKITUMIKI kabisa kwa faili hizi (badala ya "kupunguza ukubwa" kama
// Logo/Muhuri/Sahihi, tunaepuka tatizo hilo kikamilifu kwa kutumia hifadhi
// inayofaa zaidi kwa faili kubwa). Inarudisha kiungo (URL) kidogo tu kinachohifadhiwa
// kwenye database.
// Item 1/2: Sawa na _uploadLoanDocumentToDrive, lakini inatambua mimetype halisi
// kutoka kwenye "data URI" (Mwanachama anaweza kupakia picha ya skani badala ya
// PDF) - bado inatumia kiambishi "LOANDOC_" kwa ulinzi wa kudumu
function _uploadMemberDocumentToDrive(base64DataUri, fileNamePrefix) {
  var folderId = '136ISnF3DTwXHuh7u3AQMBf8C4-px8Fdb';
  var folder = DriveApp.getFolderById(folderId);
  
  var mimeType = "application/pdf";
  var extension = "pdf";
  var mimeMatch = base64DataUri.match(/^data:([^;]+);base64,/);
  if (mimeMatch) {
    mimeType = mimeMatch[1];
    if (mimeType.indexOf("image/") === 0) {
      extension = mimeType.split("/")[1] || "jpg";
    }
  }
  
  var cleanBase64 = base64DataUri.indexOf(',') !== -1 ? base64DataUri.split(',')[1] : base64DataUri;
  var bytes = Utilities.base64Decode(cleanBase64);
  var protectedFileName = "LOANDOC_" + fileNamePrefix + "_" + new Date().getTime() + "." + extension;
  var blob = Utilities.newBlob(bytes, mimeType, protectedFileName);
  
  var file = folder.createFile(blob);
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {
    // Ignore endapo mipangilio ya kushiriki haiwezi kubadilishwa
  }
  
  return { url: 'https://drive.google.com/file/d/' + file.getId() + '/view', fileId: file.getId(), mimeType: mimeType };
}

function _uploadLoanDocumentToDrive(base64Data, fileName) {
  var folderId = '136ISnF3DTwXHuh7u3AQMBf8C4-px8Fdb';
  var folder = DriveApp.getFolderById(folderId);
  
  // Item 2: Kiambishi "LOANDOC_" - kinatambulisha kwamba faili hii ILIPAKIWA na
  // mtumiaji (siyo iliyotengenezwa/inayoweza kupakuliwa upya), hivyo usafishaji wa
  // kiotomatiki wa PDF za muda mfupi (_cleanupOldGeneratedPdfs) HAUIGUSI KAMWE -
  // itaendelea kubaki Drive milele, kama inavyohitajika kwa "TAARIFA ZA MIKOPO".
  var protectedFileName = "LOANDOC_" + fileName;
  
  // Ondoa "data:application/pdf;base64," endapo ipo mwanzoni
  var cleanBase64 = base64Data.indexOf(',') !== -1 ? base64Data.split(',')[1] : base64Data;
  var bytes = Utilities.base64Decode(cleanBase64);
  var blob = Utilities.newBlob(bytes, "application/pdf", protectedFileName);
  
  var file = folder.createFile(blob);
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {
    // Ignore endapo mipangilio ya kushiriki haiwezi kubadilishwa (mfano sera ya "domain")
  }
  
  return 'https://drive.google.com/file/d/' + file.getId() + '/view';
}

// Item 1: Inasoma faili la Fomu/Mkataba lililopakiwa awali kwenye Drive na kurudisha
// maudhui yake (base64) - inatumika sawa kabisa na Ripoti nyingine (pdfBase64 kwa
// Website, downloadUrl kwa App), ili kufungua PDF moja kwa moja bila kuhitaji
// mtumiaji kuingia kwenye akaunti ya Google Drive kabisa.
function getLoanDocumentFile(data) {
  var fileUrl = data.fileUrl || "";
  var match = fileUrl.match(/\/d\/([^\/]+)/);
  if (!match) {
    return {status: "error", message: "Kiungo cha faili si sahihi"};
  }
  var fileId = match[1];
  
  try {
    var file = DriveApp.getFileById(fileId);
    var blob = file.getBlob();
    var pdfBase64 = Utilities.base64Encode(blob.getBytes());
    var downloadUrl = 'https://drive.google.com/uc?export=download&id=' + fileId;
    // Ondoa kiambishi cha ndani "LOANDOC_" (kilichowekwa kwa ajili ya ulinzi wa
    // kiotomatiki wa usafishaji - Item 2) kutoka kwenye jina litakalomwonekana
    // mtumiaji anapopakua faili
    var displayFileName = file.getName().replace(/^LOANDOC_/, "");
    
    return {
      status: "success",
      pdfBase64: pdfBase64,
      mimeType: "application/pdf",
      fileName: displayFileName,
      downloadUrl: downloadUrl
    };
  } catch (e) {
    return {status: "error", message: "Imeshindwa kupata faili hilo - inawezekana limefutwa"};
  }
}

// Format sahihi ya NIDA (Tanzania): XXXXXXXX-XXXXX-XXXXX-XX (jumla tarakimu 20,
// zikiwa zimepangwa kwa mistari - Item 5)
function _isValidNidaFormat(value) {
  if (!value) return true; // hiari - tupu inakubalika
  return /^\d{8}-\d{5}-\d{5}-\d{2}$/.test(value);
}


// Husanifisha namba za simu za Tanzania kabla ya kuhifadhiwa kwenye database.
// Inakubali 0652343371, 652343371, 255652343371 au +255652343371;
// matokeo ya kudumu ni +255652343371. Namba tupu hubaki tupu; zisizo sahihi hurudisha null.
function _normalizeTzPhoneNumber(value) {
  if (value === null || value === undefined) return "";
  var raw = String(value).trim();
  if (!raw) return "";
  var digits = raw.replace(/[^0-9]/g, "");
  if (/^0[67]\d{8}$/.test(digits)) digits = "255" + digits.substring(1);
  else if (/^[67]\d{8}$/.test(digits)) digits = "255" + digits;
  if (!/^255[67]\d{8}$/.test(digits)) return null;
  return "+" + digits;
}


// Huhamisha namba za simu za wanachama wa zamani kwenda muundo wa +255...
// bila kugusa taarifa nyingine. Namba tupu huachwa tupu; namba zisizotambulika
// hazibadilishwi ili kuepusha kuharibu data. PII hufunguliwa na kufungwa tena.
function _normalizeExistingMemberPhones_(sheet, headers, rawValues) {
  var result = {normalizedCount: 0, invalidCount: 0, unchangedCount: 0, status: "completed"};
  var phoneCol = headers.indexOf("Phone");
  if (phoneCol < 0 || !rawValues || rawValues.length === 0) {
    result.status = "skipped";
    return result;
  }

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    result.status = "deferred_busy";
    return result;
  }

  try {
    var phoneRange = sheet.getRange(2, phoneCol + 1, rawValues.length, 1);
    var currentValues = phoneRange.getValues();
    var outputValues = [];
    var changed = false;

    for (var i = 0; i < currentValues.length; i++) {
      var stored = currentValues[i][0];
      var plain = _decryptPII(stored);
      var normalized = _normalizeTzPhoneNumber(plain);
      var output = stored;

      if (plain === null || plain === undefined || String(plain).trim() === "") {
        result.unchangedCount++;
      } else if (normalized === null) {
        // Data is preserved exactly; it is not safe to guess a missing digit.
        result.invalidCount++;
      } else if (String(plain).trim() !== normalized || String(stored).indexOf("ENC:") !== 0) {
        output = _encryptPII(normalized);
        result.normalizedCount++;
        changed = true;
      } else {
        result.unchangedCount++;
      }
      outputValues.push([output]);
      // Sasisha pia snapshot iliyo kwenye kumbukumbu ili listMembers irudishe
      // namba mpya mara hii hii, bila kusubiri kupakiwa tena.
      if (rawValues[i]) rawValues[i][phoneCol] = output;
    }

    if (changed) {
      phoneRange.setValues(outputValues);
      SpreadsheetApp.flush();
    }
  } catch (e) {
    result.status = "error";
    result.error = String(e && e.message ? e.message : e);
    Logger.log("Member phone normalization migration failed: " + result.error);
  } finally {
    lock.releaseLock();
  }
  return result;
}

// Kusasisha taarifa za wanachama wengi kupitia XLSX.
// Kitambulisho pekee ni Member ID. Function hii hairuhusu kubadilisha Member ID,
// tarehe ya kujiunga, Status, Profile Picture, michango, miamala au rekodi nyingine za fedha.
function bulkUpdateMemberDetails(data) {
  var dbId = String(data && data.dbId || '').trim();
  var updates = data && data.updates;
  if (!dbId) return {status:"error", message:"Akaunti haijachaguliwa"};
  if (!Array.isArray(updates) || !updates.length) return {status:"error", message:"Hakuna taarifa za kusasisha"};
  if (updates.length > 500) return {status:"error", message:"Faili lina wanachama wengi mno. Gawa faili katika sehemu zisizozidi 500."};

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return {status:"error", message:"Mfumo unashughulikia ombi jingine. Jaribu tena."};
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var sheet = ss.getSheetByName("Members");
    if (!sheet) return {status:"error", message:"Members sheet not found"};

    _ensureNidaColumn(sheet);
    var values = sheet.getDataRange().getValues();
    if (!values || values.length < 2) return {status:"error", message:"Hakuna wanachama kwenye mfumo"};
    var headers = values[0].map(function(h){ return String(h || '').trim(); });
    var col = {
      id: headers.indexOf("Member ID"), name: headers.indexOf("Full Name"),
      email: headers.indexOf("Email"), phone: headers.indexOf("Phone"),
      address: headers.indexOf("Address"), nida: headers.indexOf("NIDA Number")
    };
    if (col.id < 0 || col.name < 0 || col.email < 0 || col.phone < 0 || col.address < 0 || col.nida < 0) {
      return {status:"error", message:"Muundo wa Members sheet haujakamilika"};
    }

    // Ramani ya Member ID; duplicate IDs zilizopo kwenye sheet ni hitilafu ya data,
    // hivyo hatufanyi update isiyo na uhakika wa mstari unaolengwa.
    var rowById = Object.create(null);
    for (var r = 1; r < values.length; r++) {
      var existingId = String(values[r][col.id] || '').trim();
      if (!existingId) continue;
      if (rowById[existingId]) return {status:"error", message:"Member ID " + existingId + " imejirudia kwenye Members sheet. Hakuna taarifa iliyobadilishwa."};
      rowById[existingId] = r + 1;
    }

    var seen = Object.create(null);
    var prepared = [];
    var proposedById = Object.create(null);
    var errors = [];
    updates.forEach(function(item, idx) {
      var id = String(item && item.memberId || '').trim();
      var memberData = item && item.memberData || {};
      if (!id) { errors.push("Mstari " + (idx + 1) + ": Member ID haipo."); return; }
      if (seen[id]) { errors.push("Member ID " + id + " imejirudia kwenye faili."); return; }
      seen[id] = true;
      if (!rowById[id]) { errors.push("Member ID " + id + " haipo kwenye mfumo."); return; }

      var fullName = String(memberData["Full Name"] == null ? "" : memberData["Full Name"]).trim();
      var email = String(memberData["Email"] == null ? "" : memberData["Email"]).trim();
      var phoneInput = String(memberData["Phone"] == null ? "" : memberData["Phone"]).trim();
      var normalizedPhone = _normalizeTzPhoneNumber(phoneInput);
      if (phoneInput && normalizedPhone === null) { errors.push("Member ID " + id + ": Namba ya simu si sahihi. Tumia 0652343371 au 652343371."); return; }
      var phone = normalizedPhone || "";
      var address = String(memberData["Address"] == null ? "" : memberData["Address"]).trim();
      var nida = String(memberData["NIDA Number"] == null ? "" : memberData["NIDA Number"]).trim();
      if (!fullName) { errors.push("Member ID " + id + ": Jina Kamili haliwezi kuwa tupu."); return; }
      if (nida && !_isValidNidaFormat(nida)) { errors.push("Member ID " + id + ": Namba ya NIDA si sahihi."); return; }
      var itemPrepared = {id:id, row:rowById[id], name:fullName, email:email, phone:phone, address:address, nida:nida};
      prepared.push(itemPrepared);
      proposedById[id] = itemPrepared;
    });
    if (errors.length) return {status:"error", message:"Faili lina makosa. Hakuna taarifa iliyobadilishwa.", warnings:errors.slice(0,100), errorCount:errors.length};

    // Kagua hali ya mwisho ya wanachama wote, si kila mstari kivyake.
    // Hii inazuia duplicate zinazotengenezwa na mistari miwili ndani ya XLSX.
    var uniqueFields = [
      {key:"name", col:col.name, label:"Jina Kamili"},
      {key:"email", col:col.email, label:"Barua pepe"},
      {key:"nida", col:col.nida, label:"NIDA"}
    ];
    var duplicateErrors = [];
    uniqueFields.forEach(function(field) {
      var ownerByValue = Object.create(null);
      for (var i = 1; i < values.length; i++) {
        var memberId = String(values[i][col.id] || '').trim();
        if (!memberId) continue;
        var proposed = proposedById[memberId];
        var raw = proposed ? proposed[field.key] : _decryptPII(values[i][field.col]);
        var normalized = String(raw == null ? '' : raw).trim().toLowerCase();
        if (!normalized) continue;
        if (ownerByValue[normalized] && (proposed || proposedById[ownerByValue[normalized]])) {
          duplicateErrors.push(field.label + " inajirudia kwa Member ID " + ownerByValue[normalized] + " na " + memberId + ".");
        } else if (!ownerByValue[normalized]) {
          ownerByValue[normalized] = memberId;
        }
      }
    });
    if (duplicateErrors.length) return {status:"error", message:"Kuna taarifa zinazojirudia. Hakuna taarifa iliyobadilishwa.", warnings:duplicateErrors.slice(0,100), errorCount:duplicateErrors.length};

    // Tengeneza mabadiliko yote kabla ya kuandika. Hifadhi thamani za awali ili
    // kurudisha nyuma endapo Google Sheets itakataa uandishi katikati.
    var writePlan = [];
    prepared.forEach(function(m) {
      [
        {c:col.name, v:_encryptPII(m.name)}, {c:col.email, v:_encryptPII(m.email)},
        {c:col.phone, v:_encryptPII(m.phone)}, {c:col.address, v:_encryptPII(m.address)},
        {c:col.nida, v:_encryptPII(m.nida)}
      ].forEach(function(f) {
        writePlan.push({row:m.row, col:f.c + 1, oldValue:values[m.row - 1][f.c], newValue:f.v});
      });
    });

    var written = [];
    try {
      writePlan.forEach(function(w) {
        sheet.getRange(w.row, w.col).setValue(w.newValue);
        written.push(w);
      });
      SpreadsheetApp.flush();
    } catch (writeErr) {
      // Best-effort rollback ya seli zote zilizokuwa zimeandikwa.
      for (var j = written.length - 1; j >= 0; j--) {
        try { sheet.getRange(written[j].row, written[j].col).setValue(written[j].oldValue); } catch (rollbackErr) { Logger.log("Member XLSX rollback warning: " + rollbackErr); }
      }
      SpreadsheetApp.flush();
      throw new Error("Uandishi haukukamilika; mfumo umejaribu kurudisha taarifa za awali. Sababu: " + writeErr.message);
    }

    prepared.forEach(function(m) {
      try {
        _logMemberActivity(dbId, m.id, m.name, "Taarifa Zimesasishwa kwa Excel",
          "Taarifa binafsi zimesasishwa kupitia faili la XLSX; taarifa za fedha hazikuguswa.");
      } catch (activityErr) { Logger.log("Member activity log warning for " + m.id + ": " + activityErr); }
    });
    return {
      status:"success", updatedCount:prepared.length, skippedCount:0, warnings:[],
      message:"Taarifa binafsi za wanachama zimesasishwa. Rekodi za fedha hazikubadilishwa."
    };
  } finally {
    lock.releaseLock();
  }
}

// Item 1: Sajili Wanachama wengi kwa wakati mmoja kutoka kwenye Kiolezo cha Excel
// kilichopakiwa. Jina Kamili ni LAZIMA kwa kila mstari (uhakiki wa mwisho hapa pia,
// kwa usalama, ingawa frontend tayari inahakiki hili kabla ya kutuma). Sehemu
// nyingine zote (Barua Pepe, Simu, Anwani, NIDA, Hali) ni hiari.
function bulkRegisterMembers(data) {
  var dbId = data.dbId;
  var membersData = data.members || [];
  
  if (!Array.isArray(membersData) || membersData.length === 0) {
    return {status: "error", message: "Hakuna wanachama wa kusajili"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  _ensureNidaColumn(membersSheet);
  
  // Kusanya Member ID zilizopo tayari (kuepuka mgongano wa kipekee)
  var existingIds = {};
  var existingValues = membersSheet.getDataRange().getValues();
  for (var i = 1; i < existingValues.length; i++) {
    existingIds[existingValues[i][0]] = true;
  }
  
  var newRows = [];
  var registeredCount = 0;
  var skippedCount = 0;
  var warnings = [];
  var joinDate = new Date().toISOString().split('T')[0];
  
  // Item 2: hakiki "duplicate" pia NDANI ya "batch" hii hii (kama mistari miwili
  // ya kiolezo kimoja ina jina/barua pepe/NIDA sawa)
  var seenNames = {};
  var seenEmails = {};
  var seenNidas = {};
  
  for (var m = 0; m < membersData.length; m++) {
    var md = membersData[m] || {};
    var fullName = (md.fullName || "").toString().trim();
    
    if (!fullName) {
      skippedCount++;
      warnings.push("Mstari " + (m + 2) + ": Jina Kamili halijajazwa - imerukwa");
      continue;
    }
    
    var emailForCheck = (md.email || "").toString().trim();
    var phoneInput = (md.phone == null ? "" : md.phone).toString().trim();
    var normalizedPhone = _normalizeTzPhoneNumber(phoneInput);
    if (phoneInput && normalizedPhone === null) {
      skippedCount++;
      warnings.push("Mstari " + (m + 2) + " (" + fullName + "): Namba ya simu si sahihi. Tumia 0652343371 au 652343371 - imerukwa");
      continue;
    }
    var nidaNumber = (md.nidaNumber || "").toString().trim();
    if (nidaNumber && !_isValidNidaFormat(nidaNumber)) {
      // NIDA siyo sahihi/kamili - hatuzuii usajili wa mwanachama huyu kwa sababu
      // hiyo pekee, tunaacha tu sehemu ya NIDA tupu na kumwarifu mtumiaji
      warnings.push("Mstari " + (m + 2) + " (" + fullName + "): NIDA siyo sahihi/kamili, imeachwa tupu - mwanachama bado amesajiliwa");
      nidaNumber = "";
    }
    
    // Item 2: hakiki "duplicate" dhidi ya wanachama waliopo tayari kwenye mfumo
    var dupError = _checkDuplicateMember(membersSheet, fullName, emailForCheck, nidaNumber, null);
    if (dupError) {
      skippedCount++;
      warnings.push("Mstari " + (m + 2) + " (" + fullName + "): " + dupError + " - imerukwa");
      continue;
    }
    
    // Item 2: hakiki "duplicate" NDANI ya kiolezo hiki hiki kilichopakiwa
    var normName = fullName.toLowerCase();
    var normEmail = emailForCheck.toLowerCase();
    var normNida = nidaNumber.toLowerCase();
    
    if (seenNames[normName]) {
      skippedCount++;
      warnings.push("Mstari " + (m + 2) + " (" + fullName + "): Jina hili limejirudia mara mbili kwenye kiolezo hiki - imerukwa");
      continue;
    }
    if (normEmail && seenEmails[normEmail]) {
      skippedCount++;
      warnings.push("Mstari " + (m + 2) + " (" + fullName + "): Barua Pepe hii imejirudia kwenye kiolezo hiki - imerukwa");
      continue;
    }
    if (normNida && seenNidas[normNida]) {
      skippedCount++;
      warnings.push("Mstari " + (m + 2) + " (" + fullName + "): NIDA hii imejirudia kwenye kiolezo hiki - imerukwa");
      continue;
    }
    
    seenNames[normName] = true;
    if (normEmail) seenEmails[normEmail] = true;
    if (normNida) seenNidas[normNida] = true;
    
    // Generate UNIQUE Member ID
    var timestamp = new Date().getTime();
    var randomNum = Math.floor(Math.random() * 1000);
    var memberId = "MEM" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    while (existingIds[memberId]) {
      timestamp = new Date().getTime();
      randomNum = Math.floor(Math.random() * 1000);
      memberId = "MEM" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    }
    existingIds[memberId] = true;
    
    newRows.push([
      memberId,
      _encryptPII(fullName),
      _encryptPII((md.email || "").toString().trim()),
      _encryptPII(normalizedPhone || ""),
      (_encryptPII((md.address || "").toString().trim())),
      joinDate,
      (md.status || "Active").toString().trim() || "Active",
      _encryptPII(nidaNumber)
    ]);
    registeredCount++;
  }
  
  // Andika safu ZOTE mpya kwa mara MOJA (batch write) - haraka zaidi kuliko
  // "appendRow" ya kila mwanachama peke yake, hasa kwa orodha ndefu
  if (newRows.length > 0) {
    var startRow = membersSheet.getLastRow() + 1;
    membersSheet.getRange(startRow, 1, newRows.length, newRows[0].length).setValues(newRows);
  }
  
  return {
    status: "success",
    message: registeredCount + " wamesajiliwa kikamilifu",
    registeredCount: registeredCount,
    skippedCount: skippedCount,
    warnings: warnings
  };
}

// Item 2: Hakiki kama Jina Kamili, Barua Pepe, au NIDA tayari zipo kwenye mfumo
// (bila kujali herufi kubwa/ndogo - "case-insensitive"). Sehemu tupu (mfano Barua
// Pepe isiyojazwa) HAZIHESABIWI kama "duplicate" - ukaguzi unafanyika TU kwa sehemu
// zilizojazwa. "excludeMemberId" inatumika wakati wa KUHARIRI, ili mwanachama
// asigongane na taarifa zake MWENYEWE.
function _checkDuplicateMember(membersSheet, fullName, email, nidaNumber, excludeMemberId) {
  var values = membersSheet.getDataRange().getValues();
  var headers = values[0];
  var nameIdx = headers.indexOf("Full Name");
  var emailIdx = headers.indexOf("Email");
  var nidaIdx = headers.indexOf("NIDA Number");
  
  var normFullName = (fullName || "").toString().trim().toLowerCase();
  var normEmail = (email || "").toString().trim().toLowerCase();
  var normNida = (nidaNumber || "").toString().trim().toLowerCase();
  
  for (var i = 1; i < values.length; i++) {
    if (excludeMemberId && values[i][0] === excludeMemberId) continue;
    
    var existingName = nameIdx !== -1 ? (_decryptPII(values[i][nameIdx]) || "").toString().trim().toLowerCase() : "";
    var existingEmail = emailIdx !== -1 ? (_decryptPII(values[i][emailIdx]) || "").toString().trim().toLowerCase() : "";
    var existingNida = nidaIdx !== -1 ? (_decryptPII(values[i][nidaIdx]) || "").toString().trim().toLowerCase() : "";
    
    if (normFullName && existingName === normFullName) {
      return "Mwanachama mwenye jina \"" + fullName + "\" tayari yupo kwenye mfumo";
    }
    if (normEmail && existingEmail === normEmail) {
      return "Barua pepe \"" + email + "\" tayari inatumika na mwanachama mwingine";
    }
    if (normNida && existingNida === normNida) {
      return "Namba ya NIDA \"" + nidaNumber + "\" tayari inatumika na mwanachama mwingine";
    }
  }
  
  return null; // hakuna "duplicate"
}

function registerMember(data) {
  var dbId = data.dbId;
  var memberData = data.memberData;
  
  if (!memberData.fullName) {
    return {status: "error", message: "Full name is required"};
  }
  
  // Namba za simu huhifadhiwa kwa muundo mmoja wa kimataifa wa Tanzania (+255...).
  var phoneInput = (memberData.phone == null ? "" : memberData.phone).toString().trim();
  var normalizedPhone = _normalizeTzPhoneNumber(phoneInput);
  if (phoneInput && normalizedPhone === null) return {status:"error", message:"Namba ya simu si sahihi. Tumia mfano 0652343371 au 652343371."};

  // Item 5: NIDA ni hiari, lakini ikiwa imeandikwa lazima iwe kamili na sahihi
  var nidaNumber = (memberData.nidaNumber || "").trim();
  if (nidaNumber && !_isValidNidaFormat(nidaNumber)) {
    return {status: "error", message: "Namba ya NIDA siyo sahihi/kamili. Muundo sahihi ni: XXXXXXXX-XXXXX-XXXXX-XX (tarakimu 20)"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  // Item 2: hakiki "duplicate" (Jina/Barua Pepe/NIDA) - kabla ya kusajili
  var duplicateError = _checkDuplicateMember(membersSheet, memberData.fullName, memberData.email, nidaNumber, null);
  if (duplicateError) {
    return {status: "error", message: duplicateError};
  }
  
  // Generate UNIQUE Member ID with timestamp
  var timestamp = new Date().getTime();
  var randomNum = Math.floor(Math.random() * 1000);
  var memberId = "MEM" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  
  // Check if ID already exists (just in case)
  var existingIds = [];
  var values = membersSheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    existingIds.push(values[i][0]);
  }
  
  // Ensure uniqueness
  while (existingIds.includes(memberId)) {
    timestamp = new Date().getTime();
    randomNum = Math.floor(Math.random() * 1000);
    memberId = "MEM" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  }
  
  // Item 2: Picha ya Wasifu ni hiari, lakini ikiwa imetumwa lazima itoshee kwenye
  // "cell" ya Google Sheets (herufi 50,000) - kivinjari kinapunguza ukubwa
  // kiotomatiki kabla ya kutuma, hii ni kinga ya ziada upande wa server
  var profilePicture = data.profilePicture || "";
  var pictureSizeError = _checkCellSizeLimit(profilePicture, "Wasifu");
  if (pictureSizeError) {
    return {status: "error", message: pictureSizeError};
  }
  
  _ensureNidaColumn(membersSheet);
  _ensureProfilePictureColumn(membersSheet);
  
  // Prepare member record
  var newMember = [
    memberId,
    _encryptPII(memberData.fullName),
    _encryptPII(memberData.email || ""),
    _encryptPII(normalizedPhone || ""),
    _encryptPII(memberData.address || ""),
    new Date().toISOString().split('T')[0],
    memberData.status || "Active",
    _encryptPII(nidaNumber),
    profilePicture
  ];
  
  membersSheet.appendRow(newMember);
  
  _logDevActivity("Mwanachama Mpya Amesajiliwa", "Mwanachama: " + memberData.fullName, "Msimamizi", _getOrgNameForDbId(dbId), dbId);
  
  return {
    status: "success", 
    message: "Member registered successfully",
    memberId: memberId
  };
} 

function listMembers(data) {
  var dbId = data.dbId;
  var filter = data.filter || {};
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  var values = membersSheet.getDataRange().getValues();
  var headers = values.shift(); // Use shift() to remove headers
  var members = [];
  
  // Item 1: Sasisha data za ZAMANI kiotomatiki (endapo bado ni maandishi ya wazi).
  _autoMigrateEncryption(membersSheet, headers, values, ["Full Name", "NIDA Number", "Email", "Phone", "Address"]);

  // Item 2: Rekebisha pia namba zote za simu za wanachama waliokuwepo kabla
  // ya maboresho haya. Hii hufanyika kiotomatiki wakati orodha ya wanachama
  // inapopakiwa; thamani husomwa baada ya kufunguliwa (decrypt), kusanifishwa
  // kuwa +255..., kisha kufungwa tena kabla ya kuhifadhiwa kwenye Sheet.
  var phoneNormalization = _normalizeExistingMemberPhones_(membersSheet, headers, values);
  
  for (var i = 0; i < values.length; i++) {
    var member = {};
    for (var j = 0; j < headers.length; j++) {
      member[headers[j]] = values[i][j];
    }
    _decryptMemberFields(member);
    
    // Apply filters if any
    var include = true;
    if (filter.status && member.Status !== filter.status) {
      include = false;
    }
    
    if (include) {
      members.push(member);
    }
  }
  
  return {
    status: "success", 
    members: members,
    total: members.length,
    phoneNormalization: phoneNormalization
  };
}

function editMember(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var memberData = data.memberData;
  
  // Item 5: NIDA ni hiari, lakini ikiwa imeandikwa/imehaririwa lazima iwe kamili na sahihi
  if (memberData && memberData["NIDA Number"] !== undefined) {
    var editedNida = (memberData["NIDA Number"] || "").trim();
    if (editedNida && !_isValidNidaFormat(editedNida)) {
      return {status: "error", message: "Namba ya NIDA siyo sahihi/kamili. Muundo sahihi ni: XXXXXXXX-XXXXX-XXXXX-XX (tarakimu 20)"};
    }
    memberData["NIDA Number"] = editedNida;
  }
  
  // Item 2: Picha ya Wasifu - hakiki ukubwa endapo inabadilishwa
  if (memberData && memberData["Profile Picture"] !== undefined) {
    var pictureSizeErrorEdit = _checkCellSizeLimit(memberData["Profile Picture"], "Wasifu");
    if (pictureSizeErrorEdit) {
      return {status: "error", message: pictureSizeErrorEdit};
    }
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  _ensureNidaColumn(membersSheet);
  _ensureProfilePictureColumn(membersSheet);
  
  var values = membersSheet.getDataRange().getValues();
  var headers = values[0];
  
  // Find member row
  var memberRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === memberId) {
      memberRow = i;
      break;
    }
  }
  
  if (memberRow === -1) {
    return {status: "error", message: "Member not found"};
  }
  
  // Item 2: hakiki "duplicate" (Jina/Barua Pepe/NIDA) - ukitumia thamani MPYA
  // ikiwa inabadilishwa, au ile ILIYOPO tayari kwa sehemu zisizobadilishwa - bila
  // kugongana na taarifa za mwanachama huyu huyu
  var effectiveFullName = memberData["Full Name"] !== undefined ? memberData["Full Name"] : _decryptPII(values[memberRow][headers.indexOf("Full Name")]);
  var effectiveEmail = memberData["Email"] !== undefined ? memberData["Email"] : _decryptPII(values[memberRow][headers.indexOf("Email")]);
  var effectiveNida = memberData["NIDA Number"] !== undefined ? memberData["NIDA Number"] : _decryptPII(values[memberRow][headers.indexOf("NIDA Number")]);
  var editDuplicateError = _checkDuplicateMember(membersSheet, effectiveFullName, effectiveEmail, effectiveNida, memberId);
  if (editDuplicateError) {
    return {status: "error", message: editDuplicateError};
  }
  
  // Item 3: "Encrypt" taarifa nyeti kabla ya kuandika - Jina/Email/Simu/NIDA
  var encryptedFieldsSet = {"Full Name": true, "Email": true, "Phone": true, "NIDA Number": true, "Address": true};
  
  // Update member data
  for (var key in memberData) {
    var colIndex = headers.indexOf(key);
    if (colIndex !== -1 && key !== "Member ID") {
      var valueToWrite = encryptedFieldsSet[key] ? _encryptPII(memberData[key]) : memberData[key];
      membersSheet.getRange(memberRow + 1, colIndex + 1).setValue(valueToWrite);
    }
  }
  
  // Rekodi historia (haina athari kwa akaunti zisizo na sheet ya MemberActivity)
  var currentMemberName = memberData["Full Name"] || _decryptPII(values[memberRow][headers.indexOf("Full Name")]);
  _logMemberActivity(dbId, memberId, currentMemberName, "Taarifa Zimehaririwa",
    "Taarifa za mwanachama zimesasishwa");
  
  return {
    status: "success", 
    message: "Member updated successfully"
  };
}

function deleteMember(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var memberData = data.memberData;
  
  var ss = SpreadsheetApp.openById(dbId);
  var membersSheet = ss.getSheetByName("Members");
  
  if (!membersSheet) {
    return {status: "error", message: "Members sheet not found"};
  }
  
  var values = membersSheet.getDataRange().getValues();
  
  // Find member row
  var memberRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === memberId) {
      memberRow = i;
      break;
    }
  }
  
  if (memberRow === -1) {
    return {status: "error", message: "Member not found"};
  }
  
  // Get member details for logging
  var memberDetails = {};
  if (values[0] && values[memberRow]) {
    for (var j = 0; j < values[0].length; j++) {
      memberDetails[values[0][j]] = values[memberRow][j];
    }
  }
  memberDetails["Full Name"] = _decryptPII(memberDetails["Full Name"]);
  
  // Delete the row
  membersSheet.deleteRow(memberRow + 1);
  
  _logMemberActivity(dbId, memberId, memberDetails["Full Name"], "Mwanachama Amefutwa",
    "Taarifa za mwanachama huyu zimefutwa kutoka mfumoni");
  _logDevActivity("Mwanachama Amefutwa", "Mwanachama: " + memberDetails["Full Name"], "Msimamizi", _getOrgNameForDbId(dbId), dbId);
  
  return {
    status: "success", 
    message: "Member deleted successfully",
    memberDetails: memberDetails
  };
}

// ============ TRANSACTIONS MANAGEMENT FUNCTIONS ============


function _appendMemberTransactionActivity_(ss, info) {
  if (!ss || !info || !info.memberId) return false;
  var sh=ss.getSheetByName('Member_Transaction_Activity_History');
  var headers=['Activity ID','Timestamp','Transaction ID','Member ID','Action','Transaction Type','Category','Amount Before','Amount After','Transaction Date','Description Before','Description After','Actor Email','Actor Name'];
  if(!sh)sh=ss.insertSheet('Member_Transaction_Activity_History');
  if(sh.getLastRow()===0)sh.getRange(1,1,1,headers.length).setValues([headers]);
  var existing=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
  headers.forEach(function(h){if(existing.indexOf(h)<0){sh.getRange(1,sh.getLastColumn()+1).setValue(h);existing.push(h);}});
  var email=String(info.actorEmail||'').trim().toLowerCase(),actorName=email||'Mmiliki/Msimamizi';
  try{var users=getUsersSheet(),uv=users.getDataRange().getValues();for(var i=1;i<uv.length;i++){var em=String(_decryptPII(uv[i][0])||uv[i][0]||'').trim().toLowerCase();if(email&&em===email){actorName=String(_decryptPII(uv[i][3])||uv[i][3]||email);break;}}}catch(e){}
  var obj={'Activity ID':Utilities.getUuid(),'Timestamp':new Date(),'Transaction ID':String(info.transactionId||''),'Member ID':String(info.memberId),'Action':String(info.action||'UPDATED'),'Transaction Type':String(info.transactionType||'Income'),'Category':String(info.category||''),'Amount Before':Number(info.amountBefore)||0,'Amount After':Number(info.amountAfter)||0,'Transaction Date':info.date||new Date(),'Description Before':String(info.descriptionBefore||''),'Description After':String(info.descriptionAfter||''),'Actor Email':email,'Actor Name':actorName};
  var row=new Array(existing.length).fill('');Object.keys(obj).forEach(function(k){var c=existing.indexOf(k);if(c>=0)row[c]=obj[k];});sh.appendRow(row);return true;
}

function registerTransaction(data) {
  return _runSerializedFinancialMutation_(_registerTransactionUnlocked_, data, 'Kurekodi muamala');
}

function _registerTransactionUnlocked_(data) {
  var dbId = data.dbId;
  var transactionData = data.transactionData;
  var accountType = data.accountType || 'organization';
  
  // Check required fields
  if (!transactionData.amount || !transactionData.transactionType) {
    return {status: "error", message: "Kiasi na aina ya muamala ni lazima"};
  }
  
  if (accountType === 'organization') {
    // FOR ORGANIZATION ACCOUNTS (EXISTING LOGIC)
    // For income transactions, either member or description is required
    if (transactionData.transactionType === "Income") {
      if (!transactionData.memberId && !transactionData.description) {
        return {status: "error", message: "Kwa mapato, lazima uchague mwanachama au uandike maelezo"};
      }
    }
    
    // Existing organization logic here...
    var memberName = "";
    
    if (transactionData.memberId) {
      var ss = SpreadsheetApp.openById(dbId);
      var membersSheet = ss.getSheetByName("Members");
      
      if (membersSheet) {
        var membersValues = membersSheet.getDataRange().getValues();
        for (var i = 1; i < membersValues.length; i++) {
          if (membersValues[i][0] === transactionData.memberId) {
            memberName = _decryptPII(membersValues[i][1]);
            break;
          }
        }
      }
    }
    
    // Check if this is an update to existing transaction
    if (transactionData.transactionType === "Income" && transactionData.memberId) {
      var transactionsSheet = SpreadsheetApp.openById(dbId).getSheetByName("Transactions");
      if (transactionsSheet) {
        var transactions = transactionsSheet.getDataRange().getValues();
        var headers = transactions[0];
        
        for (var i = 1; i < transactions.length; i++) {
          var existingTransaction = {};
          for (var j = 0; j < headers.length; j++) {
            existingTransaction[headers[j]] = transactions[i][j];
          }
          
          // Check if same member, same type, and same category
          if (existingTransaction["Member ID"] === transactionData.memberId &&
              existingTransaction["Transaction Type"] === transactionData.transactionType &&
              existingTransaction["Category"] === transactionData.category) {
            
            // Update the existing transaction amount
            var oldAmount = parseFloat(existingTransaction.Amount) || 0;
            var newAmount = oldAmount + parseFloat(transactionData.amount);
            transactionsSheet.getRange(i + 1, headers.indexOf("Amount") + 1).setValue(newAmount);
            
            // Update description if provided
            if (transactionData.description && transactionData.description.trim() !== "") {
              var currentDescription = existingTransaction.Description || "";
              if (currentDescription && !currentDescription.includes(transactionData.description)) {
                var updatedDescription = currentDescription + "; " + transactionData.description;
                transactionsSheet.getRange(i + 1, headers.indexOf("Description") + 1).setValue(updatedDescription);
              } else if (!currentDescription) {
                transactionsSheet.getRange(i + 1, headers.indexOf("Description") + 1).setValue(transactionData.description);
              }
            }
            
            _appendMemberTransactionActivity_(SpreadsheetApp.openById(dbId), {transactionId:existingTransaction["Transaction ID"],memberId:transactionData.memberId,action:"MUAMALA UMEONGEZWA",transactionType:transactionData.transactionType,category:transactionData.category||existingTransaction.Category,amountBefore:oldAmount,amountAfter:newAmount,date:transactionData.date||existingTransaction.Date,descriptionBefore:existingTransaction.Description||"",descriptionAfter:transactionData.description||existingTransaction.Description||"",actorEmail:data.actorEmail});

            // Check member status if this is an income transaction
            var result = {
              status: "success", 
              message: "Muamala umeongezewa kwenye rekodi ya mwanachama huyu",
              transactionId: existingTransaction["Transaction ID"],
              isUpdate: true
            };
            
            // Check member status against minimum amount
            var statusCheck = checkMemberStatusAgainstMinimum({dbId: dbId, memberId: transactionData.memberId});
            
            if (statusCheck.status === "success" && statusCheck.message === "Member status updated") {
              result.message = result.message + " Na status ya mwanachama imesasishwa.";
              result.memberStatusUpdate = statusCheck.details;
            }
            
            return result;
          }
        }
      }
    }
    
    // If not an update, create new transaction with UNIQUE ID
    var ss = SpreadsheetApp.openById(dbId);
    var transactionsSheet = ss.getSheetByName("Transactions");
    
    if (!transactionsSheet) {
      return {status: "error", message: "Transactions sheet not found"};
    }
    
    // Generate UNIQUE Transaction ID
    var timestamp = new Date().getTime();
    var randomNum = Math.floor(Math.random() * 1000);
    var transactionId = "TXN" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    
    // Check if ID already exists
    var existingIds = [];
    var values = transactionsSheet.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      existingIds.push(values[i][0]);
    }
    
    // Ensure uniqueness
    while (existingIds.includes(transactionId)) {
      timestamp = new Date().getTime();
      randomNum = Math.floor(Math.random() * 1000);
      transactionId = "TXN" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    }
    
    // Prepare transaction record FOR ORGANIZATION
    var newTransaction = [
      transactionId,
      transactionData.memberId || "",
      _encryptPII(memberName),
      transactionData.transactionType,
      parseFloat(transactionData.amount),
      transactionData.currency || "TZS",
      transactionData.description || "",
      transactionData.date || new Date().toISOString().split('T')[0],
      transactionData.category || "Other",
      transactionData.status || "Completed"
    ];
    
    transactionsSheet.appendRow(newTransaction);
    if (transactionData.memberId) {
      _appendMemberTransactionActivity_(ss,{transactionId:transactionId,memberId:transactionData.memberId,action:"MUAMALA MPYA UMEONGEZWA",transactionType:transactionData.transactionType,category:transactionData.category||"Other",amountBefore:0,amountAfter:parseFloat(transactionData.amount),date:transactionData.date||new Date(),descriptionBefore:"",descriptionAfter:transactionData.description||"",actorEmail:data.actorEmail});
    }
    
    var result = {
      status: "success", 
      message: "Muamala umerekodiwa kikamilifu",
      transactionId: transactionId,
      isUpdate: false
    };
    
    // Check member status if this is an income transaction
    if (transactionData.transactionType === "Income" && transactionData.memberId) {
      var statusCheck = checkMemberStatusAgainstMinimum({dbId: dbId, memberId: transactionData.memberId});
      
      if (statusCheck.status === "success" && statusCheck.message === "Member status updated") {
        result.message = result.message + " Status ya mwanachama imeangaliwa kulingana na kiasi cha chini.";
        result.memberStatusUpdate = statusCheck.details;
      }
    }
    
    return result;
    
  } else {
    // ============ FOR PERSONAL ACCOUNTS ============
    var ss = SpreadsheetApp.openById(dbId);
    var transactionsSheet = ss.getSheetByName("Transactions");
    
    if (!transactionsSheet) {
      return {status: "error", message: "Transactions sheet not found"};
    }
    
    // Generate UNIQUE Transaction ID
    var timestamp = new Date().getTime();
    var randomNum = Math.floor(Math.random() * 1000);
    var transactionId = "TXN" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    
    // Check if ID already exists
    var existingIds = [];
    var values = transactionsSheet.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      existingIds.push(values[i][0]);
    }
    
    // Ensure uniqueness
    while (existingIds.includes(transactionId)) {
      timestamp = new Date().getTime();
      randomNum = Math.floor(Math.random() * 1000);
      transactionId = "TXN" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    }
    
    // Prepare transaction record FOR PERSONAL ACCOUNT (NO MEMBER FIELDS)
    var newTransaction = [
      transactionId,
      transactionData.transactionType,
      parseFloat(transactionData.amount),
      transactionData.currency || "TZS",
      transactionData.description || "",
      transactionData.date || new Date().toISOString().split('T')[0],
      transactionData.category || "Other",
      transactionData.status || "Completed"
    ];
    
    transactionsSheet.appendRow(newTransaction);
    
    return {
      status: "success", 
      message: "Muamala binafsi umerekodiwa kikamilifu",
      transactionId: transactionId
    };
  }
}


function getAccountType(data) {
  var dbId = data.dbId;
  
  var usersSheet = getUsersSheet();
  var usersData = usersSheet.getDataRange().getValues();
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] === dbId) {
      return {
        status: "success",
        accountType: usersData[i][4] || 'organization'
      };
    }
  }
  
  return {status: "error", message: "Account not found"};
}



function listTransactions(data) {
  var dbId = data.dbId;
  var filter = data.filter || {};
  var accountType = data.accountType || 'organization';
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  
  if (!transactionsSheet) {
    return {status: "error", message: "Transactions sheet not found"};
  }
  
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values.shift();
  var transactions = [];
  
  // Item 1: Sasisha data za ZAMANI kiotomatiki
  _autoMigrateEncryption(transactionsSheet, headers, values, ["Member Name"]);
  
  for (var i = 0; i < values.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = values[i][j];
    }
    transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
    
    // Apply filters if any
    var include = true;
    
    if (filter.transactionType && transaction["Transaction Type"] !== filter.transactionType) {
      include = false;
    }
    if (filter.category && transaction.Category !== filter.category) {
      include = false;
    }
    if (filter.startDate && new Date(transaction.Date) < new Date(filter.startDate)) {
      include = false;
    }
    if (filter.endDate && new Date(transaction.Date) > new Date(filter.endDate)) {
      include = false;
    }
    if (filter.status && transaction.Status !== filter.status) {
      include = false;
    }
    
    // For personal accounts, remove member fields from response
    if (accountType === 'personal') {
      delete transaction["Member ID"];
      delete transaction["Member Name"];
    }
    
    if (include) {
      transactions.push(transaction);
    }
  }
  
  return {
    status: "success", 
    transactions: transactions,
    total: transactions.length,
    accountType: accountType
  };
}




function editTransaction(data) {
  return _runSerializedFinancialMutation_(_editTransactionUnlocked_, data, 'Kuhariri muamala');
}

function _editTransactionUnlocked_(data) {
  var dbId = data.dbId;
  var transactionId = data.transactionId;
  var transactionData = data.transactionData;
  var accountType = data.accountType || 'organization'; // ADD THIS LINE
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  var membersSheet = ss.getSheetByName("Members"); // This might be null for personal accounts
  
  if (!transactionsSheet) {
    return {status: "error", message: "Transactions sheet not found"};
  }
  
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values[0];
  
  // Find transaction row
  var transactionRow = -1;
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === transactionId) {
      transactionRow = i;
      break;
    }
  }
  
  if (transactionRow === -1) {
    return {status: "error", message: "Transaction not found"};
  }
  
  var oldTransactionSnapshot = {};
  headers.forEach(function(h,j){oldTransactionSnapshot[h]=values[transactionRow][j];});
  var oldMemberIdForActivity=String(oldTransactionSnapshot["Member ID"]||"");

  // FOR ORGANIZATION AND SAVINGS-GROUP ACCOUNTS: Get member name if member changed
  if ((accountType === 'organization' || accountType === 'savings_group') && membersSheet && transactionData.memberId) {
    var memberName = "";
    var membersValues = membersSheet.getDataRange().getValues();
    for (var j = 1; j < membersValues.length; j++) {
      if (membersValues[j][0] === transactionData.memberId) {
        memberName = _decryptPII(membersValues[j][1]);
        break;
      }
    }
    
    if (memberName) {
      transactionsSheet.getRange(transactionRow + 1, 2).setValue(transactionData.memberId);
      transactionsSheet.getRange(transactionRow + 1, 3).setValue(_encryptPII(memberName));
    }
  }
  
  // Update other transaction data
  for (var key in transactionData) {
    var colIndex = headers.indexOf(key);
    if (colIndex !== -1 && key !== "Transaction ID" && key !== "Member ID" && key !== "Member Name") {
      transactionsSheet.getRange(transactionRow + 1, colIndex + 1).setValue(transactionData[key]);
    }
  }
  
  if(accountType==='organization'){
    var newMemberIdForActivity=String(transactionData.memberId||oldMemberIdForActivity||"");
    if(oldMemberIdForActivity){
      _appendMemberTransactionActivity_(ss,{transactionId:transactionId,memberId:oldMemberIdForActivity,action:"MUAMALA UMEHARIRIWA",transactionType:transactionData["Transaction Type"]||oldTransactionSnapshot["Transaction Type"],category:transactionData.Category||oldTransactionSnapshot.Category,amountBefore:oldTransactionSnapshot.Amount,amountAfter:transactionData.Amount!==undefined?transactionData.Amount:oldTransactionSnapshot.Amount,date:transactionData.Date||oldTransactionSnapshot.Date,descriptionBefore:oldTransactionSnapshot.Description,descriptionAfter:transactionData.Description!==undefined?transactionData.Description:oldTransactionSnapshot.Description,actorEmail:data.actorEmail});
    }
    if(newMemberIdForActivity&&newMemberIdForActivity!==oldMemberIdForActivity){
      _appendMemberTransactionActivity_(ss,{transactionId:transactionId,memberId:newMemberIdForActivity,action:"MUAMALA UMEHAMISHIWA KWA MWANACHAMA",transactionType:transactionData["Transaction Type"]||oldTransactionSnapshot["Transaction Type"],category:transactionData.Category||oldTransactionSnapshot.Category,amountBefore:0,amountAfter:transactionData.Amount!==undefined?transactionData.Amount:oldTransactionSnapshot.Amount,date:transactionData.Date||oldTransactionSnapshot.Date,descriptionBefore:"",descriptionAfter:transactionData.Description||oldTransactionSnapshot.Description,actorEmail:data.actorEmail});
    }
  }

  // Rekodi historia ya mwanachama (kwa akaunti za Akiba, Hisa na Mikopo)
  if (accountType === 'savings_group') {
    var editedMemberId = transactionData.memberId || values[transactionRow][headers.indexOf("Member ID")];
    var editedMemberName = transactionData.memberId
      ? (membersSheet ? (function() {
          var mv = membersSheet.getDataRange().getValues();
          for (var m = 1; m < mv.length; m++) { if (mv[m][0] === editedMemberId) return _decryptPII(mv[m][1]); }
          return "";
        })() : "")
      : _decryptPII(values[transactionRow][headers.indexOf("Member Name")]);
    if (editedMemberId) {
      _logMemberActivity(dbId, editedMemberId, editedMemberName, "Muamala Umehaririwa",
        "Muamala #" + transactionId + " umehaririwa");
    }
  }
  
  // Check member status if this is an income transaction (FOR ORGANIZATION AND SAVINGS-GROUP)
  if ((accountType === 'organization' || accountType === 'savings_group') && transactionData["Transaction Type"] === "Income" && transactionData.memberId) {
    var statusCheck = checkMemberStatusAgainstMinimum({dbId: dbId, memberId: transactionData.memberId});
    
    var result = {
      status: "success", 
      message: "Transaction updated successfully"
    };
    
    if (statusCheck.status === "success" && statusCheck.message === "Member status updated") {
      result.message = result.message + " Member status has been updated.";
      result.memberStatusUpdate = statusCheck.details;
    }
    
    return result;
  }
  
  return {
    status: "success", 
    message: "Transaction updated successfully"
  };
}



function deleteTransaction(data) {
  var dbId=String(data.dbId||''),txnId=String(data.transactionId||''),accountType=data.accountType||'organization';if(!dbId||!txnId)return {status:'error',message:'Taarifa za muamala hazijakamilika'};
  var ss=SpreadsheetApp.openById(dbId),tx=ss.getSheetByName('Transactions');if(!tx)return {status:'error',message:'Transactions sheet not found'};var lock=LockService.getScriptLock();lock.waitLock(30000);
  try{
    var vals=tx.getDataRange().getValues(),headers=vals[0].map(function(v){return String(v||'').trim();}),idc=headers.indexOf('Transaction ID');if(idc<0)idc=headers.indexOf('ID');if(idc<0)idc=0;var rn=-1,details={};
    for(var i=1;i<vals.length;i++){if(String(vals[i][idc]||'').trim()===txnId){rn=i+1;headers.forEach(function(h,j){details[h]=vals[i][j];});break;}}if(rn<0)return {status:'error',message:'Transaction not found'};details['Member Name']=_decryptPII(details['Member Name']);
    if(accountType==='organization'&&details['Member ID']){_appendMemberTransactionActivity_(ss,{transactionId:txnId,memberId:details['Member ID'],action:'MUAMALA UMEFUTWA',transactionType:details['Transaction Type'],category:details.Category,amountBefore:details.Amount,amountAfter:0,date:details.Date,descriptionBefore:details.Description,descriptionAfter:'Muamala umefutwa na Mmiliki/Msimamizi',actorEmail:data.actorEmail});}
    var deletedHistoryRows=0,deletedAuditRows=0,hs=ss.getSheetByName('Leader_Portal_Transaction_History');
    if(hs&&hs.getLastRow()>1){var hv=hs.getDataRange().getValues(),hh=hv[0].map(function(v){return String(v||'').trim();}),hi=hh.indexOf('Transaction ID');if(hi>=0){var del=[];for(var h=1;h<hv.length;h++)if(String(hv[h][hi]||'').trim()===txnId)del.push(h+1);for(var q=del.length-1;q>=0;q--){hs.deleteRow(del[q]);deletedHistoryRows++;}}}
    var as=ss.getSheetByName('Leader_Portal_History_Audit');if(as&&as.getLastRow()>1){var av=as.getDataRange().getValues(),ah=av[0].map(function(v){return String(v||'').trim();}),ai=ah.indexOf('Transaction ID');if(ai>=0){var ad=[];for(var a=1;a<av.length;a++)if(String(av[a][ai]||'').trim()===txnId)ad.push(a+1);for(var b=ad.length-1;b>=0;b--){as.deleteRow(ad[b]);deletedAuditRows++;}}}
    tx.deleteRow(rn);if(accountType==='savings_group'&&details['Member ID'])_logMemberActivity(dbId,details['Member ID'],details['Member Name'],'Muamala Umefutwa','Muamala #'+txnId+' umefutwa');
    return {status:'success',message:'Muamala na historia zake zimefutwa',transactionDetails:details,deletedHistoryRows:deletedHistoryRows,deletedAuditRows:deletedAuditRows};
  }finally{lock.releaseLock();}
}


function getTransactionDetails(data) {
  var dbId = data.dbId;
  var transactionId = data.transactionId;
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  
  if (!transactionsSheet) {
    return {status: "error", message: "Transactions sheet not found"};
  }
  
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values[0];
  
  // Find transaction row
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === transactionId) {
      var transaction = {};
      for (var j = 0; j < headers.length; j++) {
        transaction[headers[j]] = values[i][j];
      }
      transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
      _autoMigrateEncryption(transactionsSheet, headers, [values[i]], ["Member Name"], i + 1);
      return {
        status: "success", 
        transaction: transaction
      };
    }
  }
  
  return {status: "error", message: "Transaction not found"};
}


function generateFinancialReport(data) {
  var dbId = data.dbId;
  var startDate = data.startDate;
  var endDate = data.endDate;
  var accountType = data.accountType || 'organization'; // ADD THIS LINE
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  var settingsSheet = ss.getSheetByName("Settings");
  var membersSheet = ss.getSheetByName("Members");
  
  if (!transactionsSheet || !settingsSheet) {
    return {status: "error", message: "Required sheets not found"};
  }
  
  // Get organization settings
  var settings = getSettings(settingsSheet);
  var organizationName = settings["Organization Name"] || "Organization";
  
  // Get all transactions (for full period report)
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values.shift();
  _autoMigrateEncryption(transactionsSheet, headers, values, ["Member Name"]);
  
  // Separate income and expense transactions
  var incomeTransactions = [];
  var expenseTransactions = [];
  var totalIncome = 0;
  var totalExpense = 0;
  
  var dateBounds1403_ = _getLocalDateBounds(startDate, endDate);
  
  for (var i = 0; i < values.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = values[i][j];
    }
    transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
    
    // Only apply date filter if dates are provided
    var include = true;
    if (dateBounds1403_.startBound) {
      if (new Date(transaction.Date) < dateBounds1403_.startBound) {
        include = false;
      }
    }
    if (dateBounds1403_.endBound) {
      if (new Date(transaction.Date) > dateBounds1403_.endBound) {
        include = false;
      }
    }
    
    if (!include) continue;
    
    var amount = parseFloat(transaction.Amount) || 0;
    
    // Categorize transaction
    if (transaction["Transaction Type"] === "Income") {
      incomeTransactions.push(transaction);
      totalIncome += amount;
    } else if (transaction["Transaction Type"] === "Expense") {
      expenseTransactions.push(transaction);
      totalExpense += amount;
    }
  }
  
  var netBalance = totalIncome - totalExpense;
  
  // Create PDF report name
  var reportName = "";
  if (startDate && endDate && startDate !== "all" && endDate !== "all") {
    reportName = organizationName + "_Financial_Report_" + startDate + "_to_" + endDate + ".pdf";
  } else {
    reportName = organizationName + "_Financial_Report_Kipindi_Chote.pdf";
  }
  
  // Create HTML content for the report - PASS ACCOUNT TYPE
  var htmlContent = createReportHTML(
    organizationName,
    startDate,
    endDate,
    incomeTransactions,
    expenseTransactions,
    totalIncome,
    totalExpense,
    netBalance,
    membersSheet,
    accountType, // ADD THIS PARAMETER
    _getLogoHeaderHtml(settings, 'report'),
    settings
  );
  
  // Create PDF
  var blob = createPDF(htmlContent, reportName);
  
  // Save a copy to Google Drive folder (kept for records/backup)
  // Item 2: pakia PDF hii (ya "muda mfupi" - itafutwa kiotomatiki baada ya dakika
  // 15, ikiwa imeshapakuliwa au la) kwa kutumia helper ya pamoja
  var uploadResult = _uploadGeneratedPdfToDrive(blob);
  var file = uploadResult.file;
  var downloadUrl = uploadResult.downloadUrl;
  
  // Base64-encoded PDF bytes so the browser can download the file directly
  // without opening Google Drive (no login/account picker involved)
  var pdfBase64 = Utilities.base64Encode(blob.getBytes());
  
  return {
    status: "success",
    message: "Financial report generated successfully",
    downloadUrl: downloadUrl,
    pdfBase64: pdfBase64,
    mimeType: "application/pdf",
    fileName: reportName,
    fileId: file.getId(),
    summary: {
      totalIncome: totalIncome,
      totalExpenses: totalExpense,
      netBalance: netBalance,
      incomeTransactions: incomeTransactions.length,
      expenseTransactions: expenseTransactions.length
    }
  };
}

function generateTypeReport(data) {
  var dbId = data.dbId;
  var reportType = data.reportType;
  var startDate = data.startDate;
  var endDate = data.endDate;
  var accountType = data.accountType || 'organization'; // ADD THIS
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  var settingsSheet = ss.getSheetByName("Settings");
  var membersSheet = ss.getSheetByName("Members");
  
  if (!transactionsSheet || !settingsSheet) {
    return {status: "error", message: "Required sheets not found"};
  }
  
  var settings = getSettings(settingsSheet);
  var organizationName = settings["Organization Name"] || "Organization";
  
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values.shift();
  _autoMigrateEncryption(transactionsSheet, headers, values, ["Member Name"]);
  
  var filteredTransactions = [];
  var totalAmount = 0;
  
  var dateBounds1531_ = _getLocalDateBounds(startDate, endDate);
  
  for (var i = 0; i < values.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = values[i][j];
    }
    transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
    
    // Apply date filter if provided
    var include = true;
    if (dateBounds1531_.startBound) {
      if (new Date(transaction.Date) < dateBounds1531_.startBound) {
        include = false;
      }
    }
    if (dateBounds1531_.endBound) {
      if (new Date(transaction.Date) > dateBounds1531_.endBound) {
        include = false;
      }
    }
    
    if (include && transaction["Transaction Type"] === reportType) {
      filteredTransactions.push(transaction);
      totalAmount += parseFloat(transaction.Amount) || 0;
    }
  }
  
  // Convert reportType to Swahili
  var reportTypeSwahili = reportType === "Income" ? "MAPATO" : "MATUMIZI";
  
  var reportName = organizationName + "_Ripoti_" + reportTypeSwahili + "_Kipindi_Chote.pdf";
  
  var htmlContent = createTypeReportHTML(
    organizationName,
    reportType,
    reportTypeSwahili,
    filteredTransactions,
    totalAmount,
    membersSheet,
    accountType, // ADD THIS PARAMETER
    startDate,
    endDate,
    _getLogoHeaderHtml(settings, 'report'),
    settings
  );
  
  var blob = createPDF(htmlContent, reportName);
  
  // Item 2: pakia PDF hii (ya "muda mfupi" - itafutwa kiotomatiki baada ya dakika
  // 15, ikiwa imeshapakuliwa au la) kwa kutumia helper ya pamoja
  var uploadResult = _uploadGeneratedPdfToDrive(blob);
  var file = uploadResult.file;
  var downloadUrl = uploadResult.downloadUrl;
  
  // Base64-encoded PDF bytes so the browser can download the file directly
  // without opening Google Drive (no login/account picker involved)
  var pdfBase64 = Utilities.base64Encode(blob.getBytes());
  
  return {
    status: "success",
    message: reportTypeSwahili + " report generated successfully",
    downloadUrl: downloadUrl,
    pdfBase64: pdfBase64,
    mimeType: "application/pdf",
    fileName: reportName,
    fileId: file.getId(),
    summary: {
      reportType: reportTypeSwahili,
      totalAmount: totalAmount,
      totalTransactions: filteredTransactions.length
    }
  };
}


// ============================================================
// RIPOTI ZA SHIRIKA/KIKUNDI (AKIBA, HISA NA MIKOPO) - MUUNDO
// TOFAUTI KABISA, HAUATHIRI RIPOTI ZA AKAUNTI NYINGINE
// ============================================================

// Ripoti Kamili: Mapato + Matumizi + Mifuko yote, mtindo wa kibenki (professional)
function generateSavingsGroupFullReport(data) {
  var dbId = data.dbId;
  var startDate = data.startDate;
  var endDate = data.endDate;
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  var settingsSheet = ss.getSheetByName("Settings");
  var fundsSheet = ss.getSheetByName("Funds");
  
  if (!transactionsSheet || !settingsSheet || !fundsSheet) {
    return {status: "error", message: "Sheets zinazohitajika hazikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var organizationName = settings["Organization Name"] || "Kikundi";
  
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values.shift();
  _autoMigrateEncryption(transactionsSheet, headers, values, ["Member Name"]);
  var incomeTransactions = [];
  var expenseTransactions = [];
  var totalIncome = 0;
  var totalExpense = 0;
  
  var dateBounds1639_ = _getLocalDateBounds(startDate, endDate);
  
  for (var i = 0; i < values.length; i++) {
    var t = {};
    for (var j = 0; j < headers.length; j++) t[headers[j]] = values[i][j];
    t["Member Name"] = _decryptPII(t["Member Name"]);
    
    // Muda wa Ripoti (hiari) - endapo mtumiaji ameweka Kuanzia/Hadi
    var include = true;
    if (dateBounds1639_.startBound) {
      if (new Date(t.Date) < dateBounds1639_.startBound) include = false;
    }
    if (dateBounds1639_.endBound) {
      if (new Date(t.Date) > dateBounds1639_.endBound) include = false;
    }
    if (!include) continue;
    
    var amount = parseFloat(t.Amount) || 0;
    if (t["Transaction Type"] === "Income") {
      incomeTransactions.push(t);
      totalIncome += amount;
    } else if (t["Transaction Type"] === "Expense") {
      expenseTransactions.push(t);
      totalExpense += amount;
    }
  }
  
  var netBalance = totalIncome - totalExpense;
  
  // Taarifa za kila mfuko (Kilichokusanywa/Zilizotumika/Zilizokopeshwa/Halisi)
  var fundsValues = fundsSheet.getDataRange().getValues();
  var fundHeaders = fundsValues.shift();
  var fundsData = [];
  for (var f = 0; f < fundsValues.length; f++) {
    var fundName = fundsValues[f][1];
    var spentAndLoaned = _getFundSpentAndLoaned(ss, fundName);
    fundsData.push({
      name: fundName,
      collected: _getFundGrossCollected(ss, fundName),
      spent: spentAndLoaned.spent,
      loaned: spentAndLoaned.loaned,
      net: _getEffectiveFundBalance(ss, fundName)
    });
  }
  
  var timestamp = new Date().getTime();
  var reportName = organizationName + "_Ripoti_Kamili_" + timestamp + ".pdf";
  
  var periodLabel = (startDate && startDate !== "all" && endDate && endDate !== "all")
    ? (formatDateSw_(startDate) + " hadi " + formatDateSw_(endDate))
    : "Wakati Wote";
  
  var htmlContent = createSavingsGroupFullReportHTML(organizationName, incomeTransactions, expenseTransactions, totalIncome, totalExpense, netBalance, fundsData, periodLabel, _getLogoHeaderHtml(settings, 'report'), settings);
  
  var blob = createPDF(htmlContent, reportName);
  
  // Item 2: pakia PDF hii (ya "muda mfupi") kwa kutumia helper ya pamoja
  // (inasafisha za zamani kiotomatiki)
  var uploadResult = _uploadGeneratedPdfToDrive(blob);
  var file = uploadResult.file;
  var downloadUrl = uploadResult.downloadUrl;
  var pdfBase64 = Utilities.base64Encode(blob.getBytes());
  
  return {
    status: "success",
    message: "Ripoti kamili imetengenezwa kikamilifu",
    downloadUrl: downloadUrl,
    pdfBase64: pdfBase64,
    mimeType: "application/pdf",
    fileName: reportName,
    fileId: file.getId(),
    summary: {
      totalIncome: totalIncome,
      totalExpenses: totalExpense,
      netBalance: netBalance,
      incomeTransactions: incomeTransactions.length,
      expenseTransactions: expenseTransactions.length
    }
  };
}

// Ripoti kwa Aina: "Income", "Expense", au jina la Mfuko lolote (Akiba, Hisa, Ada ya
// Uanachama, Faini, Riba ya Mkopo, au Category/Mfuko wa ziada alizoongeza mtumiaji)
function generateSavingsGroupTypeReport(data) {
  var dbId = data.dbId;
  var reportType = data.reportType;
  var startDate = data.startDate;
  var endDate = data.endDate;
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  var transactionsSheet = ss.getSheetByName("Transactions");
  
  if (!settingsSheet || !transactionsSheet) {
    return {status: "error", message: "Sheets zinazohitajika hazikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var organizationName = settings["Organization Name"] || "Kikundi";
  var timestamp = new Date().getTime();
  var htmlContent, reportName, summaryData;
  var periodLabel = (startDate && startDate !== "all" && endDate && endDate !== "all")
    ? (formatDateSw_(startDate) + " hadi " + formatDateSw_(endDate))
    : "Wakati Wote";
  
  if (reportType === "Income" || reportType === "Expense") {
    var values = transactionsSheet.getDataRange().getValues();
    var headers = values.shift();
    _autoMigrateEncryption(transactionsSheet, headers, values, ["Member Name"]);
    var filteredTransactions = [];
    var totalAmount = 0;
    
    var dateBounds1745_ = _getLocalDateBounds(startDate, endDate);
    
    for (var i = 0; i < values.length; i++) {
      var t = {};
      for (var j = 0; j < headers.length; j++) t[headers[j]] = values[i][j];
      t["Member Name"] = _decryptPII(t["Member Name"]);
      
      var include = true;
      if (dateBounds1745_.startBound) {
        if (new Date(t.Date) < dateBounds1745_.startBound) include = false;
      }
      if (dateBounds1745_.endBound) {
        if (new Date(t.Date) > dateBounds1745_.endBound) include = false;
      }
      if (!include) continue;
      
      if (t["Transaction Type"] === reportType) {
        filteredTransactions.push(t);
        totalAmount += parseFloat(t.Amount) || 0;
      }
    }
    
    var titleSwahili = reportType === "Income" ? "MAPATO" : "MATUMIZI";
    reportName = organizationName + "_Ripoti_" + titleSwahili + "_" + timestamp + ".pdf";
    htmlContent = createSavingsGroupTypeReportHTML(organizationName, reportType, titleSwahili, filteredTransactions, totalAmount, periodLabel, _getLogoHeaderHtml(settings, 'report'), settings);
    summaryData = {
      reportType: titleSwahili,
      totalAmount: totalAmount,
      totalTransactions: filteredTransactions.length
    };
  } else {
    // Ni jina la Mfuko - tumia mantiki ile ile ya Jedwali la mfuko kwenye Gundua
    // (Mifuko ni salio la SASA - haziwezi kuchujwa kwa muda, kama Gundua)
    var fundResult = getFundDetails({dbId: dbId, fundName: reportType});
    if (fundResult.status !== "success") {
      return fundResult;
    }
    
    reportName = organizationName + "_Ripoti_Mfuko_" + reportType.replace(/[^a-zA-Z0-9]/g, '_') + "_" + timestamp + ".pdf";
    htmlContent = createSavingsGroupFundReportHTML(organizationName, reportType, fundResult, _getLogoHeaderHtml(settings, 'report'), settings);
    summaryData = {
      reportType: reportType,
      totalAmount: fundResult.summary ? fundResult.summary.netBalance : 0,
      totalTransactions: (fundResult.transactions || []).length
    };
  }
  
  var blob = createPDF(htmlContent, reportName);
  
  // Item 2: pakia PDF hii (ya "muda mfupi") kwa kutumia helper ya pamoja
  // (inasafisha za zamani kiotomatiki)
  var uploadResult = _uploadGeneratedPdfToDrive(blob);
  var file = uploadResult.file;
  var downloadUrl = uploadResult.downloadUrl;
  var pdfBase64 = Utilities.base64Encode(blob.getBytes());
  
  return {
    status: "success",
    message: "Ripoti imetengenezwa kikamilifu",
    downloadUrl: downloadUrl,
    pdfBase64: pdfBase64,
    mimeType: "application/pdf",
    fileName: reportName,
    fileId: file.getId(),
    summary: summaryData
  };
}

// Sehemu ya CSS/muundo wa pamoja unaotumiwa na Ripoti zote za Akiba, Hisa na Mikopo -
// mtindo wa kibenki: fonti ndogo, rangi za kitaalamu (bluu ya giza + dhahabu), meza safi
function _savingsReportStyles() {
  return `
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.4;
      color: #2c3e50;
      margin: 0;
      padding: 18px;
      font-size: 11px;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      color-adjust: exact !important;
    }
    .bank-header {
      text-align: center;
      background: linear-gradient(135deg, #0f2942 0%, #1a5276 100%) !important;
      color: white !important;
      padding: 18px 15px;
      border-radius: 6px;
      margin-bottom: 18px;
    }
    .bank-header h1 {
      margin: 0 0 4px 0;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .bank-header h2 {
      margin: 0;
      font-size: 13px;
      font-weight: 600;
      color: #d4af37;
    }
    .bank-header p {
      margin: 6px 0 0;
      font-size: 10px;
      color: #cfd9e0;
    }
    /* Item 3: Sehemu ilipo Logo isiwe na background ya Header - class hii inaongezwa
       TU pale Logo ipo, ili wasio na Logo waendelee kuona Header kama ilivyo (bila
       kubadilika kabisa - "usiharibu chochote") */
    .bank-header.no-bg-header {
      background: none !important;
      box-shadow: none !important;
    }
    .bank-header.no-bg-header h1,
    .bank-header.no-bg-header h2,
    .bank-header.no-bg-header p {
      color: #1a5276 !important;
    }
    .summary-strip {
      display: table;
      width: 100%;
      margin-bottom: 18px;
      border-spacing: 8px 0;
    }
    .summary-cell {
      display: table-cell;
      background: #f4f7fa;
      border: 1px solid #c8d6e5;
      border-top: 4px solid #1a5276;
      border-radius: 4px;
      padding: 10px;
      text-align: center;
      width: 33%;
    }
    .summary-cell.cell-income { border-top-color: #1e8449 !important; }
    .summary-cell.cell-expense { border-top-color: #c0392b !important; }
    .summary-cell.cell-balance { border-top-color: #1a5276 !important; }
    .summary-cell.cell-loaned { border-top-color: #d68910 !important; }
    .summary-cell .label {
      font-size: 9px;
      color: #55606b;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      margin-bottom: 4px;
    }
    .summary-cell .value {
      font-size: 13px;
      font-weight: 700;
      color: #1a5276;
    }
    .summary-cell.cell-income .value { color: #1e8449 !important; }
    .summary-cell.cell-expense .value { color: #c0392b !important; }
    .summary-cell.cell-balance .value { color: #1a5276 !important; }
    .summary-cell.cell-loaned .value { color: #d68910 !important; }
    .section-title {
      background-color: #1a5276 !important;
      color: white !important;
      padding: 6px 12px;
      margin: 18px 0 6px 0;
      border-radius: 3px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.3px;
    }
    table.report-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 10px;
      font-size: 10px;
    }
    table.report-table th {
      background-color: #2c3e50 !important;
      color: white !important;
      padding: 6px 8px;
      border: 1.5px solid #0f1a24;
      text-align: left;
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
    }
    table.report-table td {
      padding: 6px 8px;
      border: 1.5px solid #b7c4d1;
      font-size: 10px;
    }
    table.report-table tr:nth-child(even) {
      background-color: #f8fafc;
    }
    .amt-positive { color: #1e8449; font-weight: 700; }
    .amt-negative { color: #c0392b; font-weight: 700; }
    .report-footer {
      text-align: center;
      margin-top: 25px;
      padding-top: 12px;
      border-top: 2px solid #1a5276;
      color: #7f8c9a;
      font-size: 9px;
      font-weight: 600;
    }
    @media print {
      table.report-table th { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      .bank-header { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      .section-title { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
      .report-download-btn { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
  `;
}

function _savingsReportDownloadFooter() {
  return `
    <div style="text-align: center; margin-top: 30px; padding: 12px;">
      <a href="https://www.siwitisoftware.com/download/financial-system"
         class="report-download-btn"
         style="display: inline-block; background: linear-gradient(135deg, #1a5276 0%, #0f2942 100%) !important;
                color: white !important; padding: 10px 26px; border-radius: 24px; text-decoration: none;
                font-weight: bold; font-size: 12px; box-shadow: 0 3px 6px rgba(0,0,0,0.2);
                -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important;">
        <i class="fas fa-download" style="margin-right: 6px;"></i> BOFYA HAPA KUPAKUA APP
      </a>
    </div>
  `;
}

// Inabadilisha "YYYY-MM-DD" kuwa muundo rahisi wa DD/MM/YYYY kwa ajili ya kuonesha
// kwenye Ripoti (jina lenye "_" mwishoni linaepusha mgongano na function nyingine)
// KOSA MUHIMU LILILOREKEBISHWA: "endDate" ilikuwa ikilinganishwa na SAA 00:00:00 ya siku
// hiyo (mwanzo wa siku), hivyo muamala wowote uliotokea BAADA ya usiku wa manane (yaani
// KILA muamala wa kawaida) ulikuwa ukiondolewa - Ripoti ilikuwa tupu kila mara "Hadi"
// ilipowekwa. Function hii inarudisha mipaka SAHIHI: "Kuanzia" = 00:00:00 ya siku hiyo,
// "Hadi" = 23:59:59.999 ya siku hiyo (mwisho kabisa wa siku), kwa muda wa LOCAL (siyo UTC).
function _getLocalDateBounds(startDate, endDate) {
  var startBound = null;
  var endBound = null;
  
  if (startDate && startDate !== "all") {
    var sParts = startDate.split("-").map(Number);
    if (sParts.length === 3) {
      startBound = new Date(sParts[0], sParts[1] - 1, sParts[2], 0, 0, 0, 0);
    }
  }
  
  if (endDate && endDate !== "all") {
    var eParts = endDate.split("-").map(Number);
    if (eParts.length === 3) {
      endBound = new Date(eParts[0], eParts[1] - 1, eParts[2], 23, 59, 59, 999);
    }
  }
  
  return {startBound: startBound, endBound: endBound};
}

function formatDateSw_(dateStr) {
  var parts = (dateStr || "").split("-");
  if (parts.length !== 3) return dateStr;
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

function createSavingsGroupFullReportHTML(organizationName, incomeTransactions, expenseTransactions, totalIncome, totalExpense, netBalance, fundsData, periodLabel, logoHtml, settings) {
  var stampImgReport = _getStampOverlayHtml(settings, 'report');
  var reportDate = new Date().toLocaleDateString('sw-TZ', {year: 'numeric', month: 'long', day: 'numeric'});
  
  var incomeRows = incomeTransactions.length > 0 ? incomeTransactions.map(function(t) {
    return `
      <tr>
        <td>${t.Date ? new Date(t.Date).toLocaleDateString('sw-TZ') : ''}</td>
        <td>${t["Member Name"] || t.Description || '-'}</td>
        <td>${t.Category || '-'}</td>
        <td>${t.Fund || '-'}</td>
        <td class="amt-positive">${formatCurrencyTZS(t.Amount)}</td>
      </tr>`;
  }).join('') : `<tr><td colspan="5" style="text-align:center; color:#999;">Hakuna mapato</td></tr>`;
  
  var expenseRows = expenseTransactions.length > 0 ? expenseTransactions.map(function(t) {
    return `
      <tr>
        <td>${t.Date ? new Date(t.Date).toLocaleDateString('sw-TZ') : ''}</td>
        <td>${t.Description || t["Member Name"] || '-'}</td>
        <td>${t.Category || '-'}</td>
        <td>${t.Fund || '-'}</td>
        <td class="amt-negative">${formatCurrencyTZS(t.Amount)}</td>
      </tr>`;
  }).join('') : `<tr><td colspan="5" style="text-align:center; color:#999;">Hakuna matumizi</td></tr>`;
  
  var fundsRows = fundsData.map(function(f) {
    return `
      <tr>
        <td><strong>${f.name}</strong></td>
        <td>${formatCurrencyTZS(f.collected)}</td>
        <td class="amt-negative">${formatCurrencyTZS(f.spent)}</td>
        <td>${formatCurrencyTZS(f.loaned)}</td>
        <td class="amt-positive">${formatCurrencyTZS(f.net)}</td>
      </tr>`;
  }).join('');
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ripoti Kamili ya Fedha</title>
      <style>${_savingsReportStyles()}</style>
    </head>
    <body>
      <div class="bank-header${logoHtml ? ' no-bg-header' : ''}">
        ${logoHtml || ''}
        <h1>${organizationName.toUpperCase()}</h1>
        <h2>TAARIFA KAMILI YA FEDHA</h2>
        <p>Imetolewa: ${reportDate} &nbsp;|&nbsp; Kipindi: ${periodLabel}</p>
      </div>
      
      <div class="summary-strip">
        <div class="summary-cell cell-income">
          <div class="label">Jumla ya Mapato</div>
          <div class="value amt-positive">${formatCurrencyTZS(totalIncome)}</div>
        </div>
        <div class="summary-cell cell-expense">
          <div class="label">Jumla ya Matumizi</div>
          <div class="value amt-negative">${formatCurrencyTZS(totalExpense)}</div>
        </div>
        <div class="summary-cell cell-balance">
          <div class="label">Salio Halisi</div>
          <div class="value">${formatCurrencyTZS(netBalance)}</div>
        </div>
      </div>
      
      <div class="section-title">MAPATO (INCOME)</div>
      <table class="report-table">
        <thead>
          <tr><th>Tarehe</th><th>Mwanachama/Maelezo</th><th>Category</th><th>Mfuko</th><th>Kiasi (TZS)</th></tr>
        </thead>
        <tbody>${incomeRows}</tbody>
      </table>
      
      <div class="section-title">MATUMIZI (EXPENSE)</div>
      <table class="report-table">
        <thead>
          <tr><th>Tarehe</th><th>Maelezo</th><th>Category</th><th>Mfuko</th><th>Kiasi (TZS)</th></tr>
        </thead>
        <tbody>${expenseRows}</tbody>
      </table>
      
      <div class="section-title">MUHTASARI WA MIFUKO YOTE</div>
      <table class="report-table">
        <thead>
          <tr><th>Mfuko</th><th>Kilichokusanywa</th><th>Zilizotumika</th><th>Zilizokopeshwa</th><th>Halisi</th></tr>
        </thead>
        <tbody>${fundsRows}</tbody>
      </table>
      
      <div class="report-footer" style="position:relative;">
        ${stampImgReport}
        <p>© ${new Date().getFullYear()} ${organizationName.toUpperCase()}. HAKI ZOTE ZIMEHIFADHIWA.</p>
      </div>
      
      ${_savingsReportDownloadFooter()}
    </body>
    </html>
  `;
}

function createSavingsGroupTypeReportHTML(organizationName, reportType, titleSwahili, transactions, totalAmount, periodLabel, logoHtml, settings) {
  var stampImgReport = _getStampOverlayHtml(settings, 'report');
  var reportDate = new Date().toLocaleDateString('sw-TZ', {year: 'numeric', month: 'long', day: 'numeric'});
  var isIncome = reportType === "Income";
  
  var rows = transactions.length > 0 ? transactions.map(function(t) {
    return `
      <tr>
        <td>${t.Date ? new Date(t.Date).toLocaleDateString('sw-TZ') : ''}</td>
        <td>${(isIncome ? (t["Member Name"] || t.Description) : (t.Description || t["Member Name"])) || '-'}</td>
        <td>${t.Category || '-'}</td>
        <td>${t.Fund || '-'}</td>
        <td class="${isIncome ? 'amt-positive' : 'amt-negative'}">${formatCurrencyTZS(t.Amount)}</td>
      </tr>`;
  }).join('') : `<tr><td colspan="5" style="text-align:center; color:#999;">Hakuna taarifa</td></tr>`;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ripoti ya ${titleSwahili}</title>
      <style>${_savingsReportStyles()}</style>
    </head>
    <body>
      <div class="bank-header${logoHtml ? ' no-bg-header' : ''}">
        ${logoHtml || ''}
        <h1>${organizationName.toUpperCase()}</h1>
        <h2>RIPOTI YA ${titleSwahili}</h2>
        <p>Imetolewa: ${reportDate} &nbsp;|&nbsp; Kipindi: ${periodLabel}</p>
      </div>
      
      <div class="summary-strip">
        <div class="summary-cell cell-balance" style="width: 50%;">
          <div class="label">Idadi ya Miamala</div>
          <div class="value">${transactions.length}</div>
        </div>
        <div class="summary-cell ${isIncome ? 'cell-income' : 'cell-expense'}" style="width: 50%;">
          <div class="label">Jumla ya ${titleSwahili}</div>
          <div class="value ${isIncome ? 'amt-positive' : 'amt-negative'}">${formatCurrencyTZS(totalAmount)}</div>
        </div>
      </div>
      
      <div class="section-title">TAARIFA ZA ${titleSwahili}</div>
      <table class="report-table">
        <thead>
          <tr><th>Tarehe</th><th>Mwanachama/Maelezo</th><th>Category</th><th>Mfuko</th><th>Kiasi (TZS)</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      
      <div class="report-footer" style="position:relative;">
        ${stampImgReport}
        <p>© ${new Date().getFullYear()} ${organizationName.toUpperCase()}. HAKI ZOTE ZIMEHIFADHIWA.</p>
      </div>
      
      ${_savingsReportDownloadFooter()}
    </body>
    </html>
  `;
}

function createSavingsGroupFundReportHTML(organizationName, fundName, fundResult, logoHtml, settings) {
  var stampImgReport = _getStampOverlayHtml(settings, 'report');
  var reportDate = new Date().toLocaleDateString('sw-TZ', {year: 'numeric', month: 'long', day: 'numeric'});
  var summary = fundResult.summary || {totalCollected: 0, totalSpent: 0, totalLoaned: 0, netBalance: 0};
  var viewType = fundResult.viewType;
  var transactions = fundResult.transactions || [];
  
  var tableHeaders, rows;
  
  if (viewType === 'fine') {
    tableHeaders = `<tr><th>Mwanachama</th><th>Aina ya Faini</th><th>Kiasi cha Faini</th><th>Tarehe</th></tr>`;
    rows = transactions.length > 0 ? transactions.map(function(t) {
      return `<tr><td>${t["Member Name"] || '-'}</td><td>${t["Fine Type"] || '-'}</td><td class="amt-positive">${formatCurrencyTZS(t.Amount)}</td><td>${t.Date ? new Date(t.Date).toLocaleDateString('sw-TZ') : ''}</td></tr>`;
    }).join('') : `<tr><td colspan="4" style="text-align:center; color:#999;">Hakuna taarifa</td></tr>`;
  } else if (viewType === 'loan_interest') {
    tableHeaders = `<tr><th>Mwanachama</th><th>Kiasi Kilichokopeshwa</th><th>Riba</th><th>Tarehe</th></tr>`;
    rows = transactions.length > 0 ? transactions.map(function(t) {
      return `<tr><td>${t["Member Name"] || '-'}</td><td>${formatCurrencyTZS(t["Loaned Amount"])}</td><td class="amt-positive">${formatCurrencyTZS(t["Interest Amount"])}</td><td>${t.Date ? new Date(t.Date).toLocaleDateString('sw-TZ') : ''}</td></tr>`;
    }).join('') : `<tr><td colspan="4" style="text-align:center; color:#999;">Hakuna taarifa</td></tr>`;
  } else {
    // "category" (Ada ya Uanachama) au "standard" (Akiba/Hisa/za ziada)
    tableHeaders = `<tr><th>Mwanachama</th><th>Kiasi</th><th>Tarehe</th></tr>`;
    rows = transactions.length > 0 ? transactions.map(function(t) {
      return `<tr><td>${t["Member Name"] || '-'}</td><td class="amt-positive">${formatCurrencyTZS(t.Amount)}</td><td>${t.Date ? new Date(t.Date).toLocaleDateString('sw-TZ') : ''}</td></tr>`;
    }).join('') : `<tr><td colspan="3" style="text-align:center; color:#999;">Hakuna taarifa</td></tr>`;
  }
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ripoti ya Mfuko wa ${fundName}</title>
      <style>${_savingsReportStyles()}</style>
    </head>
    <body>
      <div class="bank-header${logoHtml ? ' no-bg-header' : ''}">
        ${logoHtml || ''}
        <h1>${organizationName.toUpperCase()}</h1>
        <h2>RIPOTI YA MFUKO WA ${fundName.toUpperCase()}</h2>
        <p>Imetolewa: ${reportDate} &nbsp;|&nbsp; Kipindi: Wakati Wote</p>
      </div>
      
      <div class="summary-strip" style="border-spacing: 6px 0;">
        <div class="summary-cell cell-balance">
          <div class="label">Jumla ya Fedha Yote</div>
          <div class="value">${formatCurrencyTZS(summary.totalCollected)}</div>
        </div>
        <div class="summary-cell cell-expense">
          <div class="label">Zilizotumika</div>
          <div class="value amt-negative">${formatCurrencyTZS(summary.totalSpent)}</div>
        </div>
        <div class="summary-cell cell-loaned">
          <div class="label">Zilizokopeshwa</div>
          <div class="value">${formatCurrencyTZS(summary.totalLoaned)}</div>
        </div>
        <div class="summary-cell cell-income">
          <div class="label">Halisi</div>
          <div class="value amt-positive">${formatCurrencyTZS(summary.netBalance)}</div>
        </div>
      </div>
      
      <div class="section-title">TAARIFA ZA MFUKO WA ${fundName.toUpperCase()}</div>
      <table class="report-table">
        <thead>${tableHeaders}</thead>
        <tbody>${rows}</tbody>
      </table>
      
      <div class="report-footer" style="position:relative;">
        ${stampImgReport}
        <p>© ${new Date().getFullYear()} ${organizationName.toUpperCase()}. HAKI ZOTE ZIMEHIFADHIWA.</p>
      </div>
      
      ${_savingsReportDownloadFooter()}
    </body>
    </html>
  `;
}


function createReportHTML(organizationName, startDate, endDate, incomeTransactions, expenseTransactions, totalIncome, totalExpense, netBalance, membersSheet, accountType, logoHtml, settings) {
  var stampImgReport = _getStampOverlayHtml(settings, 'report');
  var date = new Date();
  var reportDate = date.toLocaleDateString('sw-TZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  // Kipindi cha Ripoti (kwa ajili ya kuonesha kwenye heading, mfano: "03/08/2021 hadi 03/08/2026")
  var periodLabel = (startDate && startDate !== "all" && endDate && endDate !== "all")
    ? (formatDateSw_(startDate) + " hadi " + formatDateSw_(endDate))
    : "Wakati Wote";
  
  // Create a map of member statuses
  var memberStatusMap = {};
  if (membersSheet && accountType !== 'personal') {
    var membersData = membersSheet.getDataRange().getValues();
    for (var i = 1; i < membersData.length; i++) {
      var memberId = membersData[i][0];
      var status = membersData[i][6];
      memberStatusMap[memberId] = status;
    }
  }
  
  // Group income transactions by member (consolidate) - DIFFERENT FOR PERSONAL ACCOUNTS
  var groupedIncome = {};
  var incomeCounter = 1;
  
  incomeTransactions.forEach(function(transaction) {
    var memberName = transaction["Member Name"] || "";
    var description = transaction.Description || "";
    
    if (accountType === 'personal') {
      // FOR PERSONAL ACCOUNTS: Use description only
      var displayName = description || "Mapato bila maelezo";
      var key = description || "no-description";
      
      if (!groupedIncome[key]) {
        groupedIncome[key] = {
          rowNumber: incomeCounter++,
          memberName: "",
          displayName: displayName,
          category: transaction.Category,
          totalAmount: 0,
          description: description
        };
      }
      groupedIncome[key].totalAmount += parseFloat(transaction.Amount);
    } else {
      // FOR ORGANIZATION ACCOUNTS: Existing logic
      var displayName;
      if (memberName && memberName.trim() !== "") {
        displayName = memberName;
      } else if (description && description.trim() !== "") {
        displayName = description;
      } else {
        displayName = "Mapato bila maelezo";
      }
      
      var key = memberName + "|" + transaction.Category;
      
      if (!groupedIncome[key]) {
        groupedIncome[key] = {
          rowNumber: incomeCounter++,
          memberName: memberName,
          displayName: displayName,
          category: transaction.Category,
          totalAmount: 0,
          description: description,
          memberId: transaction["Member ID"]
        };
      }
      groupedIncome[key].totalAmount += parseFloat(transaction.Amount);
    }
  });
  
  // Create income table HTML
  var incomeTableHTML = '';
  if (Object.keys(groupedIncome).length > 0) {
    if (accountType === 'personal') {
      // FOR PERSONAL ACCOUNTS: No member column
      incomeTableHTML += `
        <table class="income-table" style="width: 100%; border-collapse: collapse; margin-top: 10px; border: 2.5px solid #0f2942;">
          <thead>
            <tr>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: center; width: 50px; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">NA.</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MAELEZO</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">JUMLA YA KIASI (TZS)</th>
            </tr>
          </thead>
          <tbody>`;
      
      var sortedIncome = Object.values(groupedIncome).sort((a, b) => b.totalAmount - a.totalAmount);
      
      sortedIncome.forEach(function(item, index) {
        item.rowNumber = index + 1;
      });
      
      sortedIncome.forEach(function(item) {
        incomeTableHTML += `
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${item.rowNumber}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${item.displayName}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: right; color: #27ae60; font-size: 12px; font-weight: bold;">${formatCurrencyTZS(item.totalAmount)}</td>
          </tr>`;
      });
      
      incomeTableHTML += `
          </tbody>
        </table>`;
    } else {
      // FOR ORGANIZATION ACCOUNTS: With member column
      incomeTableHTML += `
        <table class="income-table" style="width: 100%; border-collapse: collapse; margin-top: 10px; border: 2.5px solid #0f2942;">
          <thead>
            <tr>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: center; width: 50px; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">NA.</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MWANACHAMA</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">JUMLA YA KIASI (TZS)</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">HALI YA UANACHAMA</th>
            </tr>
          </thead>
          <tbody>`;
      
      var sortedIncome = Object.values(groupedIncome).sort((a, b) => b.totalAmount - a.totalAmount);
      
      sortedIncome.forEach(function(item, index) {
        item.rowNumber = index + 1;
      });
      
      sortedIncome.forEach(function(item) {
        var memberStatus = "-";
        if (item.memberId && item.memberId.trim() !== "") {
          var status = memberStatusMap[item.memberId];
          if (status === "Active") {
            memberStatus = "Hai";
          } else if (status === "Inactive") {
            memberStatus = "Siyo hai";
          } else {
            memberStatus = "-";
          }
        }
        
        incomeTableHTML += `
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${item.rowNumber}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${item.displayName}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: right; color: #27ae60; font-size: 12px; font-weight: bold;">${formatCurrencyTZS(item.totalAmount)}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${memberStatus}</td>
          </tr>`;
      });
      
      incomeTableHTML += `
          </tbody>
        </table>`;
    }
  } else {
    incomeTableHTML = '<p style="text-align: center; color: #666; padding: 20px; font-size: 14px; font-weight: bold;">HAKUNA MAPATO KATIKA KIPINDI HIKI</p>';
  }
  
  // Group expense transactions
  var groupedExpense = {};
  var expenseCounter = 1;
  
  expenseTransactions.forEach(function(transaction) {
    var memberName = transaction["Member Name"] || "";
    var description = transaction.Description || "";
    var category = transaction.Category || "";
    var date = transaction.Date || "";
    
    if (accountType === 'personal') {
      // FOR PERSONAL ACCOUNTS: Use description only
      var displayName = description || "Matumizi bila maelezo";
      var key = description + "|" + category + "|" + date;
      
      if (!groupedExpense[key]) {
        groupedExpense[key] = {
          rowNumber: expenseCounter++,
          memberName: "",
          displayName: displayName,
          category: category,
          date: date,
          totalAmount: 0,
          description: description || "-"
        };
      }
      groupedExpense[key].totalAmount += parseFloat(transaction.Amount);
    } else {
      // FOR ORGANIZATION ACCOUNTS: Existing logic
      var displayName;
      if (memberName && memberName.trim() !== "") {
        displayName = memberName;
      } else if (description && description.trim() !== "") {
        displayName = description;
      } else {
        displayName = "Matumizi bila maelezo";
      }
      
      var key = memberName + "|" + category + "|" + date + "|" + description;
      
      if (!groupedExpense[key]) {
        groupedExpense[key] = {
          rowNumber: expenseCounter++,
          memberName: memberName,
          displayName: displayName,
          category: category,
          date: date,
          totalAmount: 0,
          description: description || "-"
        };
      }
      groupedExpense[key].totalAmount += parseFloat(transaction.Amount);
    }
  });
  
  // Create expense table HTML
  var expenseTableHTML = '';
  if (Object.keys(groupedExpense).length > 0) {
    if (accountType === 'personal') {
      // FOR PERSONAL ACCOUNTS: No member column
      expenseTableHTML += `
        <table class="expense-table" style="width: 100%; border-collapse: collapse; margin-top: 10px; border: 2.5px solid #0f2942;">
          <thead>
            <tr>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: center; width: 50px; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">NA.</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">TAREHE</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MAELEZO</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">JUMLA YA KIASI (TZS)</th>
            </tr>
          </thead>
          <tbody>`;
      
      var sortedExpense = Object.values(groupedExpense).sort((a, b) => new Date(b.date) - new Date(a.date));
      
      sortedExpense.forEach(function(item, index) {
        item.rowNumber = index + 1;
      });
      
      sortedExpense.forEach(function(item) {
        var dateStr = "";
        try {
          if (item.date) {
            var dateObj = new Date(item.date);
            dateStr = dateObj.toLocaleDateString('sw-TZ');
          }
        } catch (e) {
          dateStr = item.date || "";
        }
        
        expenseTableHTML += `
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${item.rowNumber}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; font-size: 12px; font-weight: bold;">${dateStr}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${item.displayName}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: right; color: #e74c3c; font-size: 12px; font-weight: bold;">${formatCurrencyTZS(item.totalAmount)}</td>
          </tr>`;
      });
      
      expenseTableHTML += `
          </tbody>
        </table>`;
    } else {
      // FOR ORGANIZATION ACCOUNTS: With member column
      expenseTableHTML += `
        <table class="expense-table" style="width: 100%; border-collapse: collapse; margin-top: 10px; border: 2.5px solid #0f2942;">
          <thead>
            <tr>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: center; width: 50px; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">NA.</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">TAREHE</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MWANACHAMA</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">JUMLA YA KIASI (TZS)</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MAELEZO</th>
            </tr>
          </thead>
          <tbody>`;
      
      var sortedExpense = Object.values(groupedExpense).sort((a, b) => new Date(b.date) - new Date(a.date));
      
      sortedExpense.forEach(function(item, index) {
        item.rowNumber = index + 1;
      });
      
      sortedExpense.forEach(function(item) {
        var dateStr = "";
        try {
          if (item.date) {
            var dateObj = new Date(item.date);
            dateStr = dateObj.toLocaleDateString('sw-TZ');
          }
        } catch (e) {
          dateStr = item.date || "";
        }
        
        var descriptionDisplay = item.description || "-";
        if (descriptionDisplay === "-" && item.displayName.includes("Matumizi bila maelezo")) {
          descriptionDisplay = "-";
        }
        
        expenseTableHTML += `
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${item.rowNumber}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; font-size: 12px; font-weight: bold;">${dateStr}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${item.displayName}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: right; color: #e74c3c; font-size: 12px; font-weight: bold;">${formatCurrencyTZS(item.totalAmount)}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${descriptionDisplay}</td>
          </tr>`;
      });
      
      expenseTableHTML += `
          </tbody>
        </table>`;
    }
  } else {
    expenseTableHTML = '<p style="text-align: center; color: #666; padding: 20px; font-size: 14px; font-weight: bold;">HAKUNA MATUMIZI KATIKA KIPINDI HIKI</p>';
  }
  
  // Summary section on last page
  var summaryHTML = `
    <div style="page-break-before: always;">
      <div class="summary-box" style="background-color: #f8f9fa; border: 2.5px solid #0f2942; border-radius: 8px; padding: 20px; margin: 30px 0;">
        <h3 style="text-align: center; color: #2c3e50; margin-bottom: 20px; font-size: 18px; font-weight: bold;">MUHTASARI WA RIPOTI</h3>
        
        <table style="width: 100%; border-collapse: collapse; border: 2.5px solid #0f2942;">
          <tr>
            <td style="padding: 10px; font-weight: bold; width: 50%; font-size: 14px; border: 1.5px solid #b7c4d1;">JUMLA YA MAPATO:</td>
            <td style="padding: 10px; text-align: right; color: #27ae60; font-weight: bold; font-size: 16px; border: 1.5px solid #b7c4d1;">${formatCurrencyTZS(totalIncome)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; font-size: 14px; border: 1.5px solid #b7c4d1;">JUMLA YA MATUMIZI:</td>
            <td style="padding: 10px; text-align: right; color: #e74c3c; font-weight: bold; font-size: 16px; border: 1.5px solid #b7c4d1;">${formatCurrencyTZS(totalExpense)}</td>
          </tr>
          <tr style="border-top: 3px solid #1a5276;">
            <td style="padding: 10px; font-weight: bold; font-size: 16px; border: 1.5px solid #b7c4d1;">SALIO BAADA YA MATUMIZI:</td>
            <td style="padding: 10px; text-align: right; color: #1a5276; font-weight: bold; font-size: 20px; border: 1.5px solid #b7c4d1;">${formatCurrencyTZS(netBalance)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-size: 13px; border: 1.5px solid #b7c4d1;">IDADI YA MIAMALA YA MAPATO:</td>
            <td style="padding: 10px; text-align: right; font-size: 13px; border: 1.5px solid #b7c4d1;">${Object.keys(groupedIncome).length}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-size: 13px; border: 1.5px solid #b7c4d1;">IDADI YA MIAMALA YA MATUMIZI:</td>
            <td style="padding: 10px; text-align: right; font-size: 13px; border: 1.5px solid #b7c4d1;">${Object.keys(groupedExpense).length}</td>
          </tr>
        </table>
      </div>
    </div>`;
  
  // Create download section (BAADA YA FOOTER YA AWALI)
  var downloadSectionHTML = `
    <div style="
      text-align: center; 
      margin-top: 40px; 
      padding: 15px; 
      page-break-before: avoid;
    ">
      <a href="https://www.siwitisoftware.com/download/financial-system" 
         style="
           display: inline-block;
           background: linear-gradient(135deg, #1a5276 0%, #0f2942 100%);
           color: white;
           padding: 12px 30px;
           border-radius: 30px;
           text-decoration: none;
           font-weight: bold;
           font-size: 15px;
           box-shadow: 0 4px 8px rgba(0,0,0,0.2);
           transition: all 0.3s ease;
           border: 2px solid transparent;
         "
         onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 6px 12px rgba(0,0,0,0.3)';"
         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 8px rgba(0,0,0,0.2)';">
         <i class="fas fa-download" style="margin-right: 8px;"></i>
         BOFYA HAPA KUPAKUA APP
      </a>
    </div>`;
  
  // Create the complete HTML structure
  var html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ripoti ya FEDHA</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.4;
          color: #333;
          margin: 0;
          padding: 15px;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color-adjust: exact !important;
        }
        .header {
          text-align: center;
          background: linear-gradient(135deg, #0f2942 0%, #1a5276 100%);
          border-bottom: none;
          padding: 18px 15px 15px;
          margin-bottom: 15px;
          border-radius: 6px;
        }
        .header h1 {
          color: white;
          margin-bottom: 5px;
          font-size: 24px;
          font-weight: bold;
          line-height: 1.2;
        }
        .header h2 {
          color: #d4af37;
          margin-top: 0;
          font-size: 20px;
          font-weight: bold;
          line-height: 1.2;
        }
        .header.no-bg-header {
          background: none !important;
          box-shadow: none !important;
        }
        .header.no-bg-header h1,
        .header.no-bg-header h2,
        .header.no-bg-header p {
          color: #1a5276 !important;
        }
        .header p {
          margin: 5px 0;
          font-size: 14px;
          font-weight: bold;
          color: #cfd9e0;
        }
        .section-title {
          background-color: #1a5276 !important;
          color: white !important;
          padding: 8px 12px;
          margin: 0 0 5px 0;
          border-radius: 3px;
          page-break-after: avoid;
          border: 2px solid #0f2942;
        }
        .section-title h2 {
          margin: 0;
          font-weight: bold;
          font-size: 16px;
          color: white !important;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 15px;
          border-top: 2px solid #1a5276;
          color: #666;
          font-size: 12px;
          font-weight: bold;
          page-break-before: avoid;
        }
        @media print {
          body {
            padding: 10px;
          }
          .keep-together {
            page-break-inside: avoid;
          }
          .page-break {
            page-break-before: always;
          }
          th {
            color: white !important;
            background-color: #2c3e50 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .header {
            background: linear-gradient(135deg, #0f2942 0%, #1a5276 100%) !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .section-title {
            background-color: #1a5276 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
        table {
          margin: 0;
          border-spacing: 0;
        }
        th, td {
          white-space: nowrap;
        }
        .expense-section {
          page-break-before: always;
          margin-top: 0;
          padding-top: 0;
        }
        .summary-box {
          margin-top: 20px;
        }
        /* Force white text on dark blue background for headers */
        th {
          color: white !important;
          background-color: #2c3e50 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      </style>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    </head>
    <body>
      <!-- HEADING YA RIPOTI -->
      <div class="header${logoHtml ? ' no-bg-header' : ''}">
        ${logoHtml || ''}
        <h1>${organizationName.toUpperCase()}</h1>
        <h2>RIPOTI YA FEDHA</h2>
        <p>Imetolewa: ${reportDate}</p>
      </div>
      
      <!-- JEDWALI LA MAPATO -->
      <div style="margin-top: 0;">
        <div class="section-title">
          <h2>JEDWALI NA.01 - MAPATO</h2>
        </div>
        ${incomeTableHTML}
      </div>
      
      <!-- JEDWALI LA MATUMIZI -->
      <div class="expense-section">
        <div class="section-title">
          <h2>JEDWALI NA.02 - MATUMIZI</h2>
        </div>
        ${expenseTableHTML}
      </div>
      
      <!-- MUHTASARI -->
      ${summaryHTML}
      
      <!-- BUTTON YA KUPACKUA APP (BAADA YA FOOTER) -->
      ${downloadSectionHTML}
      
      <!-- FOOTER YA AWALI -->
      <div class="footer" style="position:relative;">
        ${stampImgReport}
        <p>© ${new Date().getFullYear()} ${organizationName.toUpperCase()}. HAKI ZOTE ZIMEHIFADHIWA.</p>
      </div>
    </body>
    </html>`;
  
  return html;
}



// Item 2: Ripoti/Fomu/Mkataba ZILIZOTENGENEZWA (siyo zilizopakiwa) ni za "muda mfupi"
// tu - zinahitajika mpaka mtumiaji azipakue, kisha hazina thamani tena kwenye Drive
// (Website tayari inatumia "pdfBase64" moja kwa moja bila kugusa Drive kabisa; App
// pekee ndiyo inayotumia "downloadUrl" ya Drive, na ni kwa muda mfupi tu wa kubofya
// kupakua). Kila faili mpya ikiundwa, tunasafisha ZA ZAMANI (zilizopita muda wa
// neema wa dakika 15 - kutosha kwa mtumiaji yeyote kubofya "Pakua") - HUKU
// TUKILINDA KABISA faili zilizopakiwa na mtumiaji wakati wa Mkopo (jina lenye kiambishi
// "LOANDOC_" - angalia _uploadLoanDocumentToDrive), ambazo HAZIFUTWI KAMWE.
var GENERATED_PDF_GRACE_PERIOD_MS = 15 * 60 * 1000; // dakika 15

function _cleanupOldGeneratedPdfs(folder) {
  try {
    var files = folder.getFiles();
    var now = new Date().getTime();
    var count = 0;
    while (files.hasNext() && count < 200) { // ukomo wa usalama kwa muda wa utekelezaji
      var f = files.next();
      count++;
      var name = f.getName();
      if (name.indexOf("LOANDOC_") === 0) continue; // ZIMELINDWA KABISA - haziguswi kamwe
      var age = now - f.getDateCreated().getTime();
      if (age > GENERATED_PDF_GRACE_PERIOD_MS) {
        try {
          f.setTrashed(true);
        } catch (e) {
          // endelea na faili nyingine hata kama moja imeshindwa kufutwa
        }
      }
    }
  } catch (e) {
    // Usafishaji ukishindwa, usizuie mchakato mkuu wa kutengeneza/kupakua PDF
  }
}

// Pakia PDF ILIYOTENGENEZWA (ripoti/Fomu/Mkataba) Drive - inarudisha "file" na
// "downloadUrl", na inasafisha faili za zamani za aina hii kwa fursa hii hii
function _uploadGeneratedPdfToDrive(blob) {
  var folderId = '136ISnF3DTwXHuh7u3AQMBf8C4-px8Fdb';
  var folder = DriveApp.getFolderById(folderId);
  
  _cleanupOldGeneratedPdfs(folder);
  
  var file = folder.createFile(blob);
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {
    // Ignore if sharing settings can't be changed (e.g. restricted by domain policy)
  }
  
  var downloadUrl = 'https://drive.google.com/uc?export=download&id=' + file.getId();
  
  return { file: file, downloadUrl: downloadUrl };
}

// Item 1: App (WebView ya AppCreator24) haiwezi kupakua faili la Excel
// lililotengenezwa upande wa kivinjari (SheetJS) moja kwa moja - kama ilivyo kwa
// PDF, tunahitaji kulipakia Drive kwanza na kutumia URL ya moja kwa moja
// (window.location.href), sawa kabisa na mfumo unaotumika kwa Ripoti/Fomu/Mkataba.
function uploadGeneratedXlsxToDrive(data) {
  var base64Data = data.base64Data || "";
  var fileName = data.fileName || "Kiolezo.xlsx";
  
  if (!base64Data) {
    return {status: "error", message: "Hakuna data ya kiolezo iliyotumwa"};
  }
  
  try {
    var bytes = Utilities.base64Decode(base64Data);
    var blob = Utilities.newBlob(bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", fileName);
    
    var uploadResult = _uploadGeneratedPdfToDrive(blob);
    
    return {
      status: "success",
      downloadUrl: uploadResult.downloadUrl
    };
  } catch (e) {
    return {status: "error", message: "Imeshindwa kutengeneza kiolezo: " + e.message};
  }
}

function createPDF(htmlContent, fileName) {
  var blob = Utilities.newBlob(htmlContent, 'text/html', fileName);
  var pdf = blob.getAs('application/pdf');
  
  // Set PDF name
  pdf.setName(fileName);
  
  return pdf;
}

function formatCurrencyTZS(amount) {
  var num = parseFloat(amount) || 0;
  return num.toLocaleString('sw-TZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + '/=';
}

function getTransactionSummary(data) {
  var dbId = data.dbId;
  var period = data.period || "all";
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  
  if (!transactionsSheet) {
    return {status: "error", message: "Transactions sheet not found"};
  }
  
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values.shift();
  
  _autoMigrateEncryption(transactionsSheet, headers, values, ["Member Name"]);
  
  // Initialize variables
  var dailySummary = {};
  var categorySummary = {};
  var typeSummary = { "Income": 0, "Expense": 0, "Loan": 0, "Repayment": 0 };
  var allTransactions = [];
  var totalIncome = 0;
  var totalExpense = 0;
  
  for (var i = 0; i < values.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = values[i][j];
    }
    transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
    
    // Parse transaction date
    var transactionDate;
    try {
      transactionDate = new Date(transaction.Date);
    } catch (e) {
      transactionDate = new Date();
    }
    
    // Filter by period if not "all"
    var includeTransaction = true;
    if (period !== "all") {
      var startDate = new Date();
      var now = new Date();
      
      switch(period) {
        case "day":
          startDate.setDate(now.getDate() - 1);
          break;
        case "week":
          startDate.setDate(now.getDate() - 7);
          break;
        case "month":
          startDate.setMonth(now.getMonth() - 1);
          break;
        case "year":
          startDate.setFullYear(now.getFullYear() - 1);
          break;
        default:
          startDate.setMonth(now.getMonth() - 1);
      }
      
      if (transactionDate < startDate) {
        includeTransaction = false;
      }
    }
    
    if (!includeTransaction) continue;
    
    var amount = parseFloat(transaction.Amount) || 0;
    var type = transaction["Transaction Type"] || "Income";
    var category = transaction.Category || "Other";
    
    var dateStr = "";
    try {
      if (transaction.Date) {
        if (transaction.Date instanceof Date) {
          dateStr = transaction.Date.toISOString().split('T')[0];
        } else if (typeof transaction.Date === 'string') {
          var tempDate = new Date(transaction.Date);
          if (!isNaN(tempDate.getTime())) {
            dateStr = tempDate.toISOString().split('T')[0];
          } else {
            var parts = transaction.Date.split(/[/-]/);
            if (parts.length === 3) {
              tempDate = new Date(parts[0], parts[1]-1, parts[2]);
              if (!isNaN(tempDate.getTime())) {
                dateStr = tempDate.toISOString().split('T')[0];
              }
            }
          }
        }
      }
    } catch (e) {
      dateStr = new Date().toISOString().split('T')[0];
    }
    
    if (!dateStr) {
      dateStr = new Date().toISOString().split('T')[0];
    }
    
    if (!dailySummary[dateStr]) {
      dailySummary[dateStr] = { income: 0, expense: 0 };
    }
    
    if (type === "Income") {
      dailySummary[dateStr].income += amount;
      typeSummary["Income"] += amount;
      totalIncome += amount;
    } else if (type === "Expense") {
      dailySummary[dateStr].expense += amount;
      typeSummary["Expense"] += amount;
      totalExpense += amount;
    } else if (type === "Loan") {
      typeSummary["Loan"] += amount;
    } else if (type === "Repayment") {
      typeSummary["Repayment"] += amount;
    }
    
    if (!categorySummary[category]) {
      categorySummary[category] = { income: 0, expense: 0 };
    }
    
    if (type === "Income") {
      categorySummary[category].income += amount;
    } else if (type === "Expense") {
      categorySummary[category].expense += amount;
    }
    
    allTransactions.push(transaction);
  }
  
  var dailyData = [];
  for (var date in dailySummary) {
    dailyData.push({
      date: date,
      income: dailySummary[date].income,
      expense: dailySummary[date].expense
    });
  }
  
  dailyData.sort(function(a, b) {
    return new Date(a.date) - new Date(b.date);
  });
  
  var categoryData = [];
  for (var category in categorySummary) {
    categoryData.push({
      category: category,
      income: categorySummary[category].income,
      expense: categorySummary[category].expense
    });
  }
  
  return {
    status: "success",
    summary: {
      period: period,
      totalIncome: totalIncome,
      totalExpense: totalExpense,
      netBalance: totalIncome - totalExpense,
      dailyData: dailyData,
      categoryData: categoryData,
      typeSummary: typeSummary,
      totalTransactions: allTransactions.length
    }
  };
}





function createTypeReportHTML(organizationName, reportType, reportTypeSwahili, transactions, totalAmount, membersSheet, accountType, startDate, endDate, logoHtml, settings) {
  var stampImgReport = _getStampOverlayHtml(settings, 'report');
  var date = new Date();
  var reportDate = date.toLocaleDateString('sw-TZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  // Kipindi cha Ripoti (kwa ajili ya kuonesha kwenye heading)
  var periodLabel = (startDate && startDate !== "all" && endDate && endDate !== "all")
    ? (formatDateSw_(startDate) + " hadi " + formatDateSw_(endDate))
    : "Wakati Wote";
  
  // Create a map of member statuses for Income reports
  var memberStatusMap = {};
  if (membersSheet && reportType === "Income" && accountType !== 'personal') {
    var membersData = membersSheet.getDataRange().getValues();
    for (var i = 1; i < membersData.length; i++) {
      var memberId = membersData[i][0];
      var status = membersData[i][6];
      memberStatusMap[memberId] = status;
    }
  }
  
  // Group transactions
  var groupedTransactions = {};
  var counter = 1;
  
  if (accountType === 'personal') {
    // FOR PERSONAL ACCOUNTS: Group by description only
    transactions.forEach(function(transaction) {
      var description = transaction.Description || "";
      var displayName = description || reportTypeSwahili + " bila maelezo";
      var key = description + "|" + transaction.Category;
      
      if (!groupedTransactions[key]) {
        groupedTransactions[key] = {
          rowNumber: counter++,
          displayName: displayName,
          category: transaction.Category,
          totalAmount: 0,
          description: description,
          date: transaction.Date || ""
        };
      }
      groupedTransactions[key].totalAmount += parseFloat(transaction.Amount);
    });
  } else {
    // FOR ORGANIZATION ACCOUNTS: Existing logic
    if (reportType === "Income") {
      // For Income: Group by member and consolidate
      transactions.forEach(function(transaction) {
        var memberName = transaction["Member Name"] || "";
        var description = transaction.Description || "";
        
        var displayName;
        if (memberName && memberName.trim() !== "") {
          displayName = memberName;
        } else if (description && description.trim() !== "") {
          displayName = description;
        } else {
          displayName = reportTypeSwahili + " bila maelezo";
        }
        
        var key = memberName + "|" + transaction.Category;
        
        if (!groupedTransactions[key]) {
          groupedTransactions[key] = {
            rowNumber: counter++,
            memberName: memberName,
            displayName: displayName,
            category: transaction.Category,
            totalAmount: 0,
            description: description,
            memberId: transaction["Member ID"]
          };
        }
        groupedTransactions[key].totalAmount += parseFloat(transaction.Amount);
      });
    } else {
      // For Expense: Show individual transactions
      transactions.forEach(function(transaction) {
        var memberName = transaction["Member Name"] || "";
        var description = transaction.Description || "";
        var date = transaction.Date || "";
        
        var displayName;
        if (memberName && memberName.trim() !== "") {
          displayName = memberName;
        } else if (description && description.trim() !== "") {
          displayName = description;
        } else {
          displayName = reportTypeSwahili + " bila maelezo";
        }
        
        var key = memberName + "|" + transaction.Category + "|" + date + "|" + description;
        
        if (!groupedTransactions[key]) {
          groupedTransactions[key] = {
            rowNumber: counter++,
            memberName: memberName,
            displayName: displayName,
            category: transaction.Category,
            date: date,
            totalAmount: 0,
            description: description || "-"
          };
        }
        groupedTransactions[key].totalAmount += parseFloat(transaction.Amount);
      });
    }
  }
  
  var tableHTML = '';
  if (Object.keys(groupedTransactions).length > 0) {
    if (accountType === 'personal') {
      // FOR PERSONAL ACCOUNTS: Simple table without member columns
      tableHTML += `
        <table class="report-table" style="width: 100%; border-collapse: collapse; margin-top: 10px; border: 2.5px solid #0f2942;">
          <thead>
            <tr>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: center; width: 50px; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">NA.</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">${reportType === 'Income' ? 'MAELEZO' : 'MAELEZO'}</th>
              <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">JUMLA YA KIASI (TZS)</th>
            </tr>
          </thead>
          <tbody>`;
      
      var sortedData = Object.values(groupedTransactions).sort((a, b) => b.totalAmount - a.totalAmount);
      
      sortedData.forEach(function(item, index) {
        item.rowNumber = index + 1;
      });
      
      sortedData.forEach(function(item) {
        tableHTML += `
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${item.rowNumber}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${item.displayName}</td>
            <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: right; color: ${reportType === 'Income' ? '#27ae60' : '#e74c3c'}; font-size: 12px; font-weight: bold;">${formatCurrencyTZS(item.totalAmount)}</td>
          </tr>`;
      });
      
      tableHTML += `
          </tbody>
        </table>`;
    } else {
      // FOR ORGANIZATION ACCOUNTS: Existing logic
      if (reportType === "Income") {
        // Income table (like JEDWALI NA.01)
        tableHTML += `
          <table class="report-table" style="width: 100%; border-collapse: collapse; margin-top: 10px; border: 2.5px solid #0f2942;">
            <thead>
              <tr>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: center; width: 50px; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">NA.</th>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MWANACHAMA</th>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">JUMLA YA KIASI (TZS)</th>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">HALI YA UANACHAMA</th>
              </tr>
            </thead>
            <tbody>`;
        
        // Sort by amount descending
        var sortedData = Object.values(groupedTransactions).sort((a, b) => b.totalAmount - a.totalAmount);
        
        // Re-number sequentially
        sortedData.forEach(function(item, index) {
          item.rowNumber = index + 1;
        });
        
        sortedData.forEach(function(item) {
          var memberStatus = "-";
          if (item.memberId && item.memberId.trim() !== "") {
            var status = memberStatusMap[item.memberId];
            if (status === "Active") {
              memberStatus = "Hai";
            } else if (status === "Inactive") {
              memberStatus = "Siyo hai";
            } else {
              memberStatus = "-";
            }
          }
          
          tableHTML += `
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${item.rowNumber}</td>
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${item.displayName}</td>
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: right; color: #27ae60; font-size: 12px; font-weight: bold;">${formatCurrencyTZS(item.totalAmount)}</td>
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${memberStatus}</td>
            </tr>`;
        });
        
        tableHTML += `
            </tbody>
          </table>`;
      } else {
        // Expense table (like JEDWALI NA.02)
        tableHTML += `
          <table class="report-table" style="width: 100%; border-collapse: collapse; margin-top: 10px; border: 2.5px solid #0f2942;">
            <thead>
              <tr>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: center; width: 50px; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">NA.</th>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">TAREHE</th>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MWANACHAMA</th>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">JUMLA YA KIASI (TZS)</th>
                <th style="padding: 10px; border: 2.5px solid #0f2942; text-align: left; font-size: 13px; font-weight: bold; color: white !important; background-color: #2c3e50 !important;">MAELEZO</th>
              </tr>
            </thead>
            <tbody>`;
        
        // Sort by date descending
        var sortedData = Object.values(groupedTransactions).sort((a, b) => new Date(b.date) - new Date(a.date));
        
        // Re-number sequentially
        sortedData.forEach(function(item, index) {
          item.rowNumber = index + 1;
        });
        
        sortedData.forEach(function(item) {
          var dateStr = "";
          try {
            if (item.date) {
              var dateObj = new Date(item.date);
              dateStr = dateObj.toLocaleDateString('sw-TZ');
            }
          } catch (e) {
            dateStr = item.date || "";
          }
          
          var descriptionDisplay = item.description || "-";
          if (descriptionDisplay === "-" && item.displayName.includes("Matumizi bila maelezo")) {
            descriptionDisplay = "-";
          }
          
          tableHTML += `
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: center; font-size: 12px; font-weight: bold;">${item.rowNumber}</td>
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; font-size: 12px; font-weight: bold;">${dateStr}</td>
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${item.displayName}</td>
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; text-align: right; color: #e74c3c; font-size: 12px; font-weight: bold;">${formatCurrencyTZS(item.totalAmount)}</td>
              <td style="padding: 8px; border: 1.5px solid #b7c4d1; white-space: nowrap; font-size: 12px; font-weight: bold;">${descriptionDisplay}</td>
            </tr>`;
        });
        
        tableHTML += `
            </tbody>
          </table>`;
      }
    }
  } else {
    tableHTML = `<p style="text-align: center; color: #666; padding: 20px; font-size: 14px; font-weight: bold;">HAKUNA ${reportTypeSwahili} KATIKA KIPINDI HIKI</p>`;
  }
  
  // Summary section
  var summaryHTML = `
    <div style="page-break-before: always;">
      <div class="summary-box" style="background-color: #f8f9fa; border: 2.5px solid #0f2942; border-radius: 8px; padding: 20px; margin: 30px 0;">
        <h3 style="text-align: center; color: #2c3e50; margin-bottom: 20px; font-size: 18px; font-weight: bold;">MUHTASARI WA RIPOTI</h3>
        
        <table style="width: 100%; border-collapse: collapse; border: 2.5px solid #0f2942;">
          <tr>
            <td style="padding: 10px; font-weight: bold; width: 50%; font-size: 14px; border: 1.5px solid #b7c4d1;">JUMLA YA ${reportTypeSwahili}:</td>
            <td style="padding: 10px; text-align: right; color: ${reportType === 'Income' ? '#27ae60' : '#e74c3c'}; font-weight: bold; font-size: 20px; border: 1.5px solid #b7c4d1;">${formatCurrencyTZS(totalAmount)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-size: 13px; border: 1.5px solid #b7c4d1;">IDADI YA MIAMALA:</td>
            <td style="padding: 10px; text-align: right; font-size: 13px; border: 1.5px solid #b7c4d1;">${Object.keys(groupedTransactions).length}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-size: 13px; border: 1.5px solid #b7c4d1;">TAREHE YA RIPOTI:</td>
            <td style="padding: 10px; text-align: right; font-size: 13px; border: 1.5px solid #b7c4d1;">${reportDate}</td>
          </tr>
        </table>
      </div>
    </div>`;
  
  // Create download section (BAADA YA FOOTER YA AWALI)
  var downloadSectionHTML = `
    <div style="
      text-align: center; 
      margin-top: 40px; 
      padding: 15px; 
      page-break-before: avoid;
    ">
      <a href="https://www.siwitisoftware.com/download/financial-system" 
         style="
           display: inline-block;
           background: linear-gradient(135deg, #1a5276 0%, #0f2942 100%);
           color: white;
           padding: 12px 30px;
           border-radius: 30px;
           text-decoration: none;
           font-weight: bold;
           font-size: 15px;
           box-shadow: 0 4px 8px rgba(0,0,0,0.2);
           transition: all 0.3s ease;
           border: 2px solid transparent;
         "
         onmouseover="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 6px 12px rgba(0,0,0,0.3)';"
         onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 8px rgba(0,0,0,0.2)';">
         <i class="fas fa-download" style="margin-right: 8px;"></i>
         BOFYA HAPA KUPAKUA APP
      </a>
    </div>`;
  
  // Create the complete HTML structure
  var html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ripoti ya ${reportTypeSwahili}</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.4;
          color: #333;
          margin: 0;
          padding: 15px;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color-adjust: exact !important;
        }
        .header {
          text-align: center;
          background: linear-gradient(135deg, #0f2942 0%, #1a5276 100%);
          border-bottom: none;
          padding: 18px 15px 15px;
          margin-bottom: 15px;
          border-radius: 6px;
        }
        .header h1 {
          color: white;
          margin-bottom: 5px;
          font-size: 24px;
          font-weight: bold;
          line-height: 1.2;
        }
        .header h2 {
          color: #d4af37;
          margin-top: 0;
          font-size: 20px;
          font-weight: bold;
          line-height: 1.2;
        }
        .header.no-bg-header {
          background: none !important;
          box-shadow: none !important;
        }
        .header.no-bg-header h1,
        .header.no-bg-header h2,
        .header.no-bg-header p {
          color: #1a5276 !important;
        }
        .header p {
          margin: 5px 0;
          font-size: 14px;
          font-weight: bold;
          color: #cfd9e0;
        }
        .section-title {
          background-color: #2c3e50 !important;
          color: white !important;
          padding: 8px 12px;
          margin: 0 0 5px 0;
          border-radius: 3px;
          page-break-after: avoid;
          border: 2.5px solid #0f2942;
        }
        .section-title h2 {
          margin: 0;
          font-weight: bold;
          font-size: 16px;
          color: white !important;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 15px;
          border-top: 2px solid ${reportType === 'Income' ? '#27ae60' : '#e74c3c'};
          color: #666;
          font-size: 12px;
          font-weight: bold;
          page-break-before: avoid;
        }
        @media print {
          body {
            padding: 10px;
          }
          .keep-together {
            page-break-inside: avoid;
          }
          .page-break {
            page-break-before: always;
          }
          th {
            color: white !important;
            background-color: #2c3e50 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .header {
            background: linear-gradient(135deg, #0f2942 0%, #1a5276 100%) !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .section-title {
            background-color: #1a5276 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
        table {
          margin: 0;
          border-spacing: 0;
        }
        th, td {
          white-space: nowrap;
        }
        .summary-box {
          margin-top: 20px;
        }
        /* Force white text on blue background for headers */
        th {
          color: white !important;
          background-color: #2c3e50 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      </style>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    </head>
    <body>
      <!-- HEADING YA RIPOTI -->
      <div class="header${logoHtml ? ' no-bg-header' : ''}">
        ${logoHtml || ''}
        <h1>${organizationName.toUpperCase()}</h1>
        <h2>RIPOTI YA ${reportTypeSwahili}</h2>
        <p>Imetolewa: ${reportDate}</p>
      </div>
      
      <!-- JEDWALI -->
      <div style="margin-top: 0;">
        <div class="section-title">
          <h2>JEDWALI NA.01 - ${reportTypeSwahili}</h2>
        </div>
        ${tableHTML}
      </div>
      
      <!-- MUHTASARI -->
      ${summaryHTML}
      
      <!-- BUTTON YA KUPACKUA APP (BAADA YA FOOTER) -->
      ${downloadSectionHTML}
      
      <!-- FOOTER YA AWALI -->
      <div class="footer" style="position:relative;">
        ${stampImgReport}
        <p>© ${new Date().getFullYear()} ${organizationName.toUpperCase()}. HAKI ZOTE ZIMEHIFADHIWA.</p>
      </div>
    </body>
    </html>`;
  
  return html;
}




// ============ SYSTEM FUNCTIONS ============

function getSystemSettings(data) {
  var dbId = data.dbId;
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet not found"};
  }
  
  var settings = getSettings(settingsSheet);
  
  // Get users sheet for email
  var usersSheet = getUsersSheet();
  var usersData = usersSheet.getDataRange().getValues();
  var ownerEmail = "";
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] === dbId) {
      ownerEmail = _decryptPII(usersData[i][0]);
      break;
    }
  }
  
  return {
    status: "success",
    settings: settings,
    ownerEmail: ownerEmail
  };
}

function updateSystemSettings(data) {
  var dbId = data.dbId;
  var settings = data.settings;
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet not found"};
  }
  
  // Sasisha kila setting; kama haipo bado kwenye sheet, iongeze mpya
  // (mfano kwa akaunti za zamani zilizoundwa kabla ya setting fulani kuwepo)
  for (var settingName in settings) {
    if (settings[settingName] !== undefined) {
      var valueToSave = (settingName === "Organization Name") ? _encryptPII(settings[settingName]) : settings[settingName];
      updateSetting(settingsSheet, settingName, valueToSave);
    }
  }
  
  return {
    status: "success",
    message: "System settings updated successfully"
  };
}

function updateSystemSettingsWithValidation(data) {
  var dbId = data.dbId;
  var settings = data.settings;
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet not found"};
  }
  
  // Validate minimum amount (must be positive number)
  if (settings["Minimum Amount for Active Status"] !== undefined) {
    var minAmount = parseFloat(settings["Minimum Amount for Active Status"]);
    if (isNaN(minAmount) || minAmount < 0) {
      return {status: "error", message: "Minimum amount must be a positive number"};
    }
  }
  
  // Update settings
  var values = settingsSheet.getDataRange().getValues();
  
  for (var i = 1; i < values.length; i++) {
    var settingName = values[i][0];
    if (settings[settingName] !== undefined) {
      var valueToSave1 = (settingName === "Organization Name") ? _encryptPII(settings[settingName]) : settings[settingName];
      settingsSheet.getRange(i + 1, 2).setValue(valueToSave1);
    }
  }
  
  // Check for any new settings to add
  for (var settingName in settings) {
    var found = false;
    for (var i = 1; i < values.length; i++) {
      if (values[i][0] === settingName) {
        found = true;
        break;
      }
    }
    
    if (!found) {
      var valueToSave2 = (settingName === "Organization Name") ? _encryptPII(settings[settingName]) : settings[settingName];
      settingsSheet.appendRow([settingName, valueToSave2]);
    }
  }
  
  // Item 1 (rekebisho la "delay"): Sasisha "Master Database" TU ikiwa "Organization
  // Name" IMEBADILIKA KWELI (siyo kila wakati Settings zinapohifadhiwa - hapo awali
  // hii ilikuwa ikitokea kila "save", hata endapo jina halikubadilika kabisa, jambo
  // lililokuwa likichelewesha jibu la server kila wakati). Pia tunatumia "TextFinder"
  // (utafutaji wa haraka wa Google Sheets) badala ya kusoma safu nzima na "loop" ya
  // JS - hii ni haraka zaidi hasa kwa "Master Database" yenye watumiaji wengi.
  if (settings["Organization Name"] !== undefined) {
    var oldOrgNameForCascade = null;
    for (var oi = 1; oi < values.length; oi++) {
      if (values[oi][0] === "Organization Name") {
        oldOrgNameForCascade = values[oi][1];
        break;
      }
    }
    
    if (oldOrgNameForCascade !== settings["Organization Name"]) {
      try {
        var usersSheet = getUsersSheet();
        if (usersSheet.getLastRow() >= 2) {
          var finder = usersSheet.getRange("C2:C" + usersSheet.getLastRow()).createTextFinder(dbId).matchEntireCell(true);
          var match = finder.findNext();
          if (match) {
            usersSheet.getRange(match.getRow(), 4).setValue(settings["Organization Name"]); // Organization_Name iko column D
          }
        }
      } catch (e) {
        // Endapo kusasisha Master Database kumeshindikana, hii isizuie mchakato mzima -
        // Settings za akaunti hii bado zimehifadhiwa kikamilifu
      }
    }
  }
  
  return {
    status: "success",
    message: "System settings updated successfully"
  };
}


function checkAndApplyAutoIncrementV2(data) {
  var dbId = data.dbId;
  
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    
    if (!settingsSheet) {
      return { status: "error", message: "Settings sheet not found" };
    }
    
    // Get all auto increment settings
    var settings = getSettings(settingsSheet);
    var autoIncrementAmount = parseFloat(settings["Auto Increment Amount"]) || 0;
    var scheduleType = settings["Auto Increment Schedule Type"] || "interval";
    var nextIncrementTimestamp = settings["Next Auto Increment Timestamp"];
    var lastIncrementTimestamp = settings["Last Auto Increment Timestamp"];
    
    // Check if auto increment is configured
    if (autoIncrementAmount <= 0) {
      return { 
        status: "success", 
        message: "Auto increment not configured",
        autoIncrementEnabled: false
      };
    }
    
    var now = new Date();
    
    // If next increment timestamp is not set, calculate and set it
    if (!nextIncrementTimestamp || nextIncrementTimestamp === "") {
      var nextTimestamp;
      
      if (scheduleType === "custom_date") {
        // Custom date scheduling (kilasiku kila mwezi/kila mwaka) with time
        var customDay = parseInt(settings["Auto Increment Custom Day"]) || 1;
        var customMonth = parseInt(settings["Auto Increment Custom Month"]) || 1;
        var customHour = parseInt(settings["Auto Increment Custom Hour"]) || 0;
        var customMinute = parseInt(settings["Auto Increment Custom Minute"]) || 0;
        var scheduleFrequency = settings["Auto Increment Custom Frequency"] || "monthly";
        
        // Validate hour and minute
        if (customHour < 0 || customHour > 23) customHour = 0;
        if (customMinute < 0 || customMinute > 59) customMinute = 0;
        
        // Use the new function that starts from current month/year if date hasn't passed
        nextTimestamp = calculateFirstCustomDate(now, customDay, customMonth, customHour, customMinute, scheduleFrequency);
        
        // Log the calculation for debugging
        console.log('Calculated next timestamp:', nextTimestamp, 
                   'for schedule:', scheduleFrequency, 
                   'day:', customDay, 'month:', customMonth,
                   'time:', customHour + ':' + customMinute);
      } else {
        // Interval scheduling (previous method)
        var intervalValue = parseFloat(settings["Auto Increment Interval Value"]) || 0;
        var intervalUnit = settings["Auto Increment Interval Unit"] || "days";
        
        if (intervalValue <= 0) {
          return { 
            status: "success", 
            message: "Auto increment configured but disabled (interval is 0)",
            autoIncrementEnabled: false,
            amountConfigured: true,
            incrementAmount: autoIncrementAmount
          };
        }
        
        nextTimestamp = calculateNextTimestamp(now, intervalValue, intervalUnit);
      }
      
      // Update next increment timestamp and date
      updateSetting(settingsSheet, "Next Auto Increment Timestamp", nextTimestamp.getTime());
      updateSetting(settingsSheet, "Next Auto Increment Date", nextTimestamp.toISOString().split('T')[0]);
      
      // Format time for response
      var nextTime = nextTimestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
      
      return {
        status: "success",
        message: "Auto increment scheduled",
        nextIncrementTimestamp: nextTimestamp.getTime(),
        nextIncrementDate: nextTimestamp.toISOString().split('T')[0],
        nextIncrementTime: nextTime,
        scheduleType: scheduleType,
        scheduleFrequency: scheduleFrequency || null,
        incrementAmount: autoIncrementAmount,
        autoIncrementEnabled: true
      };
    }
    
    // Check if it's time to apply increment
    var nextTimestamp = new Date(parseInt(nextIncrementTimestamp));
    
    if (now >= nextTimestamp) {
      // Apply the increment
      return applyAutoIncrementV2(dbId, autoIncrementAmount);
    } else {
      // Calculate time remaining
      var timeRemaining = nextTimestamp - now;
      var minutesRemaining = Math.ceil(timeRemaining / (1000 * 60));
      var hoursRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60));
      var daysRemaining = Math.ceil(timeRemaining / (1000 * 60 * 60 * 24));
      
      var timeRemainingText = "";
      if (daysRemaining >= 1) {
        timeRemainingText = daysRemaining + " siku";
      } else if (hoursRemaining >= 1) {
        timeRemainingText = hoursRemaining + " saa";
      } else {
        timeRemainingText = minutesRemaining + " dakika";
      }
      
      // Format time for display
      var nextTime = nextTimestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
      
      return {
        status: "success",
        message: "Auto increment pending",
        nextIncrementTimestamp: nextTimestamp.getTime(),
        nextIncrementDate: nextTimestamp.toISOString().split('T')[0],
        nextIncrementTime: nextTime,
        timeRemaining: timeRemainingText,
        minutesRemaining: minutesRemaining,
        hoursRemaining: hoursRemaining,
        daysRemaining: daysRemaining,
        incrementAmount: autoIncrementAmount,
        autoIncrementEnabled: true
      };
    }
    
  } catch (error) {
    return { status: "error", message: "Error checking auto increment: " + error.toString() };
  }
}



// Function to calculate the first/next occurrence for custom scheduling
function calculateFirstCustomDate(baseDate, customDay, customMonth, customHour, customMinute, scheduleType) {
  var resultDate = new Date(baseDate);
  
  if (scheduleType === 'monthly') {
    // For monthly: Start with current month if day hasn't passed yet
    resultDate.setDate(customDay);
    resultDate.setHours(customHour, customMinute, 0, 0);
    
    // Check if this date in current month has already passed
    if (resultDate <= baseDate) {
      // If passed, move to next month
      resultDate.setMonth(resultDate.getMonth() + 1);
      
      // Adjust day for months with fewer days
      var daysInMonth = new Date(resultDate.getFullYear(), resultDate.getMonth() + 1, 0).getDate();
      var dayToSet = Math.min(customDay, daysInMonth);
      
      resultDate.setDate(dayToSet);
    }
    
  } else if (scheduleType === 'yearly') {
    // For yearly: Start with current year if month/day hasn't passed yet
    resultDate.setMonth(customMonth - 1);
    resultDate.setDate(customDay);
    resultDate.setHours(customHour, customMinute, 0, 0);
    
    // Check if this date in current year has already passed
    if (resultDate <= baseDate) {
      // If passed, move to next year
      resultDate.setFullYear(resultDate.getFullYear() + 1);
      
      // Adjust day for months with fewer days
      var daysInMonth = new Date(resultDate.getFullYear(), resultDate.getMonth() + 1, 0).getDate();
      var dayToSet = Math.min(customDay, daysInMonth);
      
      resultDate.setDate(dayToSet);
    }
  }
  
  return resultDate;
}


// Function to calculate next custom date (kilasiku kila mwezi/kila mwaka) with time
function calculateNextCustomDate(baseDate, customDay, customMonth, customHour, customMinute, scheduleType) {
  var nextDate = new Date(baseDate);
  
  if (scheduleType === 'monthly') {
    // Kilasiku kila mwezi - anza na mwezi wa sasa kama siku hazijaisha
    
    // Kwanza jaribu mwezi wa sasa
    var currentMonth = new Date(baseDate);
    currentMonth.setDate(customDay);
    currentMonth.setHours(customHour, customMinute, 0, 0);
    
    // Angalia kama siku ya mwezi wa sasa bado haijaisha
    if (currentMonth > baseDate) {
      // Ikiwa siku bado haijaisha, tumia mwezi wa sasa
      return currentMonth;
    } else {
      // Ikiwa siku imepita, tumia mwezi ujao
      nextDate.setMonth(nextDate.getMonth() + 1);
      
      // Adjust day for months with fewer days
      var daysInMonth = new Date(nextDate.getFullYear(), nextDate.getMonth() + 1, 0).getDate();
      var dayToSet = Math.min(customDay, daysInMonth);
      
      nextDate.setDate(dayToSet);
      nextDate.setHours(customHour, customMinute, 0, 0);
      
      return nextDate;
    }
    
  } else if (scheduleType === 'yearly') {
    // Kilasiku kila mwaka - anza na mwaka wa sasa kama mwezi haujaisha
    
    // Kwanza jaribu mwaka wa sasa
    var currentYear = new Date(baseDate);
    currentYear.setMonth(customMonth - 1); // Months are 0-indexed
    currentYear.setDate(customDay);
    currentYear.setHours(customHour, customMinute, 0, 0);
    
    // Angalia kama tarehe ya mwaka wa sasa bado haijaisha
    if (currentYear > baseDate) {
      // Ikiwa tarehe bado haijaisha, tumia mwaka wa sasa
      return currentYear;
    } else {
      // Ikiwa tarehe imepita, tumia mwaka ujao
      nextDate.setFullYear(nextDate.getFullYear() + 1);
      nextDate.setMonth(customMonth - 1);
      
      // Adjust day for months with fewer days
      var daysInMonth = new Date(nextDate.getFullYear(), nextDate.getMonth() + 1, 0).getDate();
      var dayToSet = Math.min(customDay, daysInMonth);
      
      nextDate.setDate(dayToSet);
      nextDate.setHours(customHour, customMinute, 0, 0);
      
      return nextDate;
    }
  }
  
  // Default return (shouldn't reach here)
  nextDate.setHours(customHour, customMinute, 0, 0);
  return nextDate;
}

// Helper function to calculate next timestamp
function calculateNextTimestamp(fromDate, intervalValue, intervalUnit) {
  var nextDate = new Date(fromDate.getTime());
  
  switch(intervalUnit) {
    case 'minutes':
      nextDate.setMinutes(nextDate.getMinutes() + intervalValue);
      break;
    case 'hours':
      nextDate.setHours(nextDate.getHours() + intervalValue);
      break;
    case 'days':
      nextDate.setDate(nextDate.getDate() + intervalValue);
      break;
    case 'weeks':
      nextDate.setDate(nextDate.getDate() + (intervalValue * 7));
      break;
    case 'months':
      nextDate.setMonth(nextDate.getMonth() + intervalValue);
      break;
    case 'years':
      nextDate.setFullYear(nextDate.getFullYear() + intervalValue);
      break;
    default:
      nextDate.setDate(nextDate.getDate() + intervalValue);
  }
  
  return nextDate;
}

function applyAutoIncrementV2(dbId, incrementAmount) {
  return _runSerializedFinancialMutation_(function() {
    return _applyAutoIncrementV2Unlocked_(dbId, incrementAmount);
  }, {}, 'Kutumia ongezeko la kiotomatiki');
}

function _applyAutoIncrementV2Unlocked_(dbId, incrementAmount) {
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    var membersSheet = ss.getSheetByName("Members");
    var transactionsSheet = ss.getSheetByName("Transactions");
    
    if (!settingsSheet || !membersSheet || !transactionsSheet) {
      return { status: "error", message: "Required sheets not found" };
    }
    
    // Get settings
    var settings = getSettings(settingsSheet);
    var scheduleType = settings["Auto Increment Schedule Type"] || "interval";
    var currentMinimum = parseFloat(settings["Minimum Amount for Active Status"]) || 0;
    
    // Calculate new minimum amount
    var newMinimumAmount = currentMinimum + incrementAmount;
    
    // Update minimum amount
    updateSetting(settingsSheet, "Minimum Amount for Active Status", newMinimumAmount);
    
    // Update timestamps
    var now = new Date();
    var nowTimestamp = now.getTime();
    var nowDateStr = now.toISOString().split('T')[0];
    var nowTimeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    
    // Calculate next increment timestamp based on schedule type
    var nextTimestamp;
    
    if (scheduleType === "custom_date") {
      // Custom date scheduling with time
      var customDay = parseInt(settings["Auto Increment Custom Day"]) || 1;
      var customMonth = parseInt(settings["Auto Increment Custom Month"]) || 1;
      var customHour = parseInt(settings["Auto Increment Custom Hour"]) || 0;
      var customMinute = parseInt(settings["Auto Increment Custom Minute"]) || 0;
      var scheduleFrequency = settings["Auto Increment Custom Frequency"] || "monthly";
      
      // Validate hour and minute
      if (customHour < 0 || customHour > 23) customHour = 0;
      if (customMinute < 0 || customMinute > 59) customMinute = 0;
      
      // Calculate next occurrence starting from now
      nextTimestamp = calculateFirstCustomDate(now, customDay, customMonth, customHour, customMinute, scheduleFrequency);
    } else {
      // Interval scheduling
      var intervalValue = parseFloat(settings["Auto Increment Interval Value"]) || 0;
      var intervalUnit = settings["Auto Increment Interval Unit"] || "days";
      
      nextTimestamp = calculateNextTimestamp(now, intervalValue, intervalUnit);
    }
    
    var nextDateStr = nextTimestamp.toISOString().split('T')[0];
    var nextTimeStr = nextTimestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    
    updateSetting(settingsSheet, "Last Auto Increment Timestamp", nowTimestamp);
    updateSetting(settingsSheet, "Last Auto Increment Date", nowDateStr);
    updateSetting(settingsSheet, "Next Auto Increment Timestamp", nextTimestamp.getTime());
    updateSetting(settingsSheet, "Next Auto Increment Date", nextDateStr);
    
    // Check all members status with new minimum
    var checkResult = checkAllMembersStatus({ dbId: dbId });
    
    return {
      status: "success",
      message: "Auto increment applied successfully",
      details: {
        previousMinimum: currentMinimum,
        incrementApplied: incrementAmount,
        newMinimum: newMinimumAmount,
        incrementTimestamp: nowTimestamp,
        incrementDate: nowDateStr,
        incrementTime: nowTimeStr,
        nextIncrementTimestamp: nextTimestamp.getTime(),
        nextIncrementDate: nextDateStr,
        nextIncrementTime: nextTimeStr,
        scheduleType: scheduleType
      },
      memberCheckResult: checkResult
    };
    
  } catch (error) {
    return { status: "error", message: "Error applying auto increment: " + error.toString() };
  }
}

function deleteAccount(data) {
  var dbId = data.dbId;
  var password = data.password;
  
  var usersSheet = getUsersSheet();
  var usersData = usersSheet.getDataRange().getValues();
  
  // Verify credentials
  var verified = false;
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] === dbId && _verifyPassword(password, usersData[i][1]).valid) {
      verified = true;
      
      // Delete the database
      try {
        var ss = SpreadsheetApp.openById(dbId);
        DriveApp.getFileById(ss.getId()).setTrashed(true);
      } catch (error) {
        console.log("Error deleting spreadsheet: " + error.toString());
      }
      
      // Remove from users sheet
      usersSheet.deleteRow(i + 1);
      _logDevActivity("Akaunti Imefutwa (na Mmiliki)", "dbId: " + dbId);
      break;
    }
  }
  
  if (!verified) {
    return {status: "error", message: "Invalid password"};
  }
  
  return {
    status: "success",
    message: "Account deleted successfully"
  };
}

function verifySystemSecurity() {
  return {
    status: "secure", 
    message: "System security verified",
    contact: {
      phones: ["+255750183275", "+255652343371"],
      email: "daxsystems.tz@gmail.com"
    }
  };
}



function initializeSettingsSheet(organizationName, accountType) {
  var defaultSettings = [
    ["Setting", "Value"],
    ["Organization Name", _encryptPII(organizationName || "Organization")],
    ["Account Type", accountType || "organization"],
    ["Currency", "TZS"],
    ["Financial Year Start", "January"],
    ["Minimum Amount for Active Status", "0"],
    ["Auto Increment Amount", "0"],
    ["Auto Increment Interval Value", "0"],
    ["Auto Increment Interval Unit", "days"],
    ["Auto Increment Schedule Type", "interval"],
    ["Auto Increment Custom Day", "1"],
    ["Auto Increment Custom Month", "1"],
    ["Auto Increment Custom Hour", "0"],
    ["Auto Increment Custom Minute", "0"],
    ["Next Auto Increment Date", ""],
    ["Next Auto Increment Timestamp", ""],
    ["Last Auto Increment Date", ""],
    ["Last Auto Increment Timestamp", ""]
  ];
  
  // Extra settings for "Shirika/Kikundi (Akiba, Hisa na Mikopo)" accounts
  if (accountType === 'savings_group') {
    defaultSettings.push(["Interest Rate", "0"]);           // % per loan (simple interest)
    defaultSettings.push(["Loan Term Unit", "Mwezi"]);        // "Mwezi" au "Mwaka" - kipimo cha Riba (inakatwa kwa kila kipindi hiki) - kwa "Riba ya Kawaida" pekee
    defaultSettings.push(["Loan Interest Mode", "normal"]);   // "normal" (Riba ya Kawaida) au "duration_based" (Viwango vya Riba kwa Muda wa Mkopo)
    defaultSettings.push(["Loan Interest Duration Rates", "[]"]); // JSON: [{"fromMonth":1,"toMonth":1,"rate":5,"multiplier":1.05}, ...]
    defaultSettings.push(["Late Payment Penalty Percent", "0"]); // Ongezeko la Kutokulipa kwa Wakati (% kwa kila mwezi ulichelewa)
    defaultSettings.push(["Fine Amount", "0"]);              // Kiasi cha faini kwa chaguo-msingi (zamani - inabaki kwa "backward compatibility")
    defaultSettings.push(["Fine Types", "[]"]);               // JSON: [{"name": "Faini ya Kuchelewa", "amount": 1000}, ...] - Aina mbalimbali za faini
    defaultSettings.push(["Loan Form Declaration", ""]);       // Maandishi ya "Tamko la Mkopaji" kwenye Fomu ya Mkopo (tupu = tumia default)
    defaultSettings.push(["Loan Contract Clauses", "[]"]);     // JSON: [{"title": "...", "text": "..."}, ...] - Vifungu vya Mkataba (tupu = tumia default)
    defaultSettings.push(["Loan Contract Intro", ""]);         // Utangulizi wa Mkataba (tupu = tumia default)
    defaultSettings.push(["Loan Contract Closing", ""]);       // Hitimisho la Mkataba kabla ya sahihi (tupu = tumia default)
    defaultSettings.push(["Organization Logo", ""]);           // Logo (base64 data URI) - tupu = hakuna logo, PDF zinabaki kama zilivyo sasa
    defaultSettings.push(["Logo Position", "left"]);           // "left", "center", au "right" - upande wa Logo kwenye Ripoti/Fomu/Mkataba
    defaultSettings.push(["Logo Size", "55"]);                 // Ukubwa (urefu kwa px) wa Logo - mtumiaji anaweza kubadilisha
    // Ni hati zipi Logo ionekane: JSON array yenye "form","contract","report" - default
    // NI ZOTE TATU ili akaunti zilizoshapakia Logo kabla ya maboresho haya zisiathirike
    defaultSettings.push(["Logo Documents", "[\"form\",\"contract\",\"report\"]"]);
    defaultSettings.push(["Organization Stamp", ""]);          // Muhuri (base64 data URI) - tupu = hakuna muhuri
    // MUHIMU: Muhuri HAUNA "Position" (kushoto/katikati/kulia) kama Logo - unakaa sehemu
    // maalumu (TAREHE YA MAOMBI na Muhuri wa Kikundi/Shirika kwenye Fomu; MKOPESHAJI
    // kwenye Mkataba) badala ya "header" ya juu
    defaultSettings.push(["Stamp Size", "60"]);                // Ukubwa (urefu kwa px) wa Muhuri - mtumiaji anaweza kubadilisha
    defaultSettings.push(["Stamp Documents", "[\"form\",\"contract\",\"report\"]"]); // Ni hati zipi Muhuri ionekane
    // Sahihi ya Afisa Mkopo (Item 2) - inatumika Fomu ya Mkopo pekee, juu ya dash ya
    // "Sahihi ya Afisa Mkopo" - overlay kama Muhuri, bila "Position" (mahali pamoja tu)
    defaultSettings.push(["Loan Officer Signature", ""]);      // Sahihi (base64 data URI) - tupu = hakuna sahihi
    defaultSettings.push(["Signature Size", "60"]);            // Ukubwa (urefu kwa px) wa Sahihi - mtumiaji anaweza kubadilisha
    defaultSettings.push(["Membership Fee", "0"]);           // Ada ya uanachama
    defaultSettings.push(["Target Amount", "0"]);            // Kiasi lengwa (mfuko wote)
    defaultSettings.push(["Allocation Groups", "[]"]);       // JSON: [{"fund":"Hisa","percent":75}, ...]
    defaultSettings.push(["Split Categories", "[]"]);        // JSON: ["Mchango wa Mwanachama", ...] - Category zinazogawanyika
    defaultSettings.push(["Custom Income Categories", "[]"]); // JSON: [{name, showOnDiscover}, ...] - Categories za ziada alizoongeza mtumiaji
    defaultSettings.push(["Custom Expense Categories", "[]"]); // JSON: [{name, showOnDiscover}, ...] - Categories za Matumizi za ziada
    // Item 4: Categories za mfumo ambazo mtumiaji ameziondoa (HAKUNA Category ya
    // kudumu - hata Akiba/Hisa/Faini/n.k zinaweza kuondolewa hapa; Mfuko wake
    // haugusiki kabisa, ni sehemu tofauti ya database)
    defaultSettings.push(["Removed Builtin Categories", "[]"]);
    // Item 2/3: ni Category zipi (za mfumo/pool - Akiba/Hisa/Faini/Ada ya Uanachama/Riba ya
    // Mkopo) zionekane kama kadi kwenye Gundua - default ZOTE zinaonekana (kuhifadhi tabia
    // ya awali kwa akaunti zilizopo tayari)
    defaultSettings.push(["Fund Discover Visibility", "{}"]);
    // Item 2: "Riba ya Mkopo" ndiyo Mfuko WA PEKEE wa "msingi" unaobaki - jina lake
    // linahifadhiwa hapa (badala ya kuwa "hardcoded" kila mahali) ili liweze
    // kuhaririwa salama kupitia Settings bila kuvunja utozaji wa Riba kwa Mikopo
    defaultSettings.push(["Interest Fund Name", "Riba ya Mkopo"]);
  }
  
  return defaultSettings;
}



// ============ MEMBER STATUS CHECK FUNCTIONS ============

function checkMemberStatusAgainstMinimum(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    var membersSheet = ss.getSheetByName("Members");
    var transactionsSheet = ss.getSheetByName("Transactions");
    
    if (!settingsSheet || !membersSheet || !transactionsSheet) {
      return { status: "error", message: "Required sheets not found" };
    }
    
    // Get minimum amount from settings
    var settings = getSettings(settingsSheet);
    var minimumAmount = parseFloat(settings["Minimum Amount for Active Status"]) || 0;
    
    if (minimumAmount <= 0) {
      return { status: "success", message: "Minimum amount not set" };
    }
    
    // Find member
    var membersValues = membersSheet.getDataRange().getValues();
    var memberRow = -1;
    var memberName = "";
    
    for (var i = 1; i < membersValues.length; i++) {
      if (membersValues[i][0] === memberId) {
        memberRow = i;
        memberName = _decryptPII(membersValues[i][1]);
        break;
      }
    }
    
    if (memberRow === -1) {
      return { status: "error", message: "Member not found" };
    }
    
    // Calculate total income for this member
    var transactionsValues = transactionsSheet.getDataRange().getValues();
    var headers = transactionsValues[0];
    var totalMemberIncome = 0;
    
    for (var i = 1; i < transactionsValues.length; i++) {
      var transaction = {};
      for (var j = 0; j < headers.length; j++) {
        transaction[headers[j]] = transactionsValues[i][j];
      }
      
      if (transaction["Member ID"] === memberId && 
          transaction["Transaction Type"] === "Income") {
        totalMemberIncome += parseFloat(transaction.Amount) || 0;
      }
    }
    
    // Determine status based on minimum amount
    var newStatus = totalMemberIncome >= minimumAmount ? "Active" : "Inactive";
    
    // Update member status if changed
    var currentStatus = membersValues[memberRow][6];
    if (currentStatus !== newStatus) {
      membersSheet.getRange(memberRow + 1, 7).setValue(newStatus);
      
      return {
        status: "success",
        message: "Member status updated",
        details: {
          memberId: memberId,
          memberName: memberName,
          previousStatus: currentStatus,
          newStatus: newStatus,
          totalIncome: totalMemberIncome,
          minimumRequired: minimumAmount,
          difference: totalMemberIncome - minimumAmount
        }
      };
    }
    
    return {
      status: "success",
      message: "Member status unchanged",
      details: {
        memberId: memberId,
        memberName: memberName,
        currentStatus: currentStatus,
        totalIncome: totalMemberIncome,
        minimumRequired: minimumAmount,
        meetsMinimum: totalMemberIncome >= minimumAmount
      }
    };
    
  } catch (error) {
    return { status: "error", message: "Error checking member status: " + error.toString() };
  }
}

function checkAllMembersStatus(data) {
  var dbId = data.dbId;
  
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    var membersSheet = ss.getSheetByName("Members");
    var transactionsSheet = ss.getSheetByName("Transactions");
    
    if (!settingsSheet || !membersSheet || !transactionsSheet) {
      return { status: "error", message: "Required sheets not found" };
    }
    
    // Get minimum amount from settings
    var settings = getSettings(settingsSheet);
    var minimumAmount = parseFloat(settings["Minimum Amount for Active Status"]) || 0;
    
    if (minimumAmount <= 0) {
      return { 
        status: "success", 
        message: "Minimum amount not set. All members remain as is.",
        minimumAmount: 0
      };
    }
    
    // Get all members
    var membersValues = membersSheet.getDataRange().getValues();
    var headers = membersValues[0];
    
    // Get all transactions
    var transactionsValues = transactionsSheet.getDataRange().getValues();
    var transactionHeaders = transactionsValues[0];
    
    var results = [];
    var updatedCount = 0;
    
    // For each member (skip header row)
    for (var i = 1; i < membersValues.length; i++) {
      var memberId = membersValues[i][0];
      var memberName = _decryptPII(membersValues[i][1]);
      var currentStatus = membersValues[i][6];
      
      // Calculate total income for this member
      var totalMemberIncome = 0;
      for (var j = 1; j < transactionsValues.length; j++) {
        var transaction = {};
        for (var k = 0; k < transactionHeaders.length; k++) {
          transaction[transactionHeaders[k]] = transactionsValues[j][k];
        }
        
        if (transaction["Member ID"] === memberId && 
            transaction["Transaction Type"] === "Income") {
          totalMemberIncome += parseFloat(transaction.Amount) || 0;
        }
      }
      
      // Determine new status
      var newStatus = totalMemberIncome >= minimumAmount ? "Active" : "Inactive";
      
      // Update if changed
      if (currentStatus !== newStatus) {
        membersSheet.getRange(i + 1, 7).setValue(newStatus);
        updatedCount++;
        
        results.push({
          memberId: memberId,
          memberName: memberName,
          previousStatus: currentStatus,
          newStatus: newStatus,
          totalIncome: totalMemberIncome,
          minimumRequired: minimumAmount,
          status: "changed"
        });
      } else {
        results.push({
          memberId: memberId,
          memberName: memberName,
          status: currentStatus,
          totalIncome: totalMemberIncome,
          minimumRequired: minimumAmount,
          meetsMinimum: totalMemberIncome >= minimumAmount,
          status: "unchanged"
        });
      }
    }
    
    return {
      status: "success",
      message: "Member status check completed",
      summary: {
        totalMembers: membersValues.length - 1,
        updatedCount: updatedCount,
        minimumAmount: minimumAmount,
        activeThreshold: minimumAmount
      },
      results: results
    };
    
  } catch (error) {
    return { status: "error", message: "Error checking all members: " + error.toString() };
  }
}

function checkAndApplyAutoIncrement(data) {
  var dbId = data.dbId;
  
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    
    if (!settingsSheet) {
      return { status: "error", message: "Settings sheet not found" };
    }
    
    // Get auto increment settings
    var settings = getSettings(settingsSheet);
    var autoIncrementAmount = parseFloat(settings["Auto Increment Amount"]) || 0;
    var autoIncrementInterval = parseInt(settings["Auto Increment Interval (days)"]) || 0;
    var nextIncrementDate = settings["Next Auto Increment Date"];
    var lastIncrementDate = settings["Last Auto Increment Date"];
    
    // Check if auto increment is configured
    // CHANGED: Allow amount to be set even if interval is 0
    if (autoIncrementAmount <= 0 || autoIncrementInterval <= 0) {
      if (autoIncrementAmount > 0 && autoIncrementInterval === 0) {
        // Amount is set but interval is 0 - auto increment is configured but disabled
        return { 
          status: "success", 
          message: "Auto increment configured but disabled (interval is 0)",
          autoIncrementEnabled: false,
          amountConfigured: true,
          incrementAmount: autoIncrementAmount
        };
      }
      return { 
        status: "success", 
        message: "Auto increment not configured",
        autoIncrementEnabled: false
      };
    }
    
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // If next increment date is not set, set it for the first time
    if (!nextIncrementDate) {
      var nextDate = new Date();
      nextDate.setDate(today.getDate() + autoIncrementInterval);
      nextIncrementDate = nextDate.toISOString().split('T')[0];
      
      // Update next increment date
      updateSetting(settingsSheet, "Next Auto Increment Date", nextIncrementDate);
      
      return {
        status: "success",
        message: "Auto increment scheduled",
        nextIncrementDate: nextIncrementDate,
        intervalDays: autoIncrementInterval,
        incrementAmount: autoIncrementAmount,
        autoIncrementEnabled: true
      };
    }
    
    // Check if it's time to apply increment
    var nextDate = new Date(nextIncrementDate);
    nextDate.setHours(0, 0, 0, 0);
    
    if (today >= nextDate) {
      // Apply the increment
      return applyAutoIncrement(dbId, autoIncrementAmount);
    } else {
      // Calculate days remaining
      var daysRemaining = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));
      
      return {
        status: "success",
        message: "Auto increment pending",
        nextIncrementDate: nextIncrementDate,
        daysRemaining: daysRemaining,
        incrementAmount: autoIncrementAmount,
        autoIncrementEnabled: true
      };
    }
    
  } catch (error) {
    return { status: "error", message: "Error checking auto increment: " + error.toString() };
  }
}

function applyAutoIncrement(dbId, incrementAmount) {
  return _runSerializedFinancialMutation_(function() {
    return _applyAutoIncrementUnlocked_(dbId, incrementAmount);
  }, {}, 'Kutumia ongezeko la kiotomatiki');
}

function _applyAutoIncrementUnlocked_(dbId, incrementAmount) {
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    var membersSheet = ss.getSheetByName("Members");
    var transactionsSheet = ss.getSheetByName("Transactions");
    
    if (!settingsSheet || !membersSheet || !transactionsSheet) {
      return { status: "error", message: "Required sheets not found" };
    }
    
    // Get settings
    var settings = getSettings(settingsSheet);
    var autoIncrementInterval = parseInt(settings["Auto Increment Interval (days)"]) || 0;
    var currentMinimum = parseFloat(settings["Minimum Amount for Active Status"]) || 0;
    
    // Calculate new minimum amount
    var newMinimumAmount = currentMinimum + incrementAmount;
    
    // Update minimum amount
    updateSetting(settingsSheet, "Minimum Amount for Active Status", newMinimumAmount);
    
    // Update dates
    var today = new Date();
    var todayStr = today.toISOString().split('T')[0];
    
    // Calculate next increment date
    var nextDate = new Date();
    nextDate.setDate(today.getDate() + autoIncrementInterval);
    var nextDateStr = nextDate.toISOString().split('T')[0];
    
    updateSetting(settingsSheet, "Last Auto Increment Date", todayStr);
    updateSetting(settingsSheet, "Next Auto Increment Date", nextDateStr);
    
    // Check all members status with new minimum
    var checkResult = checkAllMembersStatus({ dbId: dbId });
    
    return {
      status: "success",
      message: "Auto increment applied successfully",
      details: {
        previousMinimum: currentMinimum,
        incrementApplied: incrementAmount,
        newMinimum: newMinimumAmount,
        incrementDate: todayStr,
        nextIncrementDate: nextDateStr,
        intervalDays: autoIncrementInterval
      },
      memberCheckResult: checkResult
    };
    
  } catch (error) {
    return { status: "error", message: "Error applying auto increment: " + error.toString() };
  }
}

// ============ HELPER FUNCTIONS ============

// ============ MFUMO WA "PLAN" (Muda wa Matumizi) ============
// Akaunti ZOTE (za zamani na mpya) zina "Free Plan" ya siku 30 kiotomatiki.
// Baada ya muda huo kuisha, "shughuli za msingi" (kuongeza Wanachama, kurekodi
// Miamala, kutoa Mikopo, n.k) zinazuiwa mpaka Developer atoe muda zaidi
// (baada ya Msimamizi kufanya malipo nje ya mfumo).

// Self-healing: hakikisha "Users" sheet ina "columns" za "Plan Expiry"/"Plan Type"
function _ensurePlanColumns(usersSheet) {
  // Item (fix wa kasi - MUHIMU SANA): "FAST PATH" - angalia KWANZA bila
  // "lock" yoyote kama "columns" tayari zipo kwa usahihi (hali ya kawaida,
  // 99% ya wakati baada ya kugusa mara moja). "LockService.getScriptLock()"
  // ni "lock" ya MFUMO MZIMA (inashirikiwa na WATEJA WOTE, Akaunti zote) -
  // kuiita kila mara kwenye kila "shughuli ya msingi" (kila Muamala, kila
  // Mkopo, n.k) ilikuwa ikisababisha "foleni" ya maombi ya wateja WOTE
  // kusubiriana - hii ndiyo ilikuwa chanzo kikuu cha uzito wa mfumo mzima.
  // Sasa "lock" inatumika TU pale kuna TATIZO la kweli (columns hazipo au
  // zimerudufika) - jambo linalotokea MARA MOJA tu kwa kila Akaunti (au
  // kamwe kabisa kwa Akaunti mpya).
  var headers = usersSheet.getRange(1, 1, 1, usersSheet.getLastColumn()).getValues()[0];
  var expiryCount = 0, typeCount = 0;
  for (var h = 0; h < headers.length; h++) {
    if (headers[h] === "Plan Expiry") expiryCount++;
    if (headers[h] === "Plan Type") typeCount++;
  }
  if (expiryCount === 1 && typeCount === 1) return; // KILA KITU NI SAWA - toka HARAKA, bila "lock"
  
  // SLOW PATH (nadra sana): kuna tatizo la kweli - HAPA TU tunahitaji "lock"
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (e) {
    // endelea bila "lock" - afadhali hatari ndogo kuliko kuzuia kabisa
  }
  try {
    headers = usersSheet.getRange(1, 1, 1, usersSheet.getLastColumn()).getValues()[0];
    
    // Self-healing: endapo "Plan Expiry"/"Plan Type" zimeonekana ZAIDI YA
    // MARA MOJA (kutokana na "race condition" ya zamani kabla ya "lock" hii
    // kuwekwa), ondoa "duplicate" - tunza safu ya KWANZA pekee, na uhamishe
    // data yoyote iliyopo kwenye "duplicate" kwenda kwenye safu ya kwanza
    // endapo safu ya kwanza ilikuwa tupu
    _dedupeNamedColumn(usersSheet, headers, "Plan Expiry");
    _dedupeNamedColumn(usersSheet, headers, "Plan Type");
    
    // Soma tena "headers" (endapo "dedupe" imebadilisha chochote)
    headers = usersSheet.getRange(1, 1, 1, usersSheet.getLastColumn()).getValues()[0];
    var lastCol = usersSheet.getLastColumn();
    if (headers.indexOf("Plan Expiry") === -1) {
      lastCol++;
      usersSheet.getRange(1, lastCol).setValue("Plan Expiry");
    }
    if (headers.indexOf("Plan Type") === -1) {
      lastCol++;
      usersSheet.getRange(1, lastCol).setValue("Plan Type");
    }
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

// Ondoa "columns" zinazorudufika za jina fulani (zilizoundwa kimakosa kwa
// "race condition" ya zamani) - tunza safu ya KWANZA, hamishia data kutoka
// safu za ziada endapo safu ya kwanza ni tupu kwa "row" husika, kisha futa
// safu za ziada kabisa
function _dedupeNamedColumn(sheet, headers, columnName) {
  var indices = [];
  for (var h = 0; h < headers.length; h++) {
    if (headers[h] === columnName) indices.push(h);
  }
  if (indices.length <= 1) return; // hakuna "duplicate"
  
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    // Hakuna data - futa tu safu za ziada
    for (var d = indices.length - 1; d >= 1; d--) {
      sheet.deleteColumn(indices[d] + 1);
    }
    return;
  }
  
  var firstColIdx = indices[0] + 1; // 1-indexed
  var firstColValues = sheet.getRange(2, firstColIdx, lastRow - 1, 1).getValues();
  
  for (var d = indices.length - 1; d >= 1; d--) {
    var dupColIdx = indices[d] + 1;
    var dupColValues = sheet.getRange(2, dupColIdx, lastRow - 1, 1).getValues();
    for (var r = 0; r < firstColValues.length; r++) {
      if ((!firstColValues[r][0] || firstColValues[r][0] === "") && dupColValues[r][0]) {
        firstColValues[r][0] = dupColValues[r][0];
      }
    }
    sheet.deleteColumn(dupColIdx);
  }
  
  sheet.getRange(2, firstColIdx, firstColValues.length, 1).setValues(firstColValues);
}

// Ongeza muda kwenye tarehe fulani, kutegemea "unit" iliyochaguliwa na Developer
function _addTimeToDate(baseDate, unit, amount) {
  var d = new Date(baseDate.getTime());
  switch (unit) {
    case 'minutes': d.setMinutes(d.getMinutes() + amount); break;
    case 'hours': d.setHours(d.getHours() + amount); break;
    case 'days': d.setDate(d.getDate() + amount); break;
    case 'weeks': d.setDate(d.getDate() + (amount * 7)); break;
    case 'months': d.setMonth(d.getMonth() + amount); break;
    case 'years': d.setFullYear(d.getFullYear() + amount); break;
  }
  return d;
}

// Kiini cha ukaguzi wa "Plan" - inaitwa KABLA ya kila "shughuli ya msingi"
// (angalia PLAN_PROTECTED_ACTIONS ndani ya doPost). "Fail-safe" KABISA: endapo
// chochote kimeshindikana ndani ya "function" hii, MTUMIAJI HAAZUIWI kamwe -
// hitilafu ya ukaguzi wa "Plan" haipaswi kuvunja mfumo mzima
// Item (fix wa msingi): Google Sheets mara nyingi "hubadilisha" maandishi ya
// tarehe (ISO string) kiotomatiki kuwa "Date object" yake ya ndani (kulingana
// na "locale" ya Spreadsheet) inapoandikwa kwa "setValue()" - hii inaweza
// kusababisha usomaji usiofanana baadaye. "Helper" hii inavumilia AINA ZOTE
// za data zinazoweza kuwepo (namba/timestamp, "string" ya ISO, au "Date
// object" halisi) na kuzibadilisha kuwa "timestamp" (namba) moja kwa moja -
// namba HAZINA utata wowote wa muundo/locale, tofauti na "string" za tarehe
function _toTimestamp(value) {
  if (!value && value !== 0) return null;
  if (value instanceof Date) {
    var t = value.getTime();
    return isNaN(t) ? null : t;
  }
  if (typeof value === "number") return value;
  var parsed = new Date(value).getTime();
  return isNaN(parsed) ? null : parsed;
}

function _checkPlanActive(dbId) {
  if (!dbId) return {active: true};
  
  // Item (fix wa kasi): "Cache" ya muda mfupi (dakika 2) - inaepusha
  // kufungua Spreadsheet TOFAUTI (Users) na kusoma "sheet" nzima KILA MARA
  // "shughuli ya msingi" inapofanyika (Muamala, Mkopo, n.k) - gharama hii
  // ilikuwa ikijirudia mara nyingi sana kwa mtumiaji anayefanya vitendo
  // kadhaa mfululizo, ikichangia uzito wa mfumo. Muda mfupi wa "cache"
  // unahakikisha mabadiliko ya Developer (kutoa muda) yanaonekana ndani ya
  // dakika chache, bila kuathiri uzoefu wa mtumiaji.
  var cache = CacheService.getScriptCache();
  var cacheKey = "plan_" + dbId;
  try {
    var cached = cache.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (e) {
    // endapo "cache" imeshindwa kusomwa, endelea kusoma moja kwa moja kutoka Sheet
  }
  
  var result = _checkPlanActiveUncached(dbId);
  try {
    cache.put(cacheKey, JSON.stringify(result), 120); // sekunde 120 = dakika 2
  } catch (e) {
    // endapo "cache" imeshindwa kuhifadhiwa, si tatizo - matokeo bado ni sahihi
  }
  return result;
}

function _checkPlanActiveUncached(dbId) {
  try {
    var usersSheet = getUsersSheet();
    _ensurePlanColumns(usersSheet);
    var usersData = usersSheet.getDataRange().getValues();
    var headers = usersData[0];
    var expiryIdx = headers.indexOf("Plan Expiry");
    var typeIdx = headers.indexOf("Plan Type");
    
    for (var i = 1; i < usersData.length; i++) {
      if (usersData[i][2] === dbId) {
        var planType = usersData[i][typeIdx];
        if (planType === "Unlimited") return {active: true, planType: "Unlimited", expiryDate: null};
        
        var expiryRaw = usersData[i][expiryIdx];
        var expiryTs = _toTimestamp(expiryRaw);
        
        if (!expiryTs) {
          // Akaunti ya ZAMANI bila "Plan" bado (au data iliyoharibika isiyosomeka) -
          // ipe "Free Plan" ya siku 30 kiotomatiki KUANZIA SASA (Item 1)
          var newExpiry = new Date();
          newExpiry.setDate(newExpiry.getDate() + 30);
          var newExpiryTs = newExpiry.getTime();
          usersSheet.getRange(i + 1, expiryIdx + 1).setValue(newExpiryTs);
          usersSheet.getRange(i + 1, typeIdx + 1).setValue("Trial");
          return {active: true, expiryDate: newExpiryTs, planType: "Trial"};
        }
        
        var isActive = new Date().getTime() <= expiryTs;
        return {active: isActive, expiryDate: expiryTs, planType: planType || "Trial"};
      }
    }
    return {active: true}; // dbId haikupatikana (siyo hitilafu ya "plan" yenyewe)
  } catch (e) {
    return {active: true}; // KAMWE usimzuie mtumiaji kwa hitilafu ya ukaguzi huu
  }
}

// Developer/mfumo unapobadilisha "Plan" ya Akaunti (kutoa muda, kufuta, n.k),
// "cache" ya Akaunti hiyo LAZIMA ifutwe mara moja - ili mabadiliko yaonekane
// PAPO HAPO badala ya kusubiri dakika 2 za "cache" kuisha
function _invalidatePlanCache(dbId) {
  try {
    CacheService.getScriptCache().remove("plan_" + dbId);
  } catch (e) {}
}

function getUsersSheet() {
  var fileName = "FINANCIAL_SYSTEM_USERS";
  var files = DriveApp.getFilesByName(fileName);
  var ss;
  
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(fileName);
    var sh = ss.getActiveSheet();
    sh.setName("Users");
    sh.appendRow(["Email", "Password", "DB_ID", "Organization_Name", "Account_Type", "Created_Date"]);
  }
  
  return ss.getSheetByName("Users");
}

// Item 2 (rekebisho la uhakika): Sheet YA PEKEE, TOFAUTI kabisa na "Users", maalum
// kwa akaunti za "Mwanachama" - hii inarahisisha na kuimarisha mfumo wa kuingia
// (hakuna tena kutafuta "column index" ya "Member_ID" ndani ya "Users" sheet
// iliyokuwa ikichanganya na akaunti za Kikundi/Shirika - chanzo cha hitilafu ya
// "Taarifa za kuingia si sahihi"). Muundo: Identifier_Email, Identifier_MemberID,
// Password, DB_ID (ya Kikundi PARENT), Member_Name, Created_Date.
// Item 2: Tafuta Vikundi VYOTE ambavyo barua pepe hii ipo kama Mwanachama - kwa
// ajili ya "kubadilisha akaunti" bila kuhitajika kujisajili upya kwa kila Kikundi
function findAllOrgsForMemberEmail(data) {
  var email = (data.email || "").toString().trim().toLowerCase();
  if (!email) {
    return {status: "error", message: "Barua pepe inahitajika"};
  }
  
  var usersSheet = getUsersSheet();
  var values = usersSheet.getDataRange().getValues();
  _autoMigrateEncryption(usersSheet, values[0], values.slice(1), ["Email", "Organization_Name"]);
  var membersIndexSheet = getMembersIndexSheet();
  var indexValues = membersIndexSheet.getDataRange().getValues();
  var indexHeadersForMigration = indexValues[0];
  _autoMigrateEncryption(membersIndexSheet, indexHeadersForMigration, indexValues.slice(1), ["Identifier_Email", "Member_Name"]);
  
  var results = [];
  
  for (var i = 1; i < values.length; i++) {
    var accountType = values[i][4];
    if (accountType === 'personal' || accountType === 'member') continue;
    
    var dbId = values[i][2];
    var orgName = _decryptPII(values[i][3]);
    
    try {
      var ss = SpreadsheetApp.openById(dbId);
      var membersSheet = ss.getSheetByName("Members");
      if (!membersSheet) continue;
      
      var memberValues = membersSheet.getDataRange().getValues();
      var memberHeaders = memberValues[0];
      var emailIdx = memberHeaders.indexOf("Email");
      var nameIdx = memberHeaders.indexOf("Full Name");
      if (emailIdx === -1) continue;
      
      for (var m = 1; m < memberValues.length; m++) {
        var rowEmail = (_decryptPII(memberValues[m][emailIdx]) || "").toString().trim().toLowerCase();
        if (rowEmail === email) {
          // Angalia kama tayari ana akaunti ya kujiingiza kwa Kikundi hiki
          var hasAccount = false;
          for (var idx = 1; idx < indexValues.length; idx++) {
            var idxEmail = (_decryptPII(indexValues[idx][0]) || "").toString().trim().toLowerCase();
            var idxDbId = indexValues[idx][3];
            if (idxEmail === email && idxDbId === dbId) {
              hasAccount = true;
              break;
            }
          }
          
          results.push({
            dbId: dbId,
            memberId: memberValues[m][0],
            memberName: nameIdx !== -1 ? _decryptPII(memberValues[m][nameIdx]) : "",
            organizationName: orgName,
            hasAccount: hasAccount
          });
          break; // mwanachama mmoja tu kwa kila Kikundi
        }
      }
    } catch (e) {
      continue; // akaunti moja ikishindikana, endelea kutafuta kwenye nyingine
    }
  }
  
  return {status: "success", orgs: results};
}

// Item 2: Ongeza Akaunti kwa Kikundi maalum - bila kupitia mchakato mzima wa
// usajili (T&C, n.k) kwa kuwa tayari ameshathibitishwa kuwa Mwanachama wa Kikundi
// hicho kupitia findAllOrgsForMemberEmail
function quickAddMemberAccount(data) {
  var email = (data.email || "").toString().trim();
  var targetDbId = data.dbId;
  var password = data.password;
  
  if (!email || !targetDbId || !password) {
    return {status: "error", message: "Taarifa hazitoshelezi"};
  }
  if (!_isStrongPassword(password)) {
    return {status: "error", message: _passwordStrengthMessage()};
  }
  
  var normEmail = email.toLowerCase();
  
  var ss = SpreadsheetApp.openById(targetDbId);
  var membersSheet = ss.getSheetByName("Members");
  if (!membersSheet) {
    return {status: "error", message: "Kikundi hiki hakina Wanachama"};
  }
  var memberValues = membersSheet.getDataRange().getValues();
  var memberHeaders = memberValues[0];
  var emailIdx = memberHeaders.indexOf("Email");
  var nameIdx = memberHeaders.indexOf("Full Name");
  if (emailIdx === -1) {
    return {status: "error", message: "Kikundi hiki hakina taarifa za Barua Pepe za Wanachama"};
  }
  
  var matchedMemberId = "";
  var matchedMemberName = "";
  for (var m = 1; m < memberValues.length; m++) {
    var rowEmail = (_decryptPII(memberValues[m][emailIdx]) || "").toString().trim().toLowerCase();
    if (rowEmail === normEmail) {
      matchedMemberId = memberValues[m][0];
      matchedMemberName = nameIdx !== -1 ? _decryptPII(memberValues[m][nameIdx]) : "";
      break;
    }
  }
  if (!matchedMemberId) {
    return {status: "error", message: "Hukupatikana kama Mwanachama wa Kikundi hiki"};
  }
  
  var membersIndexSheet = getMembersIndexSheet();
  var indexValues = membersIndexSheet.getDataRange().getValues();
  for (var i = 1; i < indexValues.length; i++) {
    var idxEmail = (_decryptPII(indexValues[i][0]) || "").toString().trim().toLowerCase();
    var idxDbId = indexValues[i][3];
    if (idxEmail === normEmail && idxDbId === targetDbId) {
      return {status: "error", message: "Tayari una akaunti ya Kikundi hiki"};
    }
  }
  
  membersIndexSheet.appendRow([
    _encryptPII(email), matchedMemberId, _hashPassword(password), targetDbId, _encryptPII(matchedMemberName), new Date().toISOString()
  ]);
  
  return {
    status: "success",
    message: "Akaunti imeongezwa kikamilifu",
    dbId: targetDbId,
    memberId: matchedMemberId,
    memberName: matchedMemberName
  };
}

function getMembersIndexSheet() {
  var fileName = "FINANCIAL_SYSTEM_USERS";
  var files = DriveApp.getFilesByName(fileName);
  var ss;
  
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(fileName);
    var sh = ss.getActiveSheet();
    sh.setName("Users");
    sh.appendRow(["Email", "Password", "DB_ID", "Organization_Name", "Account_Type", "Created_Date"]);
  }
  
  var membersSheet = ss.getSheetByName("Members");
  if (!membersSheet) {
    membersSheet = ss.insertSheet();
    membersSheet.setName("Members");
    membersSheet.appendRow(["Identifier_Email", "Identifier_MemberID", "Password", "DB_ID", "Member_Name", "Created_Date"]);
  }
  
  return membersSheet;
}

// ============ USALAMA WA NENOSIRI (Item 2/3) ============
// HAKUNA Nenosiri linalohifadhiwa kwa maandishi ya wazi (plain text) popote
// kwenye mfumo - yote yanahifadhiwa kama "SALT$HASH" (SHA-256). Endapo akaunti
// ya ZAMANI bado ina Nenosiri la maandishi ya wazi (kabla ya uboreshaji huu),
// linathibitishwa moja kwa moja mara ya mwisho, kisha LINABADILISHWA
// KIOTOMATIKA kuwa "hash" wakati huo huo wa kuingia (uhamiaji taratibu - hakuna
// akaunti inayovunjika).

// ============ USALAMA WA TAARIFA BINAFSI (Jina/NIDA/Email/Simu) ============
// Google Apps Script haina "cipher" ya kurudishiana (reversible) iliyojengwa
// ndani (kama AES) - Utilities.computeDigest ni "hashing" ya njia MOJA tu
// (haiwezi kurudishwa, ndiyo maana inatumika kwa Nenosiri pekee - angalia juu).
// Kwa taarifa hizi (zinazohitaji kuonekana tena - Jina/NIDA/Email/Simu), tunatumia
// "keystream cipher" inayotokana na SHA-256 (XOR dhidi ya mfululizo wa "hash" -
// mtindo unaofanana na jinsi "stream ciphers" za kweli zinavyofanya kazi), yenye
// "nonce" ya nasibu kwa kila "encryption" (siyo ya kudumu - hivyo maandishi
// yale yale hayatoi matokeo yaleyale mara mbili, kuepuka uchambuzi wa mfuatano).
//
// MUHIMU KABISA: "decrypt" HAIWAHI "kuvunjika" kwa data - endapo thamani
// haikuwa "encrypted" (data za ZAMANI, maandishi ya kawaida) au "key" haipo kwa
// sababu yoyote, "decrypt" INARUDISHA thamani ILE ILE bila mabadiliko (fail-safe).
// Hii inahakikisha HAKUNA data itakayoharibika/kupotea kamwe.

// ============ DEVELOPER PANEL (SIRI - SIYO KWA MATUMIZI YA KAWAIDA) ============
// Item: Akaunti maalum kwa ajili ya Developer PEKEE - inaingia kupitia sehemu ile
// ile ya "Ingia" ya Mmiliki (loginUser), lakini barua pepe hii MAALUM
// haihifadhiwi/kuonekana KWENYE FRONTEND KAMWE - inalinganishwa HAPA (backend)
// TU. Hii inahakikisha hata mtu akiangalia "chanzo" cha ukurasa (View Source),
// hataona dalili yoyote ya uwepo wa akaunti hii maalum.
var DEVELOPER_EMAIL = "daxsystems.tz@gmail.com";

// Nenosiri la Developer linahifadhiwa kama "hash" (SHA-256+SALT, kama Nenosiri
// zote) ndani ya "Script Properties" - SIYO kwenye Sheet yoyote (hivyo hata mtu
// mwenye ufikiaji wa Sheets zote hawezi kuliona). Nenosiri la KWANZA (chaguo-
// msingi) ni "DaxDev@2026!" - BADILISHA hili mara moja baada ya kuingia mara ya
// kwanza (kupitia "Badilisha Nenosiri la Developer" ndani ya Developer Panel).
function _getDeveloperPasswordHash() {
  var props = PropertiesService.getScriptProperties();
  var hash = props.getProperty("DEV_PASSWORD_HASH");
  if (!hash) {
    hash = _hashPassword("DaxDev@2026!");
    props.setProperty("DEV_PASSWORD_HASH", hash);
  }
  return hash;
}

function _setDeveloperPasswordHash(newHash) {
  PropertiesService.getScriptProperties().setProperty("DEV_PASSWORD_HASH", newHash);
}

// "Session Token" - baada ya Developer kuingia kikamilifu, "token" ya nasibu
// inatengenezwa na kuhifadhiwa (na muda wake wa mwisho). Kila ombi linalofuata
// kutoka Developer Panel (Accounts, Activities, n.k) LAZIMA lithibitishe "token"
// hii - bila hiyo, ombi linakataliwa. Hii inazuia mtu yeyote asiye Developer
// kutumia "actions" za Developer Panel hata kama angebashiri majina ya "actions".
var DEV_SESSION_TTL_MS = 8 * 60 * 60 * 1000; // saa 8

function _createDevSessionToken() {
  var token = _generateSalt() + _generateSalt() + _generateSalt() + _generateSalt();
  var props = PropertiesService.getScriptProperties();
  props.setProperty("DEV_SESSION_TOKEN", token);
  props.setProperty("DEV_SESSION_EXPIRES", (new Date().getTime() + DEV_SESSION_TTL_MS).toString());
  return token;
}

function _verifyDevSessionToken(token) {
  if (!token) return false;
  var props = PropertiesService.getScriptProperties();
  var storedToken = props.getProperty("DEV_SESSION_TOKEN");
  var expiresStr = props.getProperty("DEV_SESSION_EXPIRES");
  if (!storedToken || !expiresStr) return false;
  if (token !== storedToken) return false;
  if (new Date().getTime() > parseInt(expiresStr)) return false;
  return true;
}

// Inajaribu "Developer login" - inarudisha "matokeo" endapo email inalingana na
// Developer (bila kujali nenosiri ni sahihi au la - "error" bado inarudishwa kwa
// usahihi), au "null" endapo hii SIYO barua pepe ya Developer kabisa (ili
// "loginUser" iendelee na mchakato wake wa kawaida wa Mmiliki)
// ============ DEVELOPER PANEL: DATA FUNCTIONS ============
// Kila "function" hapa chini INAHITAJI "devToken" sahihi - bila hiyo, ombi
// linakataliwa mara moja. Hii ndiyo "ngome" pekee inayolinda "actions" hizi.
function _requireDevAuth(data) {
  if (!_verifyDevSessionToken(data.devToken)) {
    return {status: "error", message: "Muda wa kuingia umeisha au hauruhusiwi. Tafadhali ingia tena."};
  }
  return null;
}

// Tab: "Accounts" - orodha ya AKAUNTI ZOTE zilizosajiliwa kwenye mfumo mzima
// (Vikundi, Mashirika, na Akaunti Binafsi zote) - bila kujali ni ya nani
function getDeveloperAccountsList(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var usersSheet = getUsersSheet();
  _ensurePlanColumns(usersSheet);
  var usersData = usersSheet.getDataRange().getValues();
  var planHeaders = usersData[0];
  var planExpiryColIdx = planHeaders.indexOf("Plan Expiry"); // 0-indexed
  var planTypeColIdx = planHeaders.indexOf("Plan Type");
  _autoMigrateEncryption(usersSheet, usersData[0], usersData.slice(1), ["Email", "Organization_Name"]);
  
  // Item (fix): HAIFUNGUI Spreadsheet ya kila akaunti hapa tena (jambo lililokuwa
  // likichukua muda mrefu sana - hasa akaunti zikiwa nyingi - na kusababisha
  // "timeout"/"Hitilafu ya mtandao"). Idadi ya Wanachama/Fedha sasa zinapatikana
  // KWA HIYARI PEKEE (function getDeveloperAccountDetails hapa chini)
  var accounts = [];
  for (var i = 1; i < usersData.length; i++) {
    var acctEmail = _decryptPII(usersData[i][0]);
    if (acctEmail && acctEmail.toString().trim().toLowerCase() === DEVELOPER_EMAIL) continue; // kamwe usionekane hapa
    
    var planExpiry = _toTimestamp(usersData[i][planExpiryColIdx]);
    var planType = usersData[i][planTypeColIdx] || "";
    if (!planType && planType !== "Unlimited") {
      // Akaunti ya ZAMANI isiyo na "Plan" bado - ipe "Free Plan" ya siku 30
      // kiotomatiki (sawa na _checkPlanActive) ili isionekane kimakosa
      // kama "imekwisha muda" kabla haijawahi kuguswa
      var freshExpiry = new Date();
      freshExpiry.setDate(freshExpiry.getDate() + 30);
      planExpiry = freshExpiry.getTime();
      planType = "Trial";
      usersSheet.getRange(i + 1, planExpiryColIdx + 1).setValue(planExpiry);
      usersSheet.getRange(i + 1, planTypeColIdx + 1).setValue(planType);
    }
    var planActive = planType === "Unlimited" || (planExpiry && new Date().getTime() <= planExpiry);
    
    accounts.push({
      email: acctEmail,
      dbId: usersData[i][2],
      organizationName: _decryptPII(usersData[i][3]),
      accountType: usersData[i][4] || "organization",
      createdDate: usersData[i][5],
      planExpiry: planExpiry,
      planType: planType,
      planActive: planActive
    });
  }
  
  // Mpya kwanza
  accounts.sort(function(a, b) { return new Date(b.createdDate) - new Date(a.createdDate); });
  
  return {
    status: "success",
    accounts: accounts,
    totalAccounts: accounts.length
  };
}

// Taarifa za KINA za akaunti MOJA MAALUM (Wanachama, Jumla ya Fedha) - hii
// inaitwa TU pale Developer anapohitaji kuona zaidi ya akaunti FULANI, siyo
// akaunti zote kwa pamoja (kwa kasi zaidi)
function getDeveloperAccountDetails(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var dbId = data.dbId;
  if (!dbId) return {status: "error", message: "dbId inahitajika"};
  
  var memberCount = 0;
  var totalFunds = 0;
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var membersSheet = ss.getSheetByName("Members");
    if (membersSheet) memberCount = Math.max(0, membersSheet.getDataRange().getValues().length - 1);
    var fundsSheet = ss.getSheetByName("Funds");
    if (fundsSheet) {
      var fundsData = fundsSheet.getDataRange().getValues();
      for (var f = 1; f < fundsData.length; f++) {
        totalFunds += parseFloat(fundsData[f][3]) || 0;
      }
    }
  } catch (e) {
    return {status: "error", message: "Spreadsheet ya akaunti hii haipatikani (labda imefutwa nje ya mfumo)"};
  }
  
  return {status: "success", memberCount: memberCount, totalFunds: totalFunds};
}

// Developer anaweza kufuta AKAUNTI YOYOTE bila masharti (bila kuhitaji Nenosiri
// la mmiliki wa akaunti hiyo - tofauti na "deleteAccount" ya kawaida)
// Item (upanuzi): "Recycle Bin" MAALUM kwa Wanachama walioathirika (Akaunti za
// "multi-org login") wakati Kikundi chao kikifutwa - inatumika PAMOJA na
// DevRecycleBin (ya Akaunti kuu), siyo badala yake
function _getDevMembersRecycleBinSheet() {
  var fileName = "FINANCIAL_SYSTEM_USERS";
  var files = DriveApp.getFilesByName(fileName);
  var ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(fileName);
  }
  var binSheet = ss.getSheetByName("DevMembersRecycleBin");
  if (!binSheet) {
    binSheet = ss.insertSheet();
    binSheet.setName("DevMembersRecycleBin");
    binSheet.appendRow(["Identifier_Email", "Identifier_MemberID", "Password", "DB_ID", "Member_Name", "Created_Date", "Deleted_Date"]);
  }
  return binSheet;
}

// Item (upanuzi): Hamisha Akaunti ZOTE za Wanachama za Kikundi hiki (DB_ID
// husika) kutoka "Members" (index) kwenda "DevMembersRecycleBin" - inarudisha
// idadi ya Wanachama walioathirika
function _cascadeDeleteMemberAccountsForDbId(dbId) {
  var membersIndexSheet = getMembersIndexSheet();
  var values = membersIndexSheet.getDataRange().getValues();
  var membersBinSheet = _getDevMembersRecycleBinSheet();
  
  var rowsToDelete = []; // safu za "sheet" (1-indexed), kutoka chini kwenda juu
  var count = 0;
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][3] === dbId) {
      membersBinSheet.appendRow([
        values[i][0], values[i][1], values[i][2], values[i][3], values[i][4], values[i][5],
        new Date().toISOString()
      ]);
      rowsToDelete.push(i + 1);
      count++;
    }
  }
  
  // Futa kuanzia CHINI kwenda JUU ili "row numbers" zisizovurugike wakati wa
  // kufuta kwa mfululizo
  rowsToDelete.sort(function(a, b) { return b - a; });
  rowsToDelete.forEach(function(rowNum) { membersIndexSheet.deleteRow(rowNum); });
  
  return count;
}

// Item (upanuzi): Rejesha Akaunti za Wanachama wa Kikundi hiki kutoka
// "DevMembersRecycleBin" kurudi "Members" (index) - inarudisha idadi ya
// Wanachama waliorejeshwa
function _cascadeRestoreMemberAccountsForDbId(dbId) {
  var membersBinSheet = _getDevMembersRecycleBinSheet();
  var values = membersBinSheet.getDataRange().getValues();
  var membersIndexSheet = getMembersIndexSheet();
  
  var rowsToDelete = [];
  var count = 0;
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][3] === dbId) {
      membersIndexSheet.appendRow([
        values[i][0], values[i][1], values[i][2], values[i][3], values[i][4], values[i][5]
      ]);
      rowsToDelete.push(i + 1);
      count++;
    }
  }
  
  rowsToDelete.sort(function(a, b) { return b - a; });
  rowsToDelete.forEach(function(rowNum) { membersBinSheet.deleteRow(rowNum); });
  
  return count;
}

function developerDeleteAccount(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var dbId = data.dbId;
  if (!dbId) return {status: "error", message: "dbId inahitajika"};
  
  var usersSheet = getUsersSheet();
  _ensurePlanColumns(usersSheet);
  var usersData = usersSheet.getDataRange().getValues();
  var delPlanHeaders = usersData[0];
  var delExpiryIdx = delPlanHeaders.indexOf("Plan Expiry");
  var delTypeIdx = delPlanHeaders.indexOf("Plan Type");
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] === dbId) {
      // Item 5/6: "Soft-delete" - HATUFUTI Spreadsheet kabisa (data zote
      // zinabaki salama, zinaweza kurejeshwa) - tunahamisha safu hii tu kutoka
      // "Users" kwenda "DevRecycleBin". Akaunti inakuwa haiwezi "kuingia",
      // "kujisajili tena" wala "kurejesha nenosiri" mpaka Developer aitoe
      // "recycle bin" (developerRestoreAccount)
      var recycleBinSheet = _getDevRecycleBinSheet();
      recycleBinSheet.appendRow([
        usersData[i][0], usersData[i][1], usersData[i][2], usersData[i][3],
        usersData[i][4], usersData[i][5], usersData[i][delExpiryIdx] || "", usersData[i][delTypeIdx] || "",
        new Date().toISOString()
      ]);
      
      var orgNameForLog = _decryptPII(usersData[i][3]);
      usersSheet.deleteRow(i + 1);
      
      // Item (upanuzi): Futa (soft-delete) pia Akaunti za Wanachama wa Kikundi
      // hiki (multi-org login) - hawataweza "kuingia" tena mpaka Akaunti kuu
      // irejeshwe
      var affectedMembersCount = _cascadeDeleteMemberAccountsForDbId(dbId);
      
      _invalidatePlanCache(dbId);
      _logDevActivity("Akaunti Imefutwa (Recycle Bin)", "Akaunti: " + orgNameForLog + (affectedMembersCount > 0 ? " (pamoja na Wanachama " + affectedMembersCount + " walioathirika)" : ""), "Developer", "Developer", dbId);
      return {status: "success", message: "Akaunti imehamishwa kwenye Recycle Bin. Inaweza kurejeshwa wakati wowote."};
    }
  }
  
  return {status: "error", message: "Akaunti haikupatikana"};
}

// Item 5/6: "Recycle Bin" ya siri ya Developer - orodha ya Akaunti
// zilizofutwa (soft-delete), zinazoweza kurejeshwa
function _getDevRecycleBinSheet() {
  var fileName = "FINANCIAL_SYSTEM_USERS";
  var files = DriveApp.getFilesByName(fileName);
  var ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(fileName);
  }
  var binSheet = ss.getSheetByName("DevRecycleBin");
  if (!binSheet) {
    binSheet = ss.insertSheet();
    binSheet.setName("DevRecycleBin");
    binSheet.appendRow(["Email", "Password", "DB_ID", "Organization_Name", "Account_Type", "Created_Date", "Plan Expiry", "Plan Type", "Deleted_Date"]);
  } else {
    // Self-healing: safu za "Plan" kwa "Recycle Bin" iliyoundwa kabla ya kipengele hiki
    var hdrs = binSheet.getRange(1, 1, 1, binSheet.getLastColumn()).getValues()[0];
    if (hdrs.indexOf("Plan Expiry") === -1) {
      binSheet.getRange(1, binSheet.getLastColumn() + 1).setValue("Plan Expiry");
      binSheet.getRange(1, binSheet.getLastColumn() + 1).setValue("Plan Type");
    }
  }
  return binSheet;
}

// Item 6: Angalia kama barua pepe hii "imezuiwa" kwa sababu Akaunti yake ipo
// kwenye Recycle Bin - inatumika kuzuia "kuingia", "kujisajili tena", na
// "kurejesha nenosiri" kwa Akaunti zilizofutwa na Developer
function _isEmailInDevRecycleBin(email) {
  if (!email) return false;
  var normEmail = email.toString().trim().toLowerCase();
  try {
    var binSheet = _getDevRecycleBinSheet();
    var values = binSheet.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      if ((_decryptPII(values[i][0]) || "").toString().trim().toLowerCase() === normEmail) {
        return true;
      }
    }
  } catch (e) {
    return false;
  }
  return false;
}

// Tab: "Recycle Bin" - orodha ya Akaunti zilizofutwa (soft-delete), kwa Developer
// kuona na kuchagua kurejesha
function getDeveloperRecycleBin(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var binSheet = _getDevRecycleBinSheet();
  var values = binSheet.getDataRange().getValues();
  values.shift();
  
  var accounts = values.map(function(row) {
    return {
      email: _decryptPII(row[0]),
      dbId: row[2],
      organizationName: _decryptPII(row[3]),
      accountType: row[4] || "organization",
      createdDate: row[5],
      deletedDate: row[6]
    };
  });
  
  accounts.sort(function(a, b) { return new Date(b.deletedDate) - new Date(a.deletedDate); });
  
  return {status: "success", accounts: accounts};
}

// Item 5: Rejesha Akaunti kutoka Recycle Bin - inarudi "Users" sheet kikamilifu,
// ikiwa na uwezo wa kuingia tena kama kawaida (nenosiri lililobaki ndilo hilo
// hilo - halijabadilika)
function developerRestoreAccount(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var dbId = data.dbId;
  if (!dbId) return {status: "error", message: "dbId inahitajika"};
  
  var binSheet = _getDevRecycleBinSheet();
  var values = binSheet.getDataRange().getValues();
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][2] === dbId) {
      var usersSheet = getUsersSheet();
      _ensurePlanColumns(usersSheet);
      var usersHeadersNow = usersSheet.getRange(1, 1, 1, usersSheet.getLastColumn()).getValues()[0];
      
      // Item (fix): jenga safu MPYA kwa KUFUATA mpangilio HALISI wa "headers"
      // za "Users" sheet SASA HIVI (siyo kudhania mpangilio wa kudumu) - hii
      // inaondoa kabisa uwezekano wa data kuvurugika endapo "columns" ziko
      // kwenye nafasi tofauti kidogo
      var fieldMap = {
        "Email": values[i][0],
        "Password": values[i][1],
        "DB_ID": values[i][2],
        "Organization_Name": values[i][3],
        "Account_Type": values[i][4],
        "Created_Date": values[i][5],
        "Plan Expiry": values[i][6] || "",
        "Plan Type": values[i][7] || ""
      };
      var newRow = usersHeadersNow.map(function(h) { return fieldMap.hasOwnProperty(h) ? fieldMap[h] : ""; });
      usersSheet.appendRow(newRow);
      var orgNameForLog = _decryptPII(values[i][3]);
      binSheet.deleteRow(i + 1);
      
      // Item (upanuzi): Rejesha pia Akaunti za Wanachama wa Kikundi hiki
      var restoredMembersCount = _cascadeRestoreMemberAccountsForDbId(dbId);
      
      _invalidatePlanCache(dbId);
      _logDevActivity("Akaunti Imerejeshwa (kutoka Recycle Bin)", "Akaunti: " + orgNameForLog + (restoredMembersCount > 0 ? " (pamoja na Wanachama " + restoredMembersCount + " waliorejeshwa)" : ""), "Developer", "Developer", dbId);
      return {status: "success", message: "Akaunti imerejeshwa kikamilifu"};
    }
  }
  
  return {status: "error", message: "Akaunti haikupatikana kwenye Recycle Bin"};
}

// Developer anaweza kuweka upya Nenosiri la AKAUNTI YOYOTE bila masharti - kwa
// ajili ya kusaidia mtumiaji aliyesahau nenosiri lake na barua pepe yake pia
// Item 3/4: Developer anatoa muda wa matumizi kwenye Akaunti (baada ya
// Msimamizi kufanya malipo nje ya mfumo) - inasaidia "units" zote
// zilizoombwa: dakika, saa, siku, wiki, mwezi, mwaka, Unlimited, custom (tarehe
// maalum), na Ofa (muda maalum wa kipekee, unaowekwa alama tofauti kwenye "Plan Type")
function developerGrantPlanTime(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var dbId = data.dbId;
  var unit = data.unit; // 'minutes'|'hours'|'days'|'weeks'|'months'|'years'|'unlimited'|'custom'|'offer'
  var amount = parseFloat(data.amount) || 0;
  
  if (!dbId) return {status: "error", message: "dbId inahitajika"};
  if (!unit) return {status: "error", message: "Aina ya muda inahitajika"};
  
  var usersSheet = getUsersSheet();
  _ensurePlanColumns(usersSheet);
  var usersData = usersSheet.getDataRange().getValues();
  var planHeaders = usersData[0];
  var planExpiryColIdx = planHeaders.indexOf("Plan Expiry"); // 0-indexed
  var planTypeColIdx = planHeaders.indexOf("Plan Type");
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] !== dbId) continue;
    
    var orgNameForLog = _decryptPII(usersData[i][3]);
    
    if (unit === 'unlimited') {
      usersSheet.getRange(i + 1, planExpiryColIdx + 1).setValue(""); // Plan Expiry - haihitajiki tena
      usersSheet.getRange(i + 1, planTypeColIdx + 1).setValue("Unlimited");
      _invalidatePlanCache(dbId);
      _logDevActivity("Muda wa Akaunti Umeongezwa", "Akaunti: " + orgNameForLog + " - Aina: Unlimited (Bila Kikomo)", "Developer", "Developer", dbId);
      return {status: "success", message: "Akaunti imepewa muda usio na kikomo (Unlimited)"};
    }
    
    var newExpiryDate;
    var newPlanType;
    var logDescription;
    
    if (unit === 'custom') {
      if (!data.customDate) return {status: "error", message: "Tarehe ya \"custom\" inahitajika"};
      newExpiryDate = new Date(data.customDate);
      if (isNaN(newExpiryDate.getTime())) return {status: "error", message: "Tarehe si sahihi"};
      newPlanType = "Paid";
      logDescription = "Akaunti: " + orgNameForLog + " - Mpaka: " + newExpiryDate.toLocaleDateString('sw-TZ');
    } else if (unit === 'offer') {
      var offerUnit = data.offerUnit;
      var offerAmount = parseFloat(data.offerAmount) || 0;
      if (!offerUnit || offerAmount <= 0) return {status: "error", message: "Aina na kiasi cha muda wa Ofa vinahitajika"};
      newExpiryDate = _addTimeToDate(new Date(), offerUnit, offerAmount);
      newPlanType = "Ofa";
      logDescription = "Akaunti: " + orgNameForLog + " - Ofa: " + offerAmount + " " + offerUnit + " - Mpaka: " + newExpiryDate.toLocaleDateString('sw-TZ');
    } else {
      if (amount <= 0) return {status: "error", message: "Kiasi cha muda kinahitajika"};
      // Ongeza kwenye tarehe ILIYOPO endapo bado ni hai, la sivyo anza kutoka SASA
      var currentExpiryTs = _toTimestamp(usersData[i][planExpiryColIdx]);
      var baseDate = (currentExpiryTs && currentExpiryTs > new Date().getTime())
        ? new Date(currentExpiryTs)
        : new Date();
      newExpiryDate = _addTimeToDate(baseDate, unit, amount);
      newPlanType = "Paid";
      logDescription = "Akaunti: " + orgNameForLog + " - Ongezeko: " + amount + " " + unit + " - Mpaka: " + newExpiryDate.toLocaleDateString('sw-TZ');
    }
    
    usersSheet.getRange(i + 1, planExpiryColIdx + 1).setValue(newExpiryDate.getTime());
    usersSheet.getRange(i + 1, planTypeColIdx + 1).setValue(newPlanType);
    _invalidatePlanCache(dbId);
    
    _logDevActivity("Muda wa Akaunti Umeongezwa", logDescription, "Developer", "Developer", dbId);
    
    return {
      status: "success",
      message: "Muda umeongezwa kikamilifu",
      newExpiryDate: newExpiryDate.getTime(),
      planType: newPlanType
    };
  }
  
  return {status: "error", message: "Akaunti haikupatikana"};
}

// Item 1 (upanuzi): "Weka Upya kuwa Trial" - inarudisha Akaunti kwenye
// "Free Trial" mpya ya siku 30 kuanzia SASA. Inafaa endapo Developer
// ametoa muda/aina isiyo sahihi kimakosa na anataka "kuanza upya" kwa urahisi.
function developerResetPlanToTrial(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var dbId = data.dbId;
  if (!dbId) return {status: "error", message: "dbId inahitajika"};
  
  var usersSheet = getUsersSheet();
  _ensurePlanColumns(usersSheet);
  var usersData = usersSheet.getDataRange().getValues();
  var planHeaders = usersData[0];
  var planExpiryColIdx = planHeaders.indexOf("Plan Expiry");
  var planTypeColIdx = planHeaders.indexOf("Plan Type");
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] !== dbId) continue;
    
    var orgNameForLog = _decryptPII(usersData[i][3]);
    var freshExpiry = new Date();
    freshExpiry.setDate(freshExpiry.getDate() + 30);
    
    usersSheet.getRange(i + 1, planExpiryColIdx + 1).setValue(freshExpiry.getTime());
    usersSheet.getRange(i + 1, planTypeColIdx + 1).setValue("Trial");
    _invalidatePlanCache(dbId);
    
    _logDevActivity("Plan Imewekwa Upya (Trial)", "Akaunti: " + orgNameForLog + " - Trial mpya ya siku 30", "Developer", "Developer", dbId);
    
    return {
      status: "success",
      message: "Plan imewekwa upya kuwa Trial ya siku 30",
      newExpiryDate: freshExpiry.getTime(),
      planType: "Trial"
    };
  }
  
  return {status: "error", message: "Akaunti haikupatikana"};
}

// Item 1 (upanuzi): "Ondoa Muda Kabisa" - inazuia Akaunti MARA MOJA (bila
// kusubiri chochote) kwa kuweka tarehe ya mwisho iliyopita. Inafaa endapo
// Developer ametoa muda mwingi/Unlimited kimakosa na anataka kusahihisha
// haraka kabla ya kutoa muda sahihi upya.
function developerRevokePlanTime(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var dbId = data.dbId;
  if (!dbId) return {status: "error", message: "dbId inahitajika"};
  
  var usersSheet = getUsersSheet();
  _ensurePlanColumns(usersSheet);
  var usersData = usersSheet.getDataRange().getValues();
  var planHeaders = usersData[0];
  var planExpiryColIdx = planHeaders.indexOf("Plan Expiry");
  var planTypeColIdx = planHeaders.indexOf("Plan Type");
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] !== dbId) continue;
    
    var orgNameForLog = _decryptPII(usersData[i][3]);
    var pastExpiry = new Date().getTime() - (24 * 60 * 60 * 1000); // jana - "imeisha" mara moja
    
    usersSheet.getRange(i + 1, planExpiryColIdx + 1).setValue(pastExpiry);
    usersSheet.getRange(i + 1, planTypeColIdx + 1).setValue("Revoked");
    _invalidatePlanCache(dbId);
    
    _logDevActivity("Muda wa Akaunti Umeondolewa Kabisa", "Akaunti: " + orgNameForLog, "Developer", "Developer", dbId);
    
    return {
      status: "success",
      message: "Muda wa matumizi umeondolewa kabisa. Akaunti imezuiwa mara moja.",
      newExpiryDate: pastExpiry,
      planType: "Revoked"
    };
  }
  
  return {status: "error", message: "Akaunti haikupatikana"};
}

// Item: Msimamizi anaona "Plan" ya Akaunti yake (tarehe ya mwisho, aina, hali)
function getAccountPlanStatus(data) {
  var dbId = data.dbId;
  if (!dbId) return {status: "error", message: "dbId inahitajika"};
  
  var planStatus = _checkPlanActive(dbId);
  return {
    status: "success",
    active: planStatus.active,
    expiryDate: planStatus.expiryDate || "",
    planType: planStatus.planType || "Trial"
  };
}

function developerResetAccountPassword(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var dbId = data.dbId;
  var newPassword = data.newPassword;
  if (!dbId || !_isStrongPassword(newPassword)) {
    return {status: "error", message: "dbId na Nenosiri imara (herufi 8+, mchanganyiko) vinahitajika"};
  }
  
  var usersSheet = getUsersSheet();
  var usersData = usersSheet.getDataRange().getValues();
  
  for (var i = 1; i < usersData.length; i++) {
    if (usersData[i][2] === dbId) {
      usersSheet.getRange(i + 1, 2).setValue(_hashPassword(newPassword));
      _logDevActivity("Nenosiri Limewekwa Upya", "dbId: " + dbId);
      return {status: "success", message: "Nenosiri limewekwa upya kikamilifu"};
    }
  }
  
  return {status: "error", message: "Akaunti haikupatikana"};
}

// Developer anabadilisha Nenosiri lake MWENYEWE la kuingia Developer Panel
// Item 2: "Logout" (Ametoka) - haihitaji uthibitisho wowote maalum (kwa kuwa ni
// kurekodi tu, siyo kitendo chenye madhara) - inaitwa na "frontend" wakati wa
// "Toka" kwa Msimamizi au Mwanachama
function logOwnerLogoutActivity(data) {
  _logDevActivity("Ametoka (Logout)", data.email || "", "Msimamizi", data.organizationName || "", data.dbId || "");
  return {status: "success"};
}

function logMemberLogoutActivity(data) {
  _logDevActivity("Ametoka (Logout)", data.memberId || "", "Mwanachama", data.memberName || "", data.dbId || "");
  return {status: "success"};
}

function changeDeveloperPassword(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var currentPassword = data.currentPassword;
  var newPassword = data.newPassword;
  
  var vr = _verifyPassword(currentPassword, _getDeveloperPasswordHash());
  if (!vr.valid) {
    return {status: "error", message: "Nenosiri la sasa si sahihi"};
  }
  if (!_isStrongPassword(newPassword)) {
    return {status: "error", message: _passwordStrengthMessage()};
  }
  
  _setDeveloperPasswordHash(_hashPassword(newPassword));
  return {status: "success", message: "Nenosiri la Developer limebadilishwa kikamilifu"};
}

// ============ DEVELOPER PANEL: MFUMO MDOGO WA "ACTIVITY LOG" ============
// Tab: "Activities" - matukio makuu ya mfumo mzima (usajili wa akaunti mpya,
// n.k) - Sheet yake YENYEWE (DevActivityLog) ipo ndani ya FINANCIAL_SYSTEM_USERS
function _getDevActivityLogSheet() {
  var fileName = "FINANCIAL_SYSTEM_USERS";
  var files = DriveApp.getFilesByName(fileName);
  var ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    return null; // itaundwa mara ya kwanza getUsersSheet/getMembersIndexSheet inapoitwa
  }
  var logSheet = ss.getSheetByName("DevActivityLog");
  if (!logSheet) {
    logSheet = ss.insertSheet();
    logSheet.setName("DevActivityLog");
    logSheet.appendRow(["Timestamp", "Event", "Details", "Actor Type", "Actor Name", "DB_ID"]);
  } else {
    // Self-healing: ongeza "columns" mpya kwa "log" za zamani (kabla ya uboreshaji huu)
    var hdrs = logSheet.getRange(1, 1, 1, logSheet.getLastColumn()).getValues()[0];
    ["Actor Type", "Actor Name", "DB_ID"].forEach(function(col) {
      if (hdrs.indexOf(col) === -1) {
        logSheet.getRange(1, logSheet.getLastColumn() + 1).setValue(col);
      }
    });
  }
  return logSheet;
}

// Item 2 (upanuzi): "_logDevActivity" sasa inarekodi NI NANI aliyefanya (Developer/
// Msimamizi/Mwanachama), jina lake, na akaunti (dbId) husika - ili Developer aweze
// kuchuja kwa Akaunti au Mwanachama maalum ndani ya "Activities" tab
// Item 3 (fix): Tafuta Jina la Kikundi kwa "dbId" - inatumika kuhakikisha
// matukio ya Msimamizi yanaonesha JINA LA KIKUNDI (siyo jina la Mwanachama
// aliyehusika kwa bahati mbaya)
function _getOrgNameForDbId(dbId) {
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var settingsSheet = ss.getSheetByName("Settings");
    if (!settingsSheet) return "";
    var settings = getSettings(settingsSheet);
    return settings["Organization Name"] || "";
  } catch (e) {
    return "";
  }
}

function _logDevActivity(event, details, actorType, actorName, dbId) {
  try {
    var logSheet = _getDevActivityLogSheet();
    if (!logSheet) return;
    logSheet.appendRow([new Date().toISOString(), event, details || "", actorType || "System", actorName || "", dbId || ""]);
    // Weka rekodi za hivi karibuni PEKEE (rows 5000 za mwisho) ili "sheet"
    // isikue bila kikomo milele
    var lastRow = logSheet.getLastRow();
    if (lastRow > 5001) {
      logSheet.deleteRows(2, lastRow - 5001);
    }
  } catch (e) {
    // Kamwe usisimamishe kitendo kikuu kwa sababu ya kurekodi historia
  }
}

// Tab: "Activities" - onesha matukio ya hivi karibuni (mapya kwanza). Inaweza
// kuchujwa kwa "dbId" (Akaunti maalum) na/au "actorName" (Mtu maalum - jina la
// Mwanachama au Mmiliki) endapo vimetolewa
function getDeveloperActivityFeed(data) {
  var authError = _requireDevAuth(data);
  if (authError) return authError;
  
  var filterDbId = (data.filterDbId || "").toString().trim();
  var filterActorName = (data.filterActorName || "").toString().trim().toLowerCase();
  
  var logSheet = _getDevActivityLogSheet();
  if (!logSheet) return {status: "success", activities: []};
  
  var values = logSheet.getDataRange().getValues();
  var headers = values.shift();
  var dbIdIdx = headers.indexOf("DB_ID");
  var actorTypeIdx = headers.indexOf("Actor Type");
  var actorNameIdx = headers.indexOf("Actor Name");
  
  var activities = values.map(function(row) {
    return {
      timestamp: row[0],
      event: row[1],
      details: row[2],
      actorType: actorTypeIdx !== -1 ? row[actorTypeIdx] : "System",
      actorName: actorNameIdx !== -1 ? row[actorNameIdx] : "",
      dbId: dbIdIdx !== -1 ? row[dbIdIdx] : ""
    };
  });
  
  if (filterDbId) {
    activities = activities.filter(function(a) { return a.dbId === filterDbId; });
  }
  if (filterActorName) {
    activities = activities.filter(function(a) { return (a.actorName || "").toLowerCase().indexOf(filterActorName) !== -1; });
  }
  
  activities.reverse(); // mapya kwanza (Newest to Oldest)
  
  return {
    status: "success",
    activities: activities.slice(0, 300) // onesha za hivi karibuni 300 pekee
  };
}

function _tryDeveloperLogin(email, password) {
  if (!email || email.toString().trim().toLowerCase() !== DEVELOPER_EMAIL) {
    return null;
  }
  
  var storedHash = _getDeveloperPasswordHash();
  var vr = _verifyPassword(password, storedHash);
  if (!vr.valid) {
    return {status: "error", message: "Email au nenosiri si sahihi"};
  }
  
  var token = _createDevSessionToken();
  return {
    status: "success",
    message: "Umeingia kikamilifu",
    userType: "developer",
    devToken: token
  };
}


function _getFieldEncryptionKey() {
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty("FIELD_ENCRYPTION_KEY");
  if (!key) {
    key = _generateSalt() + _generateSalt() + _generateSalt();
    props.setProperty("FIELD_ENCRYPTION_KEY", key);
  }
  return key;
}

function _deriveKeystreamBytes(seed, length) {
  var out = [];
  var counter = 0;
  while (out.length < length) {
    var block = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, seed + ":" + counter);
    for (var b = 0; b < block.length && out.length < length; b++) {
      out.push(block[b] < 0 ? block[b] + 256 : block[b]);
    }
    counter++;
  }
  return out;
}

// Item 3: "Encrypt" taarifa nyeti (Jina, NIDA, Email, Simu, n.k) kabla ya
// kuhifadhiwa kwenye Sheet
function _encryptPII(plainValue) {
  if (plainValue === null || plainValue === undefined || plainValue === "") return plainValue;
  try {
    var text = plainValue.toString();
    var key = _getFieldEncryptionKey();
    var nonce = _generateSalt();
    var bytes = Utilities.newBlob(text).getBytes();
    var keystream = _deriveKeystreamBytes(key + ":" + nonce, bytes.length);
    var cipherBytes = [];
    for (var i = 0; i < bytes.length; i++) {
      cipherBytes.push(bytes[i] ^ keystream[i]);
    }
    return "ENC:" + nonce + ":" + Utilities.base64Encode(cipherBytes);
  } catch (e) {
    // Fail-safe: endapo "encryption" imeshindwa kwa sababu yoyote, hifadhi
    // maandishi ya kawaida badala ya kupoteza data kabisa
    return plainValue;
  }
}

// Item 3: "Decrypt" - inarudisha maandishi ya awali. Endapo thamani SIYO
// "encrypted" (data za ZAMANI), inarudisha ile ile bila kubadilika (fail-safe)
function _decryptPII(storedValue) {
  if (storedValue === null || storedValue === undefined || storedValue === "") return storedValue;
  var str = storedValue.toString();
  if (str.indexOf("ENC:") !== 0) return storedValue; // data za zamani (wazi) - hazibadiliki
  
  try {
    var rest = str.substring(4); // ondoa "ENC:"
    var sepIdx = rest.indexOf(":");
    if (sepIdx === -1) return storedValue;
    var nonce = rest.substring(0, sepIdx);
    var cipherB64 = rest.substring(sepIdx + 1);
    
    var key = _getFieldEncryptionKey();
    var cipherBytes = Utilities.base64Decode(cipherB64);
    var keystream = _deriveKeystreamBytes(key + ":" + nonce, cipherBytes.length);
    var plainBytes = [];
    for (var i = 0; i < cipherBytes.length; i++) {
      plainBytes.push(cipherBytes[i] ^ keystream[i]);
    }
    return Utilities.newBlob(plainBytes).getDataAsString();
  } catch (e) {
    // Fail-safe kabisa: kamwe usivunje data - rudisha thamani ile ile
    return storedValue;
  }
}

// Item 3: "Decrypt" taarifa nyeti za Mwanachama ndani ya "row object" iliyokwisha
// kujengwa (baada ya kusoma Sheet) - inatumika mahali POTE Members sheet
// inaposomwa, ili kazi zote (kutafuta, kuonesha, PDF, ripoti) ziendelee kufanya
// kazi kwa maandishi ya wazi (plaintext) kwenye kumbukumbu, hata kama
// yamehifadhiwa kwa "encryption" kwenye Sheet lenyewe
// Item 1: "Auto-migration" - inasasisha data za ZAMANI (maandishi ya wazi)
// kuwa "encrypted" KIOTOMATIKA wakati zinaposomwa - hakuna hatua ya ziada
// inayohitajika kutoka kwa mtumiaji. Inatumika ndani ya "listers" kuu
// (listMembers, listTransactions, listLoans, listLoanRequests, n.k) mara baada
// ya kusoma "sheet" - inachunguza kila "row" iliyosomwa, na endapo baadhi ya
// "fields" bado ni maandishi ya wazi, inaziandika upya (zikiwa zimefungwa)
// KWA PAMOJA (batched) ili kuepuka "setValue()" nyingi taratibu (jambo
// linaloweza kupunguza kasi ya mfumo kwenye "sheets" kubwa).
function _autoMigrateEncryption(sheet, headers, rawValues, fieldsToEncrypt, startSheetRow) {
  var rowOffset = startSheetRow || 2; // chaguo-msingi: safu 1 ni "header", data huanzia safu 2
  try {
    var fieldColIdx = {};
    var anyFieldExists = false;
    for (var f = 0; f < fieldsToEncrypt.length; f++) {
      var idx = headers.indexOf(fieldsToEncrypt[f]);
      if (idx !== -1) {
        fieldColIdx[fieldsToEncrypt[f]] = idx;
        anyFieldExists = true;
      }
    }
    if (!anyFieldExists) return;
    
    var updatesByCol = {}; // colIdx -> [{row: rowIndex1based, value: encryptedValue}]
    var migratedCount = 0;
    
    for (var r = 0; r < rawValues.length; r++) {
      for (var fieldName in fieldColIdx) {
        var colIdx = fieldColIdx[fieldName];
        var rawVal = rawValues[r][colIdx];
        if (rawVal && rawVal.toString() !== "" && rawVal.toString().indexOf("ENC:") !== 0) {
          if (!updatesByCol[colIdx]) updatesByCol[colIdx] = [];
          updatesByCol[colIdx].push({ row: r + rowOffset, value: _encryptPII(rawVal) });
          migratedCount++;
        }
      }
    }
    
    if (migratedCount === 0) return;
    
    // Andika kila "column" kwa kutumia "batch" moja (mfululizo wa "rows"
    // zisizo endelevu haziwezi "setValues" kwa pamoja moja kwa moja, hivyo
    // tunaandika kila "cell" iliyobainika PEKEE, lakini bila kuathiri
    // usomaji wa mtumiaji - hii inafanyika "kimya kimya" nyuma ya pazia)
    for (var colIdx2 in updatesByCol) {
      var batch = updatesByCol[colIdx2];
      for (var b = 0; b < batch.length; b++) {
        sheet.getRange(batch[b].row, parseInt(colIdx2) + 1).setValue(batch[b].value);
      }
    }
  } catch (e) {
    // Kamwe usisimamishe usomaji wa data kama "migration" imeshindwa -
    // mtumiaji bado anapata data zake kwa usahihi (zikiwa plaintext)
  }
}


function _decryptMemberFields(row) {
  if (!row) return row;
  var fields = ["Full Name", "NIDA Number", "Email", "Phone", "Address"];
  for (var f = 0; f < fields.length; f++) {
    if (row.hasOwnProperty(fields[f])) {
      row[fields[f]] = _decryptPII(row[fields[f]]);
    }
  }
  return row;
}

// Item 3 (upanuzi): "Decrypt" taarifa nyeti ndani ya rekodi za "LoanRequests"/
// "Loans" (Jina la Mwanachama, Simu, NIDA, Jina/Simu ya Mdhamini) - muundo
// tofauti kidogo na Members sheet, lakini kanuni ile ile
function _decryptLoanRequestFields(row) {
  if (!row) return row;
  var fields = ["Member Name", "Phone", "NIDA Number", "Guarantor Name", "Guarantor Phone",
    "Mobile Money Number", "Bank Account Number", "Recipient Name", "Occupation", "Monthly Income"];
  for (var f = 0; f < fields.length; f++) {
    if (row.hasOwnProperty(fields[f])) {
      row[fields[f]] = _decryptPII(row[fields[f]]);
    }
  }
  return row;
}

function _generateSalt() {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var salt = "";
  for (var i = 0; i < 16; i++) {
    salt += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return salt;
}

function _hashPassword(plainPassword, existingSalt) {
  var salt = existingSalt || _generateSalt();
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, plainPassword + salt);
  var hashHex = digest.map(function(b) {
    var v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? "0" + v : v;
  }).join("");
  return salt + "$" + hashHex;
}

// Inarudisha {valid: true/false, upgradedHash: "..." (endapo Nenosiri la ZAMANI
// la maandishi ya wazi limethibitishwa kwa mafanikio na linahitaji kubadilishwa)}
function _verifyPassword(plainPassword, storedValue) {
  if (!storedValue || !plainPassword) return {valid: false};
  
  if (storedValue.indexOf("$") === -1) {
    // Nenosiri la ZAMANI (maandishi ya wazi) - uhamiaji taratibu
    if (storedValue === plainPassword) {
      return {valid: true, upgradedHash: _hashPassword(plainPassword)};
    }
    return {valid: false};
  }
  
  var salt = storedValue.split("$")[0];
  var recomputed = _hashPassword(plainPassword, salt);
  return {valid: recomputed === storedValue};
}

// Item 2: Nenosiri liwe angalau herufi 8, likiwa na herufi kubwa, herufi ndogo,
// NA tarakimu (zote tatu) - kigezo hiki KINAOANA KIKAMILIFU na uthibitisho wa
// "frontend" (isPasswordValid), ili kusiwe na tofauti kati ya pande hizi mbili
function _isStrongPassword(password) {
  if (!password || password.length < 8) return false;
  return /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password);
}

function _passwordStrengthMessage() {
  return "Nenosiri liwe angalau herufi 8, likiwa na mchanganyiko wa herufi kubwa, ndogo, na tarakimu";
}

// Item 2/3: Nenosiri jipya la muda, salama na imara (linalofaulu kigezo cha
// nguvu cha herufi 8+ zenye mchanganyiko) - kwa ajili ya "recoverPassword"
function _generateSecureTempPassword() {
  var upper = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // bila I/O ili kuepuka kuchanganya na 1/0
  var lower = "abcdefghjkmnpqrstuvwxyz";
  var digits = "23456789";
  function pick(charset, count) {
    var out = "";
    for (var i = 0; i < count; i++) {
      out += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return out;
  }
  var raw = pick(upper, 3) + pick(lower, 4) + pick(digits, 3);
  // Changanya mpangilio (Fisher-Yates) ili herufi zisiwe kwenye makundi dhahiri
  var arr = raw.split("");
  for (var j = arr.length - 1; j > 0; j--) {
    var k = Math.floor(Math.random() * (j + 1));
    var tmp = arr[j]; arr[j] = arr[k]; arr[k] = tmp;
  }
  return arr.join("");
}

function findUser(email, sheet) {
  var data = sheet.getDataRange().getValues();
  
  for (var i = 1; i < data.length; i++) {
    if (_decryptPII(data[i][0]) === email) {
      // Item 1: Sasisha Email/Jina la Kikundi za ZAMANI (maandishi ya wazi)
      // kiotomatiki wakati mtumiaji anapoingia
      try {
        if (data[i][0] && data[i][0].toString().indexOf("ENC:") !== 0) {
          sheet.getRange(i + 1, 1).setValue(_encryptPII(data[i][0]));
        }
        if (data[i][3] && data[i][3].toString().indexOf("ENC:") !== 0) {
          sheet.getRange(i + 1, 4).setValue(_encryptPII(data[i][3]));
        }
      } catch (e) {
        // Usisimamishe "login" kama "migration" imeshindwa
      }
      
      return {
        email: _decryptPII(data[i][0]), 
        password: data[i][1], 
        dbId: data[i][2], 
        organizationName: _decryptPII(data[i][3]),
        accountType: data[i][4] || 'organization',
        createdDate: data[i][5]
      };
    }
  }
  
  return null;
}

function getSettings(settingsSheet) {
  var values = settingsSheet.getDataRange().getValues();
  var settings = {};
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] && values[i][1]) {
      settings[values[i][0]] = values[i][1];
    }
  }
  
  // Item 3 (upanuzi): "Organization Name" ni taarifa nyeti pia (jina la
  // Kikundi/Shirika, au jina la mtumiaji binafsi) - "decrypt" hapa PEKEE
  // inashughulikia MAENEO YOTE yanayotumia getSettings() (Ripoti za PDF,
  // "dashboard", barua pepe, n.k) bila kuhitaji kubadilisha kila mahali
  if (settings["Organization Name"]) {
    // Item 1: Sasisha kiotomatiki endapo bado ni maandishi ya wazi
    if (settings["Organization Name"].toString().indexOf("ENC:") !== 0) {
      try {
        for (var s = 1; s < values.length; s++) {
          if (values[s][0] === "Organization Name") {
            settingsSheet.getRange(s + 1, 2).setValue(_encryptPII(settings["Organization Name"]));
            break;
          }
        }
      } catch (e) {
        // Usisimamishe usomaji kama "migration" imeshindwa
      }
    }
    settings["Organization Name"] = _decryptPII(settings["Organization Name"]);
  }
  
  return settings;
}

function updateSetting(settingsSheet, settingName, value) {
  var values = settingsSheet.getDataRange().getValues();
  
  for (var i = 1; i < values.length; i++) {
    if (values[i][0] === settingName) {
      settingsSheet.getRange(i + 1, 2).setValue(value);
      return true;
    }
  }
  
  // If setting not found, add it
  settingsSheet.appendRow([settingName, value]);
  return true;
}


// ============================================================
// SHIRIKA/KIKUNDI (AKIBA, HISA NA MIKOPO) - FUNCTIONS MPYA
// Sehemu hii yote ni mpya na haiathiri akaunti za "Binafsi" wala
// "Shirika/Kikundi (Mchango na Matumizi)" kabisa.
// ============================================================

// Kwa Categories za "pool" (FUND_BACKED_CATEGORIES) ambazo hazina Mfuko wake bado
// kwenye akaunti za ZAMANI (mfano "Mchango wa Mwanachama" haikuwa na Mfuko awali) -
// unda Mfuko huo kiotomatiki, bila kugusa data iliyopo (Item 1: usalama wa akaunti
// za zamani, sawa na mtindo wa _ensureNidaColumn/_ensureLoanTermMonthsColumn)
function _ensureFundExists(fundsSheet, fundName, icon, description) {
  // Item: "Lock" inazuia "race condition" - endapo maombi mawili (mfano
  // loadLoansDashboard na loadSavingsOverview) yanaita function hii KARIBU
  // wakati mmoja (kama inavyotokea mara baada ya kuingia mfumoni kwa mara ya
  // kwanza), bila "lock" hii, yote mawili yangeweza kuangalia Mfuko HAUPO
  // KABLA ya lolote kumaliza kuuandika, na hivyo kutengeneza Mfuko MARA MBILI
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (e) {
    // Endapo "lock" imeshindikana kupatikana, endelea bila hiyo (afadhali
    // hatari ndogo ya "duplicate" kuliko kuzuia kabisa uundwaji wa Mfuko)
  }
  try {
    var fundsValues = fundsSheet.getDataRange().getValues();
    if (_findFundRow(fundsValues, fundName) !== -1) return;
    var timestamp = new Date().getTime();
    var randomNum = Math.floor(Math.random() * 1000);
    var fundId = "FUND" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    fundsSheet.appendRow([fundId, fundName, icon || "fa-folder-open", 0, description || ("Mfuko wa " + fundName)]);
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function _findFundRow(fundsValues, fundName) {
  for (var i = 1; i < fundsValues.length; i++) {
    if (fundsValues[i][1] === fundName) {
      return i;
    }
  }
  return -1;
}

function _adjustFundTotal(fundsSheet, fundName, deltaAmount) {
  var values = fundsSheet.getDataRange().getValues();
  var rowIndex = _findFundRow(values, fundName);
  if (rowIndex === -1) return false;
  var currentTotal = parseFloat(values[rowIndex][3]) || 0;
  var newTotal = currentTotal + deltaAmount;
  fundsSheet.getRange(rowIndex + 1, 4).setValue(newTotal);
  return true;
}

// Salio LINALOWEZA KUTUMIKA (kwa Matumizi/Mikopo) la mfuko wa "Ada ya Uanachama".
//
// Hii inahesabiwa moja kwa moja kutoka Category (jumla ya Ada za Uanachama zilizokusanywa,
// ikitoa kiasi kilichotumika kama Matumizi au kukopeshwa kutoka mfuko huu huu) - SIYO
// kwa kusoma "Total Amount" ya Funds sheet moja kwa moja. Hii inahakikisha usahihi hata
// kwa data ya zamani iliyorekodiwa kipindi Category hii ilikuwa bado inaruhusiwa
// kugawanyika (wakati huo, fedha zilihama Hisa/Akiba na Funds sheet ya Ada ya Uanachama
// ilibaki 0, licha ya Gundua kuendelea kuonesha jumla iliyokusanywa kwa usahihi).
//
// Mifuko mingine YOTE haiathiriwi - zinaendelea kusoma "Total Amount" halisi ya Funds
// sheet moja kwa moja, kama ilivyokuwa.
// Item 2 (rekebisho la bug): Inahakiki kama Category fulani imesetiwa kugawanyika
// (Split Categories) - ikiwa NDIYO, Fund column ya miamala yake KAMWE haitakuwa na
// jina la Category hiyo yenyewe (ina majina ya Mifuko iliyopokea mgao badala yake),
// hivyo hesabu za "Kilichokusanywa"/"Halisi" LAZIMA zitumie CATEGORY badala ya Fund
// column - vinginevyo zinaonesha 0 daima. Hii ilikuwa imehardcode kwa "Ada ya
// Uanachama" pekee; sasa ni ya JUMLA kwa Category yoyote (ikiwemo za mtumiaji).
function _isCategorySplitConfigured(ss, categoryName) {
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) return false;
  var settings = getSettings(settingsSheet);
  var splitCategories = [];
  try {
    splitCategories = JSON.parse(settings["Split Categories"] || "[]");
  } catch (e) {
    splitCategories = [];
  }
  return splitCategories.indexOf(categoryName) !== -1;
}

function _getEffectiveFundBalance(ss, fundName) {
  var isSplitCategory = fundName === "Ada ya Uanachama" || _isCategorySplitConfigured(ss, fundName);
  
  if (!isSplitCategory) {
    var fundsSheet = ss.getSheetByName("Funds");
    if (!fundsSheet) return 0;
    var fundsValues = fundsSheet.getDataRange().getValues();
    var rowIndex = _findFundRow(fundsValues, fundName);
    if (rowIndex === -1) return 0;
    return parseFloat(fundsValues[rowIndex][3]) || 0;
  }
  
  var transactionsSheet = ss.getSheetByName("Transactions");
  var loansSheet = ss.getSheetByName("Loans");
  var loanPaymentsSheet = ss.getSheetByName("LoanPayments");
  
  // 1) Jumla ya Category hii iliyokusanywa (Income, Category = fundName)
  var totalCollected = 0;
  // 2) Jumla ya Matumizi yaliyotolewa kutoka mfuko huu huu ("Fund" = fundName)
  var totalSpent = 0;
  
  if (transactionsSheet) {
    var txValues = transactionsSheet.getDataRange().getValues();
    var txHeaders = txValues.shift();
    var catIdx = txHeaders.indexOf("Category");
    var typeIdx = txHeaders.indexOf("Transaction Type");
    var amountIdx = txHeaders.indexOf("Amount");
    var fundIdx = txHeaders.indexOf("Fund");
    
    for (var i = 0; i < txValues.length; i++) {
      var amt = parseFloat(txValues[i][amountIdx]) || 0;
      if (txValues[i][typeIdx] === "Income" && txValues[i][catIdx] === fundName) {
        totalCollected += amt;
      }
      if (txValues[i][typeIdx] === "Expense" && txValues[i][fundIdx] === fundName) {
        totalSpent += amt;
      }
    }
  }
  
  // 3) Mtaji unaoendelea "kuzunguka" kwenye mikopo iliyotolewa kutoka mfuko huu huu
  //    (mtaji uliobaki - baada ya kutoa marejesho yaliyokwisha lipwa)
  var outstandingLoanedFromThisFund = 0;
  if (loansSheet) {
    var loansValues = loansSheet.getDataRange().getValues();
    var loanHeaders = loansValues.shift();
    var sourceFundIdx = loanHeaders.indexOf("Source Fund");
    var loanIdColIdx = loanHeaders.indexOf("Loan ID");
    var principalIdx = loanHeaders.indexOf("Principal Amount");
    var statusIdx = loanHeaders.indexOf("Status");
    
    var principalPaidByLoan = {};
    if (loanPaymentsSheet) {
      var lpValues = loanPaymentsSheet.getDataRange().getValues();
      var lpHeaders = lpValues.shift();
      var lpLoanIdIdx = lpHeaders.indexOf("Loan ID");
      var lpPrincipalIdx = lpHeaders.indexOf("Principal Portion");
      for (var p = 0; p < lpValues.length; p++) {
        var lId = lpValues[p][lpLoanIdIdx];
        principalPaidByLoan[lId] = (principalPaidByLoan[lId] || 0) + (parseFloat(lpValues[p][lpPrincipalIdx]) || 0);
      }
    }
    
    for (var l = 0; l < loansValues.length; l++) {
      if (loansValues[l][sourceFundIdx] === fundName && loansValues[l][statusIdx] === "Active") {
        var principal = parseFloat(loansValues[l][principalIdx]) || 0;
        var paidSoFar = principalPaidByLoan[loansValues[l][loanIdColIdx]] || 0;
        outstandingLoanedFromThisFund += Math.max(0, principal - paidSoFar);
      }
    }
  }
  
  return totalCollected - totalSpent - outstandingLoanedFromThisFund;
}

// Jumla GHAFI (gross) iliyowahi kukusanywa/kuingia kwenye mfuko fulani tangu mwanzo,
// bila kutoa kilichotumika au kukopeshwa - hii ndiyo "Kilichokusanywa" kwenye kadi za
// Gundua. Haiathiri "Pool Balance"/"Halisi" (_getEffectiveFundBalance) wala uhakiki wa
// Matumizi/Mikopo kwa vyovyote - ni takwimu ya kuonesha tu, mahesabu yanafanana na
// yale yanayotumika kwenye Jedwali la mfuko (getFundDetails), ili namba ziendane.
function _getFundGrossCollected(ss, fundName) {
  var transactionsSheet = ss.getSheetByName("Transactions");
  var loanPaymentsSheet = ss.getSheetByName("LoanPayments");
  var loansSheet = ss.getSheetByName("Loans");
  
  if (fundName === "Faini") {
    var total = 0;
    if (transactionsSheet) {
      var txValues = transactionsSheet.getDataRange().getValues();
      var txHeaders = txValues.shift();
      var fineIdx = txHeaders.indexOf("Fine Amount");
      for (var f = 0; f < txValues.length; f++) {
        total += parseFloat(txValues[f][fineIdx]) || 0;
      }
    }
    return total;
  }
  
  if (fundName === "Ada ya Uanachama" || _isCategorySplitConfigured(ss, fundName)) {
    var total = 0;
    if (transactionsSheet) {
      var txValues = transactionsSheet.getDataRange().getValues();
      var txHeaders = txValues.shift();
      var catIdx = txHeaders.indexOf("Category");
      var typeIdx = txHeaders.indexOf("Transaction Type");
      var amountIdx = txHeaders.indexOf("Amount");
      for (var a = 0; a < txValues.length; a++) {
        if (txValues[a][catIdx] === fundName && txValues[a][typeIdx] === "Income") {
          total += parseFloat(txValues[a][amountIdx]) || 0;
        }
      }
    }
    return total;
  }
  
  var interestFundNameForCollected = "Riba ya Mkopo";
  var settingsSheetForCollected = ss.getSheetByName("Settings");
  if (settingsSheetForCollected) {
    var settingsForCollected = getSettings(settingsSheetForCollected);
    interestFundNameForCollected = settingsForCollected["Interest Fund Name"] || "Riba ya Mkopo";
  }
  
  if (fundName === interestFundNameForCollected) {
    var total = 0;
    if (loanPaymentsSheet) {
      var lpValues = loanPaymentsSheet.getDataRange().getValues();
      var lpHeaders = lpValues.shift();
      var interestIdx = lpHeaders.indexOf("Interest Portion");
      var lpAmountIdx = lpHeaders.indexOf("Amount");
      var lpPrincipalIdx = lpHeaders.indexOf("Principal Portion");
      for (var lp = 0; lp < lpValues.length; lp++) {
        var lpInterest = parseFloat(lpValues[lp][interestIdx]) || 0;
        // Ongezeko la Kutokulipa kwa Wakati pia linaingia "Riba ya Mkopo" (Item 1) - hii
        // ni sehemu isiyo Mtaji wala Riba ndani ya malipo, hivyo (Amount - Principal - Interest)
        var lpAmount = parseFloat(lpValues[lp][lpAmountIdx]) || 0;
        var lpPrincipal = parseFloat(lpValues[lp][lpPrincipalIdx]) || 0;
        var lpPenalty = Math.max(0, lpAmount - lpPrincipal - lpInterest);
        total += lpInterest + lpPenalty;
      }
    }
    return total;
  }
  
  // Mifuko ya kawaida (Akiba, Hisa, na Categories za ziada alizoongeza mtumiaji):
  // jumlisha sehemu (portion) iliyoingia kwenye mfuko huu kutoka kila muamala WA KWELI
  // wa Mapato (moja kwa moja au kwa mgawanyo). Miamala ya "Malipo ya Mkopo" (inayoundwa
  // kiotomatiki na recordLoanRepayment) HAIHESABIWI hapa kabisa - siyo mchango mpya,
  // ni mtaji unaorejea tu, na haipaswi kuathiri "Jumla ya Fedha Yote" wala kuonekana
  // kwenye Jedwali la mfuko (angalia getFundDetails - lina ulinzi huo huo).
  var total = 0;
  if (transactionsSheet) {
    var txValues = transactionsSheet.getDataRange().getValues();
    var txHeaders = txValues.shift();
    var fundIdx = txHeaders.indexOf("Fund");
    var amountIdx2 = txHeaders.indexOf("Amount");
    var typeIdx2 = txHeaders.indexOf("Transaction Type");
    var catIdx2 = txHeaders.indexOf("Category");
    var escapedFundName = fundName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var portionPattern = new RegExp(escapedFundName + ':([0-9.]+)(%?)');
    
    for (var t = 0; t < txValues.length; t++) {
      if (txValues[t][typeIdx2] !== "Income") continue;
      if (txValues[t][catIdx2] === "Malipo ya Mkopo") continue;
      var fundCell = String(txValues[t][fundIdx] || "");
      if (fundCell.indexOf(fundName) === -1) continue;
      
      var originalAmount = parseFloat(txValues[t][amountIdx2]) || 0;
      var portionAmount = originalAmount;
      
      var portionMatch = fundCell.match(portionPattern);
      if (portionMatch) {
        var portionValue = parseFloat(portionMatch[1]) || 0;
        var isPercent = portionMatch[2] === '%';
        portionAmount = isPercent ? (originalAmount * (portionValue / 100)) : portionValue;
      }
      
      total += portionAmount;
    }
  }
  
  return total;
}

// Jumla ya Matumizi na Mikopo (inayozunguka/outstanding) iliyotolewa kutoka mfuko fulani -
// inatumika kuonesha muhtasari (Jumla/Zilizotumika/Zilizokopeshwa/Halisi) juu ya Jedwali
// la kila mfuko kwenye Gundua. Haiathiri "Total Amount" wala uhakiki wa Matumizi/Mikopo.
// Hesabu Ongezeko la Kutokulipa kwa Wakati kwa mkopo mmoja - kwa usahihi na kudumu,
// "totalPenaltyAccrued" inatumia "Total To Pay" YA AWALI (isiyobadilika), siyo Salio
// linalopungua, ili isiwe na mkanganyiko wakati malipo yanapofanywa taratibu.
// "penaltyPaidSoFar" inatokana na LoanPayments (amount - principalPortion - interestPortion
// ya kila malipo) - hakuna column mpya inayohitajika, salama kwa data ya zamani pia.
function _calculateLoanPenalty(loan, penaltyPercent, loanPaymentsValues, loanPaymentsHeaders) {
  var result = {
    monthsOverdue: 0,
    secondsOverdue: 0,
    totalPenaltyAccrued: 0,
    penaltyPaidSoFar: 0,
    outstandingPenalty: 0
  };
  
  // MUHIMU (Item 2 - rekebisho la bug): "penaltyPaidSoFar" ni KUMBUKUMBU YA
  // KIHISTORIA kutoka LoanPayments (Ongezeko lililokwisha kulipwa) - HII LAZIMA
  // IHESABIWE KILA WAKATI, hata kwa mikopo "Imekamilika" (siyo "Active" pekee),
  // kwa sababu ndiyo namna pekee ya kujua Ongezeko kiasi gani kilitozwa na kulipwa
  // BAADA ya deni kufungwa. Awali hesabu hii ilikuwa ikirukwa kabisa endapo mkopo
  // si "Active", hivyo Column ya Ongezeko ilionekana tupu kwa mikopo iliyokamilika
  // ingawa Ongezeko lilikuwa limelipwa - sasa imerekebishwa.
  var penaltyPaidSoFar = 0;
  if (loanPaymentsValues && loanPaymentsHeaders) {
    var loanIdIdx = loanPaymentsHeaders.indexOf("Loan ID");
    var amountIdx = loanPaymentsHeaders.indexOf("Amount");
    var principalIdx = loanPaymentsHeaders.indexOf("Principal Portion");
    var interestIdx = loanPaymentsHeaders.indexOf("Interest Portion");
    for (var p = 0; p < loanPaymentsValues.length; p++) {
      if (loanPaymentsValues[p][loanIdIdx] === loan["Loan ID"]) {
        var pAmount = parseFloat(loanPaymentsValues[p][amountIdx]) || 0;
        var pPrincipal = parseFloat(loanPaymentsValues[p][principalIdx]) || 0;
        var pInterest = parseFloat(loanPaymentsValues[p][interestIdx]) || 0;
        penaltyPaidSoFar += Math.max(0, pAmount - pPrincipal - pInterest);
      }
    }
  }
  result.penaltyPaidSoFar = penaltyPaidSoFar;
  
  // Kuanzia hapa chini ni hesabu ya Ongezeko LINALOENDELEA (outstanding/live) - hii
  // inatumika TU kwa mikopo "Active" (mikopo "Imekamilika" haina deni linalobaki
  // kwa ufafanuzi, hivyo outstandingPenalty inabaki 0 - sahihi)
  if (loan["Status"] !== "Active" || !loan["Due Date"] || penaltyPercent <= 0) {
    return result;
  }
  
  var dueDate = new Date(loan["Due Date"]);
  var today = new Date();
  if (isNaN(dueDate.getTime()) || today <= dueDate) {
    return result;
  }
  
  // Item 1: Ongezeko sasa linahesabiwa KIENDELEVU (continuous, kwa sekunde) badala ya
  // "hatua za mwezi mzima" - hii inahakikisha kiasi kinachoonekana "live" kwenye
  // Jedwali kinalingana KABISA na kiasi halisi kitakachotozwa endapo malipo
  // yatafanyika wakati huo huo (hakuna tofauti kati ya "kinachoonekana" na
  // "kinacholipwa"). Mwezi mmoja = siku 30 kamili (siku 30 x saa 24 x dakika 60 x
  // sekunde 60 = sekunde 2,592,000).
  var secondsOverdue = (today.getTime() - dueDate.getTime()) / 1000;
  var secondsPerMonth = 30 * 24 * 60 * 60;
  var monthsOverdueContinuous = secondsOverdue / secondsPerMonth;
  var totalToPayOriginal = parseFloat(loan["Total To Pay"]) || 0;
  var totalPenaltyAccrued = totalToPayOriginal * (penaltyPercent / 100) * monthsOverdueContinuous;
  
  result.monthsOverdue = Math.ceil(monthsOverdueContinuous); // kwa maonyesho ya "miezi mizima"
  result.secondsOverdue = secondsOverdue;
  result.totalPenaltyAccrued = totalPenaltyAccrued;
  result.outstandingPenalty = Math.max(0, totalPenaltyAccrued - penaltyPaidSoFar);
  return result;
}

// Kiasi ambacho MWANACHAMA MMOJA MAALUMU amechangia kwenye MFUKO MMOJA MAALUMU - Item 3:
// inaonekana kwenye fomu ya "Toa Mkopo" baada ya kuchagua Mfuko wa kukopesha, ili Afisa
// aone alichokwisha kuchangia mwanachama huyo kwenye mfuko huo kabla ya kumkopesha.
// Inatumia mantiki ile ile ya "portion parsing" kama _getFundGrossCollected, ili iwe
// sahihi hata kwa michango iliyogawanywa (Allocation Groups/Split Categories).
function getMemberFundContribution(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var fundName = data.fundName;
  
  if (!memberId || !fundName) {
    return {status: "error", message: "Mwanachama na Mfuko ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  if (!transactionsSheet) {
    return {status: "error", message: "Transactions sheet haikupatikana"};
  }
  
  var total = 0;
  var txValues = transactionsSheet.getDataRange().getValues();
  var txHeaders = txValues.shift();
  var memberIdIdx = txHeaders.indexOf("Member ID");
  var typeIdx = txHeaders.indexOf("Transaction Type");
  var catIdx = txHeaders.indexOf("Category");
  var fundIdx = txHeaders.indexOf("Fund");
  var amountIdx = txHeaders.indexOf("Amount");
  
  // MUHIMU (rekebisho la uhakika): "Ada ya Uanachama" NA Category YOYOTE iliyosetiwa
  // kugawanyika (Split Categories, kupitia Allocation Groups - angalia addTransaction)
  // - Fund column HAIWEZI KUWA na jina la Category hiyo tena kabisa mara ikigawanyika
  // (ina majina ya Mifuko iliyopokea mgao, mfano "Hisa:50%, Akiba:50%"). Ndiyo maana
  // sehemu NYINGINE za mfumo (Gundua - angalia _getEffectiveFundBalance na
  // _getFundGrossCollected) ZOTE zinatambua mchango wa Category kama hii kwa
  // kuangalia CATEGORY, siyo Fund column. Hapa tunaoanisha na mantiki hiyo hiyo.
  if (fundName === "Ada ya Uanachama" || _isCategorySplitConfigured(ss, fundName)) {
    for (var m = 0; m < txValues.length; m++) {
      if (txValues[m][memberIdIdx] !== memberId) continue;
      if (txValues[m][typeIdx] !== "Income") continue;
      if (txValues[m][catIdx] !== fundName) continue;
      total += parseFloat(txValues[m][amountIdx]) || 0;
    }
    return {status: "success", contribution: total, fundName: fundName};
  }
  
  // Mifuko mingine yote (Akiba, Hisa, Faini, Riba ya Mkopo n.k) HAZIGAWANYIKI
  // kamwe - Fund column yake ni ya kuaminika kila wakati, hivyo "portion parsing"
  // ya kawaida (chini) inaendelea kutumika kwa hizo.
  var escapedFundName = fundName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  var portionPattern = new RegExp(escapedFundName + ':([0-9.]+)(%?)');
  
  for (var t = 0; t < txValues.length; t++) {
    if (txValues[t][memberIdIdx] !== memberId) continue;
    if (txValues[t][typeIdx] !== "Income") continue;
    
    var fundCell = String(txValues[t][fundIdx] || "");
    if (fundCell.indexOf(fundName) === -1) continue;
    
    var originalAmount = parseFloat(txValues[t][amountIdx]) || 0;
    var portionAmount = originalAmount;
    
    var portionMatch = fundCell.match(portionPattern);
    if (portionMatch) {
      var portionValue = parseFloat(portionMatch[1]) || 0;
      var isPercent = portionMatch[2] === '%';
      portionAmount = isPercent ? (originalAmount * (portionValue / 100)) : portionValue;
    }
    
    total += portionAmount;
  }
  
  return {status: "success", contribution: total, fundName: fundName};
}

function _getFundSpentAndLoaned(ss, fundName) {
  var transactionsSheet = ss.getSheetByName("Transactions");
  var loansSheet = ss.getSheetByName("Loans");
  var loanPaymentsSheet = ss.getSheetByName("LoanPayments");
  
  var totalSpent = 0;
  if (transactionsSheet) {
    var txValues = transactionsSheet.getDataRange().getValues();
    var txHeaders = txValues.shift();
    var typeIdx = txHeaders.indexOf("Transaction Type");
    var fundIdx = txHeaders.indexOf("Fund");
    var amountIdx = txHeaders.indexOf("Amount");
    for (var i = 0; i < txValues.length; i++) {
      if (txValues[i][typeIdx] === "Expense" && txValues[i][fundIdx] === fundName) {
        totalSpent += parseFloat(txValues[i][amountIdx]) || 0;
      }
    }
  }
  
  var totalLoaned = 0;
  if (loansSheet) {
    var loanValues = loansSheet.getDataRange().getValues();
    var loanHeaders = loanValues.shift();
    var sourceFundIdx = loanHeaders.indexOf("Source Fund");
    var statusIdx = loanHeaders.indexOf("Status");
    var principalIdx = loanHeaders.indexOf("Principal Amount");
    var loanIdColIdx = loanHeaders.indexOf("Loan ID");
    
    var principalPaidByLoan = {};
    if (loanPaymentsSheet) {
      var lpValues = loanPaymentsSheet.getDataRange().getValues();
      var lpHeaders = lpValues.shift();
      var lpLoanIdIdx = lpHeaders.indexOf("Loan ID");
      var lpPrincipalIdx = lpHeaders.indexOf("Principal Portion");
      for (var p = 0; p < lpValues.length; p++) {
        var lId = lpValues[p][lpLoanIdIdx];
        principalPaidByLoan[lId] = (principalPaidByLoan[lId] || 0) + (parseFloat(lpValues[p][lpPrincipalIdx]) || 0);
      }
    }
    
    for (var l = 0; l < loanValues.length; l++) {
      if (loanValues[l][sourceFundIdx] === fundName && loanValues[l][statusIdx] === "Active") {
        var principal = parseFloat(loanValues[l][principalIdx]) || 0;
        var paid = principalPaidByLoan[loanValues[l][loanIdColIdx]] || 0;
        totalLoaned += Math.max(0, principal - paid);
      }
    }
  }
  
  return {spent: totalSpent, loaned: totalLoaned};
}

function getFundsSummary(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var fundsSheet = ss.getSheetByName("Funds");
  var loansSheet = ss.getSheetByName("Loans");
  var membersSheet = ss.getSheetByName("Members");
  var loanPaymentsSheet = ss.getSheetByName("LoanPayments");
  
  if (!fundsSheet) {
    return {status: "error", message: "Funds sheet not found"};
  }
  
  // Item 1: "Mchango wa Mwanachama" haikuwa na Mfuko wake kwa akaunti za ZAMANI -
  // iunde kiotomatiki (isipokuwa mtumiaji ameshaiondoa Category hii kwa makusudi)
  var settingsSheetForMcm = ss.getSheetByName("Settings");
  if (settingsSheetForMcm) {
    var settingsForMcm = getSettings(settingsSheetForMcm);
    var removedForMcm = [];
    try {
      removedForMcm = JSON.parse(settingsForMcm["Removed Builtin Categories"] || "[]");
    } catch (e) {
      removedForMcm = [];
    }
    if (removedForMcm.indexOf("Mchango wa Mwanachama") === -1) {
      _ensureFundExists(fundsSheet, "Mchango wa Mwanachama", "fa-hand-holding-heart", "Michango ya wanachama");
    }
  }
  
  var fundsValues = fundsSheet.getDataRange().getValues();
  var fundHeaders = fundsValues.shift();
  
  // Item 1 (self-healing): ondoa "duplicate" za Mfuko (jina lile lile
  // limeonekana zaidi ya mara moja - hitilafu ya "race condition" ya zamani
  // kabla ya "lock" kuwekwa). Chukua ya KWANZA, jumlisha thamani za zote
  // zinazofanana ndani yake, kisha futa safu za ziada kabisa kutoka "sheet"
  var seenFundNames = {};
  var rowsToDelete = [];
  var nameColIdx = fundHeaders.indexOf("Fund Name");
  var amountColIdx = fundHeaders.indexOf("Total Amount");
  if (nameColIdx !== -1) {
    for (var d = 0; d < fundsValues.length; d++) {
      var fName = fundsValues[d][nameColIdx];
      if (seenFundNames.hasOwnProperty(fName)) {
        var firstRowIdx = seenFundNames[fName];
        var extraAmount = parseFloat(fundsValues[d][amountColIdx]) || 0;
        if (extraAmount > 0 && amountColIdx !== -1) {
          fundsValues[firstRowIdx][amountColIdx] = (parseFloat(fundsValues[firstRowIdx][amountColIdx]) || 0) + extraAmount;
        }
        rowsToDelete.push(d + 2); // +2: safu ya "header" + nafasi ya 1-indexed
      } else {
        seenFundNames[fName] = d;
      }
    }
    if (rowsToDelete.length > 0) {
      try {
        // Andika thamani zilizojumlishwa kwenye safu ya KWANZA kabla ya kufuta
        if (amountColIdx !== -1) {
          for (var fn in seenFundNames) {
            var firstIdx = seenFundNames[fn];
            fundsSheet.getRange(firstIdx + 2, amountColIdx + 1).setValue(fundsValues[firstIdx][amountColIdx]);
          }
        }
        // Futa safu za ziada kuanzia chini kwenda juu (ili "row numbers"
        // zisizovurugike wakati wa kufuta kwa mfululizo)
        rowsToDelete.sort(function(a, b) { return b - a; });
        rowsToDelete.forEach(function(rowNum) { fundsSheet.deleteRow(rowNum); });
        // Soma upya "sheet" baada ya kusafisha
        fundsValues = fundsSheet.getDataRange().getValues();
        fundHeaders = fundsValues.shift();
      } catch (e) {
        // Endapo kusafisha kumeshindwa, endelea na data zilizopo (bila kusimamisha)
      }
    }
  }
  
  var funds = [];
  var fundTotalsByName = {};
  var totalCollected = 0;
  
  for (var i = 0; i < fundsValues.length; i++) {
    var fund = {};
    for (var j = 0; j < fundHeaders.length; j++) {
      fund[fundHeaders[j]] = fundsValues[i][j];
    }
    fund["Total Amount"] = parseFloat(fund["Total Amount"]) || 0;
    funds.push(fund);
    fundTotalsByName[fund["Fund Name"]] = fund["Total Amount"];
    totalCollected += fund["Total Amount"];
  }
  
  var totalMembers = 0;
  if (membersSheet) {
    totalMembers = Math.max(0, membersSheet.getDataRange().getValues().length - 1);
  }
  
  // "Pool Balance" = salio LINALOWEZA KUTUMIKA la kila mfuko kwa ajili ya Matumizi/Mikopo.
  // Kwa mifuko ya kawaida, hii ni sawa na "Total Amount" (Funds sheet). Kwa "Ada ya
  // Uanachama" hasa, inahesabiwa moja kwa moja kutoka Category (jumla iliyokusanywa
  // ikitoa iliyotumika/kukopeshwa) - hii inahakikisha thamani inayoonekana Gundua na
  // thamani inayotumika kuhakiki Matumizi/Mikopo VINAENDANA KILA WAKATI, hata kwenye
  // data ya zamani iliyorekodiwa wakati Category hii ilikuwa bado inaruhusiwa kugawanyika.
  //
  // Kadi ya Gundua ya "Ada ya Uanachama" (Total Amount) pia inaonesha thamani hii hii
  // (jumla iliyokusanywa ikitoa iliyotumika) - siyo salio la ndani la Funds sheet pekee,
  // kwa sababu Category hii inaweza kugawanyika (fedha zake za KWELI zikihamia mifuko
  // mingine), lakini "kilichokusanywa na kilichobaki" bado ni takwimu inayotakiwa kuonekana.
  var adaYaUanachamaEffectiveBalance = 0;
  funds.forEach(function(f) {
    var effectiveBalance = _getEffectiveFundBalance(ss, f["Fund Name"]);
    f["Pool Balance"] = effectiveBalance;
    // "Collected Amount" = Kilichokusanywa (jumla ghafi) - kwa ajili ya kuonesha kwenye
    // kadi ya Gundua pamoja na "Halisi" (Pool Balance). Haiathiri "Total Amount" wala
    // uhakiki wa Matumizi/Mikopo kwa vyovyote.
    f["Collected Amount"] = _getFundGrossCollected(ss, f["Fund Name"]);
    if (f["Fund Name"] === "Ada ya Uanachama") {
      f["Total Amount"] = effectiveBalance;
      adaYaUanachamaEffectiveBalance = effectiveBalance;
      fundTotalsByName["Ada ya Uanachama"] = effectiveBalance;
    }
  });
  
  // Hesabu upya "totalCollected" baada ya marekebisho ya Ada ya Uanachama, ili takwimu za
  // juu (Jumla ya Fedha Zote) ziendane na jumla ya kadi za mifuko zinazoonekana Gundua
  totalCollected = 0;
  funds.forEach(function(f) {
    totalCollected += f["Total Amount"];
  });
  
  var totalLoanedOut = 0;
  var expectedInterestOnActiveLoans = 0;
  
  if (loansSheet) {
    var loansValues = loansSheet.getDataRange().getValues();
    var loanHeaders = loansValues.shift();
    
    var interestPaidByLoan = {};
    var principalPaidByLoan = {};
    if (loanPaymentsSheet) {
      var paymentsValues = loanPaymentsSheet.getDataRange().getValues();
      var paymentHeaders = paymentsValues.shift();
      var loanIdIdx = paymentHeaders.indexOf("Loan ID");
      var interestPortionIdx = paymentHeaders.indexOf("Interest Portion");
      var principalPortionIdx = paymentHeaders.indexOf("Principal Portion");
      for (var p = 0; p < paymentsValues.length; p++) {
        var lId = paymentsValues[p][loanIdIdx];
        var interestPortion = parseFloat(paymentsValues[p][interestPortionIdx]) || 0;
        var principalPortion = parseFloat(paymentsValues[p][principalPortionIdx]) || 0;
        interestPaidByLoan[lId] = (interestPaidByLoan[lId] || 0) + interestPortion;
        principalPaidByLoan[lId] = (principalPaidByLoan[lId] || 0) + principalPortion;
      }
    }
    
    for (var k = 0; k < loansValues.length; k++) {
      var loan = {};
      for (var m = 0; m < loanHeaders.length; m++) {
        loan[loanHeaders[m]] = loansValues[k][m];
      }
      if (String(loan.Status || "").trim() === 'Active') {
        // Tumia mtaji ULIOBAKI (siyo mtaji wa awali), ili mtaji uliokwisha rejeshwa
        // (na kuongezwa kwenye mfuko) usihesabike mara mbili
        var principalAmount = parseFloat(loan["Principal Amount"]) || 0;
        var principalPaidSoFar = principalPaidByLoan[loan["Loan ID"]] || 0;
        var outstandingPrincipal = Math.max(0, principalAmount - principalPaidSoFar);
        totalLoanedOut += outstandingPrincipal;
        
        var interestAmount = parseFloat(loan["Interest Amount"]) || 0;
        var interestPaidSoFar = interestPaidByLoan[loan["Loan ID"]] || 0;
        var remainingInterest = interestAmount - interestPaidSoFar;
        if (remainingInterest > 0) {
          expectedInterestOnActiveLoans += remainingInterest;
        }
      }
    }
  }
  
  // Item 1/2/3: mtumiaji anaweza kuficha baadhi ya Mifuko (kadi) kwenye Gundua - hii
  // HAIATHIRI "summary" (jumla za takwimu) hapo chini, ambazo daima zinaonesha
  // ukweli halisi wa data bila kujali mwonekano wa kadi.
  //
  // MUHIMU (rekebisho la bug - Item 1): Mifuko ya Categories za MFUMO (Akiba/Hisa/
  // Faini/n.k) inatumia "Fund Discover Visibility"; lakini Mifuko ya Categories za
  // MTUMIAJI (custom) inatumia "showOnDiscover" ndani ya "Custom Income Categories"
  // - mahali PATOFAUTI kabisa. Awali hapa palikuwa pakiangalia "Fund Discover
  // Visibility" PEKEE, hivyo kuficha Mfuko wa Category ya mtumiaji hakukuwa na
  // athari yoyote (kadi ilikuwa ikiendelea kuonekana). Sasa tunaangalia SEHEMU
  // ZOTE MBILI ipasavyo.
  var fundVisibilitySettings = {};
  var customIncomeVisibility = {};
  try {
    var settingsSheetForVisibility = ss.getSheetByName("Settings");
    if (settingsSheetForVisibility) {
      var settingsForVisibility = getSettings(settingsSheetForVisibility);
      fundVisibilitySettings = JSON.parse(settingsForVisibility["Fund Discover Visibility"] || "{}");
      var customIncomeListForVisibility = _parseCategoryList(settingsForVisibility["Custom Income Categories"]);
      customIncomeListForVisibility.forEach(function(c) {
        customIncomeVisibility[c.name] = c.showOnDiscover;
      });
    }
  } catch (e) {
    fundVisibilitySettings = {};
    customIncomeVisibility = {};
  }
  var visibleFunds = funds.filter(function(f) {
    var fundName = f["Fund Name"];
    if (customIncomeVisibility.hasOwnProperty(fundName)) {
      return customIncomeVisibility[fundName] !== false;
    }
    return fundVisibilitySettings[fundName] !== false;
  });
  
  var interestFundNameForSummary = "Riba ya Mkopo";
  if (typeof settingsForVisibility !== "undefined" && settingsForVisibility) {
    interestFundNameForSummary = settingsForVisibility["Interest Fund Name"] || "Riba ya Mkopo";
  }
  
  // Item 3: Category (Mifuko) zinazogawanyika (Split Categories) - HAZITAKIWI
  // kamwe kuonekana kwenye "dropdown" ya kutoa mikopo, kwa kuwa hazina fedha
  // zilizokusanywa moja kwa moja (zinagawanywa/kuelekezwa kwenye Mifuko mengine)
  var splitCategoriesForSummary = [];
  try {
    if (typeof settingsForVisibility !== "undefined" && settingsForVisibility) {
      splitCategoriesForSummary = JSON.parse(settingsForVisibility["Split Categories"] || "[]");
    }
  } catch (e) {
    splitCategoriesForSummary = [];
  }
  
  return {
    status: "success",
    funds: visibleFunds,
    splitCategories: splitCategoriesForSummary,
    summary: {
      totalMembers: totalMembers,
      totalSavings: fundTotalsByName["Akiba"] || 0,
      totalShares: fundTotalsByName["Hisa"] || 0,
      finesCollected: fundTotalsByName["Faini"] || 0,
      membershipFeesCollected: fundTotalsByName["Ada ya Uanachama"] || 0,
      interestCollected: fundTotalsByName[interestFundNameForSummary] || 0,
      totalLoanedOut: totalLoanedOut,
      expectedInterestOnActiveLoans: expectedInterestOnActiveLoans,
      totalCollectedExcludingLoans: totalCollected,
      totalWithActiveLoans: totalCollected + totalLoanedOut
    }
  };
}

function getFundDetails(data) {
  var dbId = data.dbId;
  var fundName = data.fundName;
  
  var ss = SpreadsheetApp.openById(dbId);
  var fundsSheet = ss.getSheetByName("Funds");
  var transactionsSheet = ss.getSheetByName("Transactions");
  
  if (!fundsSheet) {
    return {status: "error", message: "Funds sheet not found"};
  }
  
  var fundsValues = fundsSheet.getDataRange().getValues();
  var fundHeaders = fundsValues.shift();
  var fund = null;
  
  for (var i = 0; i < fundsValues.length; i++) {
    if (fundsValues[i][1] === fundName) {
      fund = {};
      for (var j = 0; j < fundHeaders.length; j++) {
        fund[fundHeaders[j]] = fundsValues[i][j];
      }
      break;
    }
  }
  
  if (!fund) {
    return {status: "error", message: "Fund haikupatikana"};
  }
  
  // Muhtasari wa mfuko (Jumla/Zilizotumika/Zilizokopeshwa/Halisi) - unaonekana juu ya
  // Jedwali kwenye Gundua, kwa kila aina ya mfuko
  var spentAndLoaned = _getFundSpentAndLoaned(ss, fundName);
  var fundSummary = {
    totalCollected: _getFundGrossCollected(ss, fundName),
    totalSpent: spentAndLoaned.spent,
    totalLoaned: spentAndLoaned.loaned,
    netBalance: _getEffectiveFundBalance(ss, fundName)
  };
  
  // Taarifa kamili za Matumizi yaliyotolewa kutoka mfuko huu (kwa "Zilizotumika" - clickable)
  var expenseDetails = [];
  if (transactionsSheet) {
    var expTxValues = transactionsSheet.getDataRange().getValues();
    var expTxHeaders = expTxValues.shift();
    var expTypeIdx = expTxHeaders.indexOf("Transaction Type");
    var expFundIdx = expTxHeaders.indexOf("Fund");
    var expAmountIdx = expTxHeaders.indexOf("Amount");
    var expNameIdx = expTxHeaders.indexOf("Member Name");
    var expDescIdx = expTxHeaders.indexOf("Description");
    var expCatIdx = expTxHeaders.indexOf("Category");
    var expDateIdx = expTxHeaders.indexOf("Date");
    var expStatusIdx = expTxHeaders.indexOf("Status");
    for (var e = 0; e < expTxValues.length; e++) {
      if (expTxValues[e][expTypeIdx] === "Expense" && expTxValues[e][expFundIdx] === fundName) {
        expenseDetails.push({
          "Member Name": _decryptPII(expTxValues[e][expNameIdx]) || expTxValues[e][expDescIdx] || "Hakuna jina",
          "Category": expTxValues[e][expCatIdx] || "",
          "Amount": parseFloat(expTxValues[e][expAmountIdx]) || 0,
          "Date": expTxValues[e][expDateIdx],
          "Status": expTxValues[e][expStatusIdx] || "Completed"
        });
      }
    }
  }
  expenseDetails.sort(function(a, b) { return new Date(b.Date) - new Date(a.Date); });
  
  // Taarifa kamili za Mikopo iliyotolewa kutoka mfuko huu (kwa "Zilizokopeshwa" - clickable)
  var loanDetails = [];
  var loansSheetForFund = ss.getSheetByName("Loans");
  if (loansSheetForFund) {
    var loanDetailValues = loansSheetForFund.getDataRange().getValues();
    var loanDetailHeaders = loanDetailValues.shift();
    var ldSourceFundIdx = loanDetailHeaders.indexOf("Source Fund");
    for (var ld = 0; ld < loanDetailValues.length; ld++) {
      if (loanDetailValues[ld][ldSourceFundIdx] === fundName) {
        var loanDetailObj = {};
        for (var ldh = 0; ldh < loanDetailHeaders.length; ldh++) {
          loanDetailObj[loanDetailHeaders[ldh]] = loanDetailValues[ld][ldh];
        }
        loanDetails.push(loanDetailObj);
      }
    }
  }
  loanDetails.sort(function(a, b) { return new Date(b["Disbursed Date"]) - new Date(a["Disbursed Date"]); });
  
  // ============ Faini: Wanachama waliolipa faini na kiasi ============
  // (Faini ni "add-on" kwenye Muamala wa Mapato - haihifadhiwi kwenye column ya "Fund",
  // bali kwenye column yake yenyewe ya "Fine Amount", hivyo lazima itafutwe huko)
  if (fundName === "Faini") {
    var fineRows = [];
    var fineTotal = 0;
    
    // Aina za Faini zilizosetiwa (kwa ajili ya kutambua "Aina ya Faini" ya kila mstari)
    var fineTypesForLookup = [];
    var settingsSheetForFine = ss.getSheetByName("Settings");
    if (settingsSheetForFine) {
      var settingsForFine = getSettings(settingsSheetForFine);
      try {
        fineTypesForLookup = JSON.parse(settingsForFine["Fine Types"] || "[]");
      } catch (e) {
        fineTypesForLookup = [];
      }
    }
    var fineTypeNames = fineTypesForLookup.map(function(ft) { return ft.name; });
    
    if (transactionsSheet) {
      var txValues = transactionsSheet.getDataRange().getValues();
      var txHeaders = txValues.shift();
      var fineIdx = txHeaders.indexOf("Fine Amount");
      var nameIdx = txHeaders.indexOf("Member Name");
      var descIdx = txHeaders.indexOf("Description");
      var dateIdx = txHeaders.indexOf("Date");
      var catIdxForFine = txHeaders.indexOf("Category");
      var fundIdxForFine = txHeaders.indexOf("Fund");
      for (var f = 0; f < txValues.length; f++) {
        var fineAmt = parseFloat(txValues[f][fineIdx]) || 0;
        if (fineAmt > 0) {
          // Aina ya Faini: (1) Category YENYEWE ni aina ya faini (muamala wa moja kwa moja),
          // (2) imeandikwa kwenye "Fund" label kama nyongeza (mfano "Faini:5000|Aina"),
          // (3) isipopatikana, lebo ya jumla
          var rowCategory = txValues[f][catIdxForFine];
          var fineTypeLabel;
          if (fineTypeNames.indexOf(rowCategory) !== -1) {
            fineTypeLabel = rowCategory;
          } else {
            var fundCellForFine = String(txValues[f][fundIdxForFine] || "");
            var fineTypeMatch = fundCellForFine.match(/Faini:[0-9.]+\|([^,]+)/);
            fineTypeLabel = fineTypeMatch ? fineTypeMatch[1] : "Faini (Haijabainishwa)";
          }
          
          fineRows.push({
            "Member Name": _decryptPII(txValues[f][nameIdx]) || txValues[f][descIdx] || "Hakuna jina",
            "Fine Type": fineTypeLabel,
            "Amount": fineAmt,
            "Date": txValues[f][dateIdx]
          });
          fineTotal += fineAmt;
        }
      }
    }
    fund["Total Amount"] = fineTotal;
    // Newest - Oldest
    fineRows.sort(function(a, b) { return new Date(b.Date) - new Date(a.Date); });
    return {status: "success", fund: fund, viewType: "fine", transactions: fineRows, summary: fundSummary, expenseDetails: expenseDetails, loanDetails: loanDetails};
  }
  
  // ============ Category zilizosetiwa kugawanyika (mfano Ada ya Uanachama, au
  // Category yoyote ya mtumiaji iliyowekwa "Split Categories") - wanachama
  // waliolipa, kwa jumla ya KWELI ============
  // (Query kwa "Category", siyo "Fund", ili jumla ionekane hata kama Category hii
  // imesetiwa kugawanyika kwenda mifuko mingine kwenye Mipangilio)
  if (fundName === "Ada ya Uanachama" || _isCategorySplitConfigured(ss, fundName)) {
    var feeRows = [];
    var feeTotal = 0;
    if (transactionsSheet) {
      var txValues = transactionsSheet.getDataRange().getValues();
      var txHeaders = txValues.shift();
      var catIdx = txHeaders.indexOf("Category");
      var typeIdx = txHeaders.indexOf("Transaction Type");
      var amountIdx = txHeaders.indexOf("Amount");
      var nameIdx = txHeaders.indexOf("Member Name");
      var descIdx = txHeaders.indexOf("Description");
      var dateIdx = txHeaders.indexOf("Date");
      for (var a = 0; a < txValues.length; a++) {
        if (txValues[a][catIdx] === fundName && txValues[a][typeIdx] === "Income") {
          var feeAmt = parseFloat(txValues[a][amountIdx]) || 0;
          feeRows.push({
            "Member Name": _decryptPII(txValues[a][nameIdx]) || txValues[a][descIdx] || "Hakuna jina",
            "Amount": feeAmt,
            "Date": txValues[a][dateIdx]
          });
          feeTotal += feeAmt;
        }
      }
    }
    fund["Total Amount"] = feeTotal;
    // Newest - Oldest
    feeRows.sort(function(a, b) { return new Date(b.Date) - new Date(a.Date); });
    return {status: "success", fund: fund, viewType: "category", transactions: feeRows, summary: fundSummary, expenseDetails: expenseDetails, loanDetails: loanDetails};
  }
  
  // ============ Riba ya Mkopo (au jina lolote alilobadilisha mtumiaji): Kiasi
  // Kilichokopeshwa + Riba (kutoka LoanPayments) ============
  var interestFundNameForDetails = "Riba ya Mkopo";
  var settingsSheetForInterestName = ss.getSheetByName("Settings");
  if (settingsSheetForInterestName) {
    var settingsForInterestName = getSettings(settingsSheetForInterestName);
    interestFundNameForDetails = settingsForInterestName["Interest Fund Name"] || "Riba ya Mkopo";
  }
  if (fundName === interestFundNameForDetails) {
    var interestRows = [];
    var loanPaymentsSheet = ss.getSheetByName("LoanPayments");
    var loansSheet = ss.getSheetByName("Loans");
    
    var loanPrincipalMap = {};
    if (loansSheet) {
      var loanValues = loansSheet.getDataRange().getValues();
      var loanHeaders = loanValues.shift();
      var lLoanIdIdx = loanHeaders.indexOf("Loan ID");
      var lPrincipalIdx = loanHeaders.indexOf("Principal Amount");
      for (var l = 0; l < loanValues.length; l++) {
        loanPrincipalMap[loanValues[l][lLoanIdIdx]] = parseFloat(loanValues[l][lPrincipalIdx]) || 0;
      }
    }
    
    if (loanPaymentsSheet) {
      var lpValues = loanPaymentsSheet.getDataRange().getValues();
      var lpHeaders = lpValues.shift();
      var memberNameIdx = lpHeaders.indexOf("Member Name");
      var loanIdIdx = lpHeaders.indexOf("Loan ID");
      var interestIdx = lpHeaders.indexOf("Interest Portion");
      var lpAmountIdx2 = lpHeaders.indexOf("Amount");
      var lpPrincipalIdx2 = lpHeaders.indexOf("Principal Portion");
      var dateIdx = lpHeaders.indexOf("Date");
      
      _autoMigrateEncryption(loanPaymentsSheet, lpHeaders, lpValues, ["Member Name"]);
      
      for (var lp = 0; lp < lpValues.length; lp++) {
        var interestPortion = parseFloat(lpValues[lp][interestIdx]) || 0;
        // Ongezeko la Kutokulipa kwa Wakati (penalty) pia linajumuishwa hapa, kwa kuwa
        // linaingia Mfuko wa "Riba ya Mkopo" pia (Item 1)
        var lpAmount2 = parseFloat(lpValues[lp][lpAmountIdx2]) || 0;
        var lpPrincipal2 = parseFloat(lpValues[lp][lpPrincipalIdx2]) || 0;
        var lpPenalty2 = Math.max(0, lpAmount2 - lpPrincipal2 - interestPortion);
        var combinedInterestAndPenalty = interestPortion + lpPenalty2;
        
        if (combinedInterestAndPenalty > 0) {
          interestRows.push({
            "Member Name": _decryptPII(lpValues[lp][memberNameIdx]) || "Hakuna jina",
            "Loaned Amount": loanPrincipalMap[lpValues[lp][loanIdIdx]] || 0,
            "Interest Amount": combinedInterestAndPenalty,
            "Date": lpValues[lp][dateIdx]
          });
        }
      }
    }
    
    // Newest - Oldest
    interestRows.sort(function(a, b) { return new Date(b.Date) - new Date(a.Date); });
    
    return {status: "success", fund: fund, viewType: "loan_interest", transactions: interestRows, summary: fundSummary, expenseDetails: expenseDetails, loanDetails: loanDetails};
  }
  
  // ============ Akiba / Hisa / nyingine: PORTION halisi iliyoingia mfuko huu ============
  // (Kama muamala uligawanywa, mfano "Hisa:75%, Akiba:25%", chukua asilimia HUSIKA ya
  // mfuko huu pekee - siyo kiasi kizima cha muamala kabla ya kugawanywa)
  //
  // MUHIMU: Miamala ya "Malipo ya Mkopo" (inayoundwa kiotomatiki na recordLoanRepayment)
  // HAIONESHWI kwenye Jedwali hili kabisa - siyo mchango mpya wa mwanachama, ni mtaji
  // unaorejea tu, na tayari unaathiri "Halisi" pekee (kupitia salio halisi la Funds sheet).
  var relatedTransactions = [];
  if (transactionsSheet) {
    var txValues = transactionsSheet.getDataRange().getValues();
    var txHeaders = txValues.shift();
    var fundIdx = txHeaders.indexOf("Fund");
    var amountIdx2 = txHeaders.indexOf("Amount");
    var nameIdx2 = txHeaders.indexOf("Member Name");
    var descIdx2 = txHeaders.indexOf("Description");
    var dateIdx2 = txHeaders.indexOf("Date");
    var typeIdx2 = txHeaders.indexOf("Transaction Type");
    var catIdx3 = txHeaders.indexOf("Category");
    var escapedFundName = fundName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Muundo wa mgawanyo wa Mapato: "Hisa:75%, Akiba:25%" (asilimia)
    var portionPattern = new RegExp(escapedFundName + ':([0-9.]+)(%?)');
    
    for (var t = 0; t < txValues.length; t++) {
      if (txValues[t][typeIdx2] !== "Income") continue;
      if (txValues[t][catIdx3] === "Malipo ya Mkopo") continue;
      var fundCell = String(txValues[t][fundIdx] || "");
      if (fundCell.indexOf(fundName) === -1) continue;
      
      var originalAmount = parseFloat(txValues[t][amountIdx2]) || 0;
      var portionAmount = originalAmount;
      
      var portionMatch = fundCell.match(portionPattern);
      if (portionMatch) {
        var portionValue = parseFloat(portionMatch[1]) || 0;
        var isPercent = portionMatch[2] === '%';
        portionAmount = isPercent ? (originalAmount * (portionValue / 100)) : portionValue;
      }
      
      relatedTransactions.push({
        "Member Name": _decryptPII(txValues[t][nameIdx2]) || txValues[t][descIdx2] || "Hakuna jina",
        "Amount": portionAmount,
        "Date": txValues[t][dateIdx2]
      });
    }
  }
  
  // Newest - Oldest
  relatedTransactions.sort(function(a, b) { return new Date(b.Date) - new Date(a.Date); });
  
  return {
    status: "success",
    fund: fund,
    viewType: "standard",
    transactions: relatedTransactions,
    summary: fundSummary,
    expenseDetails: expenseDetails,
    loanDetails: loanDetails
  };
}

function recordSavingsTransaction(data) {
  return _runSerializedFinancialMutation_(_recordSavingsTransactionUnlocked_, data, 'Kurekodi muamala wa mfuko');
}

function _recordSavingsTransactionUnlocked_(data) {
  var dbId = data.dbId;
  var t = data.transactionData || {};
  
  if (!t.amount || !t.transactionType) {
    return {status: "error", message: "Kiasi na aina ya muamala ni lazima"};
  }
  
  var amount = parseFloat(t.amount) || 0;
  if (amount <= 0) {
    return {status: "error", message: "Kiasi lazima kiwe zaidi ya sifuri"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  var fundsSheet = ss.getSheetByName("Funds");
  var settingsSheet = ss.getSheetByName("Settings");
  var membersSheet = ss.getSheetByName("Members");
  
  if (!transactionsSheet || !fundsSheet || !settingsSheet) {
    return {status: "error", message: "Sheets zinazohitajika hazikupatikana"};
  }
  
  var memberName = "";
  if (t.memberId && membersSheet) {
    var membersValues = membersSheet.getDataRange().getValues();
    for (var i = 1; i < membersValues.length; i++) {
      if (membersValues[i][0] === t.memberId) {
        memberName = _decryptPII(membersValues[i][1]);
        break;
      }
    }
  }
  
  var settings = getSettings(settingsSheet);
  
  // Ada ya Uanachama: kiasi kinatakiwa kuendana na kilichowekwa kwenye Mipangilio,
  // hata kama mtumiaji (au App) ilijaribu kutuma kiasi kingine
  if (t.transactionType === "Income" && t.category === "Ada ya Uanachama") {
    var membershipFeeSetting = parseFloat(settings["Membership Fee"]) || 0;
    if (membershipFeeSetting > 0) {
      amount = membershipFeeSetting;
    }
  }
  
  // Aina za Faini (Fine Types): endapo Category iliyochaguliwa ni MOJA WAPO ya aina za
  // faini zilizosetiwa (mfano "Faini ya Kuchelewa"), kiasi kinajazwa kiotomatiki kutoka
  // Mipangilio, hata kama mtumiaji (au App) ilijaribu kutuma kiasi kingine
  var fineTypesSettings = [];
  try {
    fineTypesSettings = JSON.parse(settings["Fine Types"] || "[]");
  } catch (e) {
    fineTypesSettings = [];
  }
  var matchedFineType = null;
  if (t.transactionType === "Income" && t.category) {
    matchedFineType = fineTypesSettings.filter(function(ft) { return ft.name === t.category; })[0] || null;
  }
  if (matchedFineType) {
    amount = parseFloat(matchedFineType.amount) || amount;
  }
  
  var timestamp = new Date().getTime();
  var randomNum = Math.floor(Math.random() * 1000);
  var transactionId = "TXN" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  var dateValue = t.date || new Date().toISOString();
  var fundLabel = "";
  var fineAmount = 0;
  
  if (t.transactionType === "Income") {
    if (matchedFineType) {
      // Category hii WENYEWE ni aina ya Faini (mfano "Faini ya Kuchelewa") - muamala huu
      // ni faini yenyewe, siyo "add-on" - hauhitaji checkbox ya "Jumuisha Faini"
      _adjustFundTotal(fundsSheet, "Faini", amount);
      fundLabel = "Faini";
      fineAmount = amount;
    } else if (t.includeFine) {
      if (t.fineTypeName) {
        var selectedFineType = fineTypesSettings.filter(function(ft) { return ft.name === t.fineTypeName; })[0];
        fineAmount = selectedFineType ? (parseFloat(selectedFineType.amount) || 0) : 0;
      } else {
        // "Backward compatibility" - Mipangilio ya zamani isiyo na Aina za Faini bado
        fineAmount = t.fineAmount !== undefined && t.fineAmount !== null && t.fineAmount !== ''
          ? parseFloat(t.fineAmount) || 0
          : parseFloat(settings["Fine Amount"]) || 0;
      }
      if (fineAmount > 0) {
        _adjustFundTotal(fundsSheet, "Faini", fineAmount);
      }
    }
    
    if (matchedFineType) {
      // Tayari imeshughulikiwa hapo juu - hakuna haja ya kuendelea na mgawanyo/routing
      // ya kawaida ya Category kwa muamala huu (Faini haziwezi kugawanyika)
    } else {
    var splitCategories = [];
    try {
      splitCategories = JSON.parse(settings["Split Categories"] || "[]");
    } catch (e) {
      splitCategories = [];
    }
    
    // MUHIMU (Item 1/2): "Riba ya Mkopo" NDIYO PEKEE Mfuko wa "msingi" (haiwezi
    // kugawanyika kamwe) - inatozwa moja kwa moja na recordLoanRepayment kiotomatiki,
    // haichaguliwi na mtumiaji kama Category kamwe. "Akiba", "Hisa", "Faini" sasa ni
    // Categories za KAWAIDA zinazoweza kugawanyika (kama "Ada ya Uanachama") - hii ni
    // salama kwa sababu _getEffectiveFundBalance/_getFundGrossCollected/
    // getMemberFundContribution/getFundDetails ZOTE tayari zinahesabu "kilichokusanywa"
    // na "halisi" kwa usahihi kwa Category YOYOTE iliyosetiwa kugawanyika (siyo tu Ada
    // ya Uanachama), hivyo hakuna hatari ya kupoteza data licha ya mgawanyo.
    var interestFundNameForMapping = settings["Interest Fund Name"] || "Riba ya Mkopo";
    var DIRECT_MAPPED_CATEGORIES = [interestFundNameForMapping];
    var categoryShouldSplit = t.category &&
      DIRECT_MAPPED_CATEGORIES.indexOf(t.category) === -1 &&
      splitCategories.indexOf(t.category) !== -1;
    
    if (categoryShouldSplit) {
      // Category hii imesetiwa kugawanyika kulingana na Allocation Groups
      var allocationGroups = [];
      try {
        allocationGroups = JSON.parse(settings["Allocation Groups"] || "[]");
      } catch (e) {
        allocationGroups = [];
      }
      
      var totalPercent = 0;
      allocationGroups.forEach(function(g) { totalPercent += parseFloat(g.percent) || 0; });
      
      var fundLabelParts = [];
      if (allocationGroups.length > 0 && totalPercent > 0) {
        allocationGroups.forEach(function(group) {
          var percent = parseFloat(group.percent) || 0;
          var portion = amount * (percent / totalPercent);
          _adjustFundTotal(fundsSheet, group.fund, portion);
          fundLabelParts.push(group.fund + ":" + percent + "%");
        });
        fundLabel = fundLabelParts.join(", ");
      } else {
        _adjustFundTotal(fundsSheet, "Akiba", amount);
        fundLabel = "Akiba:100%";
      }
    } else {
      // Category hii HAIJASETIWA kugawanyika - inaingia moja kwa moja kwenye mfuko husika
      var fundsValuesForMatch = fundsSheet.getDataRange().getValues();
      var matchedFundRow = t.category ? _findFundRow(fundsValuesForMatch, t.category) : -1;
      
      if (matchedFundRow !== -1) {
        // Jina la Category linalingana na jina la Mfuko (mfano "Akiba" -> Mfuko wa Akiba)
        _adjustFundTotal(fundsSheet, t.category, amount);
        fundLabel = t.category;
      } else {
        // Hakuna mfuko unaolingana na Category hii - kiasi chote kinaenda Akiba kwa chaguo-msingi
        _adjustFundTotal(fundsSheet, "Akiba", amount);
        fundLabel = "Akiba (default)";
      }
    }
    }
    
  } else if (t.transactionType === "Expense") {
    if (!t.source) {
      return {status: "error", message: "Chagua mfuko (source) unaotolewa matumizi haya"};
    }
    
    var fundsValues = fundsSheet.getDataRange().getValues();
    var rowIndex = _findFundRow(fundsValues, t.source);
    if (rowIndex === -1) {
      return {status: "error", message: "Mfuko uliochaguliwa haukupatikana"};
    }
    // Kwa Ada ya Uanachama, hii inaangalia jumla iliyokusanywa chini ya Category hii
    // (ikiondoa iliyokwisha tumika/kukopeshwa), siyo salio la ndani la mfuko pekee
    var currentBalance = _getEffectiveFundBalance(ss, t.source);
    if (currentBalance < amount) {
      return {status: "error", message: "Salio la mfuko wa " + t.source + " halitoshi kwa matumizi haya"};
    }
    _adjustFundTotal(fundsSheet, t.source, -amount);
    fundLabel = t.source;
  } else {
    return {status: "error", message: "Aina ya muamala haitambuliki kwa akaunti hii"};
  }
  
  // Ongeza taarifa ya Faini kwenye fundLabel ili ionekane kwenye "Gundua" > Faini
  // (kwa muamala ambao Category YENYEWE ni aina ya faini, hii tayari imeshughulikiwa
  // hapo juu - fundLabel ni "Faini" tayari, hivyo hatuiongezei tena hapa)
  if (fineAmount > 0 && !matchedFineType) {
    var addOnFineTypeName = t.fineTypeName || "";
    fundLabel = (fundLabel ? fundLabel + ", " : "") + "Faini:" + fineAmount +
      (addOnFineTypeName ? "|" + addOnFineTypeName : "");
  }
  
  transactionsSheet.appendRow([
    transactionId,
    t.memberId || "",
    _encryptPII(memberName),
    t.transactionType,
    amount,
    "TZS",
    t.description || "",
    dateValue,
    t.category || "",
    "Completed",
    fundLabel,
    fineAmount
  ]);
  
  if (t.memberId) {
    var actionLabel = t.transactionType === "Income" ? "Muamala Mpya" : "Muamala Mpya";
    var actionDetails = (t.transactionType === "Income" ? "Mapato" : "Matumizi") +
      " ya " + amount + " TZS (" + (t.category || "") + ")" +
      (fineAmount > 0 ? " + Faini " + fineAmount + " TZS" : "");
    _logMemberActivity(dbId, t.memberId, memberName, actionLabel, actionDetails);
  }
  
  return {
    status: "success",
    message: "Muamala umesajiliwa kikamilifu",
    transactionId: transactionId,
    fundLabel: fundLabel,
    fineAmount: fineAmount
  };
}

function disburseLoan(data) {
  return _runSerializedFinancialMutation_(_disburseLoanUnlocked_, data, 'Kutoa mkopo');
}

function _disburseLoanUnlocked_(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var principalAmount = parseFloat(data.principalAmount) || 0;
  var loanTermMonths = parseFloat(data.loanTermMonths) || 0;
  var notes = data.notes || "";
  var sourceFund = data.sourceFund || "";
  // Item 3: Njia ya Kupokea Mkopo (Cash/Simu/Bank)
  var disbursementMethod = data.disbursementMethod || "";
  var mobileMoneyNumber = data.mobileMoneyNumber || "";
  var bankName = data.bankName || "";
  var bankAccountNumber = data.bankAccountNumber || "";
  var recipientName = data.recipientName || "";
  
  if (!memberId || principalAmount <= 0) {
    return {status: "error", message: "Mwanachama na kiasi cha mkopo ni lazima"};
  }
  
  if (!sourceFund) {
    return {status: "error", message: "Tafadhali chagua mfuko unaotoa mkopo huu"};
  }
  
  if (loanTermMonths <= 0) {
    return {status: "error", message: "Tafadhali weka idadi sahihi ya miezi ya mkopo"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var loansSheet = ss.getSheetByName("Loans");
  var membersSheet = ss.getSheetByName("Members");
  var settingsSheet = ss.getSheetByName("Settings");
  var fundsSheet = ss.getSheetByName("Funds");
  
  if (!loansSheet || !settingsSheet || !fundsSheet) {
    return {status: "error", message: "Sheets zinazohitajika hazikupatikana"};
  }
  
  // Hakiki mfuko una salio la kutosha (kwa Ada ya Uanachama, hii inaangalia jumla
  // iliyokusanywa chini ya Category hii, siyo salio la ndani la mfuko pekee)
  var fundsValues = fundsSheet.getDataRange().getValues();
  var fundRowIndex = _findFundRow(fundsValues, sourceFund);
  if (fundRowIndex === -1) {
    return {status: "error", message: "Mfuko uliochaguliwa haukupatikana"};
  }
  var availableBalance = _getEffectiveFundBalance(ss, sourceFund);
  if (availableBalance < principalAmount) {
    return {status: "error", message: "Salio la mfuko wa " + sourceFund + " halitoshi (linalobaki: " + availableBalance + ")"};
  }
  
  var memberName = "";
  if (membersSheet) {
    var membersValues = membersSheet.getDataRange().getValues();
    for (var i = 1; i < membersValues.length; i++) {
      if (membersValues[i][0] === memberId) {
        memberName = _decryptPII(membersValues[i][1]);
        break;
      }
    }
  }
  
  var settings = getSettings(settingsSheet);
  
  // Riba inahesabiwa na FUNCTION KUU _calculateLoanInterest() - hii ndiyo pekee
  // inayotumika kila mahali (Loan Preview, Toa Mkopo, Fomu, Mkataba) - Item 10
  var interestCalc = _calculateLoanInterest(principalAmount, loanTermMonths, settings);
  if (interestCalc.error) {
    return {status: "error", message: interestCalc.error};
  }
  var interestRate = interestCalc.rate;
  var interestAmount = interestCalc.interestAmount;
  var totalToPay = interestCalc.totalToPay;
  
  // Tarehe ya Kurejesha INAHESABIWA KIOTOMATIKI kutoka Idadi ya Miezi (kuanzia leo) -
  // mtumiaji haiweki tena mwenyewe
  var calculatedDueDate = new Date();
  calculatedDueDate.setMonth(calculatedDueDate.getMonth() + loanTermMonths);
  var dueDate = calculatedDueDate.toISOString();
  
  var timestamp = new Date().getTime();
  var randomNum = Math.floor(Math.random() * 1000);
  var loanId = "LN" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  
  // Item 1/2: Fomu ya Maombi na Mkataba (PDF) ni HIARI - endapo zimepakiwa, zinahifadhiwa
  // Google Drive (siyo Sheet cell) ili kikomo cha herufi 50,000 kisiwe tatizo kabisa
  var applicationFormUrl = "";
  var contractUrl = "";
  try {
    if (data.applicationFormBase64) {
      applicationFormUrl = _uploadLoanDocumentToDrive(data.applicationFormBase64, "Fomu_" + loanId + ".pdf");
    }
    if (data.contractBase64) {
      contractUrl = _uploadLoanDocumentToDrive(data.contractBase64, "Mkataba_" + loanId + ".pdf");
    }
  } catch (e) {
    // Endapo kupakia kumeshindikana, mkopo bado unaendelea kutolewa kikamilifu -
    // faili zinaweza kupakiwa baadaye kupitia "TAARIFA ZA MIKOPO"
  }
  
  // Toa (punguza) kiasi cha mkopo kutoka kwenye mfuko uliochaguliwa
  _adjustFundTotal(fundsSheet, sourceFund, -principalAmount);
  
  _ensureLoanTermMonthsColumn(loansSheet);
  _ensureLoanDocumentColumns(loansSheet);
  
  loansSheet.appendRow([
    loanId, memberId, _encryptPII(memberName), principalAmount, interestRate,
    interestAmount, totalToPay, 0, totalToPay, "Active",
    new Date().toISOString(), dueDate, notes, sourceFund, loanTermMonths,
    applicationFormUrl, contractUrl
  ]);
  
  // Item 3: Andika Njia ya Kupokea Mkopo kwenye "columns" zake maalum (kwa jina,
  // siyo nafasi) - ili kuepuka hatari ya kuvuruga mpangilio wa "columns" za zamani
  if (disbursementMethod) {
    try {
      var newLoanRow = loansSheet.getLastRow();
      var loanHeadersForMethod = loansSheet.getRange(1, 1, 1, loansSheet.getLastColumn()).getValues()[0];
      var methodColIdx = loanHeadersForMethod.indexOf("Disbursement Method");
      var mobileColIdx = loanHeadersForMethod.indexOf("Mobile Money Number");
      var bankNameColIdx = loanHeadersForMethod.indexOf("Bank Name");
      var bankAcctColIdx = loanHeadersForMethod.indexOf("Bank Account Number");
      var recipientNameColIdx = loanHeadersForMethod.indexOf("Recipient Name");
      if (methodColIdx !== -1) loansSheet.getRange(newLoanRow, methodColIdx + 1).setValue(disbursementMethod);
      if (mobileColIdx !== -1) loansSheet.getRange(newLoanRow, mobileColIdx + 1).setValue(_encryptPII(mobileMoneyNumber));
      if (bankNameColIdx !== -1) loansSheet.getRange(newLoanRow, bankNameColIdx + 1).setValue(bankName);
      if (bankAcctColIdx !== -1) loansSheet.getRange(newLoanRow, bankAcctColIdx + 1).setValue(_encryptPII(bankAccountNumber));
      if (recipientNameColIdx !== -1) loansSheet.getRange(newLoanRow, recipientNameColIdx + 1).setValue(_encryptPII(recipientName));
    } catch (e) {
      // Endapo kuandika taarifa za njia ya kupokea kumeshindwa, mkopo bado
      // umeshatolewa kikamilifu
    }
  }
  
  _logDevActivity("Mkopo Umetolewa", "Kwa: " + memberName + " - " + formatCurrencyTZS(principalAmount), "Msimamizi", _getOrgNameForDbId(dbId), dbId);
  
  return {
    status: "success",
    message: "Mkopo umetolewa kikamilifu",
    loanId: loanId,
    principalAmount: principalAmount,
    interestRate: interestRate,
    interestAmount: interestAmount,
    totalToPay: totalToPay,
    sourceFund: sourceFund,
    dueDate: dueDate
  };
}

function recordLoanRepayment(data) {
  return _runSerializedFinancialMutation_(_recordLoanRepaymentUnlocked_, data, 'Kurekodi marejesho ya mkopo');
}

function _recordLoanRepaymentUnlocked_(data) {
  var dbId = data.dbId;
  var loanId = data.loanId;
  var amount = parseFloat(data.amount) || 0;
  var notes = data.notes || "";
  var isFullPayment = data.fullPayment === true;
  
  if (!loanId || (!isFullPayment && amount <= 0)) {
    return {status: "error", message: "Mkopo na kiasi cha malipo ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var loansSheet = ss.getSheetByName("Loans");
  var loanPaymentsSheet = ss.getSheetByName("LoanPayments");
  var fundsSheet = ss.getSheetByName("Funds");
  var transactionsSheet = ss.getSheetByName("Transactions");
  var settingsSheet = ss.getSheetByName("Settings");
  
  if (!loansSheet || !loanPaymentsSheet || !fundsSheet) {
    return {status: "error", message: "Sheets zinazohitajika hazikupatikana"};
  }
  
  var loansValues = loansSheet.getDataRange().getValues();
  var loanHeaders = loansValues[0];
  var loanRowIndex = -1;
  var loan = {};
  
  for (var i = 1; i < loansValues.length; i++) {
    if (loansValues[i][0] === loanId) {
      loanRowIndex = i;
      for (var j = 0; j < loanHeaders.length; j++) {
        loan[loanHeaders[j]] = loansValues[i][j];
      }
      loan["Member Name"] = _decryptPII(loan["Member Name"]);
      _autoMigrateEncryption(loansSheet, loanHeaders, [loansValues[i]], ["Member Name", "Mobile Money Number", "Bank Account Number", "Recipient Name"], loanRowIndex + 1);
      break;
    }
  }
  
  if (loanRowIndex === -1) {
    return {status: "error", message: "Mkopo haukupatikana"};
  }
  
  if (loan.Status === 'Completed') {
    return {status: "error", message: "Mkopo huu tayari umekamilika kulipwa"};
  }
  
  var paymentsValues = loanPaymentsSheet.getDataRange().getValues();
  var paymentHeaders = paymentsValues.shift();
  var loanIdIdx = paymentHeaders.indexOf("Loan ID");
  var interestPortionIdx = paymentHeaders.indexOf("Interest Portion");
  var interestPaidSoFar = 0;
  for (var p = 0; p < paymentsValues.length; p++) {
    if (paymentsValues[p][loanIdIdx] === loanId) {
      interestPaidSoFar += parseFloat(paymentsValues[p][interestPortionIdx]) || 0;
    }
  }
  
  // Ongezeko la Kutokulipa kwa Wakati (Item 1): linalipwa KWANZA, kisha Riba, kisha Mtaji.
  // Riba na Ongezeko VYOTE vinaingia kwenye Mfuko wa "Riba ya Mkopo".
  var penaltyPercent = 0;
  if (settingsSheet) {
    var settingsForPenalty = getSettings(settingsSheet);
    penaltyPercent = parseFloat(settingsForPenalty["Late Payment Penalty Percent"]) || 0;
  }
  var penaltyInfo = _calculateLoanPenalty(loan, penaltyPercent, paymentsValues, paymentHeaders);
  var outstandingPenaltyBeforePayment = penaltyInfo.outstandingPenalty;
  
  // MUHIMU: "Lipa Kiasi Kamili" - kiasi kilichotumwa na kivinjari kinaweza kuwa
  // kimepitwa na wakati kidogo (sekunde chache zimepita tangu "kugandishwa" hadi
  // ombi hili kufika hapa), kwa kuwa Ongezeko linaendelea kuongezeka kila sekunde.
  // Ili kuhakikisha deni LINAFUNGWA KABISA (Status inakuwa "Imekamilika"), server
  // yenyewe ndiyo inayohesabu kiasi HALISI kinachohitajika kufunga deni hili SASA
  // HIVI, ikitumia Ongezeko lililo sahihi zaidi (lililokwisha kuhesabiwa hapo juu),
  // bila kutegemea kiasi kilichotumwa na kivinjari.
  if (isFullPayment) {
    var currentBalanceForFullPayment = Math.max(0, (parseFloat(loan["Total To Pay"]) || 0) - (parseFloat(loan["Amount Paid"]) || 0));
    amount = currentBalanceForFullPayment + outstandingPenaltyBeforePayment;
    if (amount <= 0) {
      return {status: "error", message: "Mkopo huu hauna deni linalobaki la kulipa"};
    }
  } else {
    // Item 2: kiasi kilichoingizwa na mtumiaji (kwa mkono) HAKIRUHUSIWI kuzidi deni
    // HALISI linalobaki (Salio + Ongezeko) - kuzidisha kunaweza kusababisha makosa ya
    // kihesabu (mfano "Balance" hasi, au fedha za ziada kuingia kwenye Mfuko bila
    // sababu). "Lipa Kiasi Kamili" (hapo juu) HAIATHIRIWI na ukaguzi huu, kwa kuwa
    // kiasi chake kinahesabiwa na server yenyewe kila wakati (hakiwezi kuzidi).
    var currentBalanceCheck = Math.max(0, (parseFloat(loan["Total To Pay"]) || 0) - (parseFloat(loan["Amount Paid"]) || 0));
    var maxAllowedAmount = currentBalanceCheck + outstandingPenaltyBeforePayment;
    if (amount > maxAllowedAmount + 0.01) {
      return {
        status: "error",
        message: "Kiasi ulichoingiza (" + amount.toFixed(2) + ") kinazidi deni halisi linalobaki (" + maxAllowedAmount.toFixed(2) + "). Tafadhali punguza kiasi, au tumia 'Lipa Kiasi Kamili' kufunga deni kikamilifu."
      };
    }
  }
  
  var penaltyPortion = Math.min(amount, outstandingPenaltyBeforePayment);
  var remainingAfterPenalty = amount - penaltyPortion;
  
  var interestAmount = parseFloat(loan["Interest Amount"]) || 0;
  var interestRemaining = Math.max(0, interestAmount - interestPaidSoFar);
  var interestPortion = Math.min(remainingAfterPenalty, interestRemaining);
  var principalPortion = remainingAfterPenalty - interestPortion;
  
  // "Amount Paid"/"Balance" vinahusiana na "Total To Pay" (Mtaji+Riba) TU - Ongezeko
  // halijumuishwi humo, linafuatiliwa kivyake (angalia _calculateLoanPenalty)
  var newAmountPaid = (parseFloat(loan["Amount Paid"]) || 0) + interestPortion + principalPortion;
  var newBalance = Math.max(0, (parseFloat(loan["Total To Pay"]) || 0) - newAmountPaid);
  var remainingPenaltyAfterPayment = Math.max(0, outstandingPenaltyBeforePayment - penaltyPortion);
  
  // Status ni "Imekamilika" TU ikiwa Salio (Mtaji+Riba) NA Ongezeko lililobaki VYOTE ni sifuri
  var newStatus = (newBalance <= 0 && remainingPenaltyAfterPayment <= 0) ? "Completed" : "Active";
  
  loansSheet.getRange(loanRowIndex + 1, loanHeaders.indexOf("Amount Paid") + 1).setValue(newAmountPaid);
  loansSheet.getRange(loanRowIndex + 1, loanHeaders.indexOf("Balance") + 1).setValue(newBalance);
  loansSheet.getRange(loanRowIndex + 1, loanHeaders.indexOf("Status") + 1).setValue(newStatus);
  
  var returnFund = loan["Source Fund"] || "Akiba";
  // REKEBISHO LA HITILAFU MUHIMU: variable sahihi katika "function" hii ni
  // "settingsForPenalty" (siyo "settings" - hiyo haikuwahi kutangazwa hapa), hivyo
  // hitilafu "Settings not defined" ilikuwa ikitokea papo hapa, IKIZUIA kabisa
  // Riba/Mtaji kuingia kwenye Mifuko yao (ingawa Status ya Mkopo ilikuwa tayari
  // imeshasasishwa kuwa "Completed" KABLA ya hitilafu hii kutokea hapo juu).
  var interestFundName = (settingsForPenalty && settingsForPenalty["Interest Fund Name"]) || "Riba ya Mkopo";
  
  // Riba na Ongezeko VYOTE vinaingia Mfuko wa Riba (Item 1: ZINGATIA)
  var interestAndPenalty = interestPortion + penaltyPortion;
  if (interestAndPenalty > 0) {
    _adjustFundTotal(fundsSheet, interestFundName, interestAndPenalty);
  }
  if (principalPortion > 0) {
    // Mtaji unaorejeshwa unarudi kwenye mfuko ambao mkopo ulitolewa kutoka (Source Fund).
    // Kwa mikopo ya zamani isiyokuwa na "Source Fund" iliyorekodiwa, "Akiba" ndiyo chaguo-msingi.
    _adjustFundTotal(fundsSheet, returnFund, principalPortion);
  }
  
  var timestamp = new Date().getTime();
  var randomNum = Math.floor(Math.random() * 1000);
  var paymentId = "PMT" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  
  // "Amount" ni JUMLA ya malipo haya (ikiwemo Ongezeko) - Ongezeko lililolipwa linatokana
  // kihesabu na (Amount - Principal Portion - Interest Portion), hivyo hakuna column mpya
  // inayohitajika (angalia _calculateLoanPenalty kwa maelezo zaidi)
  loanPaymentsSheet.appendRow([
    paymentId, loanId, loan["Member ID"], _encryptPII(loan["Member Name"]),
    principalPortion, interestPortion, amount, new Date().toISOString(), notes
  ]);
  
  if (transactionsSheet) {
    var txTimestamp = new Date().getTime();
    var txRandom = Math.floor(Math.random() * 1000);
    var transactionId = "TXN" + txTimestamp.toString().slice(-6) + txRandom.toString().padStart(3, '0');
    transactionsSheet.appendRow([
      transactionId, loan["Member ID"], _encryptPII(loan["Member Name"]), "Income", amount,
      "TZS", "Malipo ya Mkopo (" + loanId + ")", new Date().toISOString(),
      "Malipo ya Mkopo", "Completed",
      interestFundName + ":" + interestAndPenalty + ", " + returnFund + ":" + principalPortion, 0
    ]);
  }
  
  return {
    status: "success",
    message: "Malipo ya mkopo yamesajiliwa kikamilifu",
    interestPortion: interestPortion,
    principalPortion: principalPortion,
    penaltyPortion: penaltyPortion,
    newBalance: newBalance,
    newStatus: newStatus
  };
}

// ============================================================
// FOMU YA MKOPO NA MKATABA WA MKOPO (PDF) - kwa Akaunti za
// Akiba, Hisa na Mikopo pekee
// ============================================================

// Hupata taarifa za mkopaji: kama ni mwanachama, zinatolewa kutoka Members sheet;
// kama siyo mwanachama, zinatoka kwenye taarifa alizoingiza mtumiaji moja kwa moja
// (jina kamili la majina matatu ni lazima).
function _resolveBorrowerInfo(data, membersSheet) {
  // Item 3: Njia ya Kupokea Mkopo - ni hiari kwenye kizazi cha Fomu/Mkataba kabla
  // ya kutolewa (mfano wakati Mwanachama anapopakua kwa mara ya kwanza), lakini
  // ikiwa imetolewa, inaongezwa kwenye taarifa za mkopaji
  var disbursementInfo = {
    disbursementMethod: (data.disbursementMethod || "").toString().trim(),
    mobileMoneyNumber: (data.mobileMoneyNumber || "").toString().trim(),
    bankName: (data.bankName || "").toString().trim(),
    bankAccountNumber: (data.bankAccountNumber || "").toString().trim(),
    recipientName: (data.recipientName || "").toString().trim()
  };
  // Item 1: taarifa hizi ni lazima kwa mkopaji YEYOTE (mwanachama au la) - Kazi/Shughuli,
  // Jina la Mdhamini, Simu ya Mdhamini, Uhusiano na Mkopaji
  // MUHIMU: ".toString()" kabla ya ".trim()" - Google Sheets mara nyingine
  // inabadilisha namba za simu/tarakimu kuwa "Number" (siyo "String") zinaposomwa
  // tena kutoka kwenye "Sheet" (mfano LoanRequests), na ".trim()" haifanyi kazi
  // moja kwa moja kwenye "Number" - hitilafu "trim is not a function"
  var occupation = (data.borrowerOccupation || "").toString().trim();
  if (!occupation) {
    return {error: "Kazi/Shughuli ya Kiuchumi ya mkopaji ni lazima"};
  }
  var guarantorName = (data.guarantorName || "").toString().trim();
  if (!guarantorName) {
    return {error: "Jina la Mdhamini ni lazima"};
  }
  var guarantorPhone = (data.guarantorPhone || "").toString().trim();
  if (!guarantorPhone) {
    return {error: "Namba ya Simu ya Mdhamini ni lazima"};
  }
  var guarantorRelationship = (data.guarantorRelationship || "").toString().trim();
  if (!guarantorRelationship) {
    return {error: "Uhusiano wa Mdhamini na Mkopaji ni lazima"};
  }
  
  // Item 5: NIDA ni hiari, lakini ikiwa imeandikwa lazima iwe kamili na sahihi
  var borrowerIdNumber = (data.borrowerIdNumber || "").toString().trim();
  if (borrowerIdNumber && !_isValidNidaFormat(borrowerIdNumber)) {
    return {error: "Namba ya NIDA ya mkopaji siyo sahihi/kamili. Muundo sahihi ni: XXXXXXXX-XXXXX-XXXXX-XX (tarakimu 20)"};
  }
  
  if (data.isMember && data.memberId) {
    if (!membersSheet) {
      return {error: "Members sheet haikupatikana"};
    }
    var values = membersSheet.getDataRange().getValues();
    var headers = values.shift();
    var idIdx = headers.indexOf("Member ID");
    var nameIdx = headers.indexOf("Full Name");
    var phoneIdx = headers.indexOf("Phone");
    var addressIdx = headers.indexOf("Address");
    var nidaIdx = headers.indexOf("NIDA Number");
    
    for (var i = 0; i < values.length; i++) {
      if (values[i][idIdx] === data.memberId) {
        // Endapo hakuna NIDA iliyoandikwa kwenye fomu hii, tumia ile iliyohifadhiwa
        // wakati wa usajili wa mwanachama (endapo ipo) - Item 4/5
        var memberStoredNida = nidaIdx !== -1 ? (_decryptPII(values[i][nidaIdx]) || "") : "";
        return {
          name: _decryptPII(values[i][nameIdx]) || "",
          phone: _decryptPII(values[i][phoneIdx]) || "",
          address: _decryptPII(values[i][addressIdx]) || "",
          idNumber: borrowerIdNumber || memberStoredNida,
          income: data.borrowerIncome || "",
          occupation: occupation,
          guarantorName: guarantorName,
          guarantorPhone: guarantorPhone,
          guarantorRelationship: guarantorRelationship,
          disbursementMethod: disbursementInfo.disbursementMethod,
          mobileMoneyNumber: disbursementInfo.mobileMoneyNumber,
          bankName: disbursementInfo.bankName,
          bankAccountNumber: disbursementInfo.bankAccountNumber,
          recipientName: disbursementInfo.recipientName
        };
      }
    }
    return {error: "Mwanachama huyu hakupatikana"};
  } else {
    var name = (data.borrowerName || "").trim();
    var nameParts = name.split(/\s+/).filter(function(p) { return p.length > 0; });
    if (nameParts.length < 3) {
      return {error: "Jina kamili la mkopaji linahitaji majina matatu (jina la kwanza, la kati, na la mwisho)"};
    }
    // Item 2/3: Simu na Anwani ni lazima; NIDA na Kipato ni hiari
    var phone = (data.borrowerPhone || "").trim();
    if (!phone) {
      return {error: "Namba ya Simu ya mkopaji ni lazima"};
    }
    var address = (data.borrowerAddress || "").trim();
    if (!address) {
      return {error: "Anwani ya mkopaji ni lazima"};
    }
    return {
      name: name,
      phone: phone,
      address: address,
      idNumber: borrowerIdNumber,
      income: data.borrowerIncome || "",
      occupation: occupation,
      guarantorName: guarantorName,
      guarantorPhone: guarantorPhone,
      guarantorRelationship: guarantorRelationship,
      disbursementMethod: disbursementInfo.disbursementMethod,
      mobileMoneyNumber: disbursementInfo.mobileMoneyNumber,
      bankName: disbursementInfo.bankName,
      bankAccountNumber: disbursementInfo.bankAccountNumber,
      recipientName: disbursementInfo.recipientName
    };
  }
}

// ============================================================
// FUNCTION KUU YA KUHESABU RIBA YA MKOPO (Item 10: "consistency") - hii NDIYO PEKEE
// inayotumika kila mahali panapohitajika kuhesabu riba: Loan Preview, Toa Mkopo, Fomu
// ya Mkopo, Mkataba wa Mkopo, na uhifadhi wa database. Hakuna formula nyingine popote.
//
// Mifumo miwili:
// 1) "normal" (Riba ya Kawaida) - mfumo wa awali, HAUJAGUSWA: Riba = Mtaji x Riba% x
//    vipindi (kulingana na Idadi ya Miezi na Kipimo cha Muda kwenye Mipangilio).
// 2) "duration_based" (Viwango vya Riba kwa Muda wa Mkopo) - Riba inapatikana kwa
//    kutafuta "range" (Kuanzia Miezi - Hadi Miezi) inayolingana na Idadi ya Miezi ya
//    mkopo, kisha Jumla ya Kulipa = Mtaji x Multiplier (SIYO riba ya kila mwezi, wala
//    SIYO "compound interest" - ni riba MOJA TU ya mkopo mzima kwa kipindi hicho).
// ============================================================
function _calculateLoanInterest(principal, loanTermMonths, settings) {
  var mode = settings["Loan Interest Mode"] || "normal";
  
  if (mode === "duration_based") {
    var rates = [];
    try {
      rates = JSON.parse(settings["Loan Interest Duration Rates"] || "[]");
    } catch (e) {
      rates = [];
    }
    
    var matchedRange = null;
    for (var i = 0; i < rates.length; i++) {
      var r = rates[i];
      var fromMonth = parseFloat(r.fromMonth);
      var toMonth = parseFloat(r.toMonth);
      if (loanTermMonths >= fromMonth && loanTermMonths <= toMonth) {
        matchedRange = r;
        break;
      }
    }
    
    if (!matchedRange) {
      return {error: "Hakuna kiwango cha riba kilichowekwa kwa muda huu wa mkopo."};
    }
    
    var rate = parseFloat(matchedRange.rate) || 0;
    var multiplier = 1 + (rate / 100);
    var totalToPay = principal * multiplier;
    var interestAmount = totalToPay - principal;
    
    return {
      mode: "duration_based",
      rate: rate,
      multiplier: multiplier,
      periods: null,
      interestAmount: interestAmount,
      totalToPay: totalToPay
    };
  }
  
  // "normal" (Riba ya Kawaida) - mfumo wa awali, formula HAIJABADILIKA kabisa
  var interestRate = parseFloat(settings["Interest Rate"]) || 0;
  var loanTermUnit = settings["Loan Term Unit"] || "Mwezi";
  var periods = loanTermUnit === "Mwaka" ? (loanTermMonths / 12) : loanTermMonths;
  var interestAmount2 = principal * (interestRate / 100) * periods;
  var totalToPay2 = principal + interestAmount2;
  
  return {
    mode: "normal",
    rate: interestRate,
    multiplier: null,
    periods: periods,
    interestAmount: interestAmount2,
    totalToPay: totalToPay2
  };
}

// Hifadhi Viwango vya Riba kwa Muda wa Mkopo - na uhakiki kamili (Item 9)
function saveLoanInterestDurationRates(data) {
  var dbId = data.dbId;
  var rates = data.rates || [];
  
  for (var i = 0; i < rates.length; i++) {
    var r = rates[i];
    var fromMonth = parseFloat(r.fromMonth);
    var toMonth = parseFloat(r.toMonth);
    var rate = parseFloat(r.rate);
    
    if (isNaN(fromMonth) || fromMonth < 1) {
      return {status: "error", message: "Mstari " + (i + 1) + ": Kuanzia Miezi lazima iwe angalau 1"};
    }
    if (isNaN(toMonth) || toMonth < fromMonth) {
      return {status: "error", message: "Mstari " + (i + 1) + ": Hadi Miezi haiwezi kuwa chini ya Kuanzia Miezi"};
    }
    if (isNaN(rate) || rate < 0) {
      return {status: "error", message: "Mstari " + (i + 1) + ": Riba (%) lazima iwe sifuri au zaidi"};
    }
  }
  
  // Hakiki hakuna "range" mbili zinazopishana (kugongana kwa miezi)
  for (var a = 0; a < rates.length; a++) {
    for (var b = a + 1; b < rates.length; b++) {
      var aFrom = parseFloat(rates[a].fromMonth), aTo = parseFloat(rates[a].toMonth);
      var bFrom = parseFloat(rates[b].fromMonth), bTo = parseFloat(rates[b].toMonth);
      if (aFrom <= bTo && bFrom <= aTo) {
        return {status: "error", message: "Mstari " + (a + 1) + " na Mstari " + (b + 1) + " vinapishana (miezi inayogongana) - tafadhali rekebisha"};
      }
    }
  }
  
  var cleanedRates = rates.map(function(r) {
    var rate = parseFloat(r.rate) || 0;
    return {
      fromMonth: parseFloat(r.fromMonth),
      toMonth: parseFloat(r.toMonth),
      rate: rate,
      multiplier: 1 + (rate / 100)
    };
  });
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  updateSetting(settingsSheet, "Loan Interest Duration Rates", JSON.stringify(cleanedRates));
  
  return {
    status: "success",
    message: "Viwango vya Riba vimehifadhiwa kikamilifu",
    rates: cleanedRates
  };
}

// Hesabu za kifedha za Fomu/Mkataba - ZINATUMIA function kuu _calculateLoanInterest()
// (Item 7/10), ili ziendane kabisa na zile za "Toa Mkopo" halisi, kwa mfumo wowote
// uliochaguliwa (Riba ya Kawaida au Viwango vya Riba kwa Muda wa Mkopo)
function _computeLoanDocFinancials(loanAmount, loanTermMonths, settings) {
  var interestCalc = _calculateLoanInterest(loanAmount, loanTermMonths, settings);
  if (interestCalc.error) {
    return {error: interestCalc.error};
  }
  
  var calculatedDueDate = new Date();
  calculatedDueDate.setMonth(calculatedDueDate.getMonth() + loanTermMonths);
  
  return {
    interestRate: interestCalc.rate,
    periods: interestCalc.periods,
    multiplier: interestCalc.multiplier,
    mode: interestCalc.mode,
    interestAmount: interestCalc.interestAmount,
    totalToPay: interestCalc.totalToPay,
    dueDate: calculatedDueDate
  };
}

function generateLoanApplicationForm(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  var membersSheet = ss.getSheetByName("Members");
  
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var organizationName = settings["Organization Name"] || "Kikundi";
  
  var borrowerInfo = _resolveBorrowerInfo(data, membersSheet);
  if (borrowerInfo.error) {
    return {status: "error", message: borrowerInfo.error};
  }
  
  var loanAmount = parseFloat(data.loanAmount) || 0;
  var loanPurpose = (data.loanPurpose || "").trim();
  var loanTermMonths = parseFloat(data.loanTermMonths) || 0;
  
  // Item 2/3: taarifa zote hizi ni lazima
  if (loanAmount <= 0) {
    return {status: "error", message: "Kiasi cha Mkopo ni lazima"};
  }
  if (loanTermMonths <= 0) {
    return {status: "error", message: "Idadi ya Miezi ya Marejesho ni lazima"};
  }
  if (!loanPurpose) {
    return {status: "error", message: "Sababu/Matumizi ya Mkopo ni lazima"};
  }
  
  var financials = _computeLoanDocFinancials(loanAmount, loanTermMonths, settings);
  if (financials.error) {
    return {status: "error", message: financials.error};
  }
  var repaymentPeriod = loanTermMonths + " Miezi";
  
  var customDeclaration = settings["Loan Form Declaration"] || "";
  
  var timestamp = new Date().getTime();
  var safeName = borrowerInfo.name.replace(/[^a-zA-Z0-9]/g, "_");
  var reportName = organizationName.replace(/[^a-zA-Z0-9]/g, "_") + "_Fomu_ya_Mkopo_" + safeName + "_" + timestamp + ".pdf";
  
  var htmlContent = createLoanApplicationFormHTML(organizationName, borrowerInfo, loanAmount, loanPurpose, repaymentPeriod, financials, customDeclaration, _getLogoHeaderHtml(settings, 'form'), settings);
  var blob = createPDF(htmlContent, reportName);
  
  // Item 2: pakia PDF hii (ya "muda mfupi") kwa kutumia helper ya pamoja
  // (inasafisha za zamani kiotomatiki)
  var uploadResult = _uploadGeneratedPdfToDrive(blob);
  var file = uploadResult.file;
  var downloadUrl = uploadResult.downloadUrl;
  var pdfBase64 = Utilities.base64Encode(blob.getBytes());
  
  return {
    status: "success",
    message: "Fomu ya Mkopo imetengenezwa kikamilifu",
    downloadUrl: downloadUrl,
    pdfBase64: pdfBase64,
    mimeType: "application/pdf",
    fileName: reportName
  };
}

function generateLoanContract(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  var membersSheet = ss.getSheetByName("Members");
  
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var organizationName = settings["Organization Name"] || "Kikundi";
  var penaltyPercent = parseFloat(settings["Late Payment Penalty Percent"]) || 0;
  
  var borrowerInfo = _resolveBorrowerInfo(data, membersSheet);
  if (borrowerInfo.error) {
    return {status: "error", message: borrowerInfo.error};
  }
  
  var loanAmount = parseFloat(data.loanAmount) || 0;
  var loanPurpose = (data.loanPurpose || "").trim();
  var loanTermMonths = parseFloat(data.loanTermMonths) || 0;
  
  // Item 2/3: taarifa zote hizi ni lazima
  if (loanAmount <= 0) {
    return {status: "error", message: "Kiasi cha Mkopo ni lazima"};
  }
  if (loanTermMonths <= 0) {
    return {status: "error", message: "Idadi ya Miezi ya Marejesho ni lazima"};
  }
  if (!loanPurpose) {
    return {status: "error", message: "Sababu/Matumizi ya Mkopo ni lazima"};
  }
  
  var financials = _computeLoanDocFinancials(loanAmount, loanTermMonths, settings);
  if (financials.error) {
    return {status: "error", message: financials.error};
  }
  var repaymentPeriod = loanTermMonths + " Miezi";
  
  var customClauses = [];
  try {
    customClauses = JSON.parse(settings["Loan Contract Clauses"] || "[]");
  } catch (e) {
    customClauses = [];
  }
  var customIntro = settings["Loan Contract Intro"] || "";
  var customClosing = settings["Loan Contract Closing"] || "";
  
  var timestamp = new Date().getTime();
  var safeName = borrowerInfo.name.replace(/[^a-zA-Z0-9]/g, "_");
  var reportName = organizationName.replace(/[^a-zA-Z0-9]/g, "_") + "_Mkataba_wa_Mkopo_" + safeName + "_" + timestamp + ".pdf";
  
  var htmlContent = createLoanContractHTML(organizationName, borrowerInfo, loanAmount, loanPurpose, repaymentPeriod, financials, customClauses, penaltyPercent, customIntro, customClosing, _getLogoHeaderHtml(settings, 'contract'), settings);
  var blob = createPDF(htmlContent, reportName);
  
  // Item 2: pakia PDF hii (ya "muda mfupi") kwa kutumia helper ya pamoja
  // (inasafisha za zamani kiotomatiki)
  var uploadResult = _uploadGeneratedPdfToDrive(blob);
  var file = uploadResult.file;
  var downloadUrl = uploadResult.downloadUrl;
  var pdfBase64 = Utilities.base64Encode(blob.getBytes());
  
  return {
    status: "success",
    message: "Mkataba wa Mkopo umetengenezwa kikamilifu",
    downloadUrl: downloadUrl,
    pdfBase64: pdfBase64,
    mimeType: "application/pdf",
    fileName: reportName
  };
}

// Vifungu vya Mkataba wa Mkopo vya chaguo-msingi (default) - vinatumika endapo mtumiaji
// hajahariri chochote. Vina "placeholders" (mfano {{KIASI_MKOPO}}) zinazobadilishwa na
// thamani halisi wakati wa kutengeneza Mkataba - hata endapo mtumiaji atahariri maandishi,
// placeholders hizi hizi zitaendelea kufanya kazi kama atazitumia.
// Utangulizi na Hitimisho la Mkataba - chaguo-msingi (default), vinavyoweza kuhaririwa
// kikamilifu na mtumiaji (Item 2), vikiwa na "placeholders" zinazobadilishwa na thamani
// halisi kila Mkataba unapotengenezwa
function _defaultLoanContractIntro() {
  return "<p>Mkataba huu wa Mkopo (\"Mkataba\") umeandaliwa na kusainiwa leo tarehe " +
    "<strong>{{TAREHE}}</strong>, kati ya:</p>" +
    "<p><strong>{{MKOPESHAJI}}</strong>, hapa ijulikanavyo kama \"<strong>MKOPESHAJI</strong>\";</p>" +
    "<p>na</p>" +
    "<p><strong>{{MKOPAJI}}</strong>, mwenye Namba ya Kitambulisho {{NIDA_MKOPAJI}}, Simu Namba " +
    "{{SIMU_MKOPAJI}}, na Anwani {{ANWANI_MKOPAJI}}, hapa ijulikanavyo kama \"<strong>MKOPAJI</strong>\".</p>" +
    "<p>Pande hizi mbili zimekubaliana kuingia katika Mkataba huu chini ya vifungu vifuatavyo:</p>";
}

function _defaultLoanContractClosing() {
  return "<p>Kwa kuthibitisha kukubaliana na masharti yote yaliyoainishwa hapo juu, pande zote " +
    "zimeweka sahihi zao hapa chini:</p>";
}

function _defaultLoanContractClauses() {
  return [
    {title: "1. KIASI CHA MKOPO", text: "MKOPESHAJI amekubali kumkopesha MKOPAJI kiasi cha {{KIASI_MKOPO}} (Shilingi za Kitanzania), na MKOPAJI amekubali kupokea kiasi hicho kama mkopo chini ya masharti ya Mkataba huu."},
    {title: "2. RIBA", text: "Mkopo huu utatozwa riba ya {{RIBA_PERCENT}}% ya mtaji uliokopwa, sawa na {{RIBA_KIASI}}. Jumla ya kiasi MKOPAJI atakachopaswa kulipa (mtaji pamoja na riba) ni {{JUMLA_KULIPA}}."},
    {title: "3. MUDA WA MAREJESHO", text: "MKOPAJI atalipa mkopo huu kamili (mtaji na riba) ndani ya muda wa {{MUDA_MAREJESHO}} kuanzia tarehe ya kupokea fedha za mkopo huu, ikimaanisha atakuwa amelipa deni lote ifikapo tarehe {{TAREHE_KUREJESHA}}."},
    {title: "4. MATUMIZI YA MKOPO", text: "Mkopo huu utatumika kwa ajili ya: {{SABABU_MKOPO}}. MKOPAJI hataruhusiwa kutumia fedha hizi kwa shughuli nyingine zisizokubaliwa na MKOPESHAJI bila idhini ya maandishi."},
    {title: "5. MASHARTI YA MALIPO", text: "Malipo yatafanywa kwa awamu au kwa mkupuo kama itakavyokubaliwa kati ya pande mbili, na kila malipo yataandikwa/kuthibitishwa na MKOPESHAJI kwa risiti rasmi."},
    {title: "6. ADHABU YA KUCHELEWA KULIPA", text: "Endapo MKOPAJI atashindwa kulipa mkopo huu ndani ya Tarehe ya Kurejesha ({{TAREHE_KUREJESHA}}), MKOPESHAJI atatoza ongezeko la {{ADHABU_PERCENT}}% ya Salio linalodaiwa kwa KILA mwezi utakaopita bila kulipwa, hadi deni lote litakapokamilika kulipwa. Ongezeko hili litaingia kwenye Mfuko wa Riba ya Mkopo, sawa na Riba yenyewe."},
    {title: "7. DHAMANA", text: "MKOPAJI ameweka {{JINA_MDHAMINI}} (Simu: {{SIMU_MDHAMINI}}, Uhusiano: {{UHUSIANO_MDHAMINI}}) kama Mdhamini wa mkopo huu. Endapo MKOPAJI atashindwa kulipa, Mdhamini atawajibika kulipa deni lililobaki kwa niaba ya MKOPAJI."},
    {title: "8. WAJIBU WA MKOPAJI", text: "MKOPAJI anakubali kulipa mkopo huu kwa wakati, kutoa taarifa za kweli, na kushirikiana na MKOPESHAJI endapo kuna ugumu wowote wa kulipa mkopo."},
    {title: "9. WAJIBU WA MKOPESHAJI", text: "MKOPESHAJI anakubali kutoa fedha za mkopo kama zilivyoainishwa, na kuweka kumbukumbu sahihi za malipo yote ya MKOPAJI."},
    {title: "10. UTATUZI WA MIGOGORO", text: "Endapo kutatokea mgogoro wowote unaohusiana na Mkataba huu, pande zote zitajaribu kuutatua kwa njia ya majadiliano ndani ya Kikundi/Shirika kabla ya kuchukua hatua nyingine za kisheria."},
    {title: "11. MASHARTI MENGINE", text: "Mkataba huu unafungwa na Kanuni na Taratibu za {{MKOPESHAJI}}. Mabadiliko yoyote ya Mkataba huu lazima yafanywe kwa maandishi na kukubaliwa na pande zote mbili."}
  ];
}

function _defaultLoanFormDeclaration() {
  return "Mimi, {{MKOPAJI}}, natoa taarifa hii kwa uhuru wangu bila kushurutishwa na mtu yeyote. Nathibitisha kwamba taarifa zote nilizotoa hapo juu ni za kweli. Ninaelewa masharti ya mkopo huu na ninakubali kuyazingatia ikiwa maombi yangu yatakubaliwa, ikiwemo kulipa mtaji na riba kwa muda uliokubaliwa.";
}

// Inabadilisha "placeholders" (mfano {{KIASI_MKOPO}}) na thamani halisi kwenye maandishi -
// inafanya kazi kwa maandishi ya chaguo-msingi NA yale aliyohariri mtumiaji (endapo
// ataamua kutumia placeholders hizo hizo kwenye maandishi yake mwenyewe)
function _fillLoanDocPlaceholders(text, vars) {
  var result = text || "";
  Object.keys(vars).forEach(function(key) {
    result = result.split("{{" + key + "}}").join(vars[key]);
  });
  return result;
}

// Pata Vifungu vya Mkataba na Tamko la Fomu vilivyohaririwa na mtumiaji (kama vipo),
// vikirudisha vya chaguo-msingi endapo bado hakuna kilichohaririwa
function getLoanDocumentTemplates(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var clauses = [];
  try {
    clauses = JSON.parse(settings["Loan Contract Clauses"] || "[]");
  } catch (e) {
    clauses = [];
  }
  if (clauses.length === 0) {
    clauses = _defaultLoanContractClauses();
  }
  
  var declaration = settings["Loan Form Declaration"] || "";
  if (!declaration) {
    declaration = _defaultLoanFormDeclaration();
  }
  
  var intro = settings["Loan Contract Intro"] || "";
  if (!intro) {
    intro = _defaultLoanContractIntro();
  }
  
  var closing = settings["Loan Contract Closing"] || "";
  if (!closing) {
    closing = _defaultLoanContractClosing();
  }
  
  return {
    status: "success",
    clauses: clauses,
    declaration: declaration,
    intro: intro,
    closing: closing
  };
}

// Hifadhi Vifungu vya Mkataba na Tamko la Fomu vilivyohaririwa na mtumiaji - vinabaki
// kwenye database kudumu (Item 1: mabadiliko yote yanahifadhiwa)
function updateLoanDocumentTemplates(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  var clauses = data.clauses || [];
  var declaration = data.declaration || "";
  var intro = data.intro || "";
  var closing = data.closing || "";
  
  updateSetting(settingsSheet, "Loan Contract Clauses", JSON.stringify(clauses));
  updateSetting(settingsSheet, "Loan Form Declaration", declaration);
  updateSetting(settingsSheet, "Loan Contract Intro", intro);
  updateSetting(settingsSheet, "Loan Contract Closing", closing);
  
  return {
    status: "success",
    message: "Maudhui ya Fomu na Mkataba yamehifadhiwa kikamilifu"
  };
}

// ============================================================
// LOGO YA SHIRIKA/KIKUNDI - inatumika kwenye Ripoti, Fomu, na Mkataba (Item 1/2/3).
// Logo inahifadhiwa kama "base64 data URI" moja kwa moja kwenye Settings (hakuna faili
// tofauti linalohitajika) - endapo hakuna Logo, PDF zinabaki kama zilivyo sasa (bila
// mabadiliko yoyote kwenye muundo wao).
// ============================================================
// Item 1 (kinga ya ziada upande wa server): Google Sheets ina kikomo cha herufi
// 50,000 kwa "cell" moja. Kivinjari (client) kinapunguza ukubwa wa picha kiotomatiki
// KABLA ya kutuma, lakini hii ni kinga ya ziada endapo data bado imezidi kikomo
// kufikia hapa - badala ya kuhifadhi data iliyokatika (corrupt), tunagoma na kutoa
// ujumbe wazi.
function _checkCellSizeLimit(dataUri, fieldLabel) {
  var CELL_CHAR_LIMIT = 50000;
  if (dataUri && dataUri.length > CELL_CHAR_LIMIT) {
    return "Picha ya " + fieldLabel + " ni kubwa mno kuhifadhiwa (imezidi kikomo cha " + CELL_CHAR_LIMIT + " herufi). Tafadhali jaribu picha ndogo zaidi.";
  }
  return null;
}

function updateOrganizationLogo(data) {
  var dbId = data.dbId;
  var logoDataUri = data.logo || "";
  var position = data.position || "left";
  var size = parseFloat(data.size) || 55;
  var documents = data.documents || ["form", "contract", "report"];
  
  var sizeError = _checkCellSizeLimit(logoDataUri, "Logo");
  if (sizeError) {
    return {status: "error", message: sizeError};
  }
  
  if (["left", "center", "right", "both"].indexOf(position) === -1) {
    position = "left";
  }
  if (size < 20) size = 20;
  if (size > 500) size = 500;
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  updateSetting(settingsSheet, "Organization Logo", logoDataUri);
  updateSetting(settingsSheet, "Logo Position", position);
  updateSetting(settingsSheet, "Logo Size", String(size));
  updateSetting(settingsSheet, "Logo Documents", JSON.stringify(documents));
  
  return {
    status: "success",
    message: "Logo imehifadhiwa kikamilifu"
  };
}

function deleteOrganizationLogo(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  updateSetting(settingsSheet, "Organization Logo", "");
  
  return {
    status: "success",
    message: "Logo imeondolewa"
  };
}

// MUHIMU: Muhuri HAUNA "Position" (Kushoto/Katikati/Kulia) kama Logo - unakaa sehemu
// maalumu za hati (angalia _getStampImgHtml), hivyo hapa tunahifadhi "Size" pekee
function updateOrganizationStamp(data) {
  var dbId = data.dbId;
  var stampDataUri = data.stamp || "";
  var size = parseFloat(data.size) || 60;
  var documents = data.documents || ["form", "contract", "report"];
  
  var sizeError = _checkCellSizeLimit(stampDataUri, "Muhuri");
  if (sizeError) {
    return {status: "error", message: sizeError};
  }
  
  if (size < 20) size = 20;
  if (size > 500) size = 500;
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  updateSetting(settingsSheet, "Organization Stamp", stampDataUri);
  updateSetting(settingsSheet, "Stamp Size", String(size));
  updateSetting(settingsSheet, "Stamp Documents", JSON.stringify(documents));
  
  return {
    status: "success",
    message: "Muhuri umehifadhiwa kikamilifu"
  };
}

function deleteOrganizationStamp(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  updateSetting(settingsSheet, "Organization Stamp", "");
  
  return {
    status: "success",
    message: "Muhuri umeondolewa"
  };
}

// Sahihi ya Afisa Mkopo (Item 2) - inatumika Fomu ya Mkopo pekee, juu ya dash ya
// "Sahihi ya Afisa Mkopo". Kama Muhuri, HAINA "Position" - mahali pamoja tu, Ukubwa
// (Size) pekee unaobadilishwa na mtumiaji.
function updateLoanOfficerSignature(data) {
  var dbId = data.dbId;
  var signatureDataUri = data.signature || "";
  var size = parseFloat(data.size) || 60;
  
  var sizeError = _checkCellSizeLimit(signatureDataUri, "Sahihi");
  if (sizeError) {
    return {status: "error", message: sizeError};
  }
  
  if (size < 20) size = 20;
  if (size > 500) size = 500;
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  updateSetting(settingsSheet, "Loan Officer Signature", signatureDataUri);
  updateSetting(settingsSheet, "Signature Size", String(size));
  
  return {
    status: "success",
    message: "Sahihi imehifadhiwa kikamilifu"
  };
}

function deleteLoanOfficerSignature(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  updateSetting(settingsSheet, "Loan Officer Signature", "");
  
  return {
    status: "success",
    message: "Sahihi imeondolewa"
  };
}

// Inatengeneza HTML ya Logo (endapo ipo NA imewezeshwa kwa "docType" hii), ikiwekwa
// kwenye "header" ya juu ya hati, kulingana na Upande (Position) na Ukubwa (Size)
// alizoweka mtumiaji. Inarudisha "" (tupu) endapo hakuna Logo, ili muundo wa PDF ubaki
// kama ulivyo sasa (Item 4: Ukubwa wa Logo unabadilishwa na mtumiaji).
// docType ni moja ya: "form" (Fomu), "contract" (Mkataba), "report" (Ripoti).
function _getLogoHeaderHtml(settings, docType) {
  var logo = settings["Organization Logo"] || "";
  if (!logo) return "";
  
  var logoDocs = [];
  try {
    logoDocs = JSON.parse(settings["Logo Documents"] || "[\"form\",\"contract\",\"report\"]");
  } catch (e) {
    logoDocs = ["form", "contract", "report"];
  }
  if (logoDocs.indexOf(docType) === -1) return "";
  
  var position = settings["Logo Position"] || "left";
  var size = parseFloat(settings["Logo Size"]) || 55;
  var imgTag = '<img src="' + logo + '" style="height:' + size + 'px; width:auto; max-width:260px; object-fit:contain;" />';
  
  // "Kushoto na Kulia" (both): Logo ile ile inaonekana PANDE ZOTE MBILI kwa wakati
  // mmoja (kushoto na kulia) ndani ya "header" moja
  if (position === "both") {
    return '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">' +
      imgTag + imgTag + '</div>';
  }
  
  var justify = position === "center" ? "center" : (position === "right" ? "flex-end" : "flex-start");
  
  return '<div style="display:flex; justify-content:' + justify + '; margin-bottom:8px;">' + imgTag + '</div>';
}

// Inatengeneza <img> YA MOJA KWA MOJA (bila "div" ya kufunika, bila background ya
// ziada) ya Muhuri, kwa ajili ya kuwekwa SEHEMU MAALUMU za hati (siyo "header" ya juu
// kama Logo): TAREHE YA MAOMBI na Muhuri wa Kikundi/Shirika kwenye Fomu; MKOPESHAJI
// kwenye Mkataba. Inarudisha "" (tupu) endapo hakuna Muhuri au haijawezeshwa kwa
// "docType" hii - Item 1/2/3.
function _getStampImgHtml(settings, docType) {
  var stamp = settings["Organization Stamp"] || "";
  if (!stamp) return "";
  
  var stampDocs = [];
  try {
    stampDocs = JSON.parse(settings["Stamp Documents"] || "[\"form\",\"contract\",\"report\"]");
  } catch (e) {
    stampDocs = ["form", "contract", "report"];
  }
  if (stampDocs.indexOf(docType) === -1) return "";
  
  var size = parseFloat(settings["Stamp Size"]) || 60;
  
  return '<img src="' + stamp + '" style="height:' + size + 'px; width:auto; max-width:' + size + 'px; object-fit:contain; display:inline-block; vertical-align:middle;" />';
}

// Inatengeneza Muhuri wa "overlay" - unaoelea JUU ya maandishi/dash bila KUCHUKUA
// NAFASI kwenye mpangilio wa ukurasa (haisukumi chochote kando au chini). Inatumia
// "position:absolute" ili Muhuri ukae juu tu, kama mhuri halisi unavyokaa juu ya karatasi
// bila kubadilisha muundo wa maandishi yaliyopo. Sehemu inayotumia hii LAZIMA iwe na
// "position:relative" ili Muhuri ujue anakoelea. Item 1/2: hakuna background ya ziada,
// picha inaonekana kama ilivyopakiwa.
function _getStampOverlayHtml(settings, docType) {
  var stamp = settings["Organization Stamp"] || "";
  if (!stamp) return "";
  
  var stampDocs = [];
  try {
    stampDocs = JSON.parse(settings["Stamp Documents"] || "[\"form\",\"contract\",\"report\"]");
  } catch (e) {
    stampDocs = ["form", "contract", "report"];
  }
  if (stampDocs.indexOf(docType) === -1) return "";
  
  // Muhuri sasa ni "transparent" (bila background) - hivyo mtumiaji anaweza kuweka
  // Ukubwa wowote anaotaka (hadi 500px) bila kufunika chochote, kwa kuwa ni sehemu
  // za "ink" pekee (zisizo transparent) ndizo zinazoonekana
  var stampSize = parseFloat(settings["Stamp Size"]) || 60;
  
  var imgHtml = '<img src="' + stamp + '" style="height:' + stampSize + 'px; width:auto; max-width:' + stampSize + 'px; object-fit:contain;" />';
  
  return '<div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); ' +
    'z-index:5; pointer-events:none; display:flex; align-items:center; justify-content:center;">' + imgHtml + '</div>';
}

// Sahihi ya Afisa Mkopo (Item 2) - "overlay" juu ya dash ya "Sahihi ya Afisa Mkopo"
// kwenye Fomu ya Mkopo, bila kuchukua nafasi kwenye mpangilio (kama Muhuri). Sehemu
// inayotumia hii LAZIMA iwe na "position:relative".
function _getSignatureOverlayHtml(settings) {
  var signature = settings["Loan Officer Signature"] || "";
  if (!signature) return "";
  
  var size = parseFloat(settings["Signature Size"]) || 60;
  
  var imgHtml = '<img src="' + signature + '" style="height:' + size + 'px; width:auto; max-width:' + size + 'px; object-fit:contain;" />';
  
  return '<div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); ' +
    'z-index:5; pointer-events:none; display:flex; align-items:center; justify-content:center;">' + imgHtml + '</div>';
}

function _loanDocStyles() {
  return `
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.5;
      color: #2c3e50;
      margin: 0;
      padding: 25px;
      font-size: 12px;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .doc-header {
      text-align: center;
      background: linear-gradient(135deg, #0f2942 0%, #1a5276 100%) !important;
      color: white !important;
      padding: 18px 15px;
      border-radius: 6px;
      margin-bottom: 20px;
    }
    .doc-header h1 { margin: 0 0 4px 0; font-size: 18px; font-weight: 700; }
    .doc-header h2 { margin: 0; font-size: 15px; font-weight: 700; color: #d4af37 !important; }
    /* Item 3: Sehemu ilipo Logo isiwe na background ya Header - class hii inaongezwa
       TU pale Logo ipo, ili wasio na Logo waendelee kuona Header kama ilivyo */
    .doc-header.no-bg-header {
      background: none !important;
      box-shadow: none !important;
    }
    .doc-header.no-bg-header h1,
    .doc-header.no-bg-header h2 {
      color: #1a5276 !important;
    }
    .section-title {
      background-color: #1a5276 !important;
      color: white !important;
      padding: 6px 12px;
      margin: 18px 0 10px 0;
      border-radius: 3px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.3px;
    }
    .field-row {
      display: table;
      width: 100%;
      margin-bottom: 8px;
    }
    .field-row .field {
      display: table-cell;
      width: 50%;
      padding: 6px 10px 6px 0;
      vertical-align: bottom;
    }
    .field-label {
      font-size: 10px;
      color: #55606b;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 2px;
    }
    .field-value {
      border-bottom: 1.5px solid #2c3e50;
      padding: 3px 2px;
      min-height: 16px;
      font-size: 12px;
      font-weight: 600;
    }
    .clause {
      margin-bottom: 12px;
    }
    .clause-title {
      font-weight: 700;
      color: #1a5276;
      font-size: 12px;
      margin-bottom: 4px;
    }
    .clause-text {
      text-align: justify;
      font-size: 11.5px;
      color: #333;
    }
    .signature-block {
      display: table;
      width: 100%;
      margin-top: 40px;
      border-spacing: 20px 0;
    }
    .signature-cell {
      display: table-cell;
      width: 50%;
      text-align: center;
      vertical-align: top;
    }
    .signature-line {
      border-top: 1.5px solid #2c3e50;
      margin-top: 40px;
      padding-top: 6px;
      font-size: 10px;
      color: #55606b;
    }
    .doc-footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 12px;
      border-top: 2px solid #1a5276;
      color: #7f8c9a;
      font-size: 9px;
      font-weight: 600;
    }
    .declaration-box {
      background: #f4f7fa;
      border: 1px solid #c8d6e5;
      border-left: 4px solid #1a5276;
      border-radius: 4px;
      padding: 12px 14px;
      font-size: 11px;
      text-align: justify;
      margin: 10px 0;
    }
  `;
}

// Item 3: Sehemu ya "Njia ya Kupokea Mkopo" - inaonekana kwenye Fomu na Mkataba
// TU endapo imechaguliwa (siyo ya lazima kwenye mifumo ya zamani/data za awali)
function _buildDisbursementMethodHtml(borrowerInfo) {
  var method = borrowerInfo.disbursementMethod || "";
  if (!method) return "";
  
  var detailLabel = "";
  var detailValue = "";
  if (method === "Simu") {
    detailLabel = "Namba ya Simu (Pesa)";
    detailValue = borrowerInfo.mobileMoneyNumber || "&nbsp;";
  } else if (method === "Bank") {
    detailLabel = "Benki / Namba ya Akaunti";
    detailValue = (borrowerInfo.bankName || "") + " / " + (borrowerInfo.bankAccountNumber || "");
  } else {
    detailLabel = "Maelezo";
    detailValue = "Fedha Taslimu (Cash)";
  }
  
  return `
    <div class="section-title">TAARIFA ZA KUPOKEA MKOPO</div>
    <div class="field-row">
      <div class="field">
        <div class="field-label">Njia ya Kupokea Mkopo</div>
        <div class="field-value">${method === "Simu" ? "Simu (Mobile Money)" : (method === "Bank" ? "Benki" : "Fedha Taslimu (Cash)")}</div>
      </div>
      <div class="field">
        <div class="field-label">${detailLabel}</div>
        <div class="field-value">${detailValue}</div>
      </div>
    </div>
    ${borrowerInfo.recipientName ? `
    <div class="field-row">
      <div class="field" style="width: 100%; background:#fff3cd; border-radius:6px; padding:8px;">
        <div class="field-label" style="color:#856404;">MUHIMU: Jina la Akaunti ya Kupokea (SI sawa na jina la mkopaji)</div>
        <div class="field-value" style="font-weight:700; color:#856404;">${borrowerInfo.recipientName}</div>
      </div>
    </div>` : ''}
  `;
}

function createLoanApplicationFormHTML(organizationName, borrowerInfo, loanAmount, loanPurpose, repaymentPeriod, financials, customDeclaration, logoHtml, settings) {
  // Muhuri (Item 1/2): unakaa JUU YA DASH ya "Muhuri wa Kikundi/Shirika" pekee (siyo
  // kwenye Tarehe ya Maombi tena) - <img> ya moja kwa moja, bila "div" ya background ya ziada
  var stampImgForm = _getStampOverlayHtml(settings, 'form');
  var signatureImgForm = _getSignatureOverlayHtml(settings);
  var today = new Date().toLocaleDateString('sw-TZ', {year: 'numeric', month: 'long', day: 'numeric'});
  var interestRate = financials.interestRate;
  var interestAmount = financials.interestAmount;
  var totalRepayable = financials.totalToPay;
  var dueDateFormatted = financials.dueDate.toLocaleDateString('sw-TZ', {year: 'numeric', month: 'long', day: 'numeric'});
  
  // Muonekano wa Kiwango cha Riba - RAHISI kwa mteja (bila kuonesha Multiplier wala
  // vipindi/"periods" - hesabu za ndani hazipaswi kuonekana kwa wateja, Item 4)
  var rateDisplayText = interestRate + "% = " + formatCurrencyTZS(interestAmount);
  
  var declarationText = customDeclaration || _defaultLoanFormDeclaration();
  var filledDeclaration = _fillLoanDocPlaceholders(declarationText, {
    "KIASI_MKOPO": formatCurrencyTZS(loanAmount),
    "RIBA_PERCENT": String(interestRate),
    "RIBA_KIASI": formatCurrencyTZS(interestAmount),
    "JUMLA_KULIPA": formatCurrencyTZS(totalRepayable),
    "MUDA_MAREJESHO": repaymentPeriod || "_________________",
    "SABABU_MKOPO": loanPurpose || "_________________",
    "MKOPESHAJI": organizationName,
    "MKOPAJI": borrowerInfo.name,
    "TAREHE": today,
    "TAREHE_KUREJESHA": dueDateFormatted
  });
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Fomu ya Maombi ya Mkopo</title>
      <style>${_loanDocStyles()}</style>
    </head>
    <body>
      <div class="doc-header${logoHtml ? ' no-bg-header' : ''}">
        ${logoHtml || ''}
        <h1>${organizationName.toUpperCase()}</h1>
        <h2>FOMU YA MAOMBI YA MKOPO</h2>
      </div>
      
      <div class="field-row">
        <div class="field">
          <div class="field-label">Tarehe ya Maombi</div>
          <div class="field-value">${today}</div>
        </div>
        <div class="field">
          <div class="field-label">Namba ya Fomu</div>
          <div class="field-value">${new Date().getTime().toString().slice(-8)}</div>
        </div>
      </div>
      
      <div class="section-title">SEHEMU A: TAARIFA BINAFSI ZA MKOPAJI</div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Jina Kamili</div>
          <div class="field-value">${borrowerInfo.name}</div>
        </div>
        <div class="field">
          <div class="field-label">Namba ya Simu</div>
          <div class="field-value">${borrowerInfo.phone || '&nbsp;'}</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Namba ya Kitambulisho (NIDA)</div>
          <div class="field-value">${borrowerInfo.idNumber || '&nbsp;'}</div>
        </div>
        <div class="field">
          <div class="field-label">Anwani</div>
          <div class="field-value">${borrowerInfo.address || '&nbsp;'}</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Kazi/Shughuli ya Kiuchumi</div>
          <div class="field-value">${borrowerInfo.occupation || '&nbsp;'}</div>
        </div>
        <div class="field">
          <div class="field-label">Kipato cha Kila Mwezi (TZS)</div>
          <div class="field-value">${borrowerInfo.income ? formatCurrencyTZS(borrowerInfo.income) : '&nbsp;'}</div>
        </div>
      </div>
      
      <div class="section-title">SEHEMU B: TAARIFA ZA MKOPO UNAOOMBWA</div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Kiasi cha Mkopo Kinachoombwa (TZS)</div>
          <div class="field-value">${formatCurrencyTZS(loanAmount)}</div>
        </div>
        <div class="field">
          <div class="field-label">Kiwango cha Riba</div>
          <div class="field-value">${rateDisplayText}</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Muda wa Marejesho</div>
          <div class="field-value">${repaymentPeriod || '&nbsp;'}</div>
        </div>
        <div class="field">
          <div class="field-label">Jumla ya Kulipa (Mtaji + Riba)</div>
          <div class="field-value">${formatCurrencyTZS(totalRepayable)}</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Tarehe ya Kurejesha (Inayotarajiwa)</div>
          <div class="field-value">${dueDateFormatted}</div>
        </div>
        <div class="field" style="width: 100%;">
          <div class="field-label">Sababu/Matumizi ya Mkopo</div>
          <div class="field-value">${loanPurpose || '&nbsp;'}</div>
        </div>
      </div>
      
      ${_buildDisbursementMethodHtml(borrowerInfo)}
      
      <div class="section-title">SEHEMU C: TAARIFA ZA MDHAMINI</div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Jina Kamili la Mdhamini</div>
          <div class="field-value">${borrowerInfo.guarantorName || '&nbsp;'}</div>
        </div>
        <div class="field">
          <div class="field-label">Namba ya Simu ya Mdhamini</div>
          <div class="field-value">${borrowerInfo.guarantorPhone || '&nbsp;'}</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Uhusiano na Mkopaji</div>
          <div class="field-value">${borrowerInfo.guarantorRelationship || '&nbsp;'}</div>
        </div>
        <div class="field">
          <div class="field-label">Sahihi ya Mdhamini</div>
          <div class="field-value">&nbsp;</div>
        </div>
      </div>
      
      <div class="section-title">SEHEMU D: TAMKO LA MKOPAJI</div>
      <div class="declaration-box">
        ${filledDeclaration}
      </div>
      
      <div class="signature-block">
        <div class="signature-cell">
          <div class="signature-line">Sahihi ya Mkopaji &nbsp;&nbsp;&nbsp; Tarehe: ___________</div>
        </div>
        <div class="signature-cell" style="position:relative;">
          ${signatureImgForm}
          <div class="signature-line">Sahihi ya Afisa Mkopo &nbsp;&nbsp;&nbsp; Tarehe: ___________</div>
        </div>
      </div>
      
      <div class="signature-block">
        <div class="signature-cell">
          <div class="signature-line">Sahihi ya Mwenyekiti/Katibu &nbsp;&nbsp;&nbsp; Tarehe: ___________</div>
        </div>
        <div class="signature-cell" style="position:relative;">
          ${stampImgForm}
          <div class="signature-line">Muhuri wa Kikundi/Shirika</div>
        </div>
      </div>
      
      <div class="doc-footer">
        <p>FOMU HII IMEANDALIWA NA ${organizationName.toUpperCase()}</p>
      </div>
    </body>
    </html>
  `;
}

// Item 3: Sehemu ya "Njia ya Kupokea Mkopo" kwa muundo wa Mkataba (clause-style,
// tofauti na muundo wa "field-table" wa Fomu) - inaonekana TU endapo imechaguliwa
function _buildDisbursementMethodContractHtml(borrowerInfo) {
  var method = borrowerInfo.disbursementMethod || "";
  if (!method) return "";
  
  var methodText = method === "Simu"
    ? "Simu (Mobile Money) - Namba: " + (borrowerInfo.mobileMoneyNumber || "_________________")
    : method === "Bank"
      ? "Benki: " + (borrowerInfo.bankName || "_________________") + " - Namba ya Akaunti: " + (borrowerInfo.bankAccountNumber || "_________________")
      : "Fedha Taslimu (Cash)";
  
  return `
    <div class="clause">
      <div class="clause-title">NJIA YA KUPOKEA MKOPO</div>
      <div class="clause-text">MKOPAJI atapokea kiasi cha mkopo kilichoidhinishwa kupitia: ${methodText}${borrowerInfo.recipientName ? ' - Jina la Akaunti ya Kupokea (SI sawa na jina la MKOPAJI): ' + borrowerInfo.recipientName : ''}</div>
    </div>
  `;
}

function createLoanContractHTML(organizationName, borrowerInfo, loanAmount, loanPurpose, repaymentPeriod, financials, customClauses, penaltyPercent, customIntro, customClosing, logoHtml, settings) {
  // Muhuri (Item 3): unakaa JUU YA DASH ya sahihi ya MKOPESHAJI (siyo chini yake) -
  // <img> ya moja kwa moja, bila "div" ya background ya ziada
  var stampImgContract = _getStampOverlayHtml(settings, 'contract');
  var today = new Date().toLocaleDateString('sw-TZ', {year: 'numeric', month: 'long', day: 'numeric'});
  var interestRate = financials.interestRate;
  var interestAmount = financials.interestAmount;
  var totalRepayable = financials.totalToPay;
  var dueDateFormatted = financials.dueDate.toLocaleDateString('sw-TZ', {year: 'numeric', month: 'long', day: 'numeric'});
  
  var clauses = (customClauses && customClauses.length > 0) ? customClauses : _defaultLoanContractClauses();
  var placeholderVars = {
    "KIASI_MKOPO": formatCurrencyTZS(loanAmount),
    "RIBA_PERCENT": String(interestRate),
    "RIBA_KIASI": formatCurrencyTZS(interestAmount),
    "JUMLA_KULIPA": formatCurrencyTZS(totalRepayable),
    "MUDA_MAREJESHO": repaymentPeriod || "_________________",
    "SABABU_MKOPO": loanPurpose || "_________________",
    "MKOPESHAJI": organizationName,
    "MKOPAJI": borrowerInfo.name,
    "TAREHE": today,
    "TAREHE_KUREJESHA": dueDateFormatted,
    "ADHABU_PERCENT": String(penaltyPercent || 0),
    "NIDA_MKOPAJI": borrowerInfo.idNumber || "_________________",
    "SIMU_MKOPAJI": borrowerInfo.phone || "_________________",
    "ANWANI_MKOPAJI": borrowerInfo.address || "_________________",
    "KAZI_MKOPAJI": borrowerInfo.occupation || "_________________",
    "KIPATO_MKOPAJI": borrowerInfo.income ? formatCurrencyTZS(borrowerInfo.income) : "_________________",
    "JINA_MDHAMINI": borrowerInfo.guarantorName || "_________________",
    "SIMU_MDHAMINI": borrowerInfo.guarantorPhone || "_________________",
    "UHUSIANO_MDHAMINI": borrowerInfo.guarantorRelationship || "_________________"
  };
  
  var clausesHtml = clauses.map(function(c) {
    return `
      <div class="clause">
        <div class="clause-title">${c.title}</div>
        <div class="clause-text">${_fillLoanDocPlaceholders(c.text, placeholderVars)}</div>
      </div>`;
  }).join('');
  
  var introText = (customIntro && customIntro.trim()) ? customIntro : _defaultLoanContractIntro();
  var filledIntro = _fillLoanDocPlaceholders(introText, placeholderVars);
  
  var closingText = (customClosing && customClosing.trim()) ? customClosing : _defaultLoanContractClosing();
  var filledClosing = _fillLoanDocPlaceholders(closingText, placeholderVars);
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Mkataba wa Mkopo</title>
      <style>${_loanDocStyles()}</style>
    </head>
    <body>
      <div class="doc-header${logoHtml ? ' no-bg-header' : ''}">
        ${logoHtml || ''}
        <h1>${organizationName.toUpperCase()}</h1>
        <h2>MKATABA WA MKOPO</h2>
      </div>
      
      <div class="clause-text">${filledIntro}</div>
      
      ${_buildDisbursementMethodContractHtml(borrowerInfo)}
      
      ${clausesHtml}
      
      <div class="clause-text" style="margin-top: 20px;">${filledClosing}</div>
      
      <div class="signature-block">
        <div class="signature-cell">
          <div class="signature-line">MKOPAJI: ${borrowerInfo.name}</div>
        </div>
        <div class="signature-cell" style="position:relative;">
          ${stampImgContract}
          <div class="signature-line">MKOPESHAJI: ${organizationName}</div>
        </div>
      </div>
      
      <div class="signature-block">
        <div class="signature-cell">
          <div class="signature-line">SHAHIDI 1: Jina na Sahihi</div>
        </div>
        <div class="signature-cell">
          <div class="signature-line">SHAHIDI 2: Jina na Sahihi</div>
        </div>
      </div>
      
      <div class="doc-footer">
        <p>MKATABA HUU UMEANDALIWA NA ${organizationName.toUpperCase()}</p>
      </div>
    </body>
    </html>
  `;
}

function listLoans(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var loansSheet = ss.getSheetByName("Loans");
  var settingsSheet = ss.getSheetByName("Settings");
  var loanPaymentsSheet = ss.getSheetByName("LoanPayments");
  
  if (!loansSheet) {
    return {status: "error", message: "Loans sheet not found"};
  }
  
  var penaltyPercent = 0;
  if (settingsSheet) {
    var settingsForPenalty = getSettings(settingsSheet);
    penaltyPercent = parseFloat(settingsForPenalty["Late Payment Penalty Percent"]) || 0;
  }
  
  var loanPaymentsValues = null;
  var loanPaymentsHeaders = null;
  if (loanPaymentsSheet) {
    var lpAll = loanPaymentsSheet.getDataRange().getValues();
    loanPaymentsHeaders = lpAll.shift();
    loanPaymentsValues = lpAll;
  }
  
  // Item: "join" na Members sheet ili kila mkopo uweze kuonesha Picha ya Wasifu ya
  // mkopaji wake (inatumika kwenye "TAARIFA ZA MIKOPO" na maeneo mengine)
  var memberPhotoById = {};
  var membersSheetForPhotos = ss.getSheetByName("Members");
  if (membersSheetForPhotos) {
    var memberValuesForPhotos = membersSheetForPhotos.getDataRange().getValues();
    var memberHeadersForPhotos = memberValuesForPhotos[0];
    var photoColIdx = memberHeadersForPhotos.indexOf("Profile Picture");
    if (photoColIdx !== -1) {
      for (var mp = 1; mp < memberValuesForPhotos.length; mp++) {
        memberPhotoById[memberValuesForPhotos[mp][0]] = memberValuesForPhotos[mp][photoColIdx];
      }
    }
  }
  
  var values = loansSheet.getDataRange().getValues();
  var headers = values.shift();
  var loans = [];
  
  // Item 1: Sasisha data za ZAMANI kiotomatiki
  _autoMigrateEncryption(loansSheet, headers, values, ["Member Name", "Mobile Money Number", "Bank Account Number", "Recipient Name"]);
  
  for (var i = 0; i < values.length; i++) {
    var loan = {};
    for (var j = 0; j < headers.length; j++) {
      loan[headers[j]] = values[i][j];
    }
    loan["Member Name"] = _decryptPII(loan["Member Name"]);
    loan["Mobile Money Number"] = _decryptPII(loan["Mobile Money Number"]);
    loan["Bank Account Number"] = _decryptPII(loan["Bank Account Number"]);
    loan["Recipient Name"] = _decryptPII(loan["Recipient Name"]);
    loan["Member Photo"] = memberPhotoById[loan["Member ID"]] || "";
    
    // Ongezeko la Kutokulipa kwa Wakati: endapo mkopo bado "Active" na Tarehe ya Kurejesha
    // imepita, ongeza "Ongezeko" kiotomatiki kwa kila mwezi uliochelewa (kulingana na
    // "Late Payment Penalty Percent" kwenye Mipangilio) - HALISI (baada ya kutoa
    // ongezeko ambalo tayari limeshalipwa)
    var currentBalance = parseFloat(loan["Balance"]) || 0;
    var penaltyInfo = _calculateLoanPenalty(loan, penaltyPercent, loanPaymentsValues, loanPaymentsHeaders);
    
    loan["Penalty Amount"] = penaltyInfo.outstandingPenalty;
    loan["Months Overdue"] = penaltyInfo.monthsOverdue;
    loan["Penalty Paid So Far"] = penaltyInfo.penaltyPaidSoFar;
    loan["Balance With Penalty"] = currentBalance + penaltyInfo.outstandingPenalty;
    
    loans.push(loan);
  }
  
  return {status: "success", loans: loans, total: loans.length, penaltyPercent: penaltyPercent};
}

// ============ Categories - Mfumo Kamili (Item 1-4) ============
// Categories ZOTE (za Mfumo/built-in NA za mtumiaji) sasa zinahifadhiwa Database, na
// mtumiaji anaweza: (a) kuongeza mpya, (b) kudhibiti zipi zionekane kwenye Gundua, (c)
// kuondoa YOYOTE - hakuna Category ya kudumu.
//
// MUHIMU (usalama wa fedha): "Category" na "Mfuko" (Fund) ni vitu VIWILI TOFAUTI
// kabisa kwenye database. Category ni LEBO tu inayochaguliwa wakati wa kuingiza
// muamala MPYA. Mfuko (Funds sheet) ni sehemu INAYOSHIKILIA FEDHA HALISI (Salio),
// tofauti kabisa. Kuondoa Category "Akiba" kwenye orodha hii KUNAACHA Mfuko wa Akiba
// (na Salio lake lote, historia yote ya miamala, na matumizi yake kwenye Mikopo)
// BILA KUGUSWA KABISA - kunazuia TU chaguo hilo lisionekane tena wakati wa
// KUINGIZA MUAMALA MPYA WA MAPATO. Hii ndiyo njia salama ya kutii ombi la
// "Category zote ziondolewe" bila kuhatarisha fedha za wanachama.
var DEFAULT_BUILTIN_INCOME_CATEGORIES = ["Mchango wa Mwanachama", "Akiba", "Hisa",
  "Ada ya Uanachama", "Faini"];
var DEFAULT_BUILTIN_EXPENSE_CATEGORIES = ["Malipo ya Mkopo", "Uendeshaji", "Mikutano",
  "Vifaa vya Ofisi", "Mengineyo"];
// Category hizi TANO pekee ndizo zinazolingana na Mfuko halisi (Fund) wenye Salio -
// hii inatumika TU kuamua "Gundua" (kadi ipi ionekane), SIYO kuzuia uondoaji
var FUND_BACKED_CATEGORIES = ["Akiba", "Hisa", "Faini", "Ada ya Uanachama", "Riba ya Mkopo", "Mchango wa Mwanachama"];

// Inasoma orodha ya "Custom Income/Expense Categories" - inakubali muundo wa ZAMANI
// (array ya "strings" pekee) NA muundo MPYA (array ya {name, showOnDiscover}), ili
// akaunti za zamani zisiharibike (backward compatibility)
function _parseCategoryList(jsonStr) {
  var raw = [];
  try {
    raw = JSON.parse(jsonStr || "[]");
  } catch (e) {
    raw = [];
  }
  return raw.map(function(item) {
    if (typeof item === "string") {
      return {name: item, showOnDiscover: true};
    }
    return {name: item.name, showOnDiscover: item.showOnDiscover !== false};
  });
}

// Inarudisha orodha KAMILI ya Categories (za Mfumo + za mtumiaji) kwa aina fulani
// (Income/Expense), ikiwa na "showOnDiscover" na "isProtected" kwa kila moja - Item
// 1/2/3/4. Hii ndiyo CHANZO KIMOJA cha ukweli kinachotumika na Settings UI (list ya
// kuhariri) NA dropdown za fomu za Miamala (baada ya kuondoa zilizofutwa)
function getSavingsCategoriesFull(data) {
  var dbId = data.dbId;
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  var settings = getSettings(settingsSheet);
  
  var removedBuiltins = [];
  try {
    removedBuiltins = JSON.parse(settings["Removed Builtin Categories"] || "[]");
  } catch (e) {
    removedBuiltins = [];
  }
  var fundVisibility = {};
  try {
    fundVisibility = JSON.parse(settings["Fund Discover Visibility"] || "{}");
  } catch (e) {
    fundVisibility = {};
  }
  
  // Icons za Mifuko (kwa ajili ya Category zenye Mfuko - kuonesha icon halisi
  // kwenye orodha na "pre-fill" modal ya kuhariri - Item 4)
  var fundIcons = {};
  var fundsSheet = ss.getSheetByName("Funds");
  if (fundsSheet) {
    var fundsValuesForIcons = fundsSheet.getDataRange().getValues();
    for (var fi = 1; fi < fundsValuesForIcons.length; fi++) {
      fundIcons[fundsValuesForIcons[fi][1]] = fundsValuesForIcons[fi][2];
    }
  }
  
  function buildList(builtins, customJson, type) {
    var customList = _parseCategoryList(customJson);
    var customNames = customList.map(function(c) { return c.name; });
    var result = [];
    
    builtins.forEach(function(name) {
      if (removedBuiltins.indexOf(name) !== -1) return; // mtumiaji ameshaiondoa
      // Kwa Categories za "pool" (Akiba/Hisa/Faini/n.k), mwonekano kwenye Gundua
      // unatoka kwenye "Fund Discover Visibility" (kwa sababu ni kadi za Mfuko);
      // kwa zisizo za pool (Mchango wa Mwanachama, Malipo ya Mkopo, n.k) hazina
      // kadi kwenye Gundua kwa asili (siyo Mfuko), hivyo hazihitaji "toggle".
      // HAKUNA Category ya kudumu - ZOTE zinaweza kuondolewa (isProtected: false).
      var isFundBacked = FUND_BACKED_CATEGORIES.indexOf(name) !== -1;
      result.push({
        name: name,
        showOnDiscover: isFundBacked ? (fundVisibility[name] !== false) : null,
        isProtected: false,
        isBuiltin: true,
        isFundBacked: isFundBacked,
        icon: fundIcons[name] || null
      });
    });
    
    customList.forEach(function(c) {
      result.push({
        name: c.name,
        showOnDiscover: type === "income" ? c.showOnDiscover : null,
        isProtected: false,
        isBuiltin: false,
        isFundBacked: type === "income", // Category za Mapato za mtumiaji zote zina Mfuko wake
        icon: fundIcons[c.name] || null
      });
    });
    
    return result;
  }
  
  var interestFundNameCurrent = settings["Interest Fund Name"] || "Riba ya Mkopo";
  
  return {
    status: "success",
    incomeCategories: buildList(DEFAULT_BUILTIN_INCOME_CATEGORIES, settings["Custom Income Categories"], "income"),
    expenseCategories: buildList(DEFAULT_BUILTIN_EXPENSE_CATEGORIES, settings["Custom Expense Categories"], "expense"),
    interestFundName: interestFundNameCurrent,
    interestFundIcon: fundIcons[interestFundNameCurrent] || "fa-percentage"
  };
}

// Item 2/3: badilisha kama Category ionekane kwenye Gundua - inafanya kazi kwa
// Categories za mfumo (pool) NA za mtumiaji
function updateCategoryDiscoverVisibility(data) {
  var dbId = data.dbId;
  var categoryName = (data.categoryName || "").toString().trim();
  var categoryType = data.categoryType; // "income" au "expense"
  var showOnDiscover = data.showOnDiscover === true;
  
  if (!categoryName) {
    return {status: "error", message: "Jina la Category ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  var settings = getSettings(settingsSheet);
  
  var isFundBacked = FUND_BACKED_CATEGORIES.indexOf(categoryName) !== -1;
  
  if (isFundBacked) {
    // Category ya "pool" (Mfuko wa mfumo) - hifadhi kwenye "Fund Discover Visibility"
    var fundVisibility = {};
    try {
      fundVisibility = JSON.parse(settings["Fund Discover Visibility"] || "{}");
    } catch (e) {
      fundVisibility = {};
    }
    fundVisibility[categoryName] = showOnDiscover;
    updateSetting(settingsSheet, "Fund Discover Visibility", JSON.stringify(fundVisibility));
  } else if (categoryType === "income") {
    // Category ya Mapato ya mtumiaji - ina Mfuko wake wenyewe pia
    var customList = _parseCategoryList(settings["Custom Income Categories"]);
    var found = false;
    customList.forEach(function(c) {
      if (c.name === categoryName) {
        c.showOnDiscover = showOnDiscover;
        found = true;
      }
    });
    if (!found) {
      return {status: "error", message: "Category haikupatikana"};
    }
    updateSetting(settingsSheet, "Custom Income Categories", JSON.stringify(customList));
  } else {
    return {status: "error", message: "Category za Matumizi hazina kadi kwenye Gundua"};
  }
  
  return {status: "success", message: "Mwonekano wa Gundua umesasishwa"};
}

// Item 4: ondoa Category - ZILIZOLINDWA (protected) HAZIWEZI kuondolewa kamwe
// Item 4/5: Hariri Category (jina na/au icon) - MABADILIKO YANASAMBAA SEHEMU ZOTE
// ilipotumika: Funds sheet, Transactions (Category NA Fund column - ikiwemo
// michango iliyogawanywa), Loans (Source Fund), na Settings zote zinazohusika
// (Custom Categories, Split Categories, Allocation Groups, Fund Discover
// Visibility, Removed Builtin Categories).
// Item 2: "Riba ya Mkopo" ndiyo Mfuko WA PEKEE wa "msingi" unaobaki - hii ni function
// maalum (siyo editSavingsCategory ya kawaida, kwa sababu Riba ya Mkopo SIYO Category
// inayochaguliwa na mtumiaji - ni Mfuko unaotozwa moja kwa moja na recordLoanRepayment).
// Inasasisha jina/icon KILA MAHALI palipotumika bila kuvunja utozaji wa Riba ya Mikopo
// mipya (angalia Setting "Interest Fund Name" inayotumika badala ya jina gumu popote).
function editInterestFundNameIcon(data) {
  var dbId = data.dbId;
  var newName = (data.newName || "").toString().trim();
  var newIcon = (data.newIcon || "").toString().trim();
  
  if (!newName) {
    return {status: "error", message: "Jina la Mfuko ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  var fundsSheet = ss.getSheetByName("Funds");
  if (!settingsSheet || !fundsSheet) {
    return {status: "error", message: "Sheets zinazohitajika hazikupatikana"};
  }
  var settings = getSettings(settingsSheet);
  var oldName = settings["Interest Fund Name"] || "Riba ya Mkopo";
  var nameChanged = oldName !== newName;
  
  if (nameChanged) {
    var fullCats = getSavingsCategoriesFull({dbId: dbId});
    var allNames = (fullCats.incomeCategories || []).map(function(c) { return c.name; })
      .concat((fullCats.expenseCategories || []).map(function(c) { return c.name; }));
    if (allNames.indexOf(newName) !== -1) {
      return {status: "error", message: "Jina \"" + newName + "\" tayari linatumika na Category/Mfuko mwingine"};
    }
  }
  
  updateSetting(settingsSheet, "Interest Fund Name", newName);
  
  var fundsValues = fundsSheet.getDataRange().getValues();
  var fundRow = _findFundRow(fundsValues, oldName);
  if (fundRow !== -1) {
    if (nameChanged) fundsSheet.getRange(fundRow + 1, 2).setValue(newName);
    if (newIcon) fundsSheet.getRange(fundRow + 1, 3).setValue(newIcon);
  }
  
  if (nameChanged) {
    try {
      var fundVisibility = JSON.parse(settings["Fund Discover Visibility"] || "{}");
      if (fundVisibility.hasOwnProperty(oldName)) {
        fundVisibility[newName] = fundVisibility[oldName];
        delete fundVisibility[oldName];
        updateSetting(settingsSheet, "Fund Discover Visibility", JSON.stringify(fundVisibility));
      }
    } catch (e) {}
    
    var transactionsSheet = ss.getSheetByName("Transactions");
    if (transactionsSheet && transactionsSheet.getLastRow() > 1) {
      var numDataRows = transactionsSheet.getLastRow() - 1;
      var txValues = transactionsSheet.getDataRange().getValues();
      var txHeaders = txValues[0];
      var fundColIdx = txHeaders.indexOf("Fund");
      
      if (fundColIdx !== -1) {
        var escapedOldName = oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var fundCellPattern = new RegExp('(^|,\\s*)' + escapedOldName + '(?=:|,|$)');
        var fundChanged = false;
        var newFundColumn = [];
        
        for (var r = 1; r < txValues.length; r++) {
          var fundVal = txValues[r][fundColIdx];
          if (typeof fundVal === "string" && fundVal.indexOf(oldName) !== -1 && fundCellPattern.test(fundVal)) {
            fundVal = fundVal.replace(fundCellPattern, '$1' + newName);
            fundChanged = true;
          }
          newFundColumn.push([fundVal]);
        }
        
        if (fundChanged) {
          transactionsSheet.getRange(2, fundColIdx + 1, numDataRows, 1).setValues(newFundColumn);
        }
      }
    }
  }
  
  return {
    status: "success",
    message: "Mfuko wa Riba umehaririwa kikamilifu" + (nameChanged ? " - mabadiliko yamefanyika sehemu zote ilipotumika" : "")
  };
}

function editSavingsCategory(data) {
  var dbId = data.dbId;
  var oldName = (data.oldName || "").toString().trim();
  var newName = (data.newName || "").toString().trim();
  var newIcon = (data.newIcon || "").toString().trim();
  var categoryType = data.categoryType; // "income" au "expense"
  
  if (!oldName || !newName) {
    return {status: "error", message: "Jina la Category ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  var settings = getSettings(settingsSheet);
  var nameChanged = oldName !== newName;
  
  if (nameChanged) {
    var existingFull = getSavingsCategoriesFull({dbId: dbId});
    var existingNames = (categoryType === "income" ? existingFull.incomeCategories : existingFull.expenseCategories)
      .map(function(c) { return c.name; });
    if (existingNames.indexOf(newName) !== -1) {
      return {status: "error", message: "Category yenye jina \"" + newName + "\" tayari ipo"};
    }
  }
  
  // 1) Sasisha "Custom Income/Expense Categories" (endapo Category hii ni ya mtumiaji)
  var settingKey = categoryType === "income" ? "Custom Income Categories" : "Custom Expense Categories";
  var customList = _parseCategoryList(settings[settingKey]);
  var foundInCustom = false;
  customList.forEach(function(c) {
    if (c.name === oldName) {
      c.name = newName;
      foundInCustom = true;
    }
  });
  
  // 2) Endapo ilikuwa Category ya MFUMO (builtin) na jina limebadilika - "ihamishe"
  // kuwa ya mtumiaji (custom) chini ya jina jipya, ili iendelee kuhifadhiwa
  // Database ikiwa na uhuru kamili wa kuhaririwa/kuondolewa tena baadaye (Item 5)
  var builtins = categoryType === "income" ? DEFAULT_BUILTIN_INCOME_CATEGORIES : DEFAULT_BUILTIN_EXPENSE_CATEGORIES;
  var wasBuiltin = builtins.indexOf(oldName) !== -1;
  
  if (wasBuiltin && nameChanged) {
    var removedBuiltins = [];
    try {
      removedBuiltins = JSON.parse(settings["Removed Builtin Categories"] || "[]");
    } catch (e) {
      removedBuiltins = [];
    }
    if (removedBuiltins.indexOf(oldName) === -1) removedBuiltins.push(oldName);
    updateSetting(settingsSheet, "Removed Builtin Categories", JSON.stringify(removedBuiltins));
    
    if (!foundInCustom) {
      customList.push({name: newName, showOnDiscover: true});
      foundInCustom = true;
    }
  } else if (!foundInCustom && !wasBuiltin) {
    return {status: "error", message: "Category haikupatikana"};
  }
  
  updateSetting(settingsSheet, settingKey, JSON.stringify(customList));
  
  if (nameChanged) {
    // 3) Sasisha "Fund Discover Visibility"
    try {
      var fundVisibility = JSON.parse(settings["Fund Discover Visibility"] || "{}");
      if (fundVisibility.hasOwnProperty(oldName)) {
        fundVisibility[newName] = fundVisibility[oldName];
        delete fundVisibility[oldName];
        updateSetting(settingsSheet, "Fund Discover Visibility", JSON.stringify(fundVisibility));
      }
    } catch (e) {}
    
    // 4) Sasisha "Split Categories"
    try {
      var splitCats = JSON.parse(settings["Split Categories"] || "[]");
      var splitIdx = splitCats.indexOf(oldName);
      if (splitIdx !== -1) {
        splitCats[splitIdx] = newName;
        updateSetting(settingsSheet, "Split Categories", JSON.stringify(splitCats));
      }
    } catch (e) {}
    
    // 5) Sasisha "Allocation Groups" (majina ya Mifuko ndani ya mgawo)
    try {
      var allocGroups = JSON.parse(settings["Allocation Groups"] || "[]");
      var allocChanged = false;
      allocGroups.forEach(function(g) {
        if (g.fund === oldName) {
          g.fund = newName;
          allocChanged = true;
        }
      });
      if (allocChanged) {
        updateSetting(settingsSheet, "Allocation Groups", JSON.stringify(allocGroups));
      }
    } catch (e) {}
  }
  
  // 6) Sasisha Funds sheet (jina na/au icon) - endapo Category hii ina Mfuko wake
  var fundsSheet = ss.getSheetByName("Funds");
  if (fundsSheet) {
    var fundsValues = fundsSheet.getDataRange().getValues();
    var fundRow = _findFundRow(fundsValues, oldName);
    if (fundRow !== -1) {
      if (nameChanged) {
        fundsSheet.getRange(fundRow + 1, 2).setValue(newName);
      }
      if (newIcon) {
        fundsSheet.getRange(fundRow + 1, 3).setValue(newIcon);
      }
    }
  }
  
  // 7/8) Sasisha Transactions (Category NA Fund column) na Loans (Source Fund) -
  // hii ndiyo "sehemu zote ilipotumika Category hiyo" (Item 5). Inatumia "setValues"
  // ya "batch" (safu nzima kwa mara moja) badala ya kuhariri kila "row" peke yake,
  // ili ibaki haraka hata kwa akaunti zenye miamala mingi.
  if (nameChanged) {
    var transactionsSheet = ss.getSheetByName("Transactions");
    if (transactionsSheet && transactionsSheet.getLastRow() > 1) {
      var numDataRows = transactionsSheet.getLastRow() - 1;
      var txValues = transactionsSheet.getDataRange().getValues();
      var txHeaders = txValues[0];
      var catColIdx = txHeaders.indexOf("Category");
      var fundColIdx = txHeaders.indexOf("Fund");
      
      var escapedOldName = oldName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      // Inalingana na jina la Category likiwa peke yake ndani ya "Fund" cell, mwanzoni
      // au baada ya koma (siyo sehemu ya jina lingine refu zaidi)
      var fundCellPattern = new RegExp('(^|,\\s*)' + escapedOldName + '(?=:|,|$)');
      
      var catChanged = false, fundChanged = false;
      var newCatColumn = [];
      var newFundColumn = [];
      
      for (var r = 1; r < txValues.length; r++) {
        var catVal = catColIdx !== -1 ? txValues[r][catColIdx] : "";
        if (catColIdx !== -1 && catVal === oldName) {
          catVal = newName;
          catChanged = true;
        }
        newCatColumn.push([catVal]);
        
        var fundVal = fundColIdx !== -1 ? txValues[r][fundColIdx] : "";
        if (fundColIdx !== -1 && typeof fundVal === "string" && fundVal.indexOf(oldName) !== -1 && fundCellPattern.test(fundVal)) {
          fundVal = fundVal.replace(fundCellPattern, '$1' + newName);
          fundChanged = true;
        }
        newFundColumn.push([fundVal]);
      }
      
      if (catChanged && catColIdx !== -1) {
        transactionsSheet.getRange(2, catColIdx + 1, numDataRows, 1).setValues(newCatColumn);
      }
      if (fundChanged && fundColIdx !== -1) {
        transactionsSheet.getRange(2, fundColIdx + 1, numDataRows, 1).setValues(newFundColumn);
      }
    }
    
    var loansSheet = ss.getSheetByName("Loans");
    if (loansSheet && loansSheet.getLastRow() > 1) {
      var numLoanRows = loansSheet.getLastRow() - 1;
      var loansValues = loansSheet.getDataRange().getValues();
      var loanHeaders = loansValues[0];
      var sourceFundIdx = loanHeaders.indexOf("Source Fund");
      if (sourceFundIdx !== -1) {
        var loanFundChanged = false;
        var newSourceFundColumn = [];
        for (var lr = 1; lr < loansValues.length; lr++) {
          var sfVal = loansValues[lr][sourceFundIdx];
          if (sfVal === oldName) {
            sfVal = newName;
            loanFundChanged = true;
          }
          newSourceFundColumn.push([sfVal]);
        }
        if (loanFundChanged) {
          loansSheet.getRange(2, sourceFundIdx + 1, numLoanRows, 1).setValues(newSourceFundColumn);
        }
      }
    }
  }
  
  return {
    status: "success",
    message: "Category imehaririwa kikamilifu" + (nameChanged ? " - mabadiliko yamefanyika sehemu zote ilipotumika" : "")
  };
}

function removeSavingsCategory(data) {
  var dbId = data.dbId;
  var categoryName = (data.categoryName || "").toString().trim();
  var categoryType = data.categoryType; // "income" au "expense"
  
  if (!categoryName) {
    return {status: "error", message: "Jina la Category ni lazima"};
  }
  
  // MUHIMU: Category ZOTE zinaweza kuondolewa (hakuna ya kudumu). Hii inaacha TU
  // Category isionekane tena kwenye orodha ya kuchagua wakati wa kuingiza muamala
  // MPYA - Mfuko wowote unaolingana nayo (Salio lake, historia ya miamala, na
  // matumizi yake kwenye Mikopo) HAUGUSWI KABISA, kwa sababu ni sehemu tofauti ya
  // database (Funds sheet, siyo Categories list).
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  var settings = getSettings(settingsSheet);
  
  var builtins = categoryType === "income" ? DEFAULT_BUILTIN_INCOME_CATEGORIES : DEFAULT_BUILTIN_EXPENSE_CATEGORIES;
  
  if (builtins.indexOf(categoryName) !== -1) {
    // Ni Category ya Mfumo - ongeza kwenye orodha ya "zilizoondolewa"
    var removedBuiltins = [];
    try {
      removedBuiltins = JSON.parse(settings["Removed Builtin Categories"] || "[]");
    } catch (e) {
      removedBuiltins = [];
    }
    if (removedBuiltins.indexOf(categoryName) === -1) {
      removedBuiltins.push(categoryName);
    }
    updateSetting(settingsSheet, "Removed Builtin Categories", JSON.stringify(removedBuiltins));
  } else {
    // Ni Category ya mtumiaji (custom) - ondoa kabisa kwenye orodha husika
    var settingKey = categoryType === "income" ? "Custom Income Categories" : "Custom Expense Categories";
    var customList = _parseCategoryList(settings[settingKey]);
    customList = customList.filter(function(c) { return c.name !== categoryName; });
    updateSetting(settingsSheet, settingKey, JSON.stringify(customList));
  }
  
  return {status: "success", message: "Category \"" + categoryName + "\" imeondolewa kikamilifu"};
}

// Mtumiaji anaweza kuongeza Category mpya kupitia Mipangilio. Category mpya ya
// Mapato kila moja inapata Mfuko wake wenyewe kwenye Gundua kiotomatiki (Fund Name
// === Category Name), hivyo inaingia moja kwa moja kwenye mfuko wake (isipokuwa
// ikisetiwa kugawanyika).
function addCustomIncomeCategory(data) {
  var dbId = data.dbId;
  var categoryName = (data.categoryName || "").toString().trim();
  
  if (!categoryName) {
    return {status: "error", message: "Jina la Category ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  var fundsSheet = ss.getSheetByName("Funds");
  
  if (!settingsSheet || !fundsSheet) {
    return {status: "error", message: "Sheets zinazohitajika hazikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var customCategories = _parseCategoryList(settings["Custom Income Categories"]);
  var customNames = customCategories.map(function(c) { return c.name; });
  
  var removedBuiltins = [];
  try {
    removedBuiltins = JSON.parse(settings["Removed Builtin Categories"] || "[]");
  } catch (e) {
    removedBuiltins = [];
  }
  // Category za asili (built-in) zisizoweza kuongezwa tena kama "custom" - ISIPOKUWA
  // ikiwa mtumiaji ameshaiondoa hapo awali (basi anaweza kuiongeza tena kama mpya)
  var activeBuiltins = DEFAULT_BUILTIN_INCOME_CATEGORIES.filter(function(n) { return removedBuiltins.indexOf(n) === -1; });
  
  if (activeBuiltins.indexOf(categoryName) !== -1 || customNames.indexOf(categoryName) !== -1) {
    return {status: "error", message: "Category hii tayari ipo"};
  }
  
  // MUHIMU (rekebisho la bug - Item 1): Endapo jina hili ni Category ya MFUMO
  // (builtin) ambayo mtumiaji AMESHAIONDOA hapo awali (mfano "Akiba"), na Mfuko wake
  // BADO UPO (haukufutwa kamwe - kuondoa Category hakuathiri Mfuko), basi "kuongeza"
  // hapa maana yake ni "KURUDISHA" Category hiyo - siyo kutengeneza Mfuko mpya
  // (ambayo ingeshindwa kwa sababu Mfuko wenye jina hilo tayari upo). Toa jina hili
  // kwenye "Removed Builtin Categories" badala ya kujaribu kuunda Mfuko mpya.
  if (removedBuiltins.indexOf(categoryName) !== -1) {
    var restoredBuiltins = removedBuiltins.filter(function(n) { return n !== categoryName; });
    updateSetting(settingsSheet, "Removed Builtin Categories", JSON.stringify(restoredBuiltins));
    
    // Ikiwa icon mpya imechaguliwa wakati wa "kurudisha", isasishe kwenye Mfuko wake
    if (data.categoryIcon) {
      var fundsValuesRestore = fundsSheet.getDataRange().getValues();
      var restoreFundRow = _findFundRow(fundsValuesRestore, categoryName);
      if (restoreFundRow !== -1) {
        fundsSheet.getRange(restoreFundRow + 1, 3).setValue(data.categoryIcon);
      }
    }
    
    return {
      status: "success",
      message: "Category \"" + categoryName + "\" imerudishwa kikamilifu (Mfuko wake wa awali umetumika, ikiwa na historia yote iliyokuwepo)",
      customCategories: customCategories
    };
  }
  
  // Hakiki hakuna Mfuko mwenye jina hilo tayari (Category ya mtumiaji mpya kabisa)
  var fundsValues = fundsSheet.getDataRange().getValues();
  var existingFundRow = _findFundRow(fundsValues, categoryName);
  
  if (existingFundRow !== -1) {
    // Mfuko upo tayari (mfano Category ya mtumiaji iliyoondolewa hapo awali kama
    // "custom" - angalia removeSavingsCategory) - tumia Mfuko huo huo badala ya
    // kutoa hitilafu, ili historia ya awali isipotee
    customCategories.push({name: categoryName, showOnDiscover: true});
    updateSetting(settingsSheet, "Custom Income Categories", JSON.stringify(customCategories));
    if (data.categoryIcon) {
      fundsSheet.getRange(existingFundRow + 1, 3).setValue(data.categoryIcon);
    }
    return {
      status: "success",
      message: "Category \"" + categoryName + "\" imerudishwa kikamilifu (Mfuko wake wa awali umetumika)",
      customCategories: customCategories
    };
  }
  
  // Ongeza Category kwenye orodha
  customCategories.push({name: categoryName, showOnDiscover: true});
  updateSetting(settingsSheet, "Custom Income Categories", JSON.stringify(customCategories));
  
  // Tengeneza Mfuko mpya unaolingana na Category hii kwenye Gundua
  var timestamp = new Date().getTime();
  var randomNum = Math.floor(Math.random() * 1000);
  var fundId = "FUND" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  var chosenIcon = (data.categoryIcon || "").toString().trim() || "fa-folder-open";
  fundsSheet.appendRow([fundId, categoryName, chosenIcon, 0, "Mfuko wa " + categoryName]);
  
  return {
    status: "success",
    message: "Category \"" + categoryName + "\" imeongezwa kikamilifu, pamoja na mfuko wake",
    customCategories: customCategories
  };
}

// Category za Matumizi ni "lebo" tu (chanzo cha fedha kinachaguliwa tofauti kupitia
// "source" dropdown), hivyo HAZIHITAJI kuunda Mfuko mpya - tofauti na Category za Mapato
function addCustomExpenseCategory(data) {
  var dbId = data.dbId;
  var categoryName = (data.categoryName || "").toString().trim();
  
  if (!categoryName) {
    return {status: "error", message: "Jina la Category ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var customCategories = _parseCategoryList(settings["Custom Expense Categories"]);
  var customNames = customCategories.map(function(c) { return c.name; });
  
  var removedBuiltins = [];
  try {
    removedBuiltins = JSON.parse(settings["Removed Builtin Categories"] || "[]");
  } catch (e) {
    removedBuiltins = [];
  }
  var activeBuiltins = DEFAULT_BUILTIN_EXPENSE_CATEGORIES.filter(function(n) { return removedBuiltins.indexOf(n) === -1; });
  
  if (activeBuiltins.indexOf(categoryName) !== -1 || customNames.indexOf(categoryName) !== -1) {
    return {status: "error", message: "Category hii tayari ipo"};
  }
  
  customCategories.push({name: categoryName, showOnDiscover: true});
  updateSetting(settingsSheet, "Custom Expense Categories", JSON.stringify(customCategories));
  
  return {
    status: "success",
    message: "Category ya Matumizi \"" + categoryName + "\" imeongezwa kikamilifu",
    customCategories: customCategories
  };
}

// ============ Aina za Faini (Fine Types) ============
// Mtumiaji anaweza kuongeza aina mbalimbali za faini (mfano "Faini ya Kuchelewa",
// "Faini ya Kupiga Kelele") zenye kiasi chake maalum. Aina hizi zinaonekana kwenye
// dropdown ya Category (Mapato), na pia kwenye orodha ya kuchagua faini endapo
// mtumiaji ameweka tick "Jumuisha Faini" kwa Category nyingine.
function addFineType(data) {
  var dbId = data.dbId;
  var name = (data.name || "").toString().trim();
  var amount = parseFloat(data.amount);
  
  if (!name) {
    return {status: "error", message: "Jina la aina ya faini ni lazima"};
  }
  if (!amount || amount <= 0) {
    return {status: "error", message: "Kiasi cha faini lazima kiwe zaidi ya sifuri"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var fineTypes = [];
  try {
    fineTypes = JSON.parse(settings["Fine Types"] || "[]");
  } catch (e) {
    fineTypes = [];
  }
  
  if (fineTypes.some(function(ft) { return ft.name === name; })) {
    return {status: "error", message: "Aina hii ya faini tayari ipo"};
  }
  
  fineTypes.push({name: name, amount: amount});
  updateSetting(settingsSheet, "Fine Types", JSON.stringify(fineTypes));
  
  return {
    status: "success",
    message: "Aina ya faini \"" + name + "\" imeongezwa kikamilifu",
    fineTypes: fineTypes
  };
}

function deleteFineType(data) {
  var dbId = data.dbId;
  var name = (data.name || "").toString().trim();
  
  var ss = SpreadsheetApp.openById(dbId);
  var settingsSheet = ss.getSheetByName("Settings");
  if (!settingsSheet) {
    return {status: "error", message: "Settings sheet haikupatikana"};
  }
  
  var settings = getSettings(settingsSheet);
  var fineTypes = [];
  try {
    fineTypes = JSON.parse(settings["Fine Types"] || "[]");
  } catch (e) {
    fineTypes = [];
  }
  
  var newFineTypes = fineTypes.filter(function(ft) { return ft.name !== name; });
  updateSetting(settingsSheet, "Fine Types", JSON.stringify(newFineTypes));
  
  return {
    status: "success",
    message: "Aina ya faini imeondolewa",
    fineTypes: newFineTypes
  };
}

// ============ Historia ya Mwanachama (Member Activity / Audit Trail) ============
// Sehemu hii ni ya hiari (best-effort): kama sheet "MemberActivity" haipo (mfano kwa
// akaunti za "Binafsi"/"Shirika (Mchango na Matumizi)" - hazina sheet hii), function
// hii haifanyi lolote badala ya kutupa error, ili isiathiri akaunti nyingine.
function _logMemberActivity(dbId, memberId, memberName, action, details) {
  if (!memberId) return;
  try {
    var ss = SpreadsheetApp.openById(dbId);
    var activitySheet = ss.getSheetByName("MemberActivity");
    if (!activitySheet) return;
    
    var timestamp = new Date().getTime();
    var randomNum = Math.floor(Math.random() * 1000);
    var activityId = "ACT" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
    
    activitySheet.appendRow([
      activityId, memberId, _encryptPII(memberName) || "", action, details || "", new Date().toISOString()
    ]);
  } catch (e) {
    // Usisimamishe kitendo kikuu kama kurekodi historia kumeshindikana
  }
}

function getMemberHistory(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  
  if (!memberId) {
    return {status: "error", message: "Member ID inahitajika"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var activitySheet = ss.getSheetByName("MemberActivity");
  
  if (!activitySheet) {
    return {status: "success", history: []};
  }
  
  var values = activitySheet.getDataRange().getValues();
  var headers = values.shift();
  var history = [];
  
  _autoMigrateEncryption(activitySheet, headers, values, ["Member Name"]);
  
  for (var i = 0; i < values.length; i++) {
    if (values[i][1] === memberId) {
      var entry = {};
      for (var j = 0; j < headers.length; j++) {
        entry[headers[j]] = values[i][j];
      }
      entry["Member Name"] = _decryptPII(entry["Member Name"]);
      history.push(entry);
    }
  }
  
  // Mpya juu (Newest - Oldest)
  history.sort(function(a, b) {
    return new Date(b.Date) - new Date(a.Date);
  });
  
  return {status: "success", history: history, total: history.length};
}




// Function to get accounts where user is a member
function getMemberAccounts(data) {
  var email = data.email;
  
  if (!email) {
    return {status: "error", message: "Email is required"};
  }
  
  var usersSheet = getUsersSheet();
  var usersData = usersSheet.getDataRange().getValues();
  _autoMigrateEncryption(usersSheet, usersData[0], usersData.slice(1), ["Email", "Organization_Name"]);
  
  var memberAccounts = [];
  
  // Loop through all organizations
  for (var i = 1; i < usersData.length; i++) {
    var userEmail = usersData[i][0];
    var dbId = usersData[i][2];
    var orgName = _decryptPII(usersData[i][3]);
    
    // Check if this organization has the email as a member
    try {
      var ss = SpreadsheetApp.openById(dbId);
      var membersSheet = ss.getSheetByName("Members");
      
      if (membersSheet) {
        var membersData = membersSheet.getDataRange().getValues();
        
        for (var j = 1; j < membersData.length; j++) {
          if (_decryptPII(membersData[j][2]) === email) { // Email column
            memberAccounts.push({
              organizationName: orgName,
              dbId: dbId,
              memberId: membersData[j][0],
              memberName: _decryptPII(membersData[j][1]),
              memberEmail: _decryptPII(membersData[j][2]),
              memberPhone: _decryptPII(membersData[j][3]),
              joinDate: membersData[j][5],
              status: membersData[j][6]
            });
            break;
          }
        }
      }
    } catch (error) {
      // Skip if can't access
      continue;
    }
  }
  
  return {
    status: "success",
    memberAccounts: memberAccounts,
    total: memberAccounts.length
  };
}

// Function to get member transactions for specific account
function getMemberAccountTransactions(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  
  if (!transactionsSheet) {
    return {status: "error", message: "Transactions sheet not found"};
  }
  
  var values = transactionsSheet.getDataRange().getValues();
  var headers = values.shift();
  var transactions = [];
  var totalIncome = 0;
  var totalExpense = 0;
  
  _autoMigrateEncryption(transactionsSheet, headers, values, ["Member Name"]);
  
  for (var i = 0; i < values.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = values[i][j];
    }
    transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
    
    if (transaction["Member ID"] === memberId) {
      transactions.push(transaction);
      
      var amount = parseFloat(transaction.Amount) || 0;
      if (transaction["Transaction Type"] === "Income") {
        totalIncome += amount;
      } else {
        totalExpense += amount;
      }
    }
  }
  
  return {
    status: "success",
    transactions: transactions,
    summary: {
      totalIncome: totalIncome,
      totalExpense: totalExpense,
      netBalance: totalIncome - totalExpense,
      totalTransactions: transactions.length
    }
  };
}


// Function to get all member transactions for an organization
function getAllMemberTransactions(data) {
  var dbId = data.dbId;
  
  var ss = SpreadsheetApp.openById(dbId);
  var transactionsSheet = ss.getSheetByName("Transactions");
  var membersSheet = ss.getSheetByName("Members");
  
  if (!transactionsSheet || !membersSheet) {
    return {status: "error", message: "Required sheets not found"};
  }
  
  // Get all members to create a map of member ID to member name and status
  var membersValues = membersSheet.getDataRange().getValues();
  var membersHeaders = membersValues[0];
  var memberMap = {};
  
  _autoMigrateEncryption(membersSheet, membersHeaders, membersValues.slice(1), ["Full Name", "NIDA Number", "Email", "Phone", "Address"]);
  
  for (var i = 1; i < membersValues.length; i++) {
    var member = {};
    for (var j = 0; j < membersHeaders.length; j++) {
      member[membersHeaders[j]] = membersValues[i][j];
    }
    
    memberMap[member['Member ID']] = {
      name: _decryptPII(member['Full Name']),
      status: member['Status'] || 'Active'
    };
  }
  
  // Get all transactions
  var transactionsValues = transactionsSheet.getDataRange().getValues();
  var headers = transactionsValues.shift();
  var allTransactions = [];
  
  _autoMigrateEncryption(transactionsSheet, headers, transactionsValues, ["Member Name"]);
  
  // Group transactions by member
  var transactionsByMember = {};
  
  for (var i = 0; i < transactionsValues.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = transactionsValues[i][j];
    }
    transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
    
    var memberId = transaction["Member ID"];
    if (memberId && memberMap[memberId]) {
      // Add member info to transaction
      transaction["Member Status"] = memberMap[memberId].status;
      
      if (!transactionsByMember[memberId]) {
        transactionsByMember[memberId] = {
          memberName: memberMap[memberId].name,
          memberStatus: memberMap[memberId].status,
          transactions: []
        };
      }
      
      transactionsByMember[memberId].transactions.push(transaction);
    }
  }
  
  return {
    status: "success",
    transactionsByMember: transactionsByMember,
    totalMembers: Object.keys(transactionsByMember).length,
    memberMap: memberMap
  };
}



// Function to add organization leader

// ===== FINANCIAL SAFETY + LEADER PERMISSIONS =====
function _ensureLeaderPermissionColumns_(leadersSheet) {
  if (!leadersSheet) throw new Error('Leaders sheet not found');
  var lastCol = Math.max(1, leadersSheet.getLastColumn());
  var headers = leadersSheet.getRange(1,1,1,lastCol).getValues()[0].map(function(v){return String(v||'').trim();});
  ['Can Add Transaction','Can Generate Reports'].forEach(function(name){
    var idx=headers.indexOf(name);
    if(idx<0){
      idx=headers.length;
      leadersSheet.getRange(1,idx+1).setValue(name);
      headers.push(name);
      if(leadersSheet.getLastRow()>1) leadersSheet.getRange(2,idx+1,leadersSheet.getLastRow()-1,1).setValue(false);
    }
  });
  return headers;
}

function _leaderPermissionFlags_(leaderRow, headers) {
  var addIdx=headers.indexOf('Can Add Transaction'), reportIdx=headers.indexOf('Can Generate Reports');
  function yes(v){return v===true || String(v||'').trim().toLowerCase()==='true' || String(v||'').trim()==='1';}
  return {
    canAddTransaction:addIdx>=0 && yes(leaderRow[addIdx]),
    canGenerateReports:reportIdx>=0 && yes(leaderRow[reportIdx])
  };
}

function _assertAccountOwnerPassword_(dbId, email, password) {
  email=String(email||'').trim();
  if(!dbId || !email || !password) return {ok:false,message:'Thibitisha barua pepe na nenosiri la Mmiliki'};
  try {
    var usersSheet=getUsersSheet();
    var user=findUser(email,usersSheet);
    if(!user || String(user.dbId)!==String(dbId) || String(user.accountType||'organization')!=='organization') {
      return {ok:false,message:'Akaunti ya Mmiliki haijathibitishwa'};
    }
    var verified=_verifyPassword(password,user.password);
    if(!verified.valid) return {ok:false,message:'Nenosiri la Mmiliki si sahihi'};
    if(verified.upgradedHash){
      var rows=usersSheet.getDataRange().getValues();
      for(var i=1;i<rows.length;i++){
        if(_decryptPII(rows[i][0])===email){usersSheet.getRange(i+1,2).setValue(verified.upgradedHash);break;}
      }
    }
    return {ok:true,email:email};
  } catch(e) {
    return {ok:false,message:'Imeshindwa kuthibitisha Mmiliki: '+e.message};
  }
}

function _runSerializedFinancialMutation_(handler, data, label) {
  var lock=LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    var result=handler(data);
    SpreadsheetApp.flush();
    return result;
  } catch(e) {
    return {status:'error',message:(label||'Shughuli ya kifedha')+' imeshindwa kukamilika: '+e.message};
  } finally {
    try { if(lock.hasLock()) lock.releaseLock(); } catch(ignore) {}
  }
}

function updateOrganizationLeaderPermissions(data) {
  var dbId=String(data.dbId||''), leaderId=String(data.leaderId||'');
  var auth=_assertAccountOwnerPassword_(dbId,data.ownerEmail,data.ownerPassword);
  if(!auth.ok) return {status:'error',message:auth.message};
  if(!leaderId) return {status:'error',message:'Kiongozi hajachaguliwa'};
  var add=!!data.canAddTransaction, reports=!!data.canGenerateReports;
  var lock=LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var ss=SpreadsheetApp.openById(dbId), settingsSheet=ss.getSheetByName('Settings');
    var settings=settingsSheet?getSettings(settingsSheet):{};
    if(String(settings['Account Type']||'organization').toLowerCase()!=='organization') return {status:'error',message:'Ruhusa hizi ni za Organization pekee'};
    var sh=ss.getSheetByName('Leaders');
    if(!sh || sh.getLastRow()<2) return {status:'error',message:'Orodha ya Viongozi haipo'};
    var headers=_ensureLeaderPermissionColumns_(sh), idIdx=headers.indexOf('Leader ID'), statusIdx=headers.indexOf('Status');
    var values=sh.getDataRange().getValues(), row=-1;
    for(var i=1;i<values.length;i++) if(String(values[i][idIdx]||'')===leaderId){row=i+1;break;}
    if(row<0) return {status:'error',message:'Kiongozi hakupatikana'};
    if(statusIdx>=0 && String(values[row-1][statusIdx]||'')!=='Active') return {status:'error',message:'Kiongozi huyu si hai'};
    sh.getRange(row,headers.indexOf('Can Add Transaction')+1).setValue(add);
    sh.getRange(row,headers.indexOf('Can Generate Reports')+1).setValue(reports);
    SpreadsheetApp.flush();
    return {status:'success',message:'Ruhusa za Kiongozi zimehifadhiwa',canAddTransaction:add,canGenerateReports:reports};
  } finally { lock.releaseLock(); }
}

function addOrganizationLeader(data) {
  return _runSerializedFinancialMutation_(_addOrganizationLeaderUnlocked_, data, 'Kuongeza Kiongozi');
}

function _addOrganizationLeaderUnlocked_(data) {
  var dbId = data.dbId;
  var leaderData = data.leaderData;
  
  if (!leaderData.memberId || !leaderData.memberName) {
    return {status: "error", message: "Member ID na jina la mwanachama ni lazima"};
  }
  if(!leaderData.positionId)return {status:"error",message:"Chagua cheo kilichoundwa na Mmiliki. Kuandika cheo kwa mkono hakuruhusiwi."};
  var ss = SpreadsheetApp.openById(dbId);
  var positionRecord=_organizationPositionById_(ss,String(leaderData.positionId),false);
  if(!positionRecord)return {status:"error",message:"Cheo hakipo au kimesimamishwa. Pakia upya orodha ya vyeo."};
  var leadersSheet = ss.getSheetByName("Leaders");
  
  // Create Leaders sheet if it doesn't exist
  if (!leadersSheet) {
    leadersSheet = ss.insertSheet();
    leadersSheet.setName("Leaders");
    leadersSheet.appendRow([
      "Leader ID",
      "Member ID", 
      "Member Name", 
      "Email", 
      "Phone", 
      "Position",
      "Added Date", 
      "Added By",
      "Status"
    ]);
  }
  
  // Permission columns are added safely for existing accounts; new leaders start with no extra access.
  var leaderHeaders = _ensureLeaderPermissionColumns_(leadersSheet);
  if(leaderHeaders.indexOf('Position ID')<0){leadersSheet.getRange(1,leadersSheet.getLastColumn()+1).setValue('Position ID');leaderHeaders.push('Position ID');}
  // Nafasi moja haiwezi kuwa na viongozi wawili hai, bila kujali Member ID au Role Type.
  var currentRows=leadersSheet.getDataRange().getValues(),currentHeaders=currentRows[0].map(String),currentMemberIx=currentHeaders.indexOf('Member ID'),currentStatusIx=currentHeaders.indexOf('Status'),currentPositionIx=currentHeaders.indexOf('Position ID');
  var activeHolders=_activeLeadersForPosition_(ss,String(positionRecord['Position ID']),positionRecord['Position Name']);
  if(activeHolders.length){
    var holder=activeHolders[0];
    if(holder.memberId===String(leaderData.memberId))return {status:'error',message:'Mwanachama huyu tayari ni kiongozi hai wa cheo hiki.'};
    return {status:'error',message:'Cheo hiki tayari kinashikiliwa na kiongozi mwingine hai ('+holder.position+'). Hamisha kiongozi wa sasa kwenda historia kabla ya kumpa mtu mwingine cheo hiki.'};
  }

  // Generate UNIQUE Leader ID
  var timestamp = new Date().getTime();
  var randomNum = Math.floor(Math.random() * 1000);
  var leaderId = "LDR" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  
  // Prepare leader record
  var leaderRecord = {
    "Leader ID":leaderId,"Member ID":leaderData.memberId,
    "Member Name":_encryptPII(leaderData.memberName),
    "Email":_encryptPII(leaderData.email || ""),"Phone":_encryptPII(leaderData.phone || ""),
    "Position":positionRecord['Position Name'],
    "Position ID":String(positionRecord['Position ID']),
    "Added Date":new Date().toISOString().split('T')[0],
    "Added By":leaderData.addedBy || "System","Status":"Active",
    "Can Add Transaction":false,"Can Generate Reports":false
  };
  var newLeader = leaderHeaders.map(function(h){return Object.prototype.hasOwnProperty.call(leaderRecord,h)?leaderRecord[h]:'';});
  leadersSheet.appendRow(newLeader);
  
  return {
    status: "success", 
    message: "Kiongozi ameongezwa kikamilifu",
    leaderId: leaderId
  };
}

// Function to get organization leaders
function _migrateLegacyLeaderHistory_(ss){
  var leaders=ss.getSheetByName('Leaders');if(!leaders||leaders.getLastRow()<2)return;
  var headers=_ensureLeaderPermissionColumns_(leaders),history=_ensureLeaderHistorySheet_(ss),lv=leaders.getDataRange().getValues(),hv=history.getDataRange().getValues(),hh=hv[0].map(String),known={};
  for(var h=1;h<hv.length;h++)known[String(hv[h][hh.indexOf('Leader ID')])]=true;
  var statusIx=headers.indexOf('Status'),idIx=headers.indexOf('Leader ID'),addIx=headers.indexOf('Can Add Transaction'),repIx=headers.indexOf('Can Generate Reports');
  for(var i=1;i<lv.length;i++){
    var status=String(lv[i][statusIx]||'Active').trim();if(status==='Active'||/^Inactive - (Archived|Term Ended)$/i.test(status))continue;
    var id=String(lv[i][idIx]||'');if(!id)continue;
    if(!known[id]){
      var endedAt=new Date(),electionNo='',reason='Hali ya awali ya uongozi: '+status,replaced=status.match(/^Replaced by Election\s+(.+)$/i);
      if(replaced){electionNo=String(replaced[1]).trim();reason='Uongozi uliisha baada ya Uchaguzi '+electionNo;var metaSheets=ss.getSheetByName('Election_Metadata');if(metaSheets){var mr=_electionRow_(metaSheets,electionNo);if(mr){var fi=mr.headers.indexOf('Finalized At');if(fi>=0&&mr.values[fi])endedAt=mr.values[fi];}}}
      var row=new Array(hh.length).fill('');function put(k,v){var x=hh.indexOf(k);if(x>=0)row[x]=v;}
      put('Leader ID',id);put('Member ID',lv[i][headers.indexOf('Member ID')]);put('Member Name',lv[i][headers.indexOf('Member Name')]);put('Email',lv[i][headers.indexOf('Email')]);put('Phone',lv[i][headers.indexOf('Phone')]);put('Position',lv[i][headers.indexOf('Position')]);put('Started At',lv[i][headers.indexOf('Added Date')]);put('Ended At',endedAt);put('End Reason',reason);put('Election No',electionNo);put('Can Add Transaction',addIx>=0?lv[i][addIx]:false);put('Can Generate Reports',repIx>=0?lv[i][repIx]:false);put('Archived At',new Date());history.appendRow(row);known[id]=true;
    }
    leaders.getRange(i+1,statusIx+1).setValue('Inactive - Archived');if(addIx>=0)leaders.getRange(i+1,addIx+1).setValue(false);if(repIx>=0)leaders.getRange(i+1,repIx+1).setValue(false);
  }
}

function getOrganizationLeaders(data) {
  var dbId=String(data.dbId||'');
  var ss=SpreadsheetApp.openById(dbId), sh=ss.getSheetByName('Leaders');
  if(!sh) return {status:'success',leaders:[],message:'Hakuna viongozi bado'};
  var lock=LockService.getScriptLock();lock.waitLock(30000);
  try {
    var headers=_ensureLeaderPermissionColumns_(sh), values=sh.getDataRange().getValues(), leaders=[];
    _autoMigrateEncryption(sh,headers,values.slice(1),['Member Name','Email','Phone']);
    for(var i=1;i<values.length;i++){
      var statusIndex=headers.indexOf('Status');if(statusIndex>=0&&String(values[i][statusIndex])!=='Active')continue;
      var leader={};headers.forEach(function(h,j){leader[h]=values[i][j];});
      leader['Member Name']=_decryptPII(leader['Member Name']);
      leader['Email']=_decryptPII(leader['Email']);
      leader['Phone']=_decryptPII(leader['Phone']);
      var flags=_leaderPermissionFlags_(values[i],headers);
      leader['Can Add Transaction']=flags.canAddTransaction;
      leader['Can Generate Reports']=flags.canGenerateReports;
      leaders.push(leader);
    }
    return {status:'success',leaders:leaders,total:leaders.length};
  } finally {lock.releaseLock();}
}

function getOrganizationLeaderHistory(data){
  var dbId=String(data.dbId||'');if(!dbId)return {status:'error',message:'Akaunti haijathibitishwa'};
  var ss=SpreadsheetApp.openById(dbId),out=[],sh=ss.getSheetByName('Leader_History');
  // Rekodi zilizomaliza muda zinasomwa kutoka Historia.
  if(sh&&sh.getLastRow()>=2){var v=sh.getDataRange().getValues(),h=v[0].map(String);for(var i=1;i<v.length;i++){var o={};h.forEach(function(k,j){o[k]=v[i][j];});o['Member Name']=_decryptPII(o['Member Name']);o.Email=_decryptPII(o.Email);o.Phone=_decryptPII(o.Phone);o['Leadership State']='Ended';out.push(o);}}
  // Viongozi hai pia huonyeshwa kwenye Historia ili tarehe ya kuanza na hali ya kuendelea viwe wazi.
  var leaders=ss.getSheetByName('Leaders');
  if(leaders&&leaders.getLastRow()>=2){var lv=leaders.getDataRange().getValues(),lh=lv[0].map(String);for(var r=1;r<lv.length;r++){
    var get=function(k){var ix=lh.indexOf(k);return ix>=0?lv[r][ix]:'';};
    if(String(get('Status'))!=='Active')continue;
    out.push({'Leader ID':get('Leader ID'),'Member ID':get('Member ID'),'Member Name':_decryptPII(get('Member Name')),'Email':_decryptPII(get('Email')),'Phone':_decryptPII(get('Phone')),'Position':get('Position'),'Started At':get('Added Date'),'Ended At':'','End Reason':'Anaendelea — Kiongozi wa sasa','Election No':'','Can Add Transaction':get('Can Add Transaction'),'Can Generate Reports':get('Can Generate Reports'),'Leadership State':'Active'});
  }}
  out.sort(function(a,b){var da=new Date(a['Started At']||0).getTime()||0,db=new Date(b['Started At']||0).getTime()||0;return db-da;});
  return {status:'success',history:out};
}

function removeOrganizationLeader(data) {
  return _runSerializedFinancialMutation_(_removeOrganizationLeaderUnlocked_, data, 'Kuondoa Kiongozi');
}

function _removeOrganizationLeaderUnlocked_(data) {
  var dbId=String(data.dbId||''),leaderId=String(data.leaderId||'');if(!dbId||!leaderId)return {status:'error',message:'Taarifa za kiongozi hazijakamilika'};
  var ss=SpreadsheetApp.openById(dbId),sh=ss.getSheetByName('Leaders');if(!sh)return {status:'error',message:'Leaders sheet not found'};
  var headers=_ensureLeaderPermissionColumns_(sh),values=sh.getDataRange().getValues(),row=-1;for(var i=1;i<values.length;i++)if(String(values[i][headers.indexOf('Leader ID')])===leaderId){row=i;break;}
  if(row<0)return {status:'error',message:'Kiongozi huyu hakupatikana'};
  if(String(values[row][headers.indexOf('Status')])!=='Active')return {status:'success',message:'Kumbukumbu ya kiongozi huyu tayari ipo; hakuna rekodi iliyofutwa.'};
  var addedByIx=headers.indexOf('Added By'),addedBy=addedByIx>=0?String(values[row][addedByIx]||''):'';if(/^Election\s*#?\s*\d+/i.test(addedBy))return {status:'error',message:'Kiongozi aliyechaguliwa kupitia Uchaguzi hawezi kuondolewa kwa kitufe hiki. Mabadiliko ya kipindi cha uongozi husimamiwa na uchaguzi unaofuata.'};
  var history=_ensureLeaderHistorySheet_(ss),hh=history.getDataRange().getValues(),h=headers,hhdr=hh[0].map(String),exists=false;for(var j=1;j<hh.length;j++)if(String(hh[j][hhdr.indexOf('Leader ID')])===leaderId&&String(hh[j][hhdr.indexOf('End Reason')])==='Ameondolewa na Mmiliki'){exists=true;break;}
  if(!exists){var r=new Array(hhdr.length).fill(''),now=new Date();function set(k,v){var x=hhdr.indexOf(k);if(x>=0)r[x]=v;}set('Leader ID',leaderId);set('Member ID',values[row][h.indexOf('Member ID')]);set('Member Name',values[row][h.indexOf('Member Name')]);set('Email',values[row][h.indexOf('Email')]);set('Phone',values[row][h.indexOf('Phone')]);set('Position',values[row][h.indexOf('Position')]);set('Started At',values[row][h.indexOf('Added Date')]);set('Ended At',now);set('End Reason','Ameondolewa na Mmiliki');set('Can Add Transaction',values[row][h.indexOf('Can Add Transaction')]);set('Can Generate Reports',values[row][h.indexOf('Can Generate Reports')]);set('Archived At',now);history.appendRow(r);}
  sh.getRange(row+1,headers.indexOf('Status')+1).setValue('Inactive - Archived');['Can Add Transaction','Can Generate Reports'].forEach(function(k){var ix=headers.indexOf(k);if(ix>=0)sh.getRange(row+1,ix+1).setValue(false);});SpreadsheetApp.flush();
  return {status:'success',message:'Kiongozi amehamishiwa HISTORIA YA VIONGOZI. Hakuna rekodi iliyofutwa na ruhusa zake zimefungwa.'};
}


// Function to check if user is a leader
function checkUserLeadership(data) {
  var dbId=String(data.dbId||''),memberId=String(data.memberId||''),ss=SpreadsheetApp.openById(dbId),sh=ss.getSheetByName('Leaders');
  if(!sh||sh.getLastRow()<2)return {status:'success',isLeader:false,canAddTransaction:false,canGenerateReports:false};
  var values=sh.getDataRange().getValues(),headers=values[0].map(function(v){return String(v||'').trim();}),idIdx=headers.indexOf('Member ID'),statusIdx=headers.indexOf('Status'),leaderIdIdx=headers.indexOf('Leader ID'),posIdx=headers.indexOf('Position'),dateIdx=headers.indexOf('Added Date'),pidIdx=headers.indexOf('Position ID');
  var active=[],canAdd=false,canReport=false,positions=[],leaderIds=[];
  for(var i=1;i<values.length;i++){
    if(String(values[i][idIdx>=0?idIdx:1]||'')!==memberId||String(values[i][statusIdx>=0?statusIdx:8]||'')!=='Active')continue;
    var flags=_leaderPermissionFlags_(values[i],headers);canAdd=canAdd||flags.canAddTransaction;canReport=canReport||flags.canGenerateReports;
    var pos=String(values[i][posIdx>=0?posIdx:5]||'').trim();if(pos&&positions.indexOf(pos)<0)positions.push(pos);
    if(leaderIdIdx>=0&&values[i][leaderIdIdx])leaderIds.push(String(values[i][leaderIdIdx]));
    active.push({leaderId:leaderIdIdx>=0?values[i][leaderIdIdx]:'',position:pos,positionId:pidIdx>=0?values[i][pidIdx]:'',addedDate:dateIdx>=0?values[i][dateIdx]:'',canAddTransaction:flags.canAddTransaction,canGenerateReports:flags.canGenerateReports});
  }
  if(!active.length)return {status:'success',isLeader:false,canAddTransaction:false,canGenerateReports:false};
  return {status:'success',isLeader:true,canAddTransaction:canAdd,canGenerateReports:canReport,leaderData:{leaderId:leaderIds.join(','),leaderIds:leaderIds,position:positions.join(' / '),positions:positions,appointments:active,canAddTransaction:canAdd,canGenerateReports:canReport}};
}
// Function to add pending transaction
function addPendingTransaction(data) {
  var dbId = data.dbId;
  var transactionData = data.transactionData;
  var addedBy = data.addedBy; // Leader's memberId
  
  if (!transactionData.amount || !transactionData.transactionType) {
    return {status: "error", message: "Kiasi na aina ya muamala ni lazima"};
  }
  
  var ss = SpreadsheetApp.openById(dbId);
  var pendingSheet = ss.getSheetByName("PendingTransactions");
  
  // Create PendingTransactions sheet if it doesn't exist
  if (!pendingSheet) {
    pendingSheet = ss.insertSheet();
    pendingSheet.setName("PendingTransactions");
    pendingSheet.appendRow([
      "Pending ID",
      "Member ID",
      "Member Name", 
      "Transaction Type",
      "Amount",
      "Currency",
      "Description",
      "Category",
      "Date",
      "Added By",
      "Added Date",
      "Status",
      "Notes"
    ]);
  }
  
  // Generate UNIQUE Pending ID
  var timestamp = new Date().getTime();
  var randomNum = Math.floor(Math.random() * 1000);
  var pendingId = "PND" + timestamp.toString().slice(-6) + randomNum.toString().padStart(3, '0');
  
  // Get member name
  var memberName = "";
  if (transactionData.memberId) {
    var membersSheet = ss.getSheetByName("Members");
    if (membersSheet) {
      var membersValues = membersSheet.getDataRange().getValues();
      for (var i = 1; i < membersValues.length; i++) {
        if (membersValues[i][0] === transactionData.memberId) {
          memberName = _decryptPII(membersValues[i][1]);
          break;
        }
      }
    }
  }
  
  // Prepare pending transaction record
  var newPending = [
    pendingId,
    transactionData.memberId || "",
    _encryptPII(memberName),
    transactionData.transactionType,
    parseFloat(transactionData.amount),
    transactionData.currency || "TZS",
    transactionData.description || "",
    transactionData.category || "Other",
    transactionData.date || new Date().toISOString().split('T')[0],
    addedBy,
    new Date().toISOString().split('T')[0],
    "Pending",
    transactionData.notes || ""
  ];
  
  pendingSheet.appendRow(newPending);
  
  return {
    status: "success", 
    message: "Muamala umetumwa kwa idhini",
    pendingId: pendingId
  };
}

// Function to get pending transactions
function getPendingTransactions(data) {
  var dbId = data.dbId;
  var filter = data.filter || {};
  
  var ss = SpreadsheetApp.openById(dbId);
  var pendingSheet = ss.getSheetByName("PendingTransactions");
  
  if (!pendingSheet) {
    return {status: "success", pendingTransactions: [], total: 0};
  }
  
  var values = pendingSheet.getDataRange().getValues();
  var headers = values.shift();
  var transactions = [];
  
  _autoMigrateEncryption(pendingSheet, headers, values, ["Member Name"]);
  
  for (var i = 0; i < values.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = values[i][j];
    }
    transaction["Member Name"] = _decryptPII(transaction["Member Name"]);
    
    // Apply filters
    var include = true;
    if (filter.status && transaction.Status !== filter.status) {
      include = false;
    }
    if (filter.addedBy && transaction["Added By"] !== filter.addedBy) {
      include = false;
    }
    
    if (include) {
      transactions.push(transaction);
    }
  }
  
  return {
    status: "success",
    pendingTransactions: transactions,
    total: transactions.length
  };
}

// Function to approve pending transaction
function approvePendingTransaction(data) {
  return _runSerializedFinancialMutation_(_approvePendingTransactionUnlocked_, data, 'Kuidhinisha muamala');
}

function _approvePendingTransactionUnlocked_(data) {
  var dbId = data.dbId;
  var pendingId = data.pendingId;
  var approvedBy = data.approvedBy;
  
  var ss = SpreadsheetApp.openById(dbId);
  var pendingSheet = ss.getSheetByName("PendingTransactions");
  var transactionsSheet = ss.getSheetByName("Transactions");
  
  if (!pendingSheet || !transactionsSheet) {
    return {status: "error", message: "Required sheets not found"};
  }
  
  var pendingValues = pendingSheet.getDataRange().getValues();
  var headers = pendingValues[0];
  var pendingRow = -1;
  var pendingTransaction = null;
  
  // Find pending transaction
  for (var i = 1; i < pendingValues.length; i++) {
    if (pendingValues[i][0] === pendingId) {
      pendingRow = i;
      pendingTransaction = {};
      for (var j = 0; j < headers.length; j++) {
        pendingTransaction[headers[j]] = pendingValues[i][j];
      }
      pendingTransaction["Member Name"] = _decryptPII(pendingTransaction["Member Name"]);
      _autoMigrateEncryption(pendingSheet, headers, [pendingValues[i]], ["Member Name"], pendingRow + 1);
      break;
    }
  }
  
  if (!pendingTransaction) {
    return {status: "error", message: "Muamala wa idhini haujapatikana"};
  }
  
  if (pendingTransaction.Status !== "Pending") {
    return {status: "error", message: "Muamala huu tayari umekamilika"};
  }
  
  // Check if there's an existing transaction for the same member and category
  var transactionsValues = transactionsSheet.getDataRange().getValues();
  var transactionHeaders = transactionsValues[0];
  var existingTransactionRow = -1;
  
  for (var i = 1; i < transactionsValues.length; i++) {
    var transaction = {};
    for (var j = 0; j < transactionHeaders.length; j++) {
      transaction[transactionHeaders[j]] = transactionsValues[i][j];
    }
    
    // Check if same member, same type, and same category
    if (transaction["Member ID"] === pendingTransaction["Member ID"] &&
        transaction["Transaction Type"] === pendingTransaction["Transaction Type"] &&
        transaction["Category"] === pendingTransaction.Category) {
      
      existingTransactionRow = i;
      break;
    }
  }
  
  if (existingTransactionRow !== -1) {
    // Update existing transaction
    var amountColumn = transactionHeaders.indexOf("Amount") + 1;
    var currentAmount = parseFloat(transactionsValues[existingTransactionRow][amountColumn - 1]) || 0;
    var newAmount = currentAmount + parseFloat(pendingTransaction.Amount);
    
    transactionsSheet.getRange(existingTransactionRow + 1, amountColumn).setValue(newAmount);
    
    // Update description if provided
    if (pendingTransaction.Description && pendingTransaction.Description.trim() !== "") {
      var descriptionColumn = transactionHeaders.indexOf("Description") + 1;
      var currentDescription = transactionsValues[existingTransactionRow][descriptionColumn - 1] || "";
      
      if (currentDescription && !currentDescription.includes(pendingTransaction.Description)) {
        var updatedDescription = currentDescription + "; " + pendingTransaction.Description;
        transactionsSheet.getRange(existingTransactionRow + 1, descriptionColumn).setValue(updatedDescription);
      } else if (!currentDescription) {
        transactionsSheet.getRange(existingTransactionRow + 1, descriptionColumn).setValue(pendingTransaction.Description);
      }
    }
    
    var transactionId = transactionsValues[existingTransactionRow][0];
  } else {
    // Create new transaction with existing ID from pending
    var newTransaction = [
      pendingTransaction["Pending ID"], // Use pending ID as transaction ID
      pendingTransaction["Member ID"],
      _encryptPII(pendingTransaction["Member Name"]),
      pendingTransaction["Transaction Type"],
      parseFloat(pendingTransaction.Amount),
      pendingTransaction.Currency,
      pendingTransaction.Description,
      pendingTransaction.Date,
      pendingTransaction.Category,
      "Completed"
    ];
    
    transactionsSheet.appendRow(newTransaction);
    var transactionId = pendingTransaction["Pending ID"];
  }
  
  // Update pending transaction status and notes
  pendingSheet.getRange(pendingRow + 1, headers.indexOf("Status") + 1).setValue("Approved");
  pendingSheet.getRange(pendingRow + 1, headers.indexOf("Notes") + 1).setValue(
    "Idhinishwa na: " + approvedBy + " - " + new Date().toLocaleDateString('sw-TZ')
  );
  
  return {
    status: "success",
    message: "Muamala umeidhinishwa kikamilifu",
    transactionId: transactionId,
    isUpdate: existingTransactionRow !== -1
  };
}

// Function to deny pending transaction
function denyPendingTransaction(data) {
  var dbId = data.dbId;
  var pendingId = data.pendingId;
  var deniedBy = data.deniedBy;
  var reason = data.reason;
  
  var ss = SpreadsheetApp.openById(dbId);
  var pendingSheet = ss.getSheetByName("PendingTransactions");
  
  if (!pendingSheet) {
    return {status: "error", message: "Pending transactions sheet not found"};
  }
  
  var pendingValues = pendingSheet.getDataRange().getValues();
  var headers = pendingValues[0];
  var pendingRow = -1;
  
  // Find pending transaction
  for (var i = 1; i < pendingValues.length; i++) {
    if (pendingValues[i][0] === pendingId) {
      pendingRow = i;
      break;
    }
  }
  
  if (pendingRow === -1) {
    return {status: "error", message: "Muamala wa idhini haujapatikana"};
  }
  
  // Save message in Notes field so it can be displayed in modal
  var notes = "Imekataliwa na: " + deniedBy + " - " + new Date().toLocaleDateString('sw-TZ');
  if (reason && reason.trim() !== "") {
    notes += " - Sababu: " + reason;
  }
  
  // Update pending transaction status and notes
  pendingSheet.getRange(pendingRow + 1, headers.indexOf("Status") + 1).setValue("Denied");
  pendingSheet.getRange(pendingRow + 1, headers.indexOf("Notes") + 1).setValue(notes);
  
  return {
    status: "success",
    message: "Muamala umekataliwa"
  };
}


 


// Function to delete pending transaction
function deletePendingTransaction(data) {
  var dbId = data.dbId;
  var pendingId = data.pendingId;
  
  var ss = SpreadsheetApp.openById(dbId);
  var pendingSheet = ss.getSheetByName("PendingTransactions");
  
  if (!pendingSheet) {
    return {status: "error", message: "Pending transactions sheet not found"};
  }
  
  var pendingValues = pendingSheet.getDataRange().getValues();
  var pendingRow = -1;
  
  // Find pending transaction
  for (var i = 1; i < pendingValues.length; i++) {
    if (pendingValues[i][0] === pendingId) {
      pendingRow = i;
      break;
    }
  }
  
  if (pendingRow === -1) {
    return {status: "error", message: "Muamala wa idhini haujapatikana"};
  }
  
  // Delete the row
  pendingSheet.deleteRow(pendingRow + 1);
  
  return {
    status: "success",
    message: "Muamala umefutwa"
  };
}


// Function to get pending messages for a specific member (LEADER ONLY)
function getMemberPendingMessages(data) {
  var dbId = data.dbId;
  var memberId = data.memberId;
  var requesterMemberId = data.requesterMemberId; // Add this parameter
  
  var ss = SpreadsheetApp.openById(dbId);
  var pendingSheet = ss.getSheetByName("PendingTransactions");
  
  if (!pendingSheet) {
    return {status: "success", messages: [], total: 0};
  }
  
  var values = pendingSheet.getDataRange().getValues();
  var headers = values[0];
  var messages = [];
  
  for (var i = 1; i < values.length; i++) {
    var transaction = {};
    for (var j = 0; j < headers.length; j++) {
      transaction[headers[j]] = values[i][j];
    }
    
    // Get only transactions for this member with status Denied or Approved
    // AND where the requester is the one who added the transaction
    if (transaction["Member ID"] === memberId && 
        (transaction.Status === "Denied" || transaction.Status === "Approved") &&
        transaction["Added By"] === requesterMemberId) {
      
      // Format message based on status
      var message = "";
      if (transaction.Status === "Approved") {
        message = "✓ Muamala umeidhinishwa";
      } else if (transaction.Status === "Denied") {
        message = "✗ Muamala umekataliwa";
        
        // Add reason if exists in Notes
        if (transaction.Notes && transaction.Notes.includes("Sababu:")) {
          var reasonStart = transaction.Notes.indexOf("Sababu:") + 7;
          var reasonEnd = transaction.Notes.indexOf(" - ", reasonStart);
          if (reasonEnd === -1) reasonEnd = transaction.Notes.length;
          var reason = transaction.Notes.substring(reasonStart, reasonEnd).trim();
          if (reason) {
            message += " - " + reason;
          }
        }
      }
      
      messages.push({
        pendingId: transaction["Pending ID"],
        message: message,
        status: transaction.Status,
        transactionType: transaction["Transaction Type"],
        amount: transaction.Amount,
        date: transaction.Date,
        category: transaction.Category,
        addedBy: transaction["Added By"],
        addedDate: transaction["Added Date"],
        notes: transaction.Notes || ""
      });
    }
  }
  
  return {
    status: "success",
    messages: messages,
    total: messages.length
  };
}




function recoverPassword(data) {
  var email = data.email;
  
  if (!email) {
    return {status: "error", message: "Barua pepe ni lazima"};
  }
  if (_isEmailInDevRecycleBin(email)) {
    return {status: "error", message: "Akaunti hii imeondolewa na Msimamizi wa Mfumo. Wasiliana na msaada endapo unaamini hii ni hitilafu."};
  }
  
  var usersSheet = getUsersSheet();
  var user = findUser(email, usersSheet);
  
  if (!user) {
    return {status: "error", message: "Barua pepe hii haijasajiliwa kwenye mfumo wetu"};
  }
  
  // Item 2/3: Kwa kuwa Nenosiri sasa linahifadhiwa kama "hash" (haliwezi
  // kurudishwa kwenye maandishi yake ya awali), tunatengeneza Nenosiri JIPYA la
  // muda (la nasibu, imara), kulihifadhi kama "hash", kisha kumtumia Nenosiri
  // HILO JIPYA (siyo la zamani) - mtindo salama wa "kuweka upya Nenosiri"
  var newTempPassword = _generateSecureTempPassword();
  var usersData = usersSheet.getDataRange().getValues();
  for (var i = 1; i < usersData.length; i++) {
    if (_decryptPII(usersData[i][0]) === email) {
      usersSheet.getRange(i + 1, 2).setValue(_hashPassword(newTempPassword));
      break;
    }
  }
  
  var password = newTempPassword;
  var organizationName = user.organizationName;
  
  // Create beautiful HTML email with gradient background
  var htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Nenosiri Lako - MFUMO WA FEDHA</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          background-color: #f4f4f4;
        }
        .email-container {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        .email-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
        .email-header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 600;
        }
        .email-header p {
          margin: 10px 0 0;
          opacity: 0.9;
          font-size: 14px;
        }
        .email-body {
          padding: 30px;
        }
        .password-display {
          background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
          color: white;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
          margin: 20px 0;
          border: 3px solid #1a5276;
        }
        .password-display h2 {
          margin: 0 0 15px 0;
          font-size: 22px;
        }
        .password-box {
          background: rgba(255, 255, 255, 0.2);
          padding: 15px;
          border-radius: 5px;
          font-size: 24px;
          font-weight: bold;
          letter-spacing: 2px;
          margin: 15px 0;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }
        .info-section {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
          border-left: 4px solid #27ae60;
        }
        .info-section h3 {
          color: #2c3e50;
          margin-top: 0;
        }
        .steps {
          margin: 20px 0;
        }
        .step {
          display: flex;
          align-items: flex-start;
          margin-bottom: 15px;
        }
        .step-number {
          background: #3498db;
          color: white;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          margin-right: 15px;
          flex-shrink: 0;
        }
        .step-content h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
        }
        .step-content p {
          margin: 0;
          color: #666;
          font-size: 14px;
        }
        .warning-box {
          background: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 5px;
          padding: 15px;
          margin: 20px 0;
          color: #856404;
        }
        .email-footer {
          background: #2c3e50;
          color: white;
          padding: 20px;
          text-align: center;
          font-size: 12px;
        }
        .email-footer a {
          color: #3498db;
          text-decoration: none;
        }
        .contact-info {
          margin-top: 15px;
          padding-top: 15px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .contact-info a {
          color: #27ae60;
          text-decoration: none;
        }
        
        /* WhatsApp Styles - UPDATED WITH REAL WHATSAPP LOOK */
        .whatsapp-contact {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 12px 0;
          padding: 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          transition: all 0.3s ease;
        }
        .whatsapp-contact:hover {
          background: rgba(37, 211, 102, 0.2);
          transform: translateX(5px);
        }
        .whatsapp-icon-real {
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          color: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          box-shadow: 0 4px 10px rgba(37, 211, 102, 0.3);
          position: relative;
        }
        .whatsapp-icon-real::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }
        .whatsapp-link-real {
          color: #25D366;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          display: block;
          margin-bottom: 3px;
        }
        .whatsapp-label {
          color: rgba(255, 255, 255, 0.8);
          font-size: 11px;
          letter-spacing: 0.5px;
        }
        .whatsapp-button-real {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          color: white;
          padding: 14px 28px;
          border-radius: 30px;
          text-decoration: none;
          font-weight: 600;
          margin: 15px 0;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .whatsapp-button-real:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.4);
        }
        .whatsapp-text {
          flex: 1;
        }
        .whatsapp-number {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 500;
        }
        .contact-title {
          color: white;
          font-size: 14px;
          margin: 20px 0 15px 0;
          text-align: center;
          opacity: 0.9;
        }
        .contact-grid {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-width: 300px;
          margin: 0 auto;
        }
      </style>
      <!-- Add Font Awesome for WhatsApp icons -->
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    </head>
    <body>
      <div class="email-container">
        <div class="email-header">
          <h1><i class="fas fa-chart-line"></i> MFUMO WA FEDHA</h1>
          <p>Financial Management System</p>
        </div>
        
        <div class="email-body">
          <h2 style="color: #2c3e50; margin-top: 0;">Karibu Tena, ${organizationName}!</h2>
          <p style="color: #666; line-height: 1.6;">
            Umeomba kuweka upya nenosiri lako la kuingia kwenye mfumo wetu wa kusimamia fedha.
            Tumekutengenezea Nenosiri JIPYA la muda hapa chini:
          </p>
          
          <div class="password-display">
            <h2><i class="fas fa-key"></i> Nenosiri Lako Jipya</h2>
            <p>Unaweza kuingia kwa kutumia nenosiri hili:</p>
            <div class="password-box">
              ${password}
            </div>
            <p><small><i>Usishiriki nenosiri hili na mtu yeyote!</i></small></p>
          </div>
          
          <div class="info-section">
            <h3><i class="fas fa-user-shield"></i> Usalama wa Nenosiri</h3>
            <p style="color: #666;">Ili kuweka akaunti yako salama, tunapendekeza:</p>
            
            <div class="steps">
              <div class="step">
                <div class="step-number">1</div>
                <div class="step-content">
                  <h4>Badilisha Nenosiri Mara Tu</h4>
                  <p>Ingia kwenye mfumo na badilisha nenosiri hili kwa jipya la siri.</p>
                </div>
              </div>
              
              <div class="step">
                <div class="step-number">2</div>
                <div class="step-content">
                  <h4>Tumia Nenosiri Thabiti</h4>
                  <p>Tumia mchanganyiko wa herufi kubwa na ndogo, namba, na alama.</p>
                </div>
              </div>
              
              <div class="step">
                <div class="step-number">3</div>
                <div class="step-content">
                  <h4>Usirudie Nenosiri</h4>
                  <p>Usitumie nenosiri moja kwa akaunti nyingine tofauti.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="warning-box">
            <h4 style="margin-top: 0; color: #856404;">
              <i class="fas fa-exclamation-triangle"></i> Tahadhari Muhimu
            </h4>
            <p style="margin: 5px 0;">
              <strong>Mfumo wetu haitumi neno siri yoyote!</strong><br>
              Usishiriki nenosiri hili na mtu yeyote au kuliandika mahali penye umma.
            </p>
            <p style="margin: 5px 0; font-size: 13px;">
              Ikiwa hukumbuki kwa ombi hili, tafadhali wasiliana nasi mara moja.
            </p>
          </div>
        </div>
        
        <div class="email-footer">
          <p>© ${new Date().getFullYear()} MFUMO WA FEDHA - Financial Management System</p>
          <p>Haki zote zimehifadhiwa | Developed by Siwiti Technology</p>
          
          <div class="contact-info">
            <p class="contact-title"><strong>Piga simu au Tuma ujumbe kwenye WhatsApp:</strong></p>
            
            <div class="contact-grid">
              <!-- WhatsApp Contact 1 - UPDATED -->
              <div class="whatsapp-contact">
                <div class="whatsapp-icon-real">
                  <i class="fab fa-whatsapp"></i>
                </div>
                <div class="whatsapp-text">
                  <a href="https://wa.me/255750183275" class="whatsapp-link-real" target="_blank">
                    +255 750 183 275
                  </a>
                  <span class="whatsapp-label">Tuma ujumbe kwa WhatsApp</span>
                </div>
              </div>
              
              <!-- WhatsApp Contact 2 - UPDATED -->
              <div class="whatsapp-contact">
                <div class="whatsapp-icon-real">
                  <i class="fab fa-whatsapp"></i>
                </div>
                <div class="whatsapp-text">
                  <a href="https://wa.me/255652343371" class="whatsapp-link-real" target="_blank">
                    +255 652 343 371
                  </a>
                  <span class="whatsapp-label">Tuma ujumbe kwa WhatsApp</span>
                </div>
              </div>
            </div>
            
            <!-- Email Contact -->
            <div style="margin: 20px 0; padding: 15px; background: rgba(255,255,255,0.1); border-radius: 8px;">
              <p style="margin: 5px 0; color: #3498db;">
                <i class="fas fa-envelope" style="margin-right: 8px;"></i> 
                <a href="mailto:daxsystems.tz@gmail.com" style="color: #3498db; font-weight: 500;">
                  daxsystems.tz@gmail.com
                </a>
              </p>
              <p style="margin: 3px 0 0 0; font-size: 11px; opacity: 0.8;">
                Tuma barua pepe
              </p>
            </div>
            
            <!-- WhatsApp Quick Action Button - UPDATED -->
            <div style="margin: 20px 0; text-align: center;">
              <a href="https://wa.me/255750183275?text=Habari%21%20Nina%20swali%20kuhusu%20MFUMO%20WA%20FEDHA" 
                 class="whatsapp-button-real" target="_blank">
                <i class="fab fa-whatsapp" style="font-size: 20px;"></i>
                <div style="text-align: left;">
                  <div style="font-size: 15px; font-weight: 600;">Tuma Ujumbe kwa WhatsApp</div>
                  <div class="whatsapp-number">+255 750 183 275</div>
                </div>
                <i class="fas fa-external-link-alt" style="opacity: 0.8;"></i>
              </a>
            </div>
          </div>
          
          <p style="margin-top: 15px; opacity: 0.8; font-size: 11px;">
            Ujumbe huu umepelekwa kwa sababu umeomba nenosiri la akaunti yako.
            Kama hukumbuki kufanya ombi hili, tafadhali wasiliana nasi mara moja.
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  try {
    // Send email
    MailApp.sendEmail({
      to: email,
      subject: "🔐 Nenosiri Lako - MFUMO WA FEDHA",
      htmlBody: htmlContent,
      name: "MFUMO WA FEDHA - Support"
    });
    
    return {
      status: "success",
      message: "Nenosiri limetumwa kikamilifu kwenye barua pepe yako."
    };
    
  } catch (error) {
    return {
      status: "error",
      message: "Hitilafu katika kutuma email: " + error.toString()
    };
  }
}

/* ============================================================================
 * FINANCIAL SYSTEM — EASY PAY SUBSCRIPTION MODULE
 * Isolated from Transactions, Members, Funds, Loans and all accounting sheets.
 * Uses the existing master Users database and a dedicated Financial_EasyPay_Payments ledger.
 * ========================================================================== */
/* ================= FINANCIAL SYSTEM SMS =================
 * Provider secrets are Script Properties only. Account SMS ledger lives in
 * each account spreadsheet, so histories cannot cross account boundaries.
 */
function financialSmsAssertAccount_(dbId,email){
  dbId=String(dbId||'').trim(); email=String(email||'').trim().toLowerCase(); if(!dbId||!email)throw new Error('Akaunti haijathibitishwa. Ingia tena.');
  var u=getUsersSheet(),v=u.getDataRange().getValues(),found=false;
  for(var i=1;i<v.length;i++)if(String(v[i][2]||'').trim()===dbId&&String(_decryptPII(v[i][0])||'').trim().toLowerCase()===email){found=true;break;}
  if(!found)throw new Error('Akaunti haijathibitishwa. Ingia tena.');
  return SpreadsheetApp.openById(dbId);
}
function financialSmsLedger_(ss){var sh=ss.getSheetByName('Financial_SMS_History');var h=['Timestamp','Account_DB_ID','Recipient_Type','Recipient_Name','Recipient_Phone','Message','Message_ID','Status','SMS_Units','Request_ID','Provider','Sender_ID','Error','SMS_Segments','Unit_Price_TZS','Total_Cost_TZS'];if(!sh)sh=ss.insertSheet('Financial_SMS_History');if(sh.getLastRow()===0)sh.getRange(1,1,1,h.length).setValues([h]);else{var old=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);h.forEach(function(x){if(old.indexOf(x)<0){sh.getRange(1,sh.getLastColumn()+1).setValue(x);old.push(x);}});}return sh;}
function financialSmsProps_(){return PropertiesService.getScriptProperties();}
function financialSmsWalletLedger_(ss){
  var name='Financial_SMS_Wallet_Ledger',sh=ss.getSheetByName(name),headers=['Timestamp','Reference','Movement_Type','Quantity','Status','Note'];
  if(!sh)sh=ss.insertSheet(name);
  if(sh.getLastRow()===0)sh.getRange(1,1,1,headers.length).setValues([headers]);
  else if(sh.getLastColumn()<headers.length)sh.getRange(1,1,1,headers.length).setValues([headers]);
  return sh;
}
function financialSmsWalletRebuild_(ss){
  var sh=financialSmsWalletLedger_(ss),last=sh.getLastRow(),rows=last>1?sh.getRange(2,1,last-1,6).getValues():[],balance=0;
  rows.forEach(function(r){if(String(r[4]||'')==='APPLIED')balance+=Number(r[3])||0;});
  var wallet=ss.getSheetByName('Financial_SMS_Wallet');if(!wallet)wallet=ss.insertSheet('Financial_SMS_Wallet');
  var headers=['Balance','Updated_At','Starter_Granted','Purchased_Total','Used_Total','Free_Granted_Total'];
  if(wallet.getLastRow()===0)wallet.getRange(1,1,1,headers.length).setValues([headers]);
  if(wallet.getLastRow()<2)wallet.getRange(2,1,1,headers.length).setValues([[0,new Date(),false,0,0,0]]);
  if(wallet.getLastColumn()<headers.length)wallet.getRange(1,1,1,headers.length).setValues([headers]);
  var purchased=0,used=0,freeGranted=0,starter=false;
  rows.forEach(function(r){var q=Number(r[3])||0,t=String(r[2]||'');if(t==='STARTER')starter=true;if(q>0&&t==='TOPUP')purchased+=q;if(q>0&&t==='FREE_GRANT')freeGranted+=q;if(q<0&&t==='SEND')used+=Math.abs(q);});
  wallet.getRange(2,1,1,headers.length).setValues([[balance,new Date(),starter,purchased,used,freeGranted]]);
  return wallet;
}
function financialSmsWalletMove_(ss,reference,type,quantity,note){
  reference=String(reference||'').trim();quantity=Number(quantity);
  if(!reference||!isFinite(quantity)||quantity===0)throw new Error('SMS wallet movement si sahihi.');
  var sh=financialSmsWalletLedger_(ss),last=sh.getLastRow();
  if(last>1){var refs=sh.getRange(2,2,last-1,1).getDisplayValues().map(function(r){return String(r[0]);});if(refs.indexOf(reference)>=0){financialSmsWalletRebuild_(ss);return {duplicate:true,balance:Number(ss.getSheetByName('Financial_SMS_Wallet').getRange(2,1).getValue())||0};}}
  sh.appendRow([new Date(),reference,String(type||''),quantity,'APPLIED',String(note||'')]);
  var w=financialSmsWalletRebuild_(ss);return {duplicate:false,balance:Number(w.getRange(2,1).getValue())||0};
}
function financialSmsWallet_(ss){
  var sh=financialSmsWalletLedger_(ss),last=sh.getLastRow(),starterExists=false;
  if(last>1){var types=sh.getRange(2,3,last-1,1).getDisplayValues();starterExists=types.some(function(r){return String(r[0])==='STARTER';});}
  if(!starterExists)financialSmsWalletMove_(ss,'STARTER:INITIAL:V1','STARTER',3,'SMS 3 za kuanzia kwa akaunti');
  return financialSmsWalletRebuild_(ss);
}
function financialSmsMinimumQuantity_(){var v=Number(financialSmsProps_().getProperty('FIN_SMS_MIN_PURCHASE_QTY')||32);return Number.isInteger(v)&&v>=1&&v<=1000000?v:32;}
function financialSmsAllowedSenderNames_(dbId,email,provider){
  var account=financialEasyPayFindAccount_(email,dbId),org=String(account&&account.organization||'').toUpperCase(),map=financialSmsSenderMap_(provider);
  return Object.keys(map).filter(function(n){var id=String(n||'').trim().toUpperCase();if(!id||id==='MATOKEO')return false;if(/^(HABARI|TAARIFA|KIKAO|MCHANGO)$/.test(id))return true;return !!org&&org.indexOf(id)>=0;});
}
function financialSmsPaymentQuantityFromRow_(row,headers){
  var ix=function(n){return headers.indexOf(n);},qty=0,raw=String(row[ix('Raw_Event')]||'');
  try{var parsed=JSON.parse(raw||'{}'),request=parsed.request||parsed,meta=request.metadata||{};qty=Number(meta.smsQuantity||meta.sms_quantity||0);}catch(ignore){}
  if(!Number.isInteger(qty)||qty<=0){var label=String(row[ix('Package_Label')]||''),m=label.match(/^SMS\\s+([\\d,]+)/i);if(m)qty=Number(m[1].replace(/,/g,''));}
  if(!Number.isInteger(qty)||qty<=0||qty>1000000)throw new Error('Idadi ya SMS kwenye rekodi ya malipo si sahihi.');
  return qty;
}
function financialSmsApplyPaidTopup_(ss,row,headers,merchant){
  var qty=financialSmsPaymentQuantityFromRow_(row,headers);
  // Minimum is checked when checkout is created. Do not invalidate an already-paid
  // order if Developer changes the minimum before its webhook arrives.
  var movement=financialSmsWalletMove_(ss,'TOPUP:'+merchant,'TOPUP',qty,'SMS top-up iliyothibitishwa na malipo '+merchant);
  return {quantity:qty,balance:movement.balance,duplicate:movement.duplicate};
}
function financialSmsPaymentStatus_(d){
  try{
    var ss=financialSmsAssertAccount_(d.dbId,d.email),merchant=String(d.merchantReference||'').trim();
    if(!/^FIN-[A-Z0-9]{12,30}$/.test(merchant))throw new Error('Kumbukumbu ya malipo si sahihi.');
    var sh=financialEasyPaySheet_(),values=sh.getDataRange().getValues(),headers=values[0].map(String),ix=function(n){return headers.indexOf(n);},found=null;
    for(var i=1;i<values.length;i++){
      if(String(values[i][ix('Merchant_Reference')]||'')===merchant&&String(values[i][ix('DB_ID')]||'')===String(d.dbId||'')&&String(values[i][ix('Email')]||'').toLowerCase()===String(d.email||'').toLowerCase()&&String(values[i][ix('Package_Code')]||'')==='SMS_TOPUP'){found=values[i];break;}
    }
    if(!found)throw new Error('Ombi hili la ununuzi halipatikani kwenye akaunti hii.');
    var state=String(found[ix('Payment_State')]||'PENDING').toUpperCase(),topup=null;
    if(state==='COMPLETED')topup=financialSmsApplyPaidTopup_(ss,found,headers,merchant);
    var wallet=financialSmsWallet_(ss);
    return {status:'success',state:state,balance:Number(wallet.getRange(2,1).getValue())||0,smsAdded:topup?topup.quantity:0,confirmed:state==='COMPLETED'};
  }catch(e){return {status:'error',message:e.message||'Imeshindikana kupata hali ya malipo.'};}
}
function financialSmsAccountInfo_(d){
  try{
    var ss=financialSmsAssertAccount_(d.dbId,d.email),wallet=financialSmsWallet_(ss),p=financialSmsProps_(),raw=p.getProperty('FIN_SMS_UNIT_PRICE_TZS'),price=raw==null||raw===''?0:Number(raw),provider=String(p.getProperty('SMS_ACTIVE_PROVIDER')||'eHUB');
    var senders=financialSmsAllowedSenderNames_(d.dbId,d.email,provider);
    return {status:'success',balance:Number(wallet.getRange(2,1).getValue())||0,unitPrice:isFinite(price)&&price>0?price:0,minimumQuantity:financialSmsMinimumQuantity_(),senders:senders};
  }catch(e){return {status:'error',message:e.message||'Imeshindikana kupata taarifa za akaunti ya SMS. Tafadhali jaribu tena.'};}
}
function financialSmsSenderMap_(provider){var p=financialSmsProps_(),raw=p.getProperty(provider==='SwalaSMS'?'SWALASMS_APPROVED_SENDER_IDS':'SIWITI_SMS_SENDER_IDS')||'{}',m={};try{m=JSON.parse(raw)||{};}catch(e){}var out={};Object.keys(m).forEach(function(k){var x=m[k]||{},status=String(x.status||'').toLowerCase(),type=String(x.type||'').toLowerCase(),id=provider==='SwalaSMS'?String(x.senderId||x.id||'').trim():String(x.uuid||'').trim();if(status==='approved'&&id&&(provider!=='eHUB'||['own','shared'].indexOf(type)>=0))out[k]={id:id,status:status,type:type};});return out;}
function financialSmsEhub_(method,path,body){var p=financialSmsProps_(),key=String(p.getProperty('EHUB_API_KEY')||'').trim(),secret=String(p.getProperty('EHUB_API_SECRET')||'').trim();if(p.getProperty('EHUB_ENABLED')!=='true'||!key||!secret)throw new Error('Huduma ya SMS haijasanidiwa kikamilifu. Tafadhali wasiliana na msimamizi wa mfumo.');var raw=body==null?'':JSON.stringify(body),ts=String(Math.floor(Date.now()/1000)),sig=Utilities.computeHmacSha256Signature(ts+'\n'+method+'\n'+path+'\n'+raw,secret).map(function(b){return('0'+((b+256)%256).toString(16)).slice(-2);}).join('');var o={method:method.toLowerCase(),headers:{Authorization:'Bearer '+key,'X-Timestamp':ts,'X-Signature':sig},muteHttpExceptions:true};if(method!=='GET'){o.contentType='application/json';o.payload=raw;}var r=UrlFetchApp.fetch('https://sms.ehub.co.tz'+path,o),c=r.getResponseCode(),t=r.getContentText(),j;try{j=JSON.parse(t);}catch(e){throw new Error('Huduma ya SMS imerudisha majibu yasiyotambulika. Tafadhali jaribu tena baadaye.');}if(c<200||c>=300||j.success===false)throw new Error('Huduma ya SMS haijakubali ombi la utumaji. Tafadhali kagua mipangilio ya huduma.');return j;}
function financialSmsSwala_(sender,phone,message){var p=financialSmsProps_(),token=String(p.getProperty('SWALASMS_API_TOKEN')||'').trim();if(p.getProperty('SWALASMS_ENABLED')!=='true'||!token)throw new Error('Huduma ya SMS haijasanidiwa kikamilifu. Tafadhali wasiliana na msimamizi wa mfumo.');var base=String(p.getProperty('SWALASMS_BASE_URL')||'https://swalasms.com').replace(/\/$/,''),path=String(p.getProperty('SWALASMS_SEND_PATH')||'/api/v1/sms/messages'),r=UrlFetchApp.fetch(base+path,{method:'post',contentType:'application/json',headers:{Authorization:'Bearer '+token,Accept:'application/json'},payload:JSON.stringify({sender_id:sender,recipient:'+'+phone,message:message}),muteHttpExceptions:true}),c=r.getResponseCode(),t=r.getContentText(),j;try{j=JSON.parse(t);}catch(e){throw new Error('Huduma ya SMS haijakubali ombi la utumaji.');}if(c<200||c>=300||j.success===false||j.status==='error')throw new Error('Huduma ya SMS haijakubali ombi. Tafadhali kagua salio na mipangilio ya huduma.');return j.data||j;}
function financialSmsNormalizePhone_(x){var n=String(x||'').replace(/[\s()+.-]/g,'');if(/^0[67]\d{8}$/.test(n))n='255'+n.substring(1);if(!/^255[67]\d{8}$/.test(n))return '';return n;}
function financialSmsHeader_(h,names){for(var i=0;i<names.length;i++){var x=h.indexOf(names[i]);if(x>=0)return x;}return -1;}
function financialSmsMembers_(ss){var sh=ss.getSheetByName('Members');if(!sh)return [];var v=sh.getDataRange().getValues(),h=v.shift().map(String),ni=financialSmsHeader_(h,['Full Name','Name']),pi=financialSmsHeader_(h,['Phone','Phone Number']),ii=financialSmsHeader_(h,['Member ID']),si=financialSmsHeader_(h,['Status']),out=[];v.forEach(function(r){var name=ni>=0?String(_decryptPII(r[ni])||''):'',phone=pi>=0?financialSmsNormalizePhone_(_decryptPII(r[pi])||r[pi]):'',id=ii>=0?String(r[ii]||''):'';if(name&&phone)out.push({id:id,name:name,phone:phone,status:si>=0?String(r[si]||''):''});});return out;}
function financialSmsBorrowers_(ss){var sh=ss.getSheetByName('Loans');if(!sh)return [];var v=sh.getDataRange().getValues(),h=v.shift().map(String),ni=financialSmsHeader_(h,['Borrower Name','Borrower','Full Name','Member Name']),pi=financialSmsHeader_(h,['Borrower Phone','Phone','Phone Number','Mobile Number']),mi=financialSmsHeader_(h,['Member ID']),out={},rows=[];v.forEach(function(r){var name=ni>=0?String(_decryptPII(r[ni])||r[ni]||''):'',phone=pi>=0?financialSmsNormalizePhone_(_decryptPII(r[pi])||r[pi]):'';if(name&&phone&&! (mi>=0&&String(r[mi]||'').trim()))out[phone]={name:name,phone:phone};});Object.keys(out).forEach(function(k){rows.push(out[k]);});return rows;}
function financialSmsAudience_(d){try{var ss=financialSmsAssertAccount_(d.dbId,d.email),members=financialSmsMembers_(ss),borrowers=financialSmsBorrowers_(ss);return {status:'success',members:members.map(function(x){return {id:x.id,name:x.name,phone:x.phone,status:x.status};}),borrowers:borrowers};}catch(e){return {status:'error',message:e.message||'Imeshindikana kupata orodha ya wapokeaji. Tafadhali jaribu tena.'};}}
function financialSmsMemberIncome_(ss,memberId){var sh=ss.getSheetByName('Transactions');if(!sh)return 0;var v=sh.getDataRange().getValues(),h=v.shift().map(String),mi=h.indexOf('Member ID'),ti=h.indexOf('Transaction Type'),ai=h.indexOf('Amount'),sum=0;v.forEach(function(r){if(mi>=0&&ti>=0&&ai>=0&&String(r[mi])===String(memberId)&&String(r[ti])==='Income')sum+=Number(r[ai])||0;});return sum;}
function financialSmsGsmUnits_(text){
  var basic='@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà';
  var ext='\f^{}\\[~]|€',s=String(text||''),units=0;
  for(var i=0;i<s.length;){var cp=s.codePointAt(i),ch=String.fromCodePoint(cp);i+=ch.length;if(basic.indexOf(ch)>=0)units+=1;else if(ext.indexOf(ch)>=0)units+=2;else return null;}
  return units;
}
function financialSmsLengthInfo_(message){
  var s=String(message||''),units=financialSmsGsmUnits_(s);
  // GSM-7 single SMS: 160 septets. UCS-2 single SMS: 70 UTF-16 code units.
  var count=units===null?s.length:units,limit=units===null?70:160;
  return {encoding:units===null?'UCS-2':'GSM-7',count:count,limit:limit,valid:count<=limit,remaining:Math.max(0,limit-count)};
}
function financialSmsSplit_(message){
  // Compatibility wrapper: this system must never split one message into segments.
  var s=String(message||''),info=financialSmsLengthInfo_(s);
  return s&&info.valid?[s]:[];
}
function financialSmsSegments_(message){return financialSmsSplit_(message).length;}
function financialSmsShortField_(value,max){
  var s=String(value||'').replace(/\s+/g,' ').trim();
  if(s.length<=max)return s;
  var cut=s.slice(0,max-1),space=cut.lastIndexOf(' ');
  if(space>=Math.floor(max*0.55))cut=cut.slice(0,space);
  return cut.replace(/[.,;:\s]+$/,'')+'...';
}
function financialSmsTemplate_(type,recipient,settings){
  var name=financialSmsShortField_(recipient.name||'Mwanachama',22);
  var org=financialSmsShortField_(settings['Organization Name']||'Kikundi',24);
  var min=Number(settings['Minimum Amount for Active Status']||0),bal=Number(recipient.contribution||0),gap=Math.max(0,min-bal);
  var money=function(n){return Math.round(Number(n)||0).toLocaleString('en-US');};
  var t={
    inactive:'Habari '+name+', mchango wako '+org+' uko chini ya kiwango cha TSh '+money(min)+'. Kamilisha mchango kwa mujibu wa katiba.',
    approaching:'Habari '+name+', umebakiza TSh '+money(gap)+' kufikia kiwango cha uanachama hai cha '+org+'. Kamilisha mchango kwa mujibu wa katiba.',
    contribute:'Habari '+name+', changia '+org+' ili udumishe uanachama hai kwa mujibu wa katiba.',
    loan_due:'Habari '+name+', muda wa marejesho ya mkopo wako unakaribia. Tafadhali lipa kwa wakati au wasiliana na uongozi.',
    loan_overdue:'Habari '+name+', marejesho ya mkopo wako yamechelewa. Tafadhali wasiliana na uongozi kupanga malipo.',
    custom:''
  };
  var result=t[type]||'';
  // Ensure dynamic values never cause a template to exceed one SMS.
  var info=financialSmsLengthInfo_(result);
  if(!info.valid){
    name=financialSmsShortField_(recipient.name||'Mwanachama',14);
    org=financialSmsShortField_(settings['Organization Name']||'Kikundi',14);
    t.inactive='Habari '+name+', '+org+': mchango wako uko chini ya TSh '+money(min)+'. Kamilisha kwa mujibu wa katiba.';
    t.approaching='Habari '+name+', baki TSh '+money(gap)+' kufikia kiwango cha uanachama hai cha '+org+'. Kamilisha mchango.';
    t.contribute='Habari '+name+', changia '+org+' ili udumishe uanachama hai kwa mujibu wa katiba.';
    result=t[type]||'';
  }
  return result;
}
function financialSmsSend_(d){
 var ss,sh,provider,senderName,sender,results=[],requestId=String(d.requestId||Utilities.getUuid()),lock=LockService.getScriptLock();
 try{
  lock.waitLock(20000);ss=financialSmsAssertAccount_(d.dbId,d.email);var p=financialSmsProps_();provider=String(p.getProperty('SMS_ACTIVE_PROVIDER')||'eHUB');
  if(['eHUB','SwalaSMS'].indexOf(provider)<0)throw new Error('Huduma ya SMS haipatikani kwa sasa. Tafadhali jaribu tena baadaye.');
  var map=financialSmsSenderMap_(provider);if(!Object.keys(map).length)throw new Error('Hakuna Sender ID iliyoidhinishwa inayopatikana kwa sasa. Tafadhali wasiliana na msimamizi wa mfumo.');
  senderName=String(d.senderName||'');if(!senderName||!map[senderName]||financialSmsAllowedSenderNames_(d.dbId,d.email,provider).indexOf(senderName)<0)throw new Error('Sender ID uliyochagua haijaidhinishwa kwa akaunti hii. Chagua Sender ID inayopatikana kwenye orodha.');sender=map[senderName].id;
  var message=String(d.message||'').trim(),type=String(d.messageType||'custom'),aud=financialSmsAudience_(d);if(aud.status!=='success')throw new Error(aud.message);
  var all=type==='borrower_custom'?aud.borrowers:aud.members,selected=Array.isArray(d.recipientIds)?d.recipientIds.map(String):[],target=selected.length?all.filter(function(x){return selected.indexOf(String(x.id||x.phone))>=0;}):all;
  if(!target.length)throw new Error('Hakuna wapokeaji wenye namba sahihi.');
  var settingsSheet=ss.getSheetByName('Settings'),settings=settingsSheet?getSettings(settingsSheet):{};
  if(type!=='custom'&&type!=='borrower_custom'){
   target=target.filter(function(x){var bal=financialSmsMemberIncome_(ss,x.id);x.contribution=bal;var min=Number(settings['Minimum Amount for Active Status']||0);if(type==='inactive')return min>0&&bal<min;if(type==='approaching')return min>0&&bal>=min*0.8&&bal<min;return true;});message='';
  }
  if(type==='custom'||type==='borrower_custom'){if(!message||message.length>1000)throw new Error('Ujumbe lazima uwe na angalau herufi 1 na usizidi herufi 1,000.');}
  if(!target.length)throw new Error('Hakuna mpokeaji anayekidhi vigezo vya ujumbe uliochagua. Hakuna SMS iliyotumwa.');
  if(target.length>500)throw new Error('Idadi ya juu ya wapokeaji kwa utumaji mmoja ni 500. Punguza idadi ya wapokeaji kisha ujaribu tena.');
  var prepared=[],needed=0,tooLong=[];
  target.forEach(function(rec){var body=message||financialSmsTemplate_(type,rec,settings);if(!body)return;var info=financialSmsLengthInfo_(body);if(!info.valid){tooLong.push({name:rec.name||rec.phone,count:info.count,limit:info.limit,encoding:info.encoding});return;}needed++;prepared.push({recipient:rec,body:body,parts:[body],lengthInfo:info});});
  if(tooLong.length){var first=tooLong[0];throw new Error('Hakuna SMS iliyotumwa. Ujumbe uliotayarishwa kwa '+first.name+' una '+first.count+'/'+first.limit+' '+first.encoding+'. Tafadhali fupisha ujumbe ili kila ujumbe utoshee kwenye SMS moja.');}
  if(!prepared.length)throw new Error('Hakuna ujumbe unaokidhi masharti ya utumaji.');
  var wallet=financialSmsWallet_(ss),balance=Number(wallet.getRange(2,1).getValue())||0;
  if(balance<needed)throw new Error('Salio la SMS halitoshi. Salio lililopo: '+balance+' SMS; kiasi kinachohitajika: '+needed+'. Tafadhali ongeza salio la SMS ili kuendelea.');
  sh=financialSmsLedger_(ss);var unitRaw=String(p.getProperty('FIN_SMS_UNIT_PRICE_TZS')||''),unit=unitRaw===''?null:Number(unitRaw),recipientStates=[];
  for(var i=0;i<prepared.length;i++){
   var item=prepared[i],rec=item.recipient,phone=financialSmsNormalizePhone_(rec.phone);if(!phone)continue;
   var acceptedParts=0,unknownParts=0,failedParts=0;
   for(var part=0;part<item.parts.length;part++){
    var chunk=item.parts[part],id='',status='UNKNOWN',errText='';
    try{var api=provider==='eHUB'?financialSmsEhub_('POST','/api/v1/sms/send',{to:phone,message:chunk,sender_id:sender}):financialSmsSwala_(sender,phone,chunk);var data=api.data||api;id=String(data.message_id||data.id||data.uid||'');status=String(data.status||'submitted').toLowerCase();if(['failed','rejected','error'].indexOf(status)>=0)failedParts++;else if(status==='unknown')unknownParts++;else acceptedParts++;}
    catch(sendErr){errText='Hali ya kutuma haijathibitishwa. Kagua historia kabla ya kutuma tena.';unknownParts++;}
    var partCost=unit===null?'':Math.round(unit*100)/100;
    results.push([new Date(),String(d.dbId),type,rec.name,phone,chunk,id,status,1,requestId+(item.parts.length>1?'-P'+(part+1):''),provider,senderName,errText,item.parts.length>1?1:1,unit===null?'':unit,partCost]);
   }
   recipientStates.push({accepted:acceptedParts,unknown:unknownParts,failed:failedParts,total:item.parts.length});
  }
  if(results.length)sh.getRange(sh.getLastRow()+1,1,results.length,16).setValues(results);
  var acceptedRecipients=recipientStates.filter(function(x){return x.accepted===x.total;}).length;
  var unknownRecipients=recipientStates.filter(function(x){return x.unknown>0;}).length;
  var failedRecipients=recipientStates.filter(function(x){return x.accepted===0&&x.unknown===0;}).length;
  var charge=results.filter(function(r){var st=String(r[7]||'').toLowerCase();return st!=='failed'&&st!=='rejected'&&st!=='error';}).length;
  if(charge){financialSmsWalletMove_(ss,'SEND:'+requestId,'SEND',-charge,'Matumizi ya SMS request '+requestId);wallet=financialSmsWalletRebuild_(ss);}
  var finalBalance=Number(wallet.getRange(2,1).getValue())||0;
  return {status:unknownRecipients||failedRecipients?'partial':'success',sent:acceptedRecipients,providerAccepted:acceptedRecipients,unknown:unknownRecipients,failed:failedRecipients,smsUnitsCharged:charge,balance:finalBalance,message:'Provider amepokea maombi ya SMS '+acceptedRecipients+' kwa mafanikio. Hali ya maombi '+unknownRecipients+' haijathibitishwa; maombi '+failedRecipients+' yamekataliwa au kushindwa. SMS zilizohesabiwa kwenye salio: '+charge+'. Salio lililobaki: '+finalBalance+'. Ufikishaji wa SMS kwa simu za wapokeaji unasimamiwa na Provider.'};
 }catch(e){return {status:'error',message:e.message||'Imeshindikana kukamilisha utumaji wa SMS. Tafadhali jaribu tena baadaye.'};}
 finally{try{lock.releaseLock();}catch(ignore){}}
}
function financialSmsHistory_(d){try{var ss=financialSmsAssertAccount_(d.dbId,d.email),sh=financialSmsLedger_(ss),v=sh.getDataRange().getValues(),out=[];for(var i=v.length-1;i>=1&&out.length<200;i--){if(String(v[i][1])!==String(d.dbId))continue;out.push({timestamp:v[i][0],recipientType:v[i][2],recipientName:v[i][3],phone:v[i][4],message:v[i][5],status:v[i][7],units:v[i][8]});}return {status:'success',history:out};}catch(e){return {status:'error',message:e.message||'Imeshindikana kupata historia ya SMS. Tafadhali jaribu tena baadaye.'};}}
function financialSmsDeveloperFetchSenders_(d){var a=_requireDevAuth(d||{});if(a)return a;try{var provider=String(d.provider||PropertiesService.getScriptProperties().getProperty('SMS_ACTIVE_PROVIDER')||'eHUB'),p=financialSmsProps_(),found={};if(provider==='eHUB'){var r=financialSmsEhub_('GET','/api/v1/sender-ids',null),arr=r.data&& (r.data.sender_ids||r.data.senders)||r.sender_ids||r.senders||[];arr.forEach(function(x){var n=String(x.name||x.sender_id||'').trim().toUpperCase(),st=String(x.status||'').toLowerCase(),ty=String(x.type||'').toLowerCase();if(n&&st==='approved'&&['own','shared'].indexOf(ty)>=0)found[n]={uuid:String(x.uuid||x.id||''),status:'approved',type:ty};});p.setProperty('SIWITI_SMS_SENDER_IDS',JSON.stringify(found));}else{var token=String(p.getProperty('SWALASMS_API_TOKEN')||'');if(!token)throw new Error('Weka SwalaSMS API Token kwanza.');var base=String(p.getProperty('SWALASMS_BASE_URL')||'https://swalasms.com').replace(/\/$/,''),path=String(p.getProperty('SWALASMS_SENDERS_PATH')||'/api/v1/sender-ids'),res=UrlFetchApp.fetch(base+path,{method:'get',headers:{Authorization:'Bearer '+token,Accept:'application/json'},muteHttpExceptions:true}),code=res.getResponseCode(),j=JSON.parse(res.getContentText());if(code<200||code>=300||j.success===false)throw new Error('Imeshindikana kusoma majina ya ujumbe.');var a1=j.data&& (j.data.sender_ids||j.data.senders)||j.data||j.senders||[];if(!Array.isArray(a1))a1=[];a1.forEach(function(x){var n=String(x.sender_name||x.name||x.sender_id||'').trim().toUpperCase(),st=String(x.status||x.approval_status||'').toLowerCase(),id=String(x.sender_name||x.name||'').trim();if(!id&&/^[A-Z0-9 ]{3,11}$/i.test(String(x.sender_id||'')))id=String(x.sender_id);if(n&&st==='approved'&&id&&/^[A-Z0-9 ]{3,11}$/.test(id))found[n]={senderId:id,status:'approved'};});p.setProperty('SWALASMS_APPROVED_SENDER_IDS',JSON.stringify(found));}return {status:'success',senders:Object.keys(found),provider:provider};}catch(e){return {status:'error',message:e.message||'Imeshindikana kusoma majina.'};}}
function financialSmsDeveloperGrantFree_(d){
  var auth=_requireDevAuth(d||{});if(auth)return auth;
  var dbId=String(d.dbId||'').trim(),qty=Number(d.quantity),requestId=String(d.requestId||'').trim();
  if(!dbId)throw new Error('Akaunti lengwa haijachaguliwa.');
  if(!Number.isInteger(qty)||qty<1||qty>1000000)throw new Error('Weka idadi kamili ya SMS kuanzia 1 hadi 1,000,000.');
  if(!/^[A-Za-z0-9_-]{12,100}$/.test(requestId))throw new Error('Namba ya ombi si sahihi. Tafadhali jaribu tena.');
  var users=getUsersSheet().getDataRange().getValues(),exists=false;
  for(var i=1;i<users.length;i++){if(String(users[i][2]||'').trim()===dbId){exists=true;break;}}
  if(!exists)throw new Error('Akaunti haipatikani kwenye mfumo.');
  var lock=LockService.getScriptLock();lock.waitLock(20000);
  try{
    var ss=SpreadsheetApp.openById(dbId),ref='DEV_FREE_SMS:'+requestId;
    var movement=financialSmsWalletMove_(ss,ref,'FREE_GRANT',qty,'Kifurushi cha bure cha SMS kimetolewa na Developer');
    var wallet=financialSmsWalletRebuild_(ss);
    return {status:'success',quantity:qty,balance:Number(wallet.getRange(2,1).getValue())||0,duplicate:!!movement.duplicate,message:movement.duplicate?'Ombi hili lilikuwa limekwishatekelezwa. Salio halijaongezwa mara ya pili.':'Kifurushi cha bure cha SMS '+qty.toLocaleString('en-US')+' kimetolewa kikamilifu.'};
  }finally{try{lock.releaseLock();}catch(ignore){}}
}
function financialSmsDeveloperHistory_(d){var a=_requireDevAuth(d||{});if(a)return a;try{var users=getUsersSheet().getDataRange().getValues(),out=[];for(var i=1;i<users.length;i++){var db=String(users[i][2]||'').trim();if(!db)continue;try{var ss=SpreadsheetApp.openById(db),sh=ss.getSheetByName('Financial_SMS_History');if(!sh||sh.getLastRow()<2)continue;var v=sh.getDataRange().getValues();for(var j=v.length-1;j>=1&&out.length<500;j--){out.push({timestamp:v[j][0],account:String(_decryptPII(users[i][3])||users[i][3]||'Account'),recipient:v[j][3],phone:v[j][4],status:v[j][7],provider:v[j][10],senderId:v[j][11],cost:v[j][15]});} }catch(ignore){}}out.sort(function(x,y){return new Date(y.timestamp).getTime()-new Date(x.timestamp).getTime();});return {status:'success',history:out.slice(0,500)};}catch(e){return {status:'error',message:'Imeshindikana kusoma historia ya SMS.'};}}
function financialSmsDeveloperGet_(d){var a=_requireDevAuth(d||{});if(a)return a;var p=financialSmsProps_(),provider=p.getProperty('SMS_ACTIVE_PROVIDER')||'eHUB',prices=financialEasyPayPrices_(),map=financialSmsSenderMap_(provider);return {status:'success',provider:provider,senders:Object.keys(map),swalaEnabled:p.getProperty('SWALASMS_ENABLED')==='true',ehubEnabled:p.getProperty('EHUB_ENABLED')==='true',swalaTokenConfigured:!!p.getProperty('SWALASMS_API_TOKEN'),ehubCredentialsConfigured:!!p.getProperty('EHUB_API_KEY')&&!!p.getProperty('EHUB_API_SECRET'),smsUnitPrice:p.getProperty('FIN_SMS_UNIT_PRICE_TZS')||'',smsMinimumQuantity:financialSmsMinimumQuantity_(),prices:{MONTH_1:prices.MONTH_1.amount,MONTH_3:prices.MONTH_3.amount,MONTH_6:prices.MONTH_6.amount,YEAR_1:prices.YEAR_1.amount}};}
function financialSmsDeveloperSave_(d){var a=_requireDevAuth(d||{});if(a)return a;var p=financialSmsProps_();[['swalaToken','SWALASMS_API_TOKEN'],['ehubKey','EHUB_API_KEY'],['ehubSecret','EHUB_API_SECRET']].forEach(function(x){if(String(d[x[0]]||'').trim())p.setProperty(x[1],String(d[x[0]]).trim());});if(d.swalaEnabled!==undefined)p.setProperty('SWALASMS_ENABLED',d.swalaEnabled?'true':'false');if(d.ehubEnabled!==undefined)p.setProperty('EHUB_ENABLED',d.ehubEnabled?'true':'false');var provider=String(d.provider||'').trim();if(provider&&['eHUB','SwalaSMS'].indexOf(provider)<0)return {status:'error',message:'Chagua huduma sahihi.'};if(provider){var enabled=provider==='eHUB'?p.getProperty('EHUB_ENABLED')==='true'&&p.getProperty('EHUB_API_KEY')&&p.getProperty('EHUB_API_SECRET'):p.getProperty('SWALASMS_ENABLED')==='true'&&p.getProperty('SWALASMS_API_TOKEN');if(!enabled||!Object.keys(financialSmsSenderMap_(provider)).length)return {status:'error',message:'Huduma uliyochagua haijakamilika au haina Sender ID iliyoidhinishwa.'};p.setProperty('SMS_ACTIVE_PROVIDER',provider);}if(d.smsUnitPrice!==undefined){var u=String(d.smsUnitPrice).trim();if(u==='')p.deleteProperty('FIN_SMS_UNIT_PRICE_TZS');else{var n=Number(u);if(!isFinite(n)||n<0||n>1000000)return {status:'error',message:'Bei ya SMS uliyoingiza si sahihi. Kagua thamani kisha ujaribu tena.'};p.setProperty('FIN_SMS_UNIT_PRICE_TZS',String(n));}}if(d.smsMinimumQuantity!==undefined){var minQty=Number(d.smsMinimumQuantity);if(!Number.isInteger(minQty)||minQty<1||minQty>1000000)return {status:'error',message:'Kiwango cha chini cha ununuzi lazima kiwe namba kamili kati ya 1 na 1,000,000.'};p.setProperty('FIN_SMS_MIN_PURCHASE_QTY',String(minQty));}var priceKeys={MONTH_1:'FIN_SUB_PRICE_MONTH_1',MONTH_3:'FIN_SUB_PRICE_MONTH_3',MONTH_6:'FIN_SUB_PRICE_MONTH_6',YEAR_1:'FIN_SUB_PRICE_YEAR_1'};Object.keys(priceKeys).forEach(function(k){if(d.prices&&d.prices[k]!==undefined){var n=Number(d.prices[k]);if(!isFinite(n)||n<=0||n>1000000000)throw new Error('Bei ya kifurushi '+k+' si sahihi.');p.setProperty(priceKeys[k],String(Math.round(n)));}});return {status:'success',message:'Mipangilio ya ujumbe na bei imehifadhiwa.'};}
function financialGetPublicPrices_(){var p=financialEasyPayPrices_();return {status:'success',prices:{MONTH_1:p.MONTH_1.amount,MONTH_3:p.MONTH_3.amount,MONTH_6:p.MONTH_6.amount,YEAR_1:p.YEAR_1.amount}};}

function financialEasyPayPrices_() {
  var p=PropertiesService.getScriptProperties();
  var defs={MONTH_1:{label:'Mwezi 1',months:1,key:'FIN_SUB_PRICE_MONTH_1',amount:10000},MONTH_3:{label:'Miezi 3',months:3,key:'FIN_SUB_PRICE_MONTH_3',amount:25000},MONTH_6:{label:'Miezi 6',months:6,key:'FIN_SUB_PRICE_MONTH_6',amount:45000},YEAR_1:{label:'Mwaka 1',months:12,key:'FIN_SUB_PRICE_YEAR_1',amount:80000}};
  Object.keys(defs).forEach(function(k){var d=defs[k],v=p.getProperty(d.key);if(v===null||v===''){p.setProperty(d.key,String(d.amount));v=String(d.amount);}var n=Number(v);if(!isFinite(n)||n<=0||n>1000000000)throw new Error('Bei ya kifurushi '+k+' si sahihi kwenye mipangilio ya Developer.');d.amount=Math.round(n);delete d.key;});
  return defs;
}
function financialEasyPaySheet_() {
  var users = getUsersSheet(), ss = users.getParent();
  var sh = ss.getSheetByName('Financial_EasyPay_Payments');
  var headers = ['Created_At','Reference','Merchant_Reference','Email','DB_ID','Package_Code','Package_Label','Duration_Months','Amount_TZS','Currency','Payer_Phone','Payment_State','Event_ID','Updated_At','Raw_Event','Idempotency_Key','Environment','Processing_Note','Activation_Target_Expiry','Activation_Target_Plan_Type'];
  if (!sh) { sh = ss.insertSheet('Financial_EasyPay_Payments'); sh.getRange(1,1,1,headers.length).setValues([headers]); }
  else {
    var existing = sh.getLastColumn() ? sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String) : [];
    headers.forEach(function(h){ if(existing.indexOf(h)<0){ sh.getRange(1,sh.getLastColumn()+1).setValue(h); existing.push(h); } });
  }
  return sh;
}
function financialEasyPayFindAccount_(email, dbId) {
  var sh = getUsersSheet(), values = sh.getDataRange().getValues();
  for (var i=1;i<values.length;i++) {
    var storedEmail = String(_decryptPII(values[i][0]) || '').trim().toLowerCase();
    if (String(values[i][2] || '').trim() === String(dbId || '').trim() && storedEmail === String(email || '').trim().toLowerCase()) {
      return {sheet:sh,row:i+1,values:values[i],email:storedEmail,organization:String(_decryptPII(values[i][3])||''),accountType:String(values[i][4]||'')};
    }
  }
  return null;
}
function financialEasyPayNormalizePhone_(value) {
  // Normalize Tanzania mobile numbers. The digit class must be \d (one slash),
  // otherwise JavaScript searches for the literal characters backslash + d.
  var p = String(value || '').replace(/[\s()+-]/g, '');
  if (/^255[67]\d{8}$/.test(p)) return '0' + p.substring(3);
  if (/^[67]\d{8}$/.test(p)) return '0' + p;
  if (/^0[67]\d{8}$/.test(p)) return p;
  throw new Error('Namba ya simu si sahihi. Tumia 07XXXXXXXX au 06XXXXXXXX.');
}
/**
 * Returns configuration status only. Secret values are never exposed.
 * Access is restricted to the authenticated Developer session.
 */
function financialEasyPayGetDeveloperConfig_(d) {
  var authError = _requireDevAuth(d || {});
  if (authError) return authError;
  var props = PropertiesService.getScriptProperties();
  return {
    status: "success",
    config: {
      paymentMode: String(props.getProperty("EASYPAY_PAYMENT_MODE") || "TEST").toUpperCase(),
      apiKeyConfigured: !!String(props.getProperty("EASYPAY_API_KEY") || "").trim(),
      secretKeyConfigured: !!String(props.getProperty("EASYPAY_SECRET_KEY") || "").trim(),
      webhookProxyTokenConfigured: !!String(props.getProperty("EASYPAY_WEBHOOK_PROXY_TOKEN") || "").trim()
    }
  };
}

/**
 * Saves EasyPay credentials from Developer Panel into Script Properties.
 * Empty secret fields mean KEEP the existing value; secrets are never returned.
 */
function financialEasyPaySaveDeveloperConfig_(d) {
  var authError = _requireDevAuth(d || {});
  if (authError) return authError;
  d = d || {};
  var mode = String(d.paymentMode || "TEST").trim().toUpperCase();
  if (mode !== "TEST" && mode !== "LIVE") {
    return {status:"error", message:"Chagua mazingira ya TEST au LIVE."};
  }
  var apiKey = String(d.apiKey || "").trim();
  var secretKey = String(d.secretKey || "").trim();
  var proxyToken = String(d.webhookProxyToken || "").trim();
  if (apiKey && apiKey.length < 8) return {status:"error", message:"EasyPay API Key haionekani kuwa sahihi."};
  if (secretKey && secretKey.length < 8) return {status:"error", message:"EasyPay Secret Key haionekani kuwa sahihi."};
  if (proxyToken && proxyToken.length < 24) return {status:"error", message:"Webhook Proxy Token iwe na angalau herufi 24."};

  var props = PropertiesService.getScriptProperties();
  props.setProperty("EASYPAY_PAYMENT_MODE", mode);
  if (apiKey) props.setProperty("EASYPAY_API_KEY", apiKey);
  if (secretKey) props.setProperty("EASYPAY_SECRET_KEY", secretKey);
  if (proxyToken) props.setProperty("EASYPAY_WEBHOOK_PROXY_TOKEN", proxyToken);

  return {
    status:"success",
    message:"Mipangilio ya EasyPay imehifadhiwa kwenye Script Properties.",
    config:{
      paymentMode:mode,
      apiKeyConfigured:!!String(props.getProperty("EASYPAY_API_KEY")||"").trim(),
      secretKeyConfigured:!!String(props.getProperty("EASYPAY_SECRET_KEY")||"").trim(),
      webhookProxyTokenConfigured:!!String(props.getProperty("EASYPAY_WEBHOOK_PROXY_TOKEN")||"").trim()
    }
  };
}

/**
 * Run this function manually ONCE from the Apps Script editor as the project owner.
 * It deliberately makes a harmless request so Google can prompt for the
 * script.external_request OAuth permission before customers initiate payments.
 * It does not call EasyPay and does not create or alter any payment record.
 */
function financialEasyPayAuthorizeExternalRequests() {
  var response = UrlFetchApp.fetch('https://www.google.com/generate_204', {
    method: 'get',
    muteHttpExceptions: true,
    followRedirects: true
  });
  var code = response.getResponseCode();
  Logger.log('External request authorization check completed. HTTP ' + code);
  return 'Ruhusa ya mawasiliano ya nje imeidhinishwa. HTTP ' + code;
}

function financialEasyPayInitiate_(d) {
  var lock=LockService.getScriptLock(), locked=false, sh=null, rowNo=0;
  try {
    locked=lock.tryLock(20000);
    if(!locked) return {status:'error',code:'PAYMENT_BUSY',message:'Ombi jingine la malipo linachakatwa. Subiri kisha ujaribu tena.'};
    var props=PropertiesService.getScriptProperties();
    var mode=String(props.getProperty('EASYPAY_PAYMENT_MODE')||'TEST').toUpperCase();
    var apiKey=String(props.getProperty('EASYPAY_API_KEY')||'').trim();
    var secret=String(props.getProperty('EASYPAY_SECRET_KEY')||'').trim();
    if(mode!=='TEST'&&mode!=='LIVE') throw new Error('Payment environment haijatambulika.');
    if(!apiKey||!secret) return {status:'error',code:'EASYPAY_NOT_CONFIGURED',message:'Huduma ya malipo haijasanidiwa kikamilifu. Wasiliana na Siwiti Software.'};
    var email=String(d.email||'').trim().toLowerCase(), dbId=String(d.dbId||'').trim();
    var password=String(d.password||'');
    if(!email||!dbId) throw new Error('Taarifa za akaunti hazijakamilika. Ingia tena kisha ujaribu upya.');
    var account=financialEasyPayFindAccount_(email,dbId);
    if(!account) throw new Error('Akaunti haijathibitishwa. Ingia tena.');
    // Password is optional for the streamlined phone-only checkout. The backend still
    // verifies the exact registered email + database ID pair before creating a payment.
    // Older clients that send a password retain the previous verification behavior.
    if(password){var passwordCheck=_verifyPassword(password,account.values[1]);if(!passwordCheck || !passwordCheck.valid) throw new Error('Nenosiri si sahihi.');if(passwordCheck.upgradedHash) account.sheet.getRange(account.row,2).setValue(passwordCheck.upgradedHash);}
    var packageCode=String(d.packageCode||'');
    var pack, smsQuantity=0;
    if(packageCode==='SMS_TOPUP'){
      smsQuantity=Number(d.smsQuantity);
      var minSms=financialSmsMinimumQuantity_(),unitRaw=String(props.getProperty('FIN_SMS_UNIT_PRICE_TZS')||''),unit=Number(unitRaw);
      if(!Number.isInteger(smsQuantity)||smsQuantity<minSms||smsQuantity>1000000)throw new Error('Kiwango cha chini cha ununuzi ni SMS '+minSms+'.');
      if(!unitRaw||!isFinite(unit)||unit<=0)throw new Error('Bei ya SMS haijawekwa kwa sasa. Tafadhali wasiliana na msimamizi wa mfumo.');
      pack={label:'SMS '+smsQuantity,months:0,amount:Math.round(smsQuantity*unit)};
      if(!isFinite(pack.amount)||pack.amount<1||pack.amount>1000000000)throw new Error('Jumla ya malipo ya SMS si sahihi. Tafadhali kagua idadi na bei.');
    }else{pack=financialEasyPayPrices_()[packageCode];if(!pack)throw new Error('Kifurushi ulichochagua si sahihi.');}
    var phone=financialEasyPayNormalizePhone_(d.phone);
    var requestId=String(d.requestId||'').trim();
    if(!/^[A-Za-z0-9._:-]{12,100}$/.test(requestId)) throw new Error('Payment request ID si sahihi. Refresh ukurasa na ujaribu tena.');
    sh=financialEasyPaySheet_();
    var rows=sh.getDataRange().getValues(), headers=rows[0].map(String), ix=function(n){return headers.indexOf(n);};
    for(var k=1;k<rows.length;k++) {
      if(String(rows[k][ix('Idempotency_Key')]||'')===requestId) {
        if(String(rows[k][ix('DB_ID')]||'')===dbId && String(rows[k][ix('Package_Code')]||'')===packageCode) {
          var storedAmount=Number(rows[k][ix('Amount_TZS')]),storedLabel=String(rows[k][ix('Package_Label')]||'');
          if(storedAmount!==Number(pack.amount)||storedLabel!==String(pack.label))throw new Error('Request ID hii tayari imetumika kwa idadi au bei tofauti. Anzisha ombi jipya.');
          return {status:'success',reference:String(rows[k][ix('Reference')]||''),merchantReference:String(rows[k][ix('Merchant_Reference')]||''),state:String(rows[k][ix('Payment_State')]||'PENDING'),amount:storedAmount,currency:'TZS',packageLabel:storedLabel,reused:true,message:'Ombi hili la malipo tayari lipo.'};
        }
        throw new Error('Request ID hii imeshatumika kwa ombi tofauti. Refresh ukurasa.');
      }
    }
    // Ruhusu majaribio mapya ikiwa ombi la awali halijakamilika.
    // Zuia kifurushi kilekile kwa dakika 5 tu baada ya malipo KUKAMILIKA.
    var nowMs=Date.now(), cooldownMs=5*60*1000;
    for(var j=1;j<rows.length;j++) {
      if(packageCode==='SMS_TOPUP') continue;
      if(String(rows[j][ix('DB_ID')]||'')!==dbId || String(rows[j][ix('Package_Code')]||'')!==packageCode) continue;
      var priorState=String(rows[j][ix('Payment_State')]||'').toUpperCase();
      if(priorState!=='COMPLETED') continue;
      var completedAt=rows[j][ix('Updated_At')];
      var completedMs=completedAt instanceof Date ? completedAt.getTime() : new Date(completedAt).getTime();
      if(isFinite(completedMs) && nowMs>=completedMs && (nowMs-completedMs)<cooldownMs) {
        var remaining=Math.ceil((cooldownMs-(nowMs-completedMs))/1000);
        return {status:'error',code:'PACKAGE_COOLDOWN',message:'Malipo ya kifurushi hiki yamekamilika. Unaweza kununua kifurushi hicho tena baada ya dakika 5 tangu malipo kukamilika. Tafadhali subiri takribani dakika '+Math.ceil(remaining/60)+' kabla ya kuendelea.'};
      }
    }
    var merchantRef='FIN-'+Utilities.getUuid().replace(/-/g,'').substring(0,20).toUpperCase();
    var body={amount:String(pack.amount),currency:'TZS',mode:'instant',payerPhone:phone,payerName:account.organization.substring(0,255)||email,description:'Siwiti Financial System - '+pack.label,merchantReference:merchantRef,metadata:{product:'SIWITI_FINANCIAL_SYSTEM',email:email,dbId:dbId,packageCode:packageCode,packageLabel:pack.label,durationMonths:pack.months,amountTZS:pack.amount,smsQuantity:packageCode==='SMS_TOPUP'?smsQuantity:0}};
    sh.appendRow([new Date(),'PENDING-'+merchantRef,merchantRef,email,dbId,packageCode,pack.label,pack.months,pack.amount,'TZS',phone,'REQUESTING','','',JSON.stringify({request:body}),requestId,mode,'Reserved before provider request']);
    rowNo=sh.getLastRow(); SpreadsheetApp.flush();
    lock.releaseLock(); locked=false;
    var response;
    try {
      response=UrlFetchApp.fetch('https://api.easypay.co.tz/v1/payments',{
        method:'post',contentType:'application/json',
        headers:{'X-API-Key':apiKey,'X-Secret-Key':secret,'X-Idempotency-Key':requestId},
        payload:JSON.stringify(body),muteHttpExceptions:true
      });
    } catch(fetchErr) {
      var fetchMessage=String(fetchErr && fetchErr.message || fetchErr);
      // Missing OAuth scope is a local authorization/configuration failure:
      // UrlFetchApp was blocked before an HTTP request could reach EasyPay.
      // It is therefore safe to mark FAILED and allow a retry after authorization.
      var scopeMissing=/script\.external_request|do not have permission to call UrlFetchApp|authorization is required/i.test(fetchMessage);
      sh.getRange(rowNo,12).setValue(scopeMissing ? 'FAILED' : 'UNKNOWN');
      sh.getRange(rowNo,18).setValue((scopeMissing ? 'AUTHORIZATION_REQUIRED: ' : 'Network/timeout uncertainty: ') + fetchMessage.substring(0,700));
      SpreadsheetApp.flush();
      if(scopeMissing) return {status:'error',code:'EASYPAY_AUTHORIZATION_REQUIRED',message:'Apps Script bado haijaidhinisha ruhusa ya mawasiliano ya nje. Msimamizi afungue Apps Script, achague financialEasyPayAuthorizeExternalRequests na abonyeze Run, kisha akubali ruhusa. Hakuna ombi lililotumwa kwa mtoa huduma; baada ya ruhusa unaweza kuanzisha malipo tena.'};
      return {status:'error',code:'PAYMENT_RESULT_UNKNOWN',message:'Ombi halikupata uthibitisho kutokana na tatizo la mtandao. Unaweza kujaribu tena; ikiwa tayari umepokea ujumbe wa malipo, hakiki hali yake kwanza. Kumbukumbu: '+merchantRef};
    }
    var http=response.getResponseCode(), json={}; try{json=JSON.parse(response.getContentText()||'{}');}catch(ignore){}
    if(http<200||http>=300||json.success===false) { sh.getRange(rowNo,12).setValue('FAILED'); sh.getRange(rowNo,18).setValue('Provider rejection HTTP '+http+': '+String(json.message||response.getContentText()||'').substring(0,400)); SpreadsheetApp.flush(); return {status:'error',code:'EASYPAY_REJECTED',message:'Ombi la malipo limekataliwa. Hakuna uthibitisho wa malipo uliopokelewa. Hakiki namba ya simu na salio kisha jaribu tena.'}; }
    if(json.success!==true||!json.data) { sh.getRange(rowNo,12).setValue('UNKNOWN'); sh.getRange(rowNo,18).setValue('Unclear provider response HTTP '+http); SpreadsheetApp.flush(); return {status:'error',code:'PAYMENT_RESULT_UNKNOWN',message:'Hatujapata uthibitisho wa ombi hili. Wasiliana na Siwiti Software ukitaja kumbukumbu '+merchantRef+'. Unaweza kuanzisha ombi jipya.'}; }
    var ref=String(json.data.reference||'').trim();
    if(!ref) { sh.getRange(rowNo,12).setValue('UNKNOWN'); sh.getRange(rowNo,18).setValue('Provider response missing reference; manual reconciliation required.'); SpreadsheetApp.flush(); return {status:'error',code:'PAYMENT_REFERENCE_MISSING',message:'Ombi limepokelewa bila kumbukumbu ya malipo. Wasiliana na Siwiti Software kabla ya kujaribu tena.'}; }
    sh.getRange(rowNo,2).setValue(ref);
    var current=String(sh.getRange(rowNo,12).getValue()||'').toUpperCase();
    if(['COMPLETED','ACTIVATING','FAILED','CANCELLED','EXPIRED'].indexOf(current)<0) sh.getRange(rowNo,12).setValue(String(json.data.state||'INITIATED'));
    sh.getRange(rowNo,15).setValue(JSON.stringify({request:body,response:json.data}));
    sh.getRange(rowNo,18).setValue('Provider response received; requested mode='+mode+'.'); SpreadsheetApp.flush();
    return {status:'success',reference:ref,merchantReference:merchantRef,state:String(json.data.state||'INITIATED'),amount:pack.amount,currency:'TZS',packageLabel:pack.label,environment:mode,message:'Ombi limetumwa kwenye simu yako. Thibitisha malipo na subiri taarifa ya kukamilika.'};
  } catch(err) { return {status:'error',message:err.message||String(err)}; }
  finally { if(locked) try{lock.releaseLock();}catch(ignore){} }
}
function financialEasyPayApplyWebhook_(payload,eventId) {
  var lock=LockService.getScriptLock();
  if(!lock.tryLock(20000)) throw new Error('Webhook nyingine inachakata malipo. EasyPay irudie baadaye.');
  try {
    if(payload&&payload.test===true) return {status:'success',test:true,message:'Test webhook imepokelewa; hakuna muda ulioongezwa.'};
    payload=payload||{};
    var data=payload.data||{};
    var ref=String(data.reference||data.paymentReference||'').trim();
    var merchant=String(data.merchantReference||data.merchant_reference||data.merchantRef||'').trim();
    var state=String(data.state||data.status||'').trim().toUpperCase();
    var event=String(payload.eventType||payload.event||payload.type||'').trim().toUpperCase().replace(/[.\\s-]+/g,'_');
    if(!eventId||!ref||!merchant) throw new Error('Webhook haina eventId, payment reference au merchantReference.');
    var sh=financialEasyPaySheet_(), rows=sh.getDataRange().getValues(), h=rows[0].map(String), ix=function(n){return h.indexOf(n);}, rowNo=-1;
    ['Reference','Merchant_Reference','DB_ID','Package_Code','Duration_Months','Amount_TZS','Currency','Payment_State','Event_ID','Environment','Activation_Target_Expiry','Activation_Target_Plan_Type'].forEach(function(n){if(ix(n)<0)throw new Error('Payment ledger column missing: '+n);});
    for(var i=1;i<rows.length;i++) {
      if(String(rows[i][ix('Merchant_Reference')]||'')!==merchant) continue;
      var savedRef=String(rows[i][ix('Reference')]||'');
      if(!savedRef||savedRef===ref||savedRef.indexOf('PENDING-')===0){rowNo=i+1;break;}
    }
    if(rowNo<0) throw new Error('Malipo hayaonekani kwenye Financial System ledger. Merchant reference='+merchant);
    var row=sh.getRange(rowNo,1,1,h.length).getValues()[0];
    var saved=String(row[ix('Payment_State')]||'').toUpperCase();
    var expected=Number(row[ix('Amount_TZS')]), actual=Number(data.amount);
    var currency=String(data.currency||'').toUpperCase();
    var providerEnv=String(data.environment||data.mode||payload.environment||payload.mode||'').toUpperCase();
    var requestedEnv=String(row[ix('Environment')]||'').toUpperCase();
    if(providerEnv&&requestedEnv&&providerEnv!==requestedEnv) throw new Error('Payment environment haifanani na ombi lililohifadhiwa.');
    if(!isFinite(actual)||actual!==expected||currency!=='TZS') throw new Error('Kiasi au currency ya webhook haifanani na rekodi ya malipo.');
    var isSmsTopup=String(row[ix('Package_Code')]||'')==='SMS_TOPUP';
    // SMS top-ups follow the same verified EasyPay event/amount/currency checks
    // as time packages. Unlike plan extension, crediting the SMS wallet is an
    // idempotent ledger movement keyed by Merchant_Reference. Always reconcile
    // that movement on a completed replay, even if the payment row already says
    // COMPLETED; this repairs older/partially processed records without double credit.
    if(isSmsTopup){
      if(saved==='COMPLETED'){
        var completedDb=String(row[ix('DB_ID')]||''),completedAccount=SpreadsheetApp.openById(completedDb);
        var reconciled=financialSmsApplyPaidTopup_(completedAccount,row,h,merchant);
        return {status:'success',duplicate:true,applied:!reconciled.duplicate,state:'COMPLETED',smsAdded:reconciled.duplicate?0:reconciled.quantity,balance:reconciled.balance,duplicateTopup:reconciled.duplicate,message:'Malipo yamehakikiwa; salio la SMS limesawazishwa.'};
      }
      if(event!=='TRANSACTION_COMPLETED'||state!=='COMPLETED'){
        var smsState=state||event.replace('TRANSACTION_','');
        // Never allow a late non-completed event to downgrade a terminal state.
        if(['FAILED','CANCELLED','EXPIRED'].indexOf(saved)>=0 && ['PENDING','INITIATED','PROCESSING'].indexOf(smsState)>=0)
          return {status:'success',duplicate:true,applied:false,state:saved,message:'Tukio la zamani limepuuzwa.'};
        sh.getRange(rowNo,ix('Reference')+1).setValue(ref);
        sh.getRange(rowNo,ix('Payment_State')+1).setValue(smsState);
        sh.getRange(rowNo,ix('Event_ID')+1).setValue(String(eventId));
        sh.getRange(rowNo,ix('Updated_At')+1).setValue(new Date());
        sh.getRange(rowNo,ix('Raw_Event')+1).setValue(JSON.stringify(payload));
        sh.getRange(rowNo,ix('Processing_Note')+1).setValue('SMS top-up inasubiri uthibitisho rasmi wa TRANSACTION_COMPLETED na state COMPLETED.');
        SpreadsheetApp.flush();
        return {status:'success',applied:false,state:smsState};
      }
      var smsDb=String(row[ix('DB_ID')]||'');
      if(!smsDb)throw new Error('DB_ID ya akaunti haipo kwenye rekodi ya malipo.');
      var smsAccount=SpreadsheetApp.openById(smsDb);
      var topup=financialSmsApplyPaidTopup_(smsAccount,row,h,merchant);
      // Mark payment COMPLETED only after the idempotent wallet ledger credit succeeds.
      sh.getRange(rowNo,ix('Reference')+1).setValue(ref);
      sh.getRange(rowNo,ix('Payment_State')+1).setValue('COMPLETED');
      sh.getRange(rowNo,ix('Event_ID')+1).setValue(String(eventId));
      sh.getRange(rowNo,ix('Updated_At')+1).setValue(new Date());
      sh.getRange(rowNo,ix('Raw_Event')+1).setValue(JSON.stringify(payload));
      sh.getRange(rowNo,ix('Processing_Note')+1).setValue(topup.quantity+' SMS zimehakikiwa na kuwekwa kwenye salio. Wallet balance='+topup.balance+'. Merchant='+merchant+'.');
      SpreadsheetApp.flush();
      return {status:'success',applied:!topup.duplicate,state:'COMPLETED',smsAdded:topup.duplicate?0:topup.quantity,balance:topup.balance,duplicateTopup:topup.duplicate};
    }
    if(saved==='COMPLETED') return {status:'success',duplicate:true,applied:false,state:'COMPLETED',message:'Malipo na kifurushi tayari vimekamilika.'};
    // A transaction already in ACTIVATING is deliberately recoverable. The exact
    // expiry target is journalled before touching Users, so retries write the same
    // target date rather than adding the package duration a second time.
    if(event==='TRANSACTION_COMPLETED'&&state==='COMPLETED') {
      var dbId=String(row[ix('DB_ID')]||''), months=Number(row[ix('Duration_Months')]), packageCode=String(row[ix('Package_Code')]||''), pack=financialEasyPayPrices_()[packageCode];
      if(!pack||pack.months!==months) throw new Error('Muda wa kifurushi haujalingana na rekodi. Kiasi kinathibitishwa dhidi ya kumbukumbu ya malipo iliyohifadhiwa wakati wa kuanzisha ombi.');
      var users=getUsersSheet(); _ensurePlanColumns(users);
      var userRows=users.getDataRange().getValues(), found=-1;
      for(var u=1;u<userRows.length;u++) if(String(userRows[u][2]||'')===dbId){found=u+1;break;}
      if(found<0) throw new Error('Akaunti haipatikani; malipo yanahitaji ukaguzi wa Developer.');
      var headers=userRows[0].map(String), expiryIx=headers.indexOf('Plan Expiry'), typeIx=headers.indexOf('Plan Type');
      if(expiryIx<0||typeIx<0) throw new Error('Plan columns hazipatikani kwenye Users database.');
      var targetValue=row[ix('Activation_Target_Expiry')];
      var targetExpiry=targetValue instanceof Date ? targetValue.getTime() : Number(targetValue);
      var targetPlanType=String(row[ix('Activation_Target_Plan_Type')]||'Paid');
      if(saved==='ACTIVATING'&&(!isFinite(targetExpiry)||targetExpiry<=0)) {
        throw new Error('Rekodi hii ya ACTIVATING ilitengenezwa na toleo la zamani bila activation target. Inahitaji kulinganisha Plan Expiry ya akaunti kabla ya kuendelea ili kuepuka kuongeza muda mara mbili.');
      }
      if(saved!=='ACTIVATING') {
        var oldTs=_toTimestamp(userRows[found-1][expiryIx]), now=new Date(), base=(oldTs&&oldTs>now.getTime())?new Date(oldTs):now;
        var newExpiry=_addTimeToDate(base,'months',months);
        targetExpiry=newExpiry.getTime();
        targetPlanType='Paid';
        sh.getRange(rowNo,ix('Activation_Target_Expiry')+1).setValue(targetExpiry);
        sh.getRange(rowNo,ix('Activation_Target_Plan_Type')+1).setValue(targetPlanType);
        sh.getRange(rowNo,ix('Payment_State')+1).setValue('ACTIVATING');
        sh.getRange(rowNo,ix('Event_ID')+1).setValue(String(eventId));
        sh.getRange(rowNo,ix('Updated_At')+1).setValue(new Date());
        sh.getRange(rowNo,ix('Raw_Event')+1).setValue(JSON.stringify(payload));
        sh.getRange(rowNo,ix('Processing_Note')+1).setValue('Activation journal saved; expiry target='+new Date(targetExpiry).toISOString());
        SpreadsheetApp.flush();
      } else {
        // Preserve the original target during recovery; never recalculate from
        // the already-updated account expiry.
        sh.getRange(rowNo,ix('Processing_Note')+1).setValue('Recovering interrupted activation; reapplying saved expiry target.');
        SpreadsheetApp.flush();
      }
      users.getRange(found,expiryIx+1).setValue(targetExpiry);
      users.getRange(found,typeIx+1).setValue(targetPlanType);
      SpreadsheetApp.flush();
      _invalidatePlanCache(dbId);
      sh.getRange(rowNo,ix('Reference')+1).setValue(ref);
      sh.getRange(rowNo,ix('Payment_State')+1).setValue('COMPLETED');
      sh.getRange(rowNo,ix('Updated_At')+1).setValue(new Date());
      sh.getRange(rowNo,ix('Raw_Event')+1).setValue(JSON.stringify(payload));
      sh.getRange(rowNo,ix('Processing_Note')+1).setValue('Plan extended until '+new Date(targetExpiry).toISOString()+'; activation journal finalized.');
      SpreadsheetApp.flush();
      return {status:'success',applied:true,recovered:saved==='ACTIVATING',state:'COMPLETED',newExpiryDate:targetExpiry};
    }
    // Do not let a late failed/pending event overwrite a completed or in-progress
    // activation. It is logged as an acknowledged non-terminal/old event only.
    if(saved==='ACTIVATING') return {status:'error',code:'ACTIVATION_IN_PROGRESS',message:'Activation ya malipo haya inaendelea kurekebishwa; tukio lisilo la mafanikio halijabadilisha kifurushi.'};
    var normalized=state||event.replace('TRANSACTION_','');
    sh.getRange(rowNo,ix('Reference')+1).setValue(ref);
    sh.getRange(rowNo,ix('Payment_State')+1).setValue(normalized);
    sh.getRange(rowNo,ix('Event_ID')+1).setValue(String(eventId));
    sh.getRange(rowNo,ix('Updated_At')+1).setValue(new Date());
    sh.getRange(rowNo,ix('Raw_Event')+1).setValue(JSON.stringify(payload));
    sh.getRange(rowNo,ix('Processing_Note')+1).setValue('Webhook received; no package activation because payment is not completed.');
    SpreadsheetApp.flush();
    return {status:'success',applied:false,state:normalized};
  } finally { lock.releaseLock(); }
}
function financialEasyPayWebhookProxy_(d,e) {
  var props=PropertiesService.getScriptProperties(), expected=String(props.getProperty('EASYPAY_WEBHOOK_PROXY_TOKEN')||''), supplied=String(e&&e.parameter&&e.parameter.proxyToken||'');
  if(!expected||!supplied||expected!==supplied) return {status:'error',code:'WEBHOOK_PROXY_UNAUTHORIZED'};
  try { return financialEasyPayApplyWebhook_(d.payload||{},String(d.eventId||'')); }
  catch(err) { Logger.log('Financial EasyPay webhook: '+(err.stack||err)); return {status:'error',message:err.message||String(err)}; }
}
