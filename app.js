// ══════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════
let blockchain = [
  { id:1, hash:'a3f8d2c1e9b7a4f0', prevHash:'0000000000000000', txs:1, type:'GENESIS',   time:'2024-01-15 08:00', data:'System initialised — CivilChain v1.0' },
  { id:2, hash:'b4e9c3d0f8a17b21', prevHash:'a3f8d2c1e9b7a4f0', txs:3, type:'REGISTER', time:'2024-01-16 09:12', data:'Banda, Phiri, Mwale registered' },
  { id:3, hash:'c5f0d4e1a9b28c32', prevHash:'b4e9c3d0f8a17b21', txs:5, type:'REGISTER', time:'2024-01-20 10:45', data:'Chilembwe, Tembo + 3 registered' },
  { id:4, hash:'d6a1e5f2b0c39d43', prevHash:'c5f0d4e1a9b28c32', txs:4, type:'REGISTER', time:'2024-02-01 08:30', data:'Lungu, Mkandawire + 2 registered' },
  { id:5, hash:'e7b2f6a3c1d40e54', prevHash:'d6a1e5f2b0c39d43', txs:3, type:'FLAG',     time:'2024-02-10 14:22', data:'3 ghost worker anomalies detected' },
  { id:6, hash:'f8c3a7b4d2e51f65', prevHash:'e7b2f6a3c1d40e54', txs:6, type:'REGISTER', time:'2024-02-15 11:00', data:'Msiska, Gondwe + 4 registered' },
  { id:7, hash:'a9d4b8c5e3f62a76', prevHash:'f8c3a7b4d2e51f65', txs:5, type:'REGISTER', time:'2024-03-01 09:00', data:'Chirwa, Kamanga + 3 registered' },
  { id:8, hash:'b0e5c9d6f4a73b87', prevHash:'a9d4b8c5e3f62a76', txs:2, type:'AUDIT',    time:'2024-03-06 08:00', data:'Headcount audit initiated' },
];

let employees = [
  {id:'E001',name:'Chimwemwe Banda',     nid:'MW-2024-001001',dept:'Health',       role:'Senior Nurse',      salary:480000, status:'Verified', block:2},
  {id:'E002',name:'Gracious Phiri',      nid:'MW-2024-001002',dept:'Education',    role:'Head Teacher',      salary:520000, status:'Verified', block:2},
  {id:'E003',name:'Takondwa Mwale',      nid:'MW-2024-001003',dept:'Finance',      role:'Accountant',        salary:560000, status:'Verified', block:2},
  {id:'E004',name:'Kondwani Nyirenda',   nid:'MW-2024-001004',dept:'Agriculture',  role:'Field Officer',     salary:320000, status:'Flagged',  block:5},
  {id:'E005',name:'Beatrice Chilembwe',  nid:'MW-2024-001005',dept:'Justice',      role:'Clerk',             salary:290000, status:'Verified', block:3},
  {id:'E006',name:'Patrick Tembo',       nid:'MW-2024-001006',dept:'Health',       role:'Doctor',            salary:850000, status:'Verified', block:3},
  {id:'E007',name:'Mercy Lungu',         nid:'MW-2024-001007',dept:'Defence',      role:'Officer',           salary:390000, status:'Flagged',  block:5},
  {id:'E008',name:'Joseph Mkandawire',   nid:'MW-2024-001008',dept:'Transport',    role:'Inspector',         salary:310000, status:'Pending',  block:4},
  {id:'E009',name:'Grace Kaunda',        nid:'MW-2024-001009',dept:'Education',    role:'Lecturer',          salary:620000, status:'Verified', block:3},
  {id:'E010',name:'Wilson Msiska',       nid:'MW-2024-001010',dept:'Finance',      role:'Budget Officer',    salary:490000, status:'Verified', block:6},
  {id:'E011',name:'Tiyamike Gondwe',     nid:'MW-2024-001011',dept:'Health',       role:'Pharmacist',        salary:540000, status:'Verified', block:6},
  {id:'E012',name:'Samuel Chirwa',       nid:'MW-2024-001012',dept:'Agriculture',  role:'Director',          salary:780000, status:'Verified', block:7},
  {id:'E013',name:'Lindiwe Kamanga',     nid:'MW-2024-001013',dept:'Justice',      role:'Magistrate',        salary:720000, status:'Verified', block:7},
  {id:'E014',name:'Charles Mbewe',       nid:'MW-2024-001014',dept:'Transport',    role:'Engineer',          salary:580000, status:'Flagged',  block:5},
  {id:'E015',name:'Chisomo Nkosi',       nid:'MW-2024-001015',dept:'Finance',      role:'Tax Officer',       salary:440000, status:'Pending',  block:7},
  {id:'E016',name:'Agnes Kamwendo',      nid:'MW-2024-001016',dept:'Education',    role:'Teacher',           salary:350000, status:'Verified', block:6},
  {id:'E017',name:'Henry Mhango',        nid:'MW-2024-001017',dept:'Defence',      role:'Commander',         salary:920000, status:'Verified', block:6},
  {id:'E018',name:'Doris Jere',          nid:'MW-2024-001018',dept:'Health',       role:'Midwife',           salary:380000, status:'Verified', block:7},
  {id:'E019',name:'Peter Kachingwe',     nid:'MW-2024-001019',dept:'Agriculture',  role:'Extension Worker',  salary:280000, status:'Verified', block:7},
  {id:'E020',name:'Rose Kumwenda',       nid:'MW-2024-001020',dept:'Justice',      role:'Lawyer',            salary:810000, status:'Verified', block:7},
  {id:'E021',name:'Frank Zimba',         nid:'MW-2024-001021',dept:'Transport',    role:'Driver',            salary:220000, status:'Verified', block:6},
  {id:'E022',name:'Esther Phiri',        nid:'MW-2024-001022',dept:'Education',    role:'Librarian',         salary:320000, status:'Verified', block:6},
  {id:'E023',name:'David Nkhonjera',     nid:'MW-2024-001023',dept:'Finance',      role:'Auditor',           salary:670000, status:'Verified', block:7},
  {id:'E024',name:'Mary Chavula',        nid:'MW-2024-001024',dept:'Health',       role:'Lab Technician',    salary:410000, status:'Verified', block:7},
  {id:'E025',name:'Isaac Zgambo',        nid:'MW-2024-001025',dept:'Home Affairs', role:'Records Officer',   salary:340000, status:'Verified', block:8},
];

let auditLog = [
  {time:'08:00', icon:'⛓️',  color:'#E8F5EF', action:'Genesis block created — CivilChain initialised',             hash:'a3f8d2c1e9b7a4f0'},
  {time:'09:12', icon:'✅',  color:'#E8F5EF', action:'3 employees registered — Block #2',                          hash:'b4e9c3d0f8a17b21'},
  {time:'10:45', icon:'✅',  color:'#E8F5EF', action:'5 employees registered — Block #3',                          hash:'c5f0d4e1a9b28c32'},
  {time:'08:30', icon:'✅',  color:'#E8F5EF', action:'4 employees registered — Block #4',                          hash:'d6a1e5f2b0c39d43'},
  {time:'14:22', icon:'🚨',  color:'#FDEDEB', action:'Ghost worker anomalies flagged: Nyirenda, Lungu, Mbewe',     hash:'e7b2f6a3c1d40e54'},
  {time:'11:00', icon:'✅',  color:'#E8F5EF', action:'6 employees registered — Block #6',                          hash:'f8c3a7b4d2e51f65'},
  {time:'09:00', icon:'📋',  color:'#FBF3DC', action:'National headcount audit initiated — Block #8',              hash:'b0e5c9d6f4a73b87'},
];

const anomalyDetails = {
  'E004': { reason:'Duplicate bank account detected', detail:'Bank account NBS-4429871 is shared with employee E019. This may indicate a ghost worker collecting two salaries.', since:'2024-02-10' },
  'E007': { reason:'No biometric check-in for 94 days', detail:'Employee Mercy Lungu has not registered a physical presence at any government building since November 2023. Monthly salary of MWK 390,000 continues to be processed.', since:'2024-02-10' },
  'E014': { reason:'NRB death record match', detail:'National Registration Bureau records indicate a death notification for NID MW-2024-001014 dated January 2024. Salary of MWK 580,000 has been paid twice since the death date.', since:'2024-02-10' },
};

let statusFilter = 'all';
let payrollDone  = false;

// ══════════════════════════════════════════════
// LOADING
// ══════════════════════════════════════════════
const loadMsgs = [
  'Initialising blockchain node...',
  'Loading Hyperledger Fabric peers...',
  'Connecting to MACRA NID database...',
  'Syncing ledger state...',
  'Loading civil service registry...',
  'Ready.',
];
let mi = 0;
const msgEl = document.getElementById('loader-msg');
const msgInterval = setInterval(() => {
  mi++;
  if (mi < loadMsgs.length) msgEl.textContent = loadMsgs[mi];
  else clearInterval(msgInterval);
}, 300);

window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initAll();
  }, 1900);
});

function initAll() {
  updateMetrics();
  renderTable();
  renderBlockchain();
  renderMiniChain();
  renderDepts();
  renderRecentActivity();
  renderAudit();
  renderAnomalies();
  initRegisterPreview();
}

// ══════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════
const pageNames = {
  dashboard: 'Dashboard', employees: 'Employee Registry',
  register: 'Register Employee', verify: 'Verify Identity',
  payroll: 'Payroll Pre-Check', anomalies: 'Anomaly Detection',
  ledger: 'Blockchain Ledger', audit: 'Audit Trail',
};

function goTo(name, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');
  if (el) el.classList.add('active');
  document.getElementById('breadcrumb-text').textContent = pageNames[name] || name;
}

// ══════════════════════════════════════════════
// METRICS
// ══════════════════════════════════════════════
function updateMetrics() {
  const total    = employees.length;
  const verified = employees.filter(e => e.status === 'Verified').length;
  const pending  = employees.filter(e => e.status === 'Pending').length;
  const flagged  = employees.filter(e => e.status === 'Flagged').length;
  const blocks   = blockchain.length;

  setEls(['m-total','wb-total','ss-total','nb-total'], total);
  setEls(['m-verified','wb-verified','ss-verified'], verified);
  setEls(['m-pending','ss-pending'], pending);
  setEls(['m-flagged','wb-flagged','ss-flagged','nb-flag','anom-count'], flagged);
  setEls(['ss-blocks','sb-block-num'], blocks);
  setEl('chain-badge',  blocks + ' blocks');
  setEl('ledger-badge', blocks + ' blocks');
  setEl('audit-count-badge', auditLog.length + ' events');
}

function setEl(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function setEls(ids, val) { ids.forEach(id => setEl(id, val)); }

// ══════════════════════════════════════════════
// EMPLOYEE TABLE
// ══════════════════════════════════════════════
function filterStatus(s) { statusFilter = s; renderTable(); }

function renderTable() {
  const q = (document.getElementById('emp-search')?.value || '').toLowerCase();
  const list = employees.filter(e => {
    const matchQ = !q ||
      e.name.toLowerCase().includes(q) || e.nid.toLowerCase().includes(q) ||
      e.dept.toLowerCase().includes(q) || e.role.toLowerCase().includes(q);
    const matchS = statusFilter === 'all' || e.status === statusFilter;
    return matchQ && matchS;
  });

  const tb = document.getElementById('emp-table');
  if (!tb) return;
  tb.innerHTML = list.map(e => `
    <tr onclick="showEmployee('${e.id}')">
      <td><div class="td-name">${e.name}</div><div class="td-id">${e.id}</div></td>
      <td><span style="font-family:var(--font-mono);font-size:11px;color:var(--muted)">${e.nid}</span></td>
      <td>${e.dept}</td>
      <td style="color:var(--muted)">${e.role}</td>
      <td style="font-family:var(--font-mono);font-size:12px">MWK ${e.salary.toLocaleString()}</td>
      <td><span class="status status-${e.status.toLowerCase()}"><span class="status-dot"></span>${e.status}</span></td>
      <td><span class="badge badge-teal">Block #${e.block}</span></td>
    </tr>`).join('');
}

function showEmployee(id) {
  const e = employees.find(x => x.id === id);
  if (!e) return;
  const blk = blockchain.find(b => b.id === e.block);
  const statusColor = e.status === 'Verified' ? 'var(--teal)' : e.status === 'Flagged' ? 'var(--red)' : 'var(--gold)';

  document.getElementById('modal-title').textContent = e.name;
  document.getElementById('modal-sub').textContent = `${e.role} · ${e.dept} Department`;
  document.getElementById('modal-body').innerHTML = `
    <div class="detail-row"><span class="detail-key">Employee ID</span><span class="detail-val">${e.id}</span></div>
    <div class="detail-row"><span class="detail-key">National ID</span><span class="detail-val">${e.nid}</span></div>
    <div class="detail-row"><span class="detail-key">Department</span><span class="detail-val">${e.dept}</span></div>
    <div class="detail-row"><span class="detail-key">Role</span><span class="detail-val">${e.role}</span></div>
    <div class="detail-row"><span class="detail-key">Monthly Salary</span><span class="detail-val">MWK ${e.salary.toLocaleString()}</span></div>
    <div class="detail-row"><span class="detail-key">Status</span><span class="detail-val" style="color:${statusColor};font-weight:700">${e.status}</span></div>
    <div class="detail-row"><span class="detail-key">Block Number</span><span class="detail-val">#${e.block}</span></div>
    <div class="detail-row"><span class="detail-key">Block Hash</span><span class="detail-val">${blk ? blk.hash : '—'}</span></div>
    <div class="detail-row"><span class="detail-key">Timestamp</span><span class="detail-val">${blk ? blk.time : '—'}</span></div>
    <div class="detail-row"><span class="detail-key">Immutable Record</span><span class="detail-val" style="color:var(--teal);font-weight:700">YES — Cannot be deleted</span></div>
    ${e.status === 'Flagged' ? `<div class="danger-box" style="margin-top:14px;margin-bottom:0">🚨 This employee is flagged. Payroll is blocked pending investigation by the Inspector General.</div>` : ''}
  `;
  openModal();
}

// ══════════════════════════════════════════════
// REGISTER
// ══════════════════════════════════════════════
function simHash(str) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const base = (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(12, '0');
  return base + Date.now().toString(16).slice(-4) + Math.random().toString(16).slice(2, 8);
}

function initRegisterPreview() {
  const lastBlock = blockchain[blockchain.length - 1];
  setEl('prev-hash', lastBlock.hash);
  setEl('reg-block-num', '#' + (blockchain.length + 1));
  setEl('reg-ts', new Date().toISOString().slice(0, 19).replace('T', ' '));
  renderChecklist();
}

function liveHash() {
  const name   = document.getElementById('r-name')?.value   || '';
  const nid    = document.getElementById('r-nid')?.value    || '';
  const dept   = document.getElementById('r-dept')?.value   || '';
  const role   = document.getElementById('r-role')?.value   || '';
  const salary = document.getElementById('r-salary')?.value || '';

  const hashEl = document.getElementById('reg-hash');
  if (name || nid) {
    hashEl.textContent = simHash(`${name}|${nid}|${dept}|${role}|${salary}`);
  } else {
    hashEl.textContent = 'Fill in the form to generate a cryptographic hash...';
  }

  // NID status check
  const nidEl = document.getElementById('reg-nid-status');
  if (nid.length > 5) {
    const dup = employees.find(e => e.nid.toLowerCase() === nid.toLowerCase());
    if (dup) { nidEl.textContent = '⚠️ Duplicate NID detected'; nidEl.style.color = 'var(--red)'; }
    else     { nidEl.textContent = '✅ NID format valid';       nidEl.style.color = 'var(--teal)'; }
  } else if (nid.length > 0) {
    nidEl.textContent = 'Checking...'; nidEl.style.color = 'var(--gold)';
  } else {
    nidEl.textContent = 'Pending input'; nidEl.style.color = 'var(--muted)';
  }

  setEl('reg-ts', new Date().toISOString().slice(0, 19).replace('T', ' '));
  setEl('prev-hash', blockchain[blockchain.length - 1].hash);
  setEl('reg-block-num', '#' + (blockchain.length + 1));
  renderChecklist();
}

function renderChecklist() {
  const name   = document.getElementById('r-name')?.value?.trim() || '';
  const nid    = document.getElementById('r-nid')?.value?.trim()  || '';
  const dept   = document.getElementById('r-dept')?.value         || '';
  const role   = document.getElementById('r-role')?.value?.trim() || '';
  const salary = document.getElementById('r-salary')?.value       || '';
  const dup    = nid.length > 5 && employees.find(e => e.nid.toLowerCase() === nid.toLowerCase());

  const checks = [
    { label: 'Full name provided',       pass: name.length > 2 },
    { label: 'National ID entered',      pass: nid.length > 5 },
    { label: 'No duplicate NID',         pass: nid.length > 5 && !dup },
    { label: 'Department selected',      pass: dept.length > 0 },
    { label: 'Role / position provided', pass: role.length > 2 },
    { label: 'Salary amount entered',    pass: Number(salary) > 0 },
  ];

  const el = document.getElementById('reg-checklist');
  if (!el) return;
  el.innerHTML = checks.map(c => `
    <div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--border);font-size:13px;">
      <span style="font-size:15px">${c.pass ? '✅' : '⬜'}</span>
      <span style="color:${c.pass ? 'var(--text)' : 'var(--muted)'}">${c.label}</span>
    </div>`).join('');
}

function registerEmployee() {
  const name   = document.getElementById('r-name').value.trim();
  const nid    = document.getElementById('r-nid').value.trim();
  const dept   = document.getElementById('r-dept').value;
  const role   = document.getElementById('r-role').value.trim();
  const salary = parseInt(document.getElementById('r-salary').value) || 0;

  // Validation
  let valid = true;
  const validations = [
    ['r-name','err-name', !name],
    ['r-nid', 'err-nid',  !nid],
    ['r-dept','err-dept', !dept],
    ['r-role','err-role', !role],
    ['r-salary','err-salary', !salary],
  ];
  validations.forEach(([inp, err, bad]) => {
    document.getElementById(inp).classList.toggle('input-err', bad);
    document.getElementById(err).style.display = bad ? 'block' : 'none';
    if (bad) valid = false;
  });
  if (!valid) { showToast('warn', '⚠️', 'Missing required fields', 'Please fill all fields marked *'); return; }

  if (employees.find(e => e.nid.toLowerCase() === nid.toLowerCase())) {
    showToast('error', '🚨', 'Duplicate NID', 'This National ID already exists on the blockchain');
    return;
  }

  // Create block & employee
  const lastBlock = blockchain[blockchain.length - 1];
  const newHash   = simHash(`${name}|${nid}|${dept}|${role}|${salary}|${Date.now()}`);
  const newBlock  = {
    id: blockchain.length + 1,
    hash: newHash,
    prevHash: lastBlock.hash,
    txs: 1,
    type: 'REGISTER',
    time: new Date().toISOString().slice(0, 16).replace('T', ' '),
    data: `${name} registered`,
  };
  blockchain.push(newBlock);

  employees.push({
    id: 'E' + String(employees.length + 1).padStart(3, '0'),
    name, nid, dept, role, salary,
    status: 'Pending',
    block: newBlock.id,
  });

  auditLog.unshift({
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    icon: '✅', color: '#E8F5EF',
    action: `${name} registered on Block #${newBlock.id}`,
    hash: newHash,
  });

  // Clear form
  ['r-name','r-nid','r-dob','r-role','r-salary','r-bank'].forEach(id => { document.getElementById(id).value = ''; });
  ['r-dept','r-gender'].forEach(id => { document.getElementById(id).value = ''; });
  document.getElementById('reg-hash').textContent = 'Fill in the form to generate a cryptographic hash...';

  updateMetrics();
  renderTable();
  renderBlockchain();
  renderMiniChain();
  renderDepts();
  renderRecentActivity();
  renderAudit();
  initRegisterPreview();

  showToast('success', '⛓️', 'Employee Added', 'Block #' + newBlock.id + ' — ' + newHash.slice(0, 14) + '...');
  goTo('employees', document.getElementById('nav-employees'));
}

// ══════════════════════════════════════════════
// VERIFY
// ══════════════════════════════════════════════
function liveVerify() {
  const id   = (document.getElementById('v-id')?.value   || '').trim().toLowerCase();
  const name = (document.getElementById('v-name')?.value || '').trim().toLowerCase();
  if (!id && !name) {
    document.getElementById('verify-output').innerHTML = `
      <div class="verify-result" style="color:var(--muted);font-size:14px;padding:40px 0;">
        <div style="font-size:40px;margin-bottom:12px">🔍</div>Enter employee details to verify
      </div>`;
    return;
  }
  const found = employees.find(e =>
    (id   && (e.nid.toLowerCase().includes(id) || e.id.toLowerCase().includes(id))) ||
    (name && e.name.toLowerCase().includes(name))
  );
  renderVerifyResult(found, id || name);
}

function doVerify() { liveVerify(); }

function renderVerifyResult(e, query) {
  const el = document.getElementById('verify-output');
  if (!el) return;

  if (e) {
    const blk    = blockchain.find(b => b.id === e.block);
    const isFlag = e.status === 'Flagged';
    const statusColor = isFlag ? 'var(--red)' : e.status === 'Pending' ? 'var(--gold)' : 'var(--teal)';
    el.innerHTML = `
      <div class="verify-result">
        <div class="verify-circle ${isFlag ? 'fail' : ''}">${isFlag ? '⛔' : '✅'}</div>
        <div class="verify-status" style="color:${isFlag ? 'var(--red)' : 'var(--teal)'}">${isFlag ? 'FLAGGED RECORD' : 'VERIFIED ON CHAIN'}</div>
        <div class="verify-sub">${e.name} · ${e.dept}</div>
      </div>
      <div style="margin-top:12px">
        <div class="detail-row"><span class="detail-key">Employee ID</span><span class="detail-val">${e.id}</span></div>
        <div class="detail-row"><span class="detail-key">National ID</span><span class="detail-val">${e.nid}</span></div>
        <div class="detail-row"><span class="detail-key">Role</span><span class="detail-val">${e.role}</span></div>
        <div class="detail-row"><span class="detail-key">Status</span><span class="detail-val" style="color:${statusColor};font-weight:700">${e.status}</span></div>
        <div class="detail-row"><span class="detail-key">Block</span><span class="detail-val">#${e.block}</span></div>
        <div class="detail-row"><span class="detail-key">Hash</span><span class="detail-val">${blk ? blk.hash.slice(0,16) + '...' : '—'}</span></div>
      </div>
      ${isFlag
        ? `<div class="danger-box" style="margin-top:14px">⛔ PAYROLL BLOCKED — Report to Inspector General immediately.</div>`
        : `<div class="info-box" style="margin-top:14px">✅ Record is authentic and verified. Payroll may proceed.</div>`
      }`;
  } else {
    el.innerHTML = `
      <div class="verify-result">
        <div class="verify-circle fail">❌</div>
        <div class="verify-status" style="color:var(--red)">NOT FOUND ON CHAIN</div>
        <div class="verify-sub">No record matches "${query}"</div>
      </div>
      <div class="danger-box" style="margin-top:16px">
        <strong>⚠️ Potential ghost worker detected.</strong><br>
        No blockchain record exists for this identity. Do NOT process any payroll payment. Report immediately to the Inspector General's office.
      </div>`;
  }
}

// ══════════════════════════════════════════════
// PAYROLL
// ══════════════════════════════════════════════
function runPayroll() {
  if (payrollDone) return;
  payrollDone = true;
  const prog  = document.getElementById('payroll-progress');
  const bar   = document.getElementById('payroll-bar');
  const lbl   = document.getElementById('payroll-progress-label');
  const res   = document.getElementById('payroll-results');
  prog.style.display = 'block';
  res.innerHTML = '';
  let i = 0;
  const total = employees.length;

  const tick = setInterval(() => {
    if (i >= total) {
      clearInterval(tick);
      lbl.textContent = `Complete — ${total} records checked`;
      bar.style.width = '100%';
      renderPayrollSummary(res);
      return;
    }
    bar.style.width = Math.round((i / total) * 100) + '%';
    lbl.textContent = `Checking ${i + 1}/${total}: ${employees[i].name}...`;
    i++;
  }, 60);
}

function renderPayrollSummary(el) {
  const approved = employees.filter(e => e.status === 'Verified');
  const blocked  = employees.filter(e => e.status === 'Flagged');
  const pending  = employees.filter(e => e.status === 'Pending');
  const totalApproved = approved.reduce((s, e) => s + e.salary, 0);
  const totalBlocked  = blocked.reduce((s, e) => s + e.salary, 0);

  el.innerHTML = `
    <div class="three-col mb-16" style="margin-top:16px">
      <div style="background:var(--teal-pale);border:1.5px solid var(--teal-mid);border-radius:10px;padding:16px;text-align:center">
        <div style="font-size:28px;font-weight:700;font-family:var(--font-mono);color:var(--teal)">${approved.length}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">✅ Approved for payment</div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--teal);margin-top:4px">MWK ${totalApproved.toLocaleString()}</div>
      </div>
      <div style="background:var(--red-pale);border:1.5px solid #F5C6C2;border-radius:10px;padding:16px;text-align:center">
        <div style="font-size:28px;font-weight:700;font-family:var(--font-mono);color:var(--red)">${blocked.length}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">⛔ Blocked — Ghost risk</div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--red);margin-top:4px">MWK ${totalBlocked.toLocaleString()} SAVED</div>
      </div>
      <div style="background:var(--gold-pale);border:1.5px solid #EDD98A;border-radius:10px;padding:16px;text-align:center">
        <div style="font-size:28px;font-weight:700;font-family:var(--font-mono);color:var(--gold)">${pending.length}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">⏳ Pending verification</div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--gold);margin-top:4px">Held pending headcount</div>
      </div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="background:var(--bg)">
          <th style="padding:8px 12px;text-align:left;border-bottom:2px solid var(--border);font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)">Employee</th>
          <th style="padding:8px 12px;text-align:left;border-bottom:2px solid var(--border);font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)">Department</th>
          <th style="padding:8px 12px;text-align:right;border-bottom:2px solid var(--border);font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)">Salary</th>
          <th style="padding:8px 12px;text-align:center;border-bottom:2px solid var(--border);font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)">Decision</th>
        </tr>
      </thead>
      <tbody>
        ${employees.map((e, i) => `
          <tr style="border-bottom:1px solid rgba(209,224,216,.4);background:${i%2===0?'white':''};animation:fadeIn .2s ease ${i*20}ms both">
            <td style="padding:9px 12px;font-weight:600">${e.name}<br><span style="font-family:var(--font-mono);font-size:9px;color:var(--muted)">${e.nid}</span></td>
            <td style="padding:9px 12px;color:var(--muted)">${e.dept}</td>
            <td style="padding:9px 12px;text-align:right;font-family:var(--font-mono);font-size:11px">MWK ${e.salary.toLocaleString()}</td>
            <td style="padding:9px 12px;text-align:center">
              ${e.status === 'Verified' ? `<span class="badge badge-teal">APPROVED</span>` : e.status === 'Flagged' ? `<span class="badge badge-red">BLOCKED</span>` : `<span class="badge badge-gold">HELD</span>`}
            </td>
          </tr>`).join('')}
      </tbody>
    </table>`;
}

function resetPayroll() {
  payrollDone = false;
  document.getElementById('payroll-progress').style.display = 'none';
  document.getElementById('payroll-bar').style.width = '0%';
  document.getElementById('payroll-results').innerHTML = '';
}

// ══════════════════════════════════════════════
// ANOMALIES
// ══════════════════════════════════════════════
function renderAnomalies() {
  const flagged = employees.filter(e => e.status === 'Flagged');
  const el = document.getElementById('anomaly-cards');
  if (!el) return;
  el.innerHTML = flagged.map(e => {
    const d = anomalyDetails[e.id] || { reason: 'Anomaly detected', detail: 'Under investigation', since: 'Unknown' };
    return `
      <div class="card mb-16" style="border-left:4px solid var(--red);">
        <div style="display:flex;align-items:flex-start;gap:16px;">
          <div style="background:var(--red-pale);border-radius:10px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">🚨</div>
          <div style="flex:1">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
              <div style="font-size:15px;font-weight:700;color:var(--dark)">${e.name}</div>
              <span class="badge badge-red">GHOST RISK</span>
            </div>
            <div style="font-size:12px;color:var(--muted);margin-bottom:8px">${e.id} · ${e.dept} · ${e.role}</div>
            <div style="font-size:13px;font-weight:600;color:var(--red);margin-bottom:6px">⚠️ ${d.reason}</div>
            <div style="font-size:13px;color:var(--slate);margin-bottom:12px;line-height:1.6">${d.detail}</div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <div style="font-size:11px;color:var(--muted);font-family:var(--font-mono)">Flagged: ${d.since}</div>
              <div style="font-size:11px;color:var(--muted);font-family:var(--font-mono)">Salary: MWK ${e.salary.toLocaleString()}/month</div>
              <div style="font-size:11px;background:var(--red-pale);color:var(--red);padding:2px 8px;border-radius:6px;font-weight:600">⛔ Payroll BLOCKED</div>
            </div>
          </div>
          <div style="text-align:right;flex-shrink:0">
            <button class="btn btn-danger btn-sm" onclick="showEmployee('${e.id}')">View Record</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ══════════════════════════════════════════════
// BLOCKCHAIN LEDGER
// ══════════════════════════════════════════════
function buildBlockEl(b, miniMode) {
  const type = b.type === 'GENESIS' ? 'genesis' : b.type === 'FLAG' ? 'flag' : '';
  const label = b.type === 'GENESIS' ? 'GENESIS' : (miniMode ? '#' + b.id : 'BLOCK #' + b.id);
  const div = document.createElement('div');
  div.className = 'block ' + type;
  if (miniMode) div.style.width = '120px';
  div.innerHTML = `
    <div class="block-label">${label}</div>
    <div class="block-hash" style="${miniMode?'font-size:7px':''}">
      ${miniMode ? b.hash.slice(0, 14) + '...' : b.hash}
    </div>
    <div class="block-info" style="${miniMode?'font-size:9px':''}">${b.txs} tx${miniMode ? '' : ' · ' + b.type}</div>
    ${miniMode ? '' : `<div class="block-time">${b.time}</div>`}
  `;
  return div;
}

function renderBlockchain() {
  const el = document.getElementById('full-chain');
  if (!el) return;
  el.innerHTML = '';
  blockchain.forEach((b, i) => {
    const div = buildBlockEl(b, false);
    div.addEventListener('click', () => showBlockDetail(b));
    el.appendChild(div);
    if (i < blockchain.length - 1) {
      const link = document.createElement('div');
      link.className = 'chain-link';
      el.appendChild(link);
    }
  });
}

function renderMiniChain() {
  const el = document.getElementById('mini-chain');
  if (!el) return;
  el.innerHTML = '';
  blockchain.forEach((b, i) => {
    const div = buildBlockEl(b, true);
    div.addEventListener('click', () => {
      goTo('ledger', document.getElementById('nav-ledger'));
      showBlockDetail(b);
    });
    el.appendChild(div);
    if (i < blockchain.length - 1) {
      const link = document.createElement('div');
      link.className = 'chain-link';
      el.appendChild(link);
    }
  });
}

function showBlockDetail(b) {
  const el = document.getElementById('block-detail-area');
  if (!el) return;
  const linked = employees.filter(e => e.block === b.id);
  el.innerHTML = `
    <div class="two-col">
      <div>
        <div class="detail-row"><span class="detail-key">Block Number</span><span class="detail-val">#${b.id}</span></div>
        <div class="detail-row"><span class="detail-key">Type</span><span class="detail-val">${b.type}</span></div>
        <div class="detail-row"><span class="detail-key">Timestamp</span><span class="detail-val">${b.time}</span></div>
        <div class="detail-row"><span class="detail-key">Transactions</span><span class="detail-val">${b.txs}</span></div>
        <div class="detail-row"><span class="detail-key">Block Hash</span><span class="detail-val">${b.hash}</span></div>
        <div class="detail-row"><span class="detail-key">Previous Hash</span><span class="detail-val">${b.prevHash}</span></div>
        <div class="detail-row"><span class="detail-key">Data</span><span class="detail-val">${b.data}</span></div>
      </div>
      <div>
        <div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:10px;text-transform:uppercase;letter-spacing:1px">
          Linked Employee Records (${linked.length})
        </div>
        ${linked.length
          ? linked.map(e => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);font-size:12px;cursor:pointer" onclick="showEmployee('${e.id}')">
                <span><strong>${e.name}</strong> · ${e.role}</span>
                <span class="status status-${e.status.toLowerCase()}" style="font-size:10px"><span class="status-dot"></span>${e.status}</span>
              </div>`).join('')
          : '<div style="color:var(--muted);font-size:13px">No employee records linked to this block</div>'
        }
      </div>
    </div>`;
}

// ══════════════════════════════════════════════
// DEPARTMENTS CHART
// ══════════════════════════════════════════════
function renderDepts() {
  const depts = {};
  employees.forEach(e => { depts[e.dept] = (depts[e.dept] || 0) + 1; });
  const sorted = Object.entries(depts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...Object.values(depts));
  const el = document.getElementById('dept-chart');
  if (!el) return;
  el.innerHTML = sorted.map(([d, n]) => `
    <div class="dept-row">
      <div class="dept-name">${d}</div>
      <div class="dept-bar-wrap">
        <div class="progress">
          <div class="progress-fill" style="width:${(n / max) * 100}%"></div>
        </div>
      </div>
      <div class="dept-count">${n}</div>
    </div>`).join('');
}

// ══════════════════════════════════════════════
// RECENT ACTIVITY
// ══════════════════════════════════════════════
function renderRecentActivity() {
  const el = document.getElementById('recent-activity');
  if (!el) return;
  el.innerHTML = auditLog.slice(0, 5).map(a => `
    <div class="audit-entry" style="padding:8px 0">
      <div class="audit-time">${a.time}</div>
      <div class="audit-dot" style="background:${a.color}">${a.icon}</div>
      <div style="flex:1;font-size:12px;color:var(--text)">${a.action}</div>
    </div>`).join('');
}

// ══════════════════════════════════════════════
// AUDIT TRAIL
// ══════════════════════════════════════════════
function renderAudit() {
  const el = document.getElementById('audit-list');
  if (!el) return;
  el.innerHTML = auditLog.map(a => `
    <div class="audit-entry">
      <div class="audit-time">${a.time}</div>
      <div class="audit-dot" style="background:${a.color}">${a.icon}</div>
      <div class="audit-body">
        <div class="audit-action">${a.action}</div>
        <div class="audit-hash">Hash: ${a.hash}</div>
      </div>
    </div>`).join('');
  setEl('audit-count-badge', auditLog.length + ' events');
}

// ══════════════════════════════════════════════
// MODAL
// ══════════════════════════════════════════════
function openModal()  { document.getElementById('modal').classList.add('open'); }
function closeModal() { document.getElementById('modal').classList.remove('open'); }
function closeModalOutside(e) { if (e.target === document.getElementById('modal')) closeModal(); }

// ══════════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════════
function showToast(type, icon, msg, sub) {
  const t = document.getElementById('toast');
  t.className = 'toast ' + (type === 'error' ? 'error' : type === 'warn' ? 'warn' : '');
  document.getElementById('toast-icon').textContent = icon;
  document.getElementById('toast-msg').textContent  = msg;
  document.getElementById('toast-sub').textContent  = sub;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}
