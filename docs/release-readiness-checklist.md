## Release Readiness Checklist

### Functionality
- [ ] All acceptance criteria for in-scope tickets verified
- [ ] Deposit flow end-to-end verified on iOS and Android (sandbox)
- [ ] Withdrawal flow end-to-end verified on iOS and Android (sandbox)
- [ ] Buy and sell trade execution verified for at least 3 trading pairs
- [ ] Fee calculations verified against stated rates
- [ ] Account creation and KYC flow verified
- [ ] Password reset flow verified
- [ ] Session expiry and forced re-authentication verified
- [ ] Push notifications received and tappable (iOS + Android)
- [ ] Deep links open the correct screens

### Security
- [ ] Authentication tokens expire correctly
- [ ] Logged-out sessions cannot access protected data
- [ ] Sensitive data (account numbers, balances) not present in logs or crash reports
- [ ] Certificate pinning in place (or risk accepted)
- [ ] Biometric auth cannot be bypassed via obvious means

### Compliance
- [ ] Risk warning displayed before first trade
- [ ] Fee disclosures accurate and visible
- [ ] KYC gate enforced before deposit/trade
- [ ] Privacy policy and terms accessible from the app
- [ ] Data retention notice present where required

### Performance
- [ ] App launch time < 3 seconds on a mid-range device
- [ ] Trade execution response < 1 second under normal conditions
- [ ] Price feed updates visible within 2 seconds of market movement
- [ ] No ANR (Android) or watchdog termination (iOS) under normal use

### Platform
- [ ] No crashes on iOS 16+ (latest 2 major versions)
- [ ] No crashes on Android 12+ (latest 2 major versions)
- [ ] Tested on at least one physical device per platform
- [ ] App Store metadata, screenshots, and description reviewed
- [ ] Google Play store listing reviewed
- [ ] Version number and build number correct

### Operational
- [ ] Crash reporting (e.g. Sentry / Firebase Crashlytics) verified active
- [ ] Key transaction alerts configured in monitoring
- [ ] Rollback plan documented and tested
- [ ] On-call contact list confirmed for launch day

---

