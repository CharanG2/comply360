export const organization = {
  id: 'org-1',
  name: 'Acme Corp',
  industry: 'Information Technology',
  regNumber: 'REG-2024-8871',
  address: '14 Silicon Valley, Bengaluru, India',
  email: 'compliance@acmecorp.com',
  phone: '+91 98765 43210',
  logo: 'AC',
  createdAt: '2024-01-15'
};

export const departments = [
  { id: 'd1', name: 'Human Resources', head: 'Priya Sharma', employees: 24, complianceScore: 92 },
  { id: 'd2', name: 'Finance', head: 'Rahul Verma', employees: 18, complianceScore: 78 },
  { id: 'd3', name: 'IT Security', head: 'Anita Desai', employees: 32, complianceScore: 88 },
  { id: 'd4', name: 'Operations', head: 'Vikram Nair', employees: 45, complianceScore: 65 },
  { id: 'd5', name: 'Legal', head: 'Meera Iyer', employees: 12, complianceScore: 95 }
];

export const checklists = [
  {
    id: 'cl1', title: 'GDPR Data Protection Checklist', frequency: 'Quarterly',
    department: 'Legal', dueDate: '2026-01-15', progress: 75,
    items: [
      { id: 'i1', requirement: 'Data processing agreements signed', status: 'Compliant', assignee: 'Meera Iyer' },
      { id: 'i2', requirement: 'Privacy policy updated', status: 'Compliant', assignee: 'Meera Iyer' },
      { id: 'i3', requirement: 'DPO appointed', status: 'Compliant', assignee: 'Rahul Verma' },
      { id: 'i4', requirement: 'Data breach response plan', status: 'Non-Compliant', assignee: 'Anita Desai' }
    ]
  },
  {
    id: 'cl2', title: 'ISO 27001 Security Controls', frequency: 'Annual',
    department: 'IT Security', dueDate: '2026-03-01', progress: 60,
    items: [
      { id: 'i5', requirement: 'Access control policy', status: 'Compliant', assignee: 'Anita Desai' },
      { id: 'i6', requirement: 'Asset inventory register', status: 'In Progress', assignee: 'Anita Desai' },
      { id: 'i7', requirement: 'Incident response tested', status: 'Pending', assignee: 'Vikram Nair' }
    ]
  },
  {
    id: 'cl3', title: 'SOX Financial Controls', frequency: 'Quarterly',
    department: 'Finance', dueDate: '2026-02-10', progress: 85,
    items: [
      { id: 'i8', requirement: 'Segregation of duties reviewed', status: 'Compliant', assignee: 'Rahul Verma' },
      { id: 'i9', requirement: 'Financial statements audited', status: 'Compliant', assignee: 'Rahul Verma' },
      { id: 'i10', requirement: 'Internal control testing', status: 'In Progress', assignee: 'Priya Sharma' }
    ]
  },
  {
    id: 'cl4', title: 'Workplace Safety Compliance', frequency: 'Monthly',
    department: 'Operations', dueDate: '2026-01-05', progress: 40,
    items: [
      { id: 'i11', requirement: 'Fire safety drills conducted', status: 'Non-Compliant', assignee: 'Vikram Nair' },
      { id: 'i12', requirement: 'First aid kits checked', status: 'Compliant', assignee: 'Vikram Nair' }
    ]
  }
];

export const regulations = [
  { id: 'r1', name: 'GDPR', authority: 'European Union', category: 'Data Privacy', effectiveDate: '2018-05-25', coverage: 78, mappedChecklists: 3 },
  { id: 'r2', name: 'ISO 27001', authority: 'ISO', category: 'Information Security', effectiveDate: '2013-10-01', coverage: 82, mappedChecklists: 4 },
  { id: 'r3', name: 'SOX', authority: 'US SEC', category: 'Financial', effectiveDate: '2002-07-30', coverage: 90, mappedChecklists: 2 },
  { id: 'r4', name: 'HIPAA', authority: 'US HHS', category: 'Healthcare', effectiveDate: '1996-08-21', coverage: 45, mappedChecklists: 1 },
  { id: 'r5', name: 'PCI-DSS', authority: 'PCI Council', category: 'Payment Security', effectiveDate: '2004-12-15', coverage: 68, mappedChecklists: 2 },
  { id: 'r6', name: 'ISO 9001', authority: 'ISO', category: 'Quality', effectiveDate: '2015-09-15', coverage: 73, mappedChecklists: 3 }
];

export const audits = [
  { id: 'a1', title: 'Q1 Internal Security Audit', type: 'Internal', auditor: 'Anita Desai', scheduledDate: '2026-01-20', status: 'Scheduled', findings: 0, scope: 'IT Security' },
  { id: 'a2', title: 'GDPR Compliance Review', type: 'External', auditor: 'Deloitte', scheduledDate: '2025-12-28', status: 'In Progress', findings: 3, scope: 'Legal' },
  { id: 'a3', title: 'Financial Controls Audit', type: 'Internal', auditor: 'Rahul Verma', scheduledDate: '2025-12-10', status: 'Completed', findings: 2, scope: 'Finance' },
  { id: 'a4', title: 'ISO 27001 Surveillance', type: 'External', auditor: 'BSI Group', scheduledDate: '2025-11-15', status: 'Completed', findings: 5, scope: 'IT Security' },
  { id: 'a5', title: 'Workplace Safety Inspection', type: 'Internal', auditor: 'Vikram Nair', scheduledDate: '2026-01-05', status: 'Scheduled', findings: 0, scope: 'Operations' },
  { id: 'a6', title: 'SOX Annual Audit', type: 'External', auditor: 'PwC', scheduledDate: '2026-02-15', status: 'Scheduled', findings: 0, scope: 'Finance' }
];

export const evidence = [
  { id: 'e1', fileName: 'GDPR_DPA_2025.pdf', type: 'PDF', size: '2.4 MB', uploadedBy: 'Meera Iyer', uploadedAt: '2025-12-01', linkedTo: 'GDPR Checklist' },
  { id: 'e2', fileName: 'ISO_Audit_Report.docx', type: 'DOCX', size: '1.1 MB', uploadedBy: 'Anita Desai', uploadedAt: '2025-11-20', linkedTo: 'ISO 27001 Audit' },
  { id: 'e3', fileName: 'Fire_Safety_Drill.jpg', type: 'JPG', size: '845 KB', uploadedBy: 'Vikram Nair', uploadedAt: '2025-12-10', linkedTo: 'Workplace Safety' },
  { id: 'e4', fileName: 'SOX_Financial_Statement.pdf', type: 'PDF', size: '3.8 MB', uploadedBy: 'Rahul Verma', uploadedAt: '2025-11-05', linkedTo: 'SOX Checklist' },
  { id: 'e5', fileName: 'Access_Control_Policy.pdf', type: 'PDF', size: '1.5 MB', uploadedBy: 'Anita Desai', uploadedAt: '2025-12-15', linkedTo: 'ISO 27001' },
  { id: 'e6', fileName: 'PCI_Network_Scan.png', type: 'PNG', size: '620 KB', uploadedBy: 'Vikram Nair', uploadedAt: '2025-10-22', linkedTo: 'PCI-DSS' }
];

export const risks = [
  { id: 'rk1', title: 'Unpatched legacy servers', department: 'IT Security', likelihood: 4, impact: 5, score: 20, severity: 'Critical', status: 'Open', mitigation: 'Patch management policy rollout' },
  { id: 'rk2', title: 'Incomplete employee training', department: 'HR', likelihood: 3, impact: 3, score: 9, severity: 'Medium', status: 'In Progress', mitigation: 'Quarterly compliance training' },
  { id: 'rk3', title: 'Third-party vendor data exposure', department: 'Legal', likelihood: 4, impact: 4, score: 16, severity: 'High', status: 'Open', mitigation: 'Vendor risk assessments' },
  { id: 'rk4', title: 'Insufficient fire safety equipment', department: 'Operations', likelihood: 2, impact: 5, score: 10, severity: 'Medium', status: 'Open', mitigation: 'Equipment audit scheduled' },
  { id: 'rk5', title: 'Segregation of duties gap', department: 'Finance', likelihood: 2, impact: 4, score: 8, severity: 'Medium', status: 'In Progress', mitigation: 'Role restructuring' },
  { id: 'rk6', title: 'Weak password policies', department: 'IT Security', likelihood: 5, impact: 3, score: 15, severity: 'High', status: 'In Progress', mitigation: 'MFA enforcement' },
  { id: 'rk7', title: 'Data retention policy missing', department: 'Legal', likelihood: 3, impact: 4, score: 12, severity: 'High', status: 'Open', mitigation: 'Draft retention policy' },
  { id: 'rk8', title: 'Physical access logs incomplete', department: 'Operations', likelihood: 2, impact: 2, score: 4, severity: 'Low', status: 'Closed', mitigation: 'Biometric access installed' },
  { id: 'rk9', title: 'Backup restore never tested', department: 'IT Security', likelihood: 3, impact: 5, score: 15, severity: 'High', status: 'Open', mitigation: 'Monthly DR drills' },
  { id: 'rk10', title: 'Regulatory change monitoring gap', department: 'Legal', likelihood: 3, impact: 3, score: 9, severity: 'Medium', status: 'In Progress', mitigation: 'Subscribe to regulator feeds' },
  { id: 'rk11', title: 'Contract renewal tracking missing', department: 'Finance', likelihood: 2, impact: 3, score: 6, severity: 'Low', status: 'Open', mitigation: 'Contract lifecycle tool' },
  { id: 'rk12', title: 'Incident response plan untested', department: 'IT Security', likelihood: 4, impact: 4, score: 16, severity: 'High', status: 'Open', mitigation: 'Tabletop exercise Q1' }
];

export const correctiveActions = [
  { id: 'ca1', title: 'Implement MFA across all systems', owner: 'Anita Desai', department: 'IT Security', dueDate: '2026-01-15', status: 'In Progress', priority: 'High', riskId: 'rk6' },
  { id: 'ca2', title: 'Draft GDPR data retention policy', owner: 'Meera Iyer', department: 'Legal', dueDate: '2026-01-30', status: 'Open', priority: 'High', riskId: 'rk7' },
  { id: 'ca3', title: 'Schedule fire safety drill', owner: 'Vikram Nair', department: 'Operations', dueDate: '2026-01-08', status: 'Open', priority: 'Medium', riskId: 'rk4' },
  { id: 'ca4', title: 'Complete vendor risk assessments', owner: 'Meera Iyer', department: 'Legal', dueDate: '2026-02-01', status: 'In Progress', priority: 'High', riskId: 'rk3' },
  { id: 'ca5', title: 'Restructure finance roles', owner: 'Rahul Verma', department: 'Finance', dueDate: '2026-01-20', status: 'Resolved', priority: 'Medium', riskId: 'rk5' },
  { id: 'ca6', title: 'Roll out quarterly compliance training', owner: 'Priya Sharma', department: 'HR', dueDate: '2026-01-25', status: 'In Progress', priority: 'Medium', riskId: 'rk2' },
  { id: 'ca7', title: 'Test backup restoration', owner: 'Anita Desai', department: 'IT Security', dueDate: '2026-02-10', status: 'Open', priority: 'High', riskId: 'rk9' },
  { id: 'ca8', title: 'Deploy biometric access control', owner: 'Vikram Nair', department: 'Operations', dueDate: '2025-12-15', status: 'Verified', priority: 'Low', riskId: 'rk8' }
];

export const dashboardStats = {
  overallCompliance: 82,
  openRisks: 8,
  pendingAudits: 3,
  overdueActions: 2
};

export const complianceTrend = [
  { month: 'Jul', score: 68 },
  { month: 'Aug', score: 72 },
  { month: 'Sep', score: 75 },
  { month: 'Oct', score: 79 },
  { month: 'Nov', score: 81 },
  { month: 'Dec', score: 82 }
];