---
title: Upload the Stocks of Many Clients
description: Load tradebooks and holdings files of many clients in one step in Arthavi Business. See what changes first, save, and undo for 14 days.
summary: 'In Arthavi Business, open **Reports** and tap **Upload stocks**. Choose the brokers'' files of many clients, or one Arthavi Excel with all of them. Arthavi suggests whose file each one is and shows what would change. You confirm, then tap **Save**. Nothing is saved before that, and you can undo it for 14 days.'
category: business
order: 13
updated: 2026-12-29
appPath: /business/month-end/stocks
keywords:
  - bulk stock import
  - upload stocks all clients
  - import holdings many clients
  - bulk tradebook upload
  - client stocks excel
  - undo stock upload
steps:
  - name: Prepare the files
    text: 'Download a tradebook or a holdings file from each broker, one for each member. Start the file name with the client code, for example "C012 Zerodha.xlsx". Or open **Reports**, then **Upload stocks**, and tap **Download Excel**: it has a sheet for trades, a sheet for holdings and a list of your clients and members.'
  - name: Upload
    text: 'Tap **Choose files** and choose up to 100 files (Excel or CSV, 5 MB each). If the files open with a password, type it first. You can close the page while the files are read.'
  - name: Check whose file it is
    text: 'Arthavi finds the client by the client code, or by stocks the member already has. Look at each file and tap **Client is right**, or change the client, member or broker. **Confirm found by client code** does this in one step for all files with a code.'
  - name: Check what changes
    text: 'Tap **See details** to see the shares and average price of each stock before and after. If something looks wrong, Arthavi asks a question, for example when the stocks match another client better, or when many stocks would be removed. A file is saved only after you answered **Yes**.'
  - name: Save
    text: 'Tap **Save**. All files of one member are saved together. If the stocks of a member changed since you checked, that member is not saved and you see the new result first.'
faq:
  - q: What is the difference between trades and holdings?
    a: 'Trades are added to what is there, and trades you already loaded are skipped. Arthavi works out shares, cost, profit and XIRR from them. A holdings file shows only the shares of one day with their average price, so XIRR can''t be worked out.'
  - q: Does a holdings file replace stocks I already added?
    a: 'Only for a member without trades and without stocks added by hand: then it replaces the stocks of that broker account. For every other member Arthavi only compares the shares and shows the differences. To correct them, open the client, tap **Manage**, and use [Check with broker](/help/check-stocks-with-broker/).'
  - q: Why can't my file be used?
    a: 'The most common reasons are a holdings file without an average buy price, a profit report instead of a tradebook or holdings file, or a PDF. The page says what is wrong with each file. The other files can still be saved.'
  - q: How do I undo an upload?
    a: 'Open the upload under **Earlier uploads** and tap **Undo upload**, or **Undo** next to one member. The stocks go back to exactly what they were before. This works for 14 days. If the stocks of a member were changed later, that member stays as they are and is named.'
  - q: Which clients can I use this for?
    a: 'Clients your firm keeps. A client who manages their own data uploads their own files. Only the owner or an admin of the firm can upload.'
  - q: Do you keep my files?
    a: 'No. We read the rows we need and don''t keep the file or its password. Rows you don''t save are deleted after 7 days.'
related:
  - business-client-reports
  - business-manage-client
  - check-stocks-with-broker
  - business-import-clients
---
