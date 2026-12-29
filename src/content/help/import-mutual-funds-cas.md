---
title: How to Import Mutual Funds with a CAS Statement
description: Import every mutual fund folio into Arthavi from a CAMS or KFintech CAS PDF. Get the right statement, set its password, and upload it in a minute.
summary: Request a **Detailed** CAS from CAMS or KFintech for the period Jan 2000 to today and set any password you like. Then in Arthavi go to **Holdings → Mutual Funds → Import CAS**, pick the family member, choose the PDF, type the same password and click **Import Portfolio**. All folios and transactions load in under a minute.
category: getting-started
order: 1
updated: 2026-12-27
appPath: /holdings/mutual-funds
keywords:
  - import cas
  - upload cas
  - cas statement
  - cams statement
  - kfintech statement
  - import mutual funds
  - add mutual funds
  - cas password
  - cas pdf password
  - detailed cas
  - mutual fund import
steps:
  - name: Open Mutual Funds and click Import CAS
    text: Go to **Holdings → Mutual Funds** and click **Import CAS** at the top. On a phone the button is labelled **CAS**.
    shot: import-cas-start
  - name: Request a Detailed CAS from CAMS or KFintech
    text: "Pick **CAMS Online** or **KFintech** and click the button to open their statement page. Choose **Detailed** (not Summary), set the period to **Specific Period** from Jan 2000 to today, enter the email your funds are registered with, and set any password. The PDF reaches your inbox in about 5 minutes. Either registrar's CAS covers all your fund houses."
    shot: import-cas-guide
  - name: Upload the PDF with its password
    text: Under **Import into profile**, check the family member is right. Click **Choose CAS PDF File**, type the password you set on the CAMS or KFintech form in **PDF Password**, and click **Import Portfolio**.
    shot: import-cas-upload
  - name: Check the result
    text: Arthavi shows how many new transactions were added and confirms there are no duplicates. Click **View Portfolio** to see your funds, current value, gains and XIRR.
faq:
  - q: What is the CAS PDF password?
    a: For a CAMS or KFintech CAS, it is the password you typed on their request form. For an NSDL or CDSL demat CAS, it is usually your PAN in capital letters, for example ABCDE1234F.
  - q: Why do I need a Detailed statement and not Summary?
    a: A Summary CAS only has closing balances. Arthavi needs every purchase, SIP and redemption to work out your invested amount, XIRR and capital gains, and only the Detailed CAS has them.
  - q: Will uploading a new CAS create duplicate transactions?
    a: No. Arthavi skips transactions it already has. Upload a fresh CAS every month or two to bring your funds up to date.
  - q: I have funds under two email addresses. What should I do?
    a: Request a CAS for each email and upload both into the same profile. Statements with the same PAN merge into one portfolio without duplicates.
  - q: My CAS has funds of my whole family. What should I do?
    a: Download a separate CAS for each person's PAN and upload each one to that person's own profile. If a file has several PANs, Arthavi warns you before importing, because **Import anyway** puts everyone's funds into the one profile you chose.
  - q: Can I upload an older CAS after a newer one?
    a: Yes. Arthavi adds missing old transactions to the funds you have. Funds that still had units in the older CAS but aren't in Arthavi are left out, because you may have sold them since. They are listed after the import, so tick any you still hold and add them.
  - q: Can I import mutual funds from Excel or CSV?
    a: "Yes, when the file has one row for each purchase and sale, with its date. Your Detailed CAS is still the better choice, because it has everything. A list of the funds you hold can't be used, because your purchase dates are not in it. If some rows can't be read, Arthavi shows which ones were left out and why."
  - q: Is there a file size limit?
    a: Yes, 15 MB. A real CAS is far smaller than that.
related:
  - import-stocks-tradebook
  - family-profiles
  - fix-import-failed-to-fetch
---

## If the import fails

- **Wrong password:** use the password from the CAMS or KFintech form, not your login password. NSDL and CDSL statements use your PAN in capital letters.
- **Summary statement:** request it again and choose **Detailed**.
- **Statement belongs to someone else:** if the PAN on the CAS doesn't match the selected profile, Arthavi asks before importing. Switch to that person's profile, or [create one](/help/family-profiles/).
- For anything else, see [Fix "Failed to fetch" and import errors](/help/fix-import-failed-to-fetch/).
