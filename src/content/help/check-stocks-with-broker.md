---
title: Check Your Stocks with Your Broker
description: Compare the shares in Arthavi with your broker's holdings file, see why a number differs, and fix it. Works for one or several demat accounts.
summary: "Go to **Holdings → Stocks → Check with broker** and choose your broker's holdings file (CSV or Excel). Arthavi shows each stock next to your broker's number, with the likely reason when they differ: a missing purchase or sale, a bonus or split, a new company name, or a trade from the last days. The check only compares. Your trades and shares change only when you choose a fix."
category: holdings
order: 27
updated: 2026-12-29
appPath: /holdings/stocks
keywords:
  - check with broker
  - demat reconcile
  - reconcile demat
  - shares don't match
  - wrong number of shares
  - missing bonus shares
  - missing purchase
  - holdings file
steps:
  - name: Download the holdings file
    text: "**Zerodha** Console → Portfolio → Holdings → Download. **Groww** Profile → Reports → Stocks Holdings Statement. **Upstox** Account → Reports → Holdings Statement. If you have more than one demat account, download all their files on the same day."
  - name: Open Check with broker
    text: "Go to **Holdings → Stocks** and click **Check with broker**. Pick the family member, then choose the file. For several demat accounts, choose all their files together. Arthavi adds them up."
  - name: Look at the date
    text: "Arthavi compares your shares as they were on the day of the file. It reads the day from the file, or uses today if the file has none. If the day is wrong, change it under **Is the file from another day?**"
  - name: Fix what differs
    text: "Each stock that differs shows your broker's number, Arthavi's number, the difference and a likely reason. Use the button on that line, for example **Add purchase** or **Add sale**. When you come back, the list shows only what is still open."
faq:
  - q: Does the check change my portfolio?
    a: No. It only compares. Arthavi keeps your broker's numbers from the last check, so you can close the window and continue later.
  - q: How is this different from importing a holdings file?
    a: "**Import Portfolio** with a holdings file sets your shares to the numbers in the file. **Check with broker** changes nothing by itself. Use it when you already have your trades in Arthavi and want to know if they are complete."
  - q: It says "Purchase missing?" Why are the shares not just added?
    a: Your broker shows more shares than your trades add up to, and no known bonus or split explains the exact number. Adding them for free would make your profit look too high. Add the purchase with its real date and price, or import the older tradebook that has it.
  - q: It says "Bonus or split". Which one do I choose?
    a: "Check the company's announcement or your broker's message for that date. In both cases your total cost stays the same. Tax treats them differently: split shares keep the original cost and purchase date, bonus shares have a cost of ₹0 from the day you got them."
  - q: It says "Sale missing?" What if I don't have the sale?
    a: Add the sale if you can, so your profit and tax are right. **Only lower the count** changes the number of shares and records no sale.
  - q: It says "New name?" What does the button do?
    a: Your broker shows a stock with another name but the same number of shares and the same cost. If the company changed its name, the button moves your trades to the new name. Dates and cost stay the same.
  - q: Why does "Traded recently" have no button?
    a: Shares you bought or sold reach or leave your demat account a day or more later. Check again in a few days.
  - q: A stock is "Not at your broker", but I still own it.
    a: It is probably in another demat account. Choose the files of all your accounts together.
related:
  - import-stocks-tradebook
  - multiple-demat-accounts
  - dividends-bonus-split
---
