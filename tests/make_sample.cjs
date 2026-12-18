// Makes a sample workbook and a few small PDFs in a test folder, for tests/mock_onedrive.py.
//   node tests/make_sample.cjs <test folder>
// The names and rates are made up.
const fs = require('fs'), path = require('path'), vm = require('vm');
vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'xlsx.js'), 'utf8'));
const folder = process.argv[2];
if (!folder) { console.error('Give the test folder.'); process.exit(1); }
fs.mkdirSync(folder, {recursive: true});

const E = 'Office network upgrade – Dec 2026';
const q = (o) => ({qty: 1, unit: 'Nos', gst: '18%', status: 'Quoted', ...o});
const quotes = [
  q({id: 'q1', date: '2026-11-02', enquiry: E, category: 'Network', item: '24-port Gigabit Managed Switch', specs: '24 × 1G + 4 × SFP, rack-mount', qty: 2, vendor: 'Vizag Networks', rate: 18900, via: 'WhatsApp', terms: '3 yr warranty, 7 days', status: 'Purchased', finalRate: 18500, purchaseDate: '2026-11-12', file: 'VizagNet_Quote_02-11.pdf'}),
  q({id: 'q2', date: '2026-10-29', enquiry: E, category: 'Network', item: '24-port Gigabit Managed Switch', specs: '24 × 1G + 4 × SFP, rack-mount', qty: 2, vendor: 'Sai Computers', rate: 19750, gst: 'Incl.', via: 'Visit', terms: '1 yr, in stock', status: 'Not selected', file: 'Sai_Quote_29Oct.pdf'}),
  q({id: 'q3', date: '2026-10-27', enquiry: E, category: 'Network', item: '24-port Gigabit Managed Switch', specs: '24 × 1G + 4 × SFP, rack-mount', qty: 2, vendor: 'Sri Lakshmi IT Solutions', rate: 21300, via: 'Email', terms: '3 yr, 10 days', status: 'Not selected', file: 'SLIT_Q-1184.pdf'}),
  q({id: 'q4', date: '2026-10-26', enquiry: E, category: 'Network', item: '24-port Gigabit Managed Switch', qty: 2, vendor: 'Amazon Business', rate: 23400, gst: 'Incl.', via: 'Online', terms: '1 yr, 3 days', status: 'Rejected'}),
  q({id: 'q5', date: '2026-11-02', enquiry: E, category: 'Network', item: '8-port PoE Switch', specs: 'unmanaged, 120 W', qty: 3, vendor: 'Vizag Networks', rate: 6600, via: 'WhatsApp', file: 'VizagNet_Quote_02-11.pdf'}),
  q({id: 'q6', date: '2026-10-29', enquiry: E, category: 'Network', item: '8-port PoE Switch', specs: 'unmanaged, 120 W', qty: 3, vendor: 'Sai Computers', rate: 6250, gst: 'Incl.', via: 'Visit', file: 'Sai_Quote_29Oct.pdf'}),
  q({id: 'q7', date: '2026-10-27', enquiry: E, category: 'Network', item: '8-port PoE Switch', qty: 3, vendor: 'Sri Lakshmi IT Solutions', rate: 6480, via: 'Email', file: 'SLIT_Q-1184.pdf'}),
  q({id: 'q8', date: '2026-11-02', enquiry: E, category: 'Network', item: 'Cat6 cable box', specs: '305 m, copper', qty: 4, unit: 'Box', vendor: 'Vizag Networks', rate: 9800, via: 'WhatsApp', file: 'VizagNet_Quote_02-11.pdf'}),
  q({id: 'q9', date: '2026-10-29', enquiry: E, category: 'Network', item: 'Cat6 cable box', qty: 4, unit: 'Box', vendor: 'Sai Computers', rate: 10200, via: 'Visit'}),
  q({id: 'q10', date: '2026-10-27', enquiry: E, category: 'Network', item: 'Cat6 cable box', qty: 4, unit: 'Box', vendor: 'Sri Lakshmi IT Solutions', rate: 9450, via: 'Email', file: 'SLIT_Q-1184.pdf'}),
  q({id: 'q11', date: '2026-11-02', enquiry: E, category: 'Network', item: 'Wi-Fi 6 ceiling access point', qty: 4, vendor: 'Vizag Networks', rate: 7900, via: 'WhatsApp', file: 'VizagNet_Quote_02-11.pdf'}),
  q({id: 'q12', date: '2026-10-27', enquiry: E, category: 'Network', item: 'Wi-Fi 6 ceiling access point', qty: 4, vendor: 'Sri Lakshmi IT Solutions', rate: 8250, via: 'Email'}),
  q({id: 'q13', date: '2024-03-10', enquiry: 'Hall switch replacement – Mar 2024', category: 'Network', item: '24-port Gigabit Managed Switch', qty: 1, vendor: 'Sai Computers', rate: 21500, status: 'Purchased', finalRate: 21000, purchaseDate: '2024-03-14'}),
  q({id: 'q14', date: '2026-09-15', enquiry: 'Meditation hall sound – Sep 2026', category: 'Audio / Video', item: 'Wireless handheld microphone', specs: 'UHF, dual', qty: 2, vendor: 'Sound Point', rate: 12400, via: 'Phone', terms: 'Demo before delivery'}),
  q({id: 'q15', date: '2026-09-16', enquiry: 'Meditation hall sound – Sep 2026', category: 'Audio / Video', item: 'Wireless handheld microphone', specs: 'UHF, dual', qty: 2, vendor: 'Krishna Electronics', rate: 11800, gst: 'Incl.', via: 'Visit'}),
  // A row typed in Excel: no ID yet
  q({date: '2026-12-10', enquiry: '', category: 'Electrical', item: 'LED panel light 2×2', qty: 10, vendor: 'Sri Sai Electricals', rate: 1450, via: 'Phone', status: 'Enquired'}),
];
const vendors = [
  {id: 'v1', name: 'Vizag Networks', contact: 'Ravi', phone: '+91 90000 00001', email: 'sales@example.com', supplies: 'Network, CCTV', address: 'Dwaraka Nagar, Visakhapatnam'},
  {id: 'v2', name: 'Sai Computers', phone: '+91 90000 00002', supplies: 'Computers, network'},
  {id: 'v3', name: 'Sri Lakshmi IT Solutions', email: 'quotes@example.com'},
];
const enquiries = [
  {id: 'e1', name: E, started: '2026-10-24', status: 'Comparing quotes', notes: 'Sai Computers to send access point rate.\nVizag Networks gives free installation if all items are ordered together.'},
];
fs.writeFileSync(path.join(folder, 'Enquiries and Quotations.xlsx'), EQXlsx.write({quotes, vendors, enquiries}));

function pdf(title) {
  const text = `BT /F1 20 Tf 60 760 Td (${title}) Tj ET`;
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${text.length} >>\nstream\n${text}\nendstream`, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
  let out = '%PDF-1.4\n'; const offsets = [];
  objs.forEach((o, i) => { offsets.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  return out + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
}
for (const name of ['VizagNet_Quote_02-11.pdf', 'Sai_Quote_29Oct.pdf', 'SLIT_Q-1184.pdf', 'SriLakshmi_AP_Rates.pdf'])
  fs.writeFileSync(path.join(folder, name), pdf('Sample quotation: ' + name));
console.log('Sample made in', folder);
