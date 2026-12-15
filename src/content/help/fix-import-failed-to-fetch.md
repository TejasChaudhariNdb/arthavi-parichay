---
title: Fix "Failed to fetch" and Other Import Errors
description: What to do when a CAS, tradebook or holdings upload fails in Arthavi with "Failed to fetch", a password error or a file error.
summary: '"Failed to fetch" means the upload never reached Arthavi, usually because the internet dropped or your session expired. Refresh the page, sign in again if asked, and upload the same file. If a different error appears, it tells you what to fix: the password, the file type, the file size (15 MB at most) or the family member the file belongs to.'
category: getting-started
order: 3
updated: 2026-12-15
keywords:
  - failed to fetch
  - import error
  - import failed
  - upload failed
  - upload error
  - cannot import
  - tradebook error
  - cas error
  - stock import failed
  - wrong password cas
  - file too large
steps:
  - name: Refresh and sign in again
    text: Reload the page. If Arthavi asks you to sign in, do so, then open the import again. An expired session is the most common cause of "Failed to fetch".
  - name: Check your connection and browser
    text: Make sure you are online. If you use an ad blocker or a VPN, turn it off for app.arthavi.com and try again. On a phone, switching between Wi-Fi and mobile data also helps.
  - name: Check the family member before uploading
    text: Every import screen has an **Import for family member** or **Import into profile** picker. Choose the person the statement belongs to. A CAS whose PAN belongs to another profile asks you to confirm before it imports.
    shot: import-stocks-holdings
  - name: Check the file itself
    text: Upload the original file from your broker or registrar, without renaming columns. Use .csv or .xlsx for stocks and the PDF for a CAS. Excel files go one at a time; save several as CSV to upload them together. Files over 15 MB are refused.
faq:
  - q: My CAS says the password is wrong.
    a: Use the password you set on the CAMS or KFintech request form, not your Arthavi or email password. For an NSDL or CDSL demat CAS, try your PAN in capital letters.
  - q: The import finished but some stocks show a zero or wrong price.
    a: The symbol in your file may not match the exchange symbol. Open the stock and use the fix-symbol option, or tell us through Help & support.
  - q: It still fails after all of this.
    a: Go to **Settings → Help & support** and send us the error and your broker or registrar name. Please don't share your PDF password.
related:
  - import-mutual-funds-cas
  - import-stocks-tradebook
---
