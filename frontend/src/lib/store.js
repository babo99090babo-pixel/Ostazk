import { create } from 'zustand';
import api from './api';

// Theme store
export const useThemeStore = create((set) => ({
  isDark: true, // Default to dark navy visual reference
  initTheme: () => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('ostazk_theme');
      if (savedTheme !== null) {
        set({ isDark: savedTheme === 'dark' });
      } else {
        // Default to dark mode as requested by design guidelines
        set({ isDark: true });
        localStorage.setItem('ostazk_theme', 'dark');
      }
    }
  },
  toggleTheme: () => {
    set((state) => {
      const newDark = !state.isDark;
      if (typeof window !== 'undefined') {
        localStorage.setItem('ostazk_theme', newDark ? 'dark' : 'light');
      }
      return { isDark: newDark };
    });
  },
}));

// Concurrent page/header checks share a request. Outages are not logout events.
let studentCheck;
let adminCheck;
export const useAuthStore = create((set, get) => ({
  student: null, isAuthenticated: false, isLoading: true, authError: '', checkedAt: 0,
  checkAuth: async (force = false) => {
    if (studentCheck) return studentCheck;
    if (!force && Date.now() - get().checkedAt < 15000) return get().student;
    set({ isLoading: true, authError: '' });
    studentCheck = api.get('/auth/me').then(({ data }) => {
      set({ student: data, isAuthenticated: true, isLoading: false, checkedAt: Date.now() });
      return data;
    }).catch((err) => {
      if (err.status === 401) {
        set({ student: null, isAuthenticated: false, isLoading: false, checkedAt: Date.now() });
        return null;
      }
      set({ isLoading: false, authError: err.friendlyMessage });
      return undefined;
    }).finally(() => { studentCheck = null; });
    return studentCheck;
  },
  setStudent: (student) => set({ student, isAuthenticated: !!student, isLoading: false, authError: '', checkedAt: Date.now() }),
  logout: async () => {
    await api.post('/auth/logout');
    set({ student: null, isAuthenticated: false, checkedAt: 0 });
    window.location.assign('/login');
  },
}));

export const useAdminAuthStore = create((set, get) => ({
  admin: null, isAdminAuthenticated: false, isAdminLoading: true, adminAuthError: '', checkedAt: 0,
  checkAdminAuth: async (force = false) => {
    if (adminCheck) return adminCheck;
    if (!force && Date.now() - get().checkedAt < 15000) return get().admin;
    set({ isAdminLoading: true, adminAuthError: '' });
    adminCheck = api.get('/admin/auth/me').then(({ data }) => {
      set({ admin: data, isAdminAuthenticated: true, isAdminLoading: false, checkedAt: Date.now() });
      return data;
    }).catch((err) => {
      if (err.status === 401) {
        set({ admin: null, isAdminAuthenticated: false, isAdminLoading: false, checkedAt: Date.now() });
        return null;
      }
      set({ isAdminLoading: false, adminAuthError: err.friendlyMessage });
      return undefined;
    }).finally(() => { adminCheck = null; });
    return adminCheck;
  },
  setAdmin: (admin) => set({ admin, isAdminAuthenticated: !!admin, isAdminLoading: false, adminAuthError: '', checkedAt: Date.now() }),
  adminLogout: async () => {
    await api.post('/admin/auth/logout');
    set({ admin: null, isAdminAuthenticated: false, checkedAt: 0 });
    window.location.assign('/admin/login');
  },
}));

// Filter store (persisting course search & filtering state across navigation)
export const useFilterStore = create((set) => ({
  filters: {
    stage: '',
    grade: '',
    subject: '',
    method: '',
    teacher: '',
    city: '',
    search: '',
  },
  setFilters: (newFilters) =>
    set((state) => ({ filters: { ...state.filters, ...newFilters } })),
  resetFilters: () =>
    set({
      filters: {
        stage: '',
        grade: '',
        subject: '',
        method: '',
        teacher: '',
        city: '',
        search: '',
      },
    }),
}));
