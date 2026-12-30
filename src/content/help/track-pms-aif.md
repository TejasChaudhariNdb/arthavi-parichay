---
title: How to Track PMS and AIF Investments
description: Add a PMS or AIF (Category I, II or III) to Arthavi by hand or from an Excel file, with drawdowns, withdrawals and the latest value, and see gain and XIRR.
summary: Go to **Holdings → PMS & AIF** and click **Add PMS / AIF**. Enter the portfolio or fund manager, the strategy or scheme, the amount invested and date, and the current value from your latest statement. Add later top-ups, capital calls, withdrawals and distributions, so the XIRR is right. When new statements come, click **Update values** to type all the new values on one screen, or **Import** to upload them from an Excel file. If you don't know the amount invested, tick **I don't know the amount invested** and gain is counted from the first value.
category: holdings
order: 28
updated: 2026-12-30
appPath: /holdings/pms-aif
keywords:
  - pms
  - aif
  - portfolio management service
  - alternative investment fund
  - category 3 aif
  - drawdown
  - capital call
  - pms returns
  - aif xirr
  - pms capital gains
  - update pms value
  - pms value history
  - starting value
  - import pms excel
  - upload pms aif csv
steps:
  - name: Open PMS & AIF
    text: Go to **Holdings → PMS & AIF**. The top shows **Current Value**, **Net Invested**, **Gain** and **XIRR**.
    shot: pms-aif-page
  - name: Add an investment
    text: Click **Add PMS / AIF**, pick **PMS** or **AIF** at the top and choose the family member under **For**. Enter the **Portfolio manager** (or **Fund manager** for an AIF), **Strategy** (or **Fund / scheme**), **Amount invested** (or **First drawdown** for an AIF) and **Investment date**.
    shot: pms-aif-add
  - name: Enter the current value
    text: Enter the **Current value (₹)** and **Value as of** from your latest statement. For an AIF, pick **Category I**, **II** or **III** and add the **Lock-in ends** date if there is one.
  - name: Add top-ups and withdrawals
    text: Click **Add top-up / withdrawal** (PMS) or **Add drawdown / distribution** (AIF) for every later payment in or out, with its date and amount.
  - name: If you don't know the amount invested
    text: Tick **I don't know the amount invested** and enter only the current value and its date. That becomes the **Starting value**, and the card shows **Gain since** that date. When you find your full history, edit the investment, untick the box and enter it.
  - name: Update values every month
    text: Click **Update values**, choose the date printed on the statement and type the new value for each account. Leave an account empty if it has no new value. If money went in or came out, add it with **Money added or taken out**. Click **Next** to check every change, then **Save**.
  - name: Upload many accounts from Excel
    text: Click **Import**, then **Download Excel**. The file already has your open accounts. Change the yellow cells (current value and value date), add new accounts in the empty rows, and put top-ups and withdrawals in the **Money in-out** sheet. Then click **Choose file**, check every change and click **Save**. Nothing is saved before that.
  - name: Undo an upload
    text: Click **Import** and then **Undo** next to **Latest upload**. Every value goes back to what it was. Undo is there for 14 days, until you change one of those accounts or upload another file.
  - name: See or correct old values
    text: On the investment card, click **Value history** to see the value on each statement date. Use the bin icon to remove a wrong one.
  - name: Record capital gains
    text: On the investment card, click **Capital gains (STCG / LTCG)** and enter the yearly figures from your PMS tax statement. They count on the tax report. If the investment has no member, they count for your main profile only.
faq:
  - q: Does the value update on its own?
    a: No. PMS and AIF values come from your statements. Click **Update values** when a new statement arrives.
  - q: Why does the XIRR end on the statement date?
    a: The value is from that date, so measuring returns up to today would understate them.
  - q: Why is there no XIRR for an account with a starting value?
    a: XIRR is a yearly rate. A few weeks between two values would give a misleading figure, so it appears after one year of values. Until then the account counts in your total and gain, but not in your portfolio XIRR.
  - q: My account is closed. What should I do?
    a: In **Update values**, enter the money you received under **Money added or taken out**, enter 0 as the new value and choose **Yes, closed**.
  - q: Can I import my PMS statement?
    a: Not the PDF statement. Click **Import** to download an Excel file, fill it from your statement and upload it. Excel (.xlsx) and CSV files up to 5 MB work.
  - q: What happens if I upload the same file twice?
    a: Nothing changes. Values and money entries that are already saved are not added again.
  - q: Some rows say "Needs a fix". Are the others saved?
    a: Yes. Rows that need a fix are skipped, and the button says how many accounts will be saved. Correct those rows in your file and upload it again.
  - q: How should I write dates in the file?
    a: Day, month and year, such as 30 Nov 2026 or 30/11/2026. The check screen shows every value date in words, and if your file uses month first you can choose that there.
related:
  - track-nps
  - reports-capital-gains
---
