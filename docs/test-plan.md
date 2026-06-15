## Test Plan

### Scope
Public-facing functionality of the MultiBank mobile trading app (iOS + Android) up to and including the first public release.

### In Scope
- Account creation and authentication (sign up, login, logout, password reset, biometric login)
- Portfolio view (balance display, asset breakdown, P&L)
- Markets view (price feeds, search, filtering)
- Trade execution (buy, sell, order types)
- Deposit and withdrawal flows
- Push notifications
- App settings (language, notifications, security)
- Deep links

### Out of Scope
- Back-end infrastructure and database
- Third-party payment processor internals
- Admin portal

### Test Approach
Risk-based; manual exploratory testing for new/untested features; automated regression for critical paths post-stabilisation.

### Entry Criteria
- Build installable on target devices
- Staging environment connected to sandbox payment/trade infrastructure
- All P0 bugs from previous sprint resolved

### Exit Criteria
- All P1 and P2 bugs resolved or risk-accepted by product
- Critical path regression pass completed on both iOS and Android
- Performance baseline established for trade execution endpoint
- Release readiness checklist signed off

---

