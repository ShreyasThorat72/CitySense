import { useState, useEffect } from 'react';
import { User, Issue, ChatMessage } from './types';
import { SAMPLE_ISSUES } from './constants';

export const useStore = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = sessionStorage.getItem('cc_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('cc_users');
    if (saved) return JSON.parse(saved);
    const initial = [
      {
        userId: 'u_admin',
        name: 'Admin User',
        email: 'admin@civic.com',
        password: 'admin123',
        role: 'admin' as const,
        createdAt: new Date().toISOString()
      },
      {
        userId: 'u_user1',
        name: 'Rahul Sharma',
        email: 'user@civic.com',
        password: 'user123',
        role: 'user' as const,
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('cc_users', JSON.stringify(initial));
    return initial;
  });

  const [issues, setIssues] = useState<Issue[]>(() => {
    const saved = localStorage.getItem('cc_issues');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('cc_issues', JSON.stringify(SAMPLE_ISSUES));
    return SAMPLE_ISSUES;
  });

  useEffect(() => {
    localStorage.setItem('cc_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('cc_issues', JSON.stringify(issues));
  }, [issues]);

  const login = (email: string, pass: string) => {
    const found = users.find(u => u.email === email.toLowerCase() && u.password === pass);
    if (found) {
      const { password, ...safeUser } = found;
      setUser(safeUser as User);
      sessionStorage.setItem('cc_session', JSON.stringify(safeUser));
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, pass: string) => {
    if (users.find(u => u.email === email.toLowerCase())) return false;
    const newUser: User = {
      userId: 'u_' + Date.now(),
      name,
      email: email.toLowerCase(),
      password: pass,
      role: 'user',
      createdAt: new Date().toISOString()
    };
    setUsers([...users, newUser]);
    const { password, ...safeUser } = newUser;
    setUser(safeUser as User);
    sessionStorage.setItem('cc_session', JSON.stringify(safeUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('cc_session');
  };

  const addIssue = (issue: Omit<Issue, 'issueId' | 'createdAt' | 'status'>) => {
    const newIssue: Issue = {
      ...issue,
      issueId: 'CC-' + (1000 + issues.length + 1),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    setIssues([...issues, newIssue]);
    return newIssue;
  };

  const updateIssueStatus = (issueId: string, status: Issue['status']) => {
    setIssues(issues.map(i => i.issueId === issueId ? { ...i, status, updatedAt: new Date().toISOString() } : i));
  };

  const deleteIssue = (issueId: string) => {
    setIssues(issues.filter(i => i.issueId !== issueId));
  };

  return {
    user,
    users,
    issues,
    login,
    signup,
    logout,
    addIssue,
    updateIssueStatus,
    deleteIssue
  };
};
