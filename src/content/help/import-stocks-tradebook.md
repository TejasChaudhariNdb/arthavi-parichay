---
title: How to Import Stocks from Zerodha, Groww or Upstox
description: Add your shares to Arthavi from a broker holdings statement or tradebook (CSV or Excel). Works with Zerodha, Groww, AngelOne, Upstox and any other broker.
summary: Go to **Holdings → Stocks → Import Portfolio**. For the quickest start, upload your broker's **Holdings Statement** (.xlsx or .csv). For full buy and sell history, XIRR and capital gains, open the **Tradebook Orders** tab and upload your tradebook instead. No broker login is needed.
category: getting-started
order: 2
updated: 2026-12-29
appPath: /holdings/stocks
keywords:
  - import stocks
  - import tradebook
  - upload tradebook
  - zerodha tradebook
  - groww orders
  - angelone tradebook
  - upstox trade history
  - holdings statement
  - demat holdings
  - add stocks
  - broker import
steps:
  - name: Open Stocks and click Import Portfolio
    text: Go to **Holdings → Stocks** and click **Import Portfolio**.
    shot: import-stocks-start
  - name: "Quick option: upload a Holdings Statement"
    text: "On the **Holdings Statement** tab, pick the family member under **Import for family member**, then drop the file in or click **Browse File (.xlsx / .csv)**. Where to download it: **Zerodha** Console → Portfolio → Holdings → Download. **Groww** Profile → Reports → Stocks Holdings Statement. For any other broker, click **Download sample file**, fill in Symbol, Quantity and Average Price, and upload it."
    shot: import-stocks-holdings
  - name: "Full history: upload a Tradebook"
    text: "Open the **Tradebook Orders** tab and upload your tradebook. Where to download it: **Zerodha** Console → Reports → Tradebook. **Groww** Profile → Reports → Stock Orders. **AngelOne** Reports → Tradebook. **Upstox** Account → Reports → Trade History. If Zerodha only exports one year at a time, select all the yearly files together (CSV or Excel). Arthavi reads each file, puts the trades in date order and skips any trade that appears in two files."
    shot: import-stocks-tradebook
  - name: Review the trades and import
    text: "Click **Next: Verify Trades**. Arthavi shows total rows, new trades and trades already added, and lists splits and bonus issues it found. Rows with a problem are listed with their file name and line number, so you can fix them in the file. Untick any row you don't want, then import. Click **Done & View Stock Holdings** when it finishes."
faq:
  - q: Holdings Statement or Tradebook, which should I use?
    a: "A Holdings Statement is fastest and shows current quantity and average price. A Tradebook has every buy and sell date, which Arthavi needs for accurate XIRR and capital gains. You can start with holdings and add the tradebook later, in either order. Your shares are not counted twice: the tradebook's dated trades replace the holdings entry for those stocks, and the holdings file still decides how many shares you hold."
  - q: Which average price is used if I have both trades and a holdings file?
    a: "If your trades add up to the same number of shares as the file, Arthavi keeps the average price from your trades. If they don't, it uses the average price in the file."
  - q: Does my performance chart change when I add older trades?
    a: Yes. When you add, edit or import trades with a past date, Arthavi works out the saved daily values again from that date. It runs in the background and usually takes a few minutes. Shares added from a holdings file count from the day you upload it, because the file has no purchase dates.
  - q: Do I need to give my broker login or password?
    a: No. You only upload a file you downloaded yourself. Arthavi never asks for broker credentials.
  - q: I have two demat accounts. Can I import both?
    a: Yes. Upload the holdings file from each account. After the first one, choose **Upload another account**.
  - q: My bonus shares are missing after a tradebook import.
    a: Bonus shares are credited to your demat account, not bought, so they never appear in a tradebook. Click **Check with broker** and choose your broker's holdings file. If a known bonus or split explains the exact number of extra shares, you can add it there.
  - q: How do I know that all my trades are in Arthavi?
    a: "Click **Check with broker** and choose your broker's holdings file. Arthavi compares every stock and shows what differs and why. See [Check your stocks with your broker](/help/check-stocks-with-broker/)."
  - q: Can I upload Excel files?
    a: Yes. .xlsx, .xls and .csv all work. On the Tradebook Orders tab you can upload several files together, even a mix.
  - q: It says my file has no average buy price.
    a: "Some reports, such as the Upstox holdings statement, list your shares without what you paid. Without it, your profit would be wrong, so nothing is imported. Upload a report that has the average price, or add an **Average Price** column to the file. **Check with broker** works without prices."
  - q: It says my file is a tradebook, not a holdings file.
    a: "A tradebook lists every trade. Open the **Tradebook Orders** tab and upload it there. Your stocks were not changed."
  - q: It says my file is a tradebook, not a holdings file
    a: "Your file is a list of trades. Click **Import it as a tradebook** under the message, and Arthavi reads the same file as trades."
  - q: Are pledged shares counted?
    a: "Yes. In Zerodha's holdings file, Arthavi adds the pledged shares to the available ones, because you still own them. If you uploaded a file before and pledged shares are missing, upload a new holdings file."
  - q: It says there is no buy price for some stocks after the import.
    a: "Your broker doesn't know what you paid for shares that came from another demat account, a gift or a merger. Add the purchase price for these stocks, or their profit will look too high."
  - q: What if I upload the same tradebook twice?
    a: Nothing is added twice. Trades that are already in Arthavi show as already added and are skipped. If you made several equal trades on one day, Arthavi counts them. With three in the file and two already saved, one is added.
  - q: It says my file has more than one client code. Why?
    a: The file has trades of more than one person, so Arthavi stops instead of mixing them. Make one file for each person and import each into their own profile.
  - q: It says a file could not be read. What do I do?
    a: Arthavi tells you which columns it could not find, such as Quantity or Price. Make sure you downloaded the tradebook, not the holdings or P&L report. Or click the sample tradebook link, copy your trades into it, and upload that.
  - q: What columns does a custom sheet need?
    a: For a tradebook, Stock/Symbol, Trade Date, Type (BUY or SELL), Quantity and Price. For a holdings file, Symbol, Quantity and Average Price, with ISIN optional.
related:
  - check-stocks-with-broker
  - fix-import-failed-to-fetch
  - import-mutual-funds-cas
  - family-profiles
---
