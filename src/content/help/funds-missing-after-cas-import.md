---
title: Some Mutual Funds Are Missing After a CAS Import
description: Why a fund or folio doesn't show after you upload a CAS to Arthavi, and how to bring it in, from period and email to the wrong family profile.
summary: A fund is usually missing because the CAS didn't contain it. Check four things. Was the **Period** on the CAMS or KFintech form long enough to cover your first purchase? Is the folio registered with the email you requested the CAS for? Is it a **Detailed** CAS, not Summary? And is the fund in another family member's name, so it belongs in their profile? Request a new Detailed CAS that covers it and upload it. Arthavi skips transactions it already has.
category: getting-started
order: 5
updated: 2026-12-26
appPath: /holdings/mutual-funds
keywords:
  - fund missing
  - folio missing
  - mutual fund not showing
  - cas import missing funds
  - funds not imported
  - holdings not showing
  - portfolio value wrong
  - invested amount wrong
  - zero value fund
  - wife folio not showing
steps:
  - name: Check the period of your CAS
    text: CAMS and KFintech have no "since inception" option. On the request form, choose **Specific Period** and set the start date before your first investment. A CAS for the current or previous financial year leaves older purchases out, so the invested amount and XIRR come out wrong.
  - name: Check the email on the folio
    text: A CAS only has folios registered with the email you requested it for. If some folios use an older email, request a CAS for that email too and upload both into the same profile.
  - name: Check it is a Detailed CAS
    text: A Summary CAS has balances but no transactions. Request the **Detailed** statement.
  - name: Check whose name the fund is in
    text: A fund in your spouse's or parent's name belongs in their profile. Switch to that profile with the switcher at the top and upload their CAS there. See [Family profiles](/help/family-profiles/).
  - name: Upload the new CAS
    text: Go to **Holdings → Mutual Funds → Import CAS** and upload it. Arthavi adds only the transactions it doesn't have yet.
    shot: import-cas-start
faq:
  - q: My total invested doesn't match my CAS. Why?
    a: Usually the CAS period starts after your first purchase, so early buys are missing. Upload a CAS with a **Specific Period** from before your first investment.
  - q: A fund shows ₹0 value and ₹0 invested. What happened?
    a: Arthavi has the fund but no purchase for it, usually because the purchase is outside the CAS period. Upload a CAS that covers the purchase date.
  - q: A fund I sold long ago still affects my returns. Is that right?
    a: Yes. Funds you fully redeemed stay in your history so their past returns count in your overall XIRR. They don't count in today's value.
  - q: I uploaded an older CAS and a fund was left out. How do I add it?
    a: Upload the same CAS again and choose **Re-import this statement**. Tick the fund in the list of funds left out, then add it.
  - q: Can I add the missing fund by hand?
    a: Yes. On **Holdings → Mutual Funds**, click **Buy / Sell** and enter the fund, date, amount and units. Prefer a CAS when you can, because it brings every transaction.
related:
  - import-mutual-funds-cas
  - fix-import-failed-to-fetch
  - family-profiles
---
