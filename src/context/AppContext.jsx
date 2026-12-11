import { createContext, useContext, useState, useEffect } from 'react';
import {
  organization, departments, checklists, regulations, audits,
  evidence, risks, correctiveActions, dashboardStats, complianceTrend
} from '../data/dummyData';

const AppContext = createContext();

const DEMO_USER = { email: 'admin@acmecorp.com', password: 'admin123', name: 'Admin' };

export function AppProvider({ children }) {
  // Auth
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('comply360_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Org
  const [org, setOrg] = useState(() => {
    const saved = localStorage.getItem('comply360_org');
    return saved ? JSON.parse(saved) : organization;
  });

  // Data
  const [depts, setDepts] = useState(() => {
    const saved = localStorage.getItem('comply360_depts');
    return saved ? JSON.parse(saved) : departments;
  });
  const [checklistsState, setChecklistsState] = useState(checklists);
  const [regs] = useState(regulations);
  const [auditList, setAuditList] = useState(audits);
  const [evidenceList, setEvidenceList] = useState(evidence);
  const [riskList, setRiskList] = useState(risks);
  const [actions, setActions] = useState(correctiveActions);
  const [stats] = useState(dashboardStats);
  const [trend] = useState(complianceTrend);

  // Persist
  useEffect(() => { localStorage.setItem('comply360_org', JSON.stringify(org)); }, [org]);
  useEffect(() => { localStorage.setItem('comply360_depts', JSON.stringify(depts)); }, [depts]);
  useEffect(() => {
    if (currentUser) localStorage.setItem('comply360_user', JSON.stringify(currentUser));
    else localStorage.removeItem('comply360_user');
  }, [currentUser]);

  // Auth functions
  const login = (email, password) => {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      setCurrentUser({ email, name: DEMO_USER.name, role: 'Admin' });
      return true;
    }
    // Also allow the registered admin credentials
    const savedAdmin = localStorage.getItem('comply360_admin');
    if (savedAdmin) {
      const admin = JSON.parse(savedAdmin);
      if (email === admin.email && password === admin.password) {
        setCurrentUser({ email, name: admin.name, role: 'Admin' });
        return true;
      }
    }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const registerOrganization = (form) => {
    const newOrg = {
      id: 'org-' + Date.now(),
      name: form.orgName,
      industry: form.industry,
      regNumber: form.regNumber,
      address: form.address,
      email: form.email,
      phone: form.phone,
      logo: form.orgName.slice(0, 2).toUpperCase(),
      createdAt: new Date().toISOString().slice(0, 10)
    };
    const newDepts = form.departments.map((name, i) => ({
      id: 'd' + (Date.now() + i),
      name, head: '—', employees: 0, complianceScore: 0
    }));
    const admin = { name: form.adminName, email: form.adminEmail, password: form.adminPassword };

    setOrg(newOrg);
    setDepts(newDepts);
    localStorage.setItem('comply360_admin', JSON.stringify(admin));
    setCurrentUser({ email: form.adminEmail, name: form.adminName, role: 'Admin' });
  };

  // Data mutations
  const addDepartment = (dept) => setDepts([...depts, { ...dept, id: `d${Date.now()}` }]);
  const addAudit = (audit) => setAuditList([...auditList, { ...audit, id: `a${Date.now()}` }]);
  const addEvidence = (ev) => setEvidenceList([{ ...ev, id: `e${Date.now()}` }, ...evidenceList]);
  const addRisk = (risk) => setRiskList([...riskList, { ...risk, id: `rk${Date.now()}` }]);
  const updateActionStatus = (id, status) =>
    setActions(actions.map(a => (a.id === id ? { ...a, status } : a)));

  return (
    <AppContext.Provider value={{
      currentUser, login, logout, registerOrganization,
      org, depts, addDepartment,
      checklists: checklistsState, setChecklistsState,
      regs,
      audits: auditList, addAudit,
      evidence: evidenceList, addEvidence,
      risks: riskList, addRisk,
      actions, updateActionStatus,
      stats, trend
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);