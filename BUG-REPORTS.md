# ParaBank Bug Reports

## Bug Investigation 01: Intermittent Login Error

**Status:** Requires further investigation

**Title:** Internal error encountered during manual login attempts

**Steps to Reproduce:**
1. Open the ParaBank application.
2. Enter registered customer credentials.
3. Click the Login button.
4. Observe the application response.

**Expected Result:**

The application should authenticate valid credentials and navigate to Accounts Overview.

**Actual Result:**

An internal error message was encountered during earlier manual login attempts.

**Investigation:**

The automated successful-login test subsequently passed using the configured credentials. The issue could not be established as a consistently reproducible application defect.

**Conclusion:**

Further investigation is required before classifying this behavior as a confirmed application bug.


## Bug 02: Zero-Amount Transfer to the Same Account Is Accepted

**Status:** Reproduced  
**Severity:** Medium (proposed)

**Description:** ParaBank displays a successful transfer confirmation when a customer submits a zero-value transfer from an account to the same account.

**Preconditions:**
- Customer is logged in.
- Account #61629 is available in both account dropdowns.

**Steps to Reproduce:**
1. Open Transfer Funds.
2. Enter `0` as the amount.
3. Select account #61629 as the source account.
4. Select account #61629 as the destination account.
5. Click Transfer.

**Expected Result:** The application should reject the invalid transfer and display an appropriate validation message.

**Actual Result:** The application displays `Transfer Complete!` and reports that `$0.00` was transferred from account #61629 to account #61629.

**Evidence:** Reproduced manually and through Playwright automation in Chromium. The automated assertion failed because the success confirmation was present.

**Impact:** The application accepts a transfer request that should be subject to validation. Further investigation is needed to determine whether this affects account balances or transaction records.
