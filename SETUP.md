# Enquiries & Quotations: setup for Windows, Android and iPad

The app keeps vendor enquiries, quotation rates and purchases in
`Enquiries and Quotations/Enquiries and Quotations.xlsx` in your OneDrive.
Quotation PDFs, photos and bills go in the same OneDrive folder, and open with one click from the app.
It works offline and saves changes back to OneDrive when there is internet.
It is set up the same way as the Hormony House Ledger app. Setup takes about 20 minutes, once. Everything here is free.

You need:
- The Microsoft account (Microsoft 365 Family) whose OneDrive has the folder `Enquiries and Quotations`.
- The GitHub account used for the ledger app (bksrinivasvizag), only to give the app a web address.

The steps must be done in this order, because each step needs something from the one before.

---

## Step 1. Give the app a web address (GitHub Pages)

> **Done (18 Dec 2026):** the repository https://github.com/bksrinivasvizag/enquiries-quotations exists with the app
> uploaded and Pages turned on. The app is at https://bksrinivasvizag.github.io/enquiries-quotations/ .
> Go straight to Step 2; the rest of Step 1 is kept for reference.

1. Sign in at https://github.com and click **New repository**.
2. Name it `enquiries-quotations`. Choose **Public** (free Pages needs public). Click **Create repository**.
   - Only the app's code becomes public. It contains no passwords, quotations or rates.
     Your workbook and PDFs stay private in OneDrive.
3. In the new repository: **Settings → Pages**. Under *Build and deployment*, choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
   (If *main* isn't offered yet, do Step 3 first, then come back.)
4. The address will be:

   `https://bksrinivasvizag.github.io/enquiries-quotations/`

   Step 2 needs it **exactly, including the final `/`**.

## Step 2. Register the app with Microsoft

1. Go to https://entra.microsoft.com and sign in with the Microsoft account that owns the OneDrive
   (the same way as for the ledger app).
2. Open **App registrations** (under *Applications*) and click **New registration**.
3. Fill in:
   - **Name:** `Enquiries and Quotations`
   - **Supported account types:** **Personal Microsoft accounts only**
   - **Redirect URI:** choose **Single-page application (SPA)** and paste the address from Step 1:
     `https://bksrinivasvizag.github.io/enquiries-quotations/`
4. Click **Register**.
5. On the overview page, copy the **Application (client) ID** (it looks like `1a2b3c4d-....`).

You don't need a client secret or certificate. The app never uses one.
(The ledger's registration is kept separate, so each app asks for and gets its own permission.)

## Step 3. Put the ID in the app and upload it

> The app files are already uploaded. Only `config.js` needs the ID: on GitHub open `config.js`, click the
> pencil (**Edit**), paste the ID between the quotes, click **Commit changes**, and wait 1–2 minutes.
> (Or send the ID to Claude, which will do it.) Points 2–3 below are only for uploading the whole app again.

1. Open `config.js` in this folder with Notepad. Paste the ID between the quotes:

   ```js
   CLIENT_ID: '1a2b3c4d-....',
   ```

   `FILE_PATH` is already set to `Enquiries and Quotations/Enquiries and Quotations.xlsx`. Save.
2. In the GitHub repository, click **Add file → Upload files**.
3. Drag in: `index.html`, `config.js`, `xlsx.js`, `manifest.webmanifest`, `sw.js` and the `icons` folder
   (SETUP.md is optional; the `tests` and `.claude` folders are not needed). Click **Commit changes**.
4. Wait 1–2 minutes, then open the address from Step 1.

## Step 4. Install on each device

Open the address from Step 1 on each device and sign in with the **same Microsoft account**.
The first time, Microsoft asks you to allow the app to access your files; choose **Accept**.

| Device | How to install |
|---|---|
| **Windows** (Chrome or Edge) | Click the **Install** icon at the right of the address bar, or Edge: **… → Apps → Install this site as an app**. It gets a Start menu icon. |
| **Android** (Chrome) | Menu **⋮ → Add to Home screen → Install**. |
| **iPad** (Safari) | **Share** button → **Add to Home Screen**. Then open the app **from the new icon** and sign in there. |

Open the installed app once while online so it can keep itself and the workbook on the device.
After that it opens without internet.

---

## Using it

- **Items**: search an item (for example "switch") to see every vendor's rate for it. The lowest quote
  is marked, comparing prices *including* GST, so "₹19,750 incl. GST" correctly beats "₹18,900 + 18%".
  Rejected quotes are never marked lowest. The blue card shows what you last paid, and the
  list at the bottom shows every earlier purchase of the item.
- **Enquiries**: one enquiry (for example "Office network upgrade – Dec 2026") as a table of items × vendors,
  with each vendor's total and what it would cost to buy each item from its cheapest vendor.
  Tap a rate to edit it, or **+ add rate** in an empty cell.
- **+ New quotation**: item and vendor names fill in as you type. **Save & add vendor** keeps the
  enquiry and item, so you can type the next vendor's rate straight away. A new vendor or enquiry
  name is added to the Vendors or Enquiries tab by itself.
- **Mark as purchased**: choose the item and the vendor, enter the final rate. The other quotes for that
  item in that enquiry stay saved, marked "Not selected".
- **PDFs**:
  - **Upload** or **Take photo** in the quotation window puts the file in the OneDrive folder, named like
    `Vizag Networks - 24-port switch - 2026-12-18.pdf`, and links it to the quotation.
    Without internet, the file waits on the device and is uploaded later.
  - You can also copy PDFs into the folder on your computer (`D:\OneDrive\Enquiries and Quotations`).
    The **PDFs** screen lists files that no quotation points to yet; tap **Link** to attach one.
    Tap **Refresh** there to see files you just copied.
- The badge at the top shows the sync state, as in the ledger app: **Saved to OneDrive**,
  **N changes not synced**, **Offline · N changes waiting**, or **Not signed in**.
- **Two devices at once:** if another device saved first, the app gets the newer file and applies your
  changes on top of it. If both changed *the same field of the same quotation*, the other device's
  value is kept and the app tells you which change it skipped.
- **Daily backup:** before the first save of each day, a copy of the workbook is put in a `Backups`
  folder next to it. OneDrive's own **Version history** also keeps earlier versions.

## The Excel file

You can open and edit `Enquiries and Quotations.xlsx` in Excel too. The app reads it the next time it syncs.

- It has three tabs: **Quotations**, **Vendors** and **Enquiries**. Keep their names.
- Row 1 holds the column names. The app finds columns by name, so you can move them.
  Columns you add yourself (for example "Approved by") are kept.
- You can type new rows in Excel. Dates can be typed as `15/12/2026` (day first) or as Excel dates.
  GST can be `18%`, `Incl.` or empty.
- **Quotation file** and **Bill file** hold just the file name, for example `Sai_Quote_29Oct.pdf`, of a file in
  the same folder. In Excel they are clickable links.
- The hidden last column, **ID**, lets the app find a row again. Leave it as it is; rows typed in
  Excel get one at the next save.
- When the app saves, it writes the file fresh: colours or other formatting you add in Excel are not kept,
  and **neither are extra tabs** (the app warns you if it finds one). Keep other notes in a separate file.
- **Close the file in Excel** before using the app. While it is open for editing, OneDrive may report it as
  locked; the app keeps your changes and tries again.

## If something goes wrong

| Message | Fix |
|---|---|
| Microsoft says **redirect URI** doesn't match (AADSTS50011) | In the app registration, under **Authentication**, the SPA redirect URI must be exactly the app's address, including `https://` and the final `/`. |
| Microsoft says the app isn't available for **personal accounts** / `unauthorized_client` | The registration's *Supported account types* must include **personal Microsoft accounts**. |
| **Setup needed** | `CLIENT_ID` in `config.js` is empty, or the new `config.js` hasn't been uploaded yet. |
| A file shows **(not found in the folder)** | The name in the Excel file doesn't match a file in the OneDrive folder. Fix the name in Excel or put the file in the folder. |
| **Not applied, because it was changed or removed on another device** | That change was skipped on purpose. Check the quotation and make the change again if it is still needed. |

---

## Testing (for changes to the app)

`tests/mock_onedrive.py` stands in for Microsoft sign-in and OneDrive. It serves the app on
`http://localhost:8775/` and `http://127.0.0.1:8776/`, two separate "devices" sharing one pretend
OneDrive folder. Make a test folder with sample data first (made-up names and rates), never use the real
OneDrive folder:

```
node tests/make_sample.cjs C:/Temp/eq-test-drive
python tests/mock_onedrive.py "D:/Projects/Enquiries and Quotations" C:/Temp/eq-test-drive
```

In Claude Code the server is the launch entry `mock-onedrive` in `.claude/launch.json`
(point its folder at your test folder).
