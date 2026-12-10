# ParaBank Test Scenarios

| ID | Test Scenario | Expected Result | Automated |
|---|---|---|---|
| TC-01 | Open ParaBank homepage | Homepage loads successfully | Yes |
| TC-02 | Login with valid credentials | User reaches Accounts Overview | Yes |
| TC-03 | Login with invalid credentials | Error message is displayed | Yes |
| TC-04 | Register a new customer | Customer account is created successfully | Yes |
| TC-05 | Verify registered customer through login API | API returns customer details | Yes |
| TC-06 | Request nonexistent account | API returns an appropriate error | Yes |
| TC-07 | Request nonexistent customer | API returns an appropriate error | Yes |
| TC-08 | Login API with invalid credentials | API rejects invalid credentials | Yes |
| TC-09 | Transfer funds between valid accounts | API confirms successful transfer | Yes |
| TC-10 | Verify Accounts Overview after login | Accounts Overview is displayed | Yes |
| TC-11	| Submit a zero-amount transfer using the same source and destination account	Transfer should be rejected	ParaBank displays Transfer Complete!	Defect reproduced |Yes|

## Test Coverage

- Positive UI testing
- Negative UI testing
- Customer registration
- Positive and negative API testing
- HTTP response validation
- Fund transfer testing

## Notes

- Tests use the public ParaBank demo application.
- The registration test generates a unique username using a timestamp.
- Login and fund-transfer tests require configured demo credentials.
- Fund transfer changes the demo account balances.
