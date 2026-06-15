## Risk Matrix

| ID | Risk | Likelihood | Impact | Severity | Mitigation |
|---|---|---|---|---|---|
| R01 | Duplicate trade submission on network timeout | Medium | Critical | **P1** | Test retry logic explicitly; confirm idempotency keys on API |
| R02 | Withdrawal processes twice | Low | Critical | **P1** | Test with network interruption at confirmation; verify deduplication |
| R03 | Incorrect fee calculation | Medium | High | **P1** | Verify fee formula against spec for multiple pair types |
| R04 | KYC gate bypassed | Low | Critical | **P1** | Test direct API calls and deep links to protected screens |
| R05 | Session token not invalidated on logout | Medium | High | **P1** | Verify token rejection after logout on both platforms |
| R06 | Price feed stale / frozen | Medium | High | **P2** | Monitor WebSocket reconnection; test with simulated disconnect |
| R07 | App crash during trade confirmation | Low | High | **P2** | Test force-close at critical moments; verify state recovery |
| R08 | iOS App Store rejection | Medium | High | **P2** | Review Apple guidelines for financial apps before submission |
| R09 | Push notifications not delivered | Medium | Medium | **P2** | Verify on physical devices; check APNs/FCM configuration |
| R10 | Horizontal layout broken on small screens | Medium | Medium | **P3** | Viewport regression tests on 375px width devices |
| R11 | Deep links open wrong screen | Low | Medium | **P3** | Test all registered deep link schemes before release |
| R12 | Localisation / number formatting errors | Low | Medium | **P3** | Spot-check on non-English locale device if multi-locale |
| R13 | Performance degradation under load | Medium | High | **P2** | Basic load test on trade endpoint before go-live |
| R14 | Third-party analytics SDK causing crash | Low | Low | **P4** | Monitor Crashlytics after release; have kill switch ready |

**Severity key:** P1 = release blocker · P2 = must fix before release · P3 = fix or accept risk · P4 = post-release backlog
