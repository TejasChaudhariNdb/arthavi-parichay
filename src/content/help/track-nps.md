---
title: How to Track Your NPS Account in Arthavi
description: Add your NPS Tier I or Tier II account to Arthavi from the NPS Transaction Statement CSV and see its value, contributions, gain and XIRR.
summary: Go to **Holdings → NPS** and click **Add NPS Account**. Click **Fill from NPS statement (CSV)** and pick the **Transaction Statement** CSV you downloaded from the NPS or e-NPS website. Arthavi fills in the pension fund manager, units and NAV of each scheme and your dated contributions. Check the details and save. Add one statement per financial year for an exact XIRR.
category: holdings
order: 27
updated: 2026-12-15
appPath: /holdings/nps
keywords:
  - nps
  - add nps
  - national pension system
  - nps tier 1
  - nps tier 2
  - nps statement
  - e-nps
  - pran
  - nps xirr
  - nps returns
  - pension fund
steps:
  - name: Open NPS
    text: Go to **Holdings → NPS**. The top shows **Current Value**, **Contributed**, **Gain** and **XIRR** for all your NPS accounts.
    shot: nps-page
  - name: Add an account from your statement
    text: Click **Add NPS Account**, choose the family member under **For**, then click **Fill from NPS statement (CSV)** and pick the **Transaction Statement** CSV from the NPS or e-NPS website.
    shot: nps-add
  - name: Check what was filled in
    text: Check the **Pension fund manager**, **Tier** (**Tier I** or **Tier II**), **First contribution** and the **Units and NAV** for each scheme (Equity, Corporate bonds, Govt bonds, Alternative). You can also enter your **Usual contribution** and how often you pay. Save.
  - name: Add earlier years
    text: A statement covers one financial year. On the account card, click **Upload older statements** and add the earlier ones. Rows from several statements add up.
faq:
  - q: Why does my NPS show "As reported by NPS" instead of Arthavi's XIRR?
    a: Your statement includes contributions without dates, from before the statement period. Arthavi doesn't guess those dates, so it shows the return NPS reports and leaves this account out of the portfolio XIRR. Upload the older statements to get Arthavi's own XIRR.
  - q: Does the NPS value update every day?
    a: No. The value comes from the units and NAV in your statement. Upload a new statement, or edit the NAV, to update it.
  - q: Can I add NPS without a statement?
    a: Yes. Enter the units and NAV for each scheme and the total contributed since you started. The XIRR is only exact when dated contributions come from a statement.
  - q: Can I add my PRAN?
    a: Yes, under **More details (optional)**.
related:
  - track-fixed-deposits-ppf-bonds
  - what-arthavi-can-track
---
