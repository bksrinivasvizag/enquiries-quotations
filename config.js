// Settings for the Enquiries & Quotations app. See SETUP.md.
window.CONFIG = {
  // Application (client) ID from your Microsoft app registration (SETUP.md, step 2).
  CLIENT_ID: '',

  // Where the workbook is inside your OneDrive, with folders separated by /.
  // Quotation PDFs go in the same folder. If the file isn't there, the app creates it.
  FILE_PATH: 'Enquiries and Quotations/Enquiries and Quotations.xlsx',

  // A folder next to the workbook that gets one backup copy on each day you make changes.
  // Set to '' to turn daily backups off.
  BACKUP_FOLDER: 'Backups',

  // Microsoft endpoints for personal accounts (Microsoft 365 Family). Leave as they are.
  AUTHORITY: 'https://login.microsoftonline.com/consumers/oauth2/v2.0',
  GRAPH: 'https://graph.microsoft.com/v1.0',
};
