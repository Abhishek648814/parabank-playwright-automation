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
