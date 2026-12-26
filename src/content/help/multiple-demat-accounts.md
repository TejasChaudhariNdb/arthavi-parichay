---
title: Track Stocks from More Than One Demat Account
description: Import holdings from Zerodha, Groww, Upstox and other demat accounts into one profile without one file replacing the other.
summary: When you import a broker holdings file in **Holdings → Stocks → Import Portfolio**, Arthavi asks **Which demat account is this file from?** Pick the account the file belongs to, or **New demat account** and give it a broker and a name such as Self or Trading. A file only replaces the stocks of its own account. If you answer **Yes, same account** for a file from a different broker, the stocks missing from that file are removed, so pick **No, a different account** for a second broker.
category: holdings
order: 26
updated: 2026-12-26
appPath: /holdings/stocks
keywords:
  - multiple demat accounts
  - two demat accounts
  - zerodha and groww
  - two brokers
  - second demat
  - stocks disappeared after import
  - import replaced stocks
  - add another broker
  - demat account name
  - multiple brokers one profile
steps:
  - name: Start the import
    text: Go to **Holdings → Stocks**, click **Import Portfolio** and upload the holdings file (CSV or Excel) from your broker.
    shot: import-stocks-holdings
  - name: Tell Arthavi which account the file is from
    text: Under **Which demat account is this file from?**, pick an account you added before. Arthavi suggests one when the file has stocks in common with it. For a broker you haven't imported before, pick **New demat account**.
  - name: Name a new account
    text: For a new account, pick the **Broker** and type an **Account name**, for example Self, Trading or Mom, then click **Add this demat account**. You don't need a client ID.
  - name: Answer the question about your earlier stocks
    text: If you already have stocks from before accounts existed, Arthavi asks **Are your existing stocks from this broker?** **Yes, same account** means this file replaces them, and stocks not in the file are removed. **No, a different account** keeps them and adds this file alongside.
faq:
  - q: I imported Groww after Zerodha and my Zerodha stocks are gone. Why?
    a: The Groww file was imported as the same account as your Zerodha stocks, so it replaced them. Import the Zerodha holdings file again and pick **New demat account** with broker Zerodha.
  - q: Should a family member's demat go in my profile?
    a: No. Switch to their profile first and import there, so their stocks count under their name. See [Family profiles](/help/family-profiles/).
  - q: Does Arthavi need my demat client ID or BO ID?
    a: No. You name each account yourself. Arthavi matches a file to an account by the stocks they have in common, and you confirm it.
  - q: I import a tradebook, not holdings. Does this apply?
    a: A tradebook adds trades; it doesn't replace holdings. On the check screen you can pick the demat account the trades are from. This is optional; leave it on **Not sure** if you don't know.
related:
  - import-stocks-tradebook
  - how-portfolio-updates
  - family-profiles
---
