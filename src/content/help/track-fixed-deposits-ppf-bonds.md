---
title: How to Track FDs, RDs, PPF, EPF and Bonds
description: Add bank and corporate FDs, RDs, PPF, EPF, Post Office schemes and bonds to Arthavi and see interest earned so far, maturity value and dates.
summary: Go to **Holdings → Fixed Income** and click **Add Deposit**. Pick the type (Bank FD, Corporate FD, Post Office, RBI Bonds, Tax-Free Bonds, PPF, EPF, Recurring (RD), NCD, Corporate Bonds, Govt / PSU Bonds or Others), enter the institution, amount, interest rate, compounding and dates, and save. Arthavi works out the value today, interest earned and the maturity amount. Have many deposits? Use **Import Excel/CSV**.
category: holdings
order: 22
updated: 2026-12-15
appPath: /holdings/deposits
keywords:
  - fixed deposit
  - fd
  - add fd
  - track fd
  - recurring deposit
  - rd
  - ppf
  - epf
  - post office
  - scss
  - bonds
  - ncd
  - rbi bonds
  - fd maturity
  - fd interest
  - deposits
  - fixed income
steps:
  - name: Open Fixed Income
    text: Go to **Holdings → Fixed Income**. The top cards show **Total Principal Invested**, **Current Accrued Value**, **Interest Accrued to Date** and **Avg Weighted Yield**. Below them, the maturity schedule groups deposits by when they mature.
    shot: deposits-page
  - name: Add a deposit
    text: Click **Add Deposit** and pick the **Asset Type**. Enter the **Bank / Institution** (or tap a preset), **Principal Amount**, **Interest Rate**, **Compounding Frequency** and **Interest Payout Periodicity** (At Maturity for a cumulative FD), then the start and maturity dates. Arthavi previews the maturity value before you save.
    shot: deposits-add
  - name: Add many at once
    text: Click **Import Excel/CSV** to upload a sheet of deposits. **Export CSV** downloads what you have.
  - name: Use the views and tax report
    text: Switch between **Cards**, **Timeline**, **Maturity Report** and **Interest Schedule**. Pick a financial year and click **Tax report** for interest earned in that year.
faq:
  - q: How does Arthavi calculate the current value of my FD?
    a: It compounds your principal at your interest rate and compounding frequency up to today. The maturity amount uses the same formula up to the maturity date.
  - q: Where do I add Senior Citizen Savings Scheme or other Post Office schemes?
    a: Choose **Post Office** as the asset type.
  - q: How do I set the maturity date for EPF?
    a: Choose **EPF**, enter your date of birth next to **Matures at retirement** and tap **Age 58** (the EPF retirement age) or **Age 60**. Your date of birth only sets the date; it isn't saved. For a passbook import, see [EPF passbook](/help/epf-passbook/).
  - q: Where do I add PMVVY (Pradhan Mantri Vaya Vandana Yojana)?
    a: Choose **Post Office** and tap the **PMVVY** preset. It fills in 7.4% paid monthly for 10 years; change the rate if yours is different.
  - q: Is my FD interest included in my net worth?
    a: Yes. The value to date of every deposit counts in your net worth on Home, unless you turn fixed income off in **Settings → What counts in net worth**.
related:
  - insurance-policies
  - track-gold
---
