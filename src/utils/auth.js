const USERS_KEY = 'obsidian_users_v1';
const SESSION_KEY = 'obsidian_session_v1';
const AUTH_EVENT = 'obsidian-auth-change';

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function subscribeAuth(callback) {
  window.addEventListener(AUTH_EVENT, callback);
  return () => window.removeEventListener(AUTH_EVENT, callback);
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function registerUser({ fullName, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getStoredUsers();

  if (users.some((u) => u.email === normalizedEmail)) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  const newUser = {
    id: `usr-${Date.now()}`,
    fullName: fullName.trim(),
    email: normalizedEmail,
    password,
    provider: 'email',
  };

  localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));

  const sessionUser = {
    id: newUser.id,
    fullName: newUser.fullName,
    email: newUser.email,
    provider: 'email',
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  notifyAuthChange();
  return { ok: true, user: sessionUser };
}

export function loginUser({ email, password, remember = true }) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getStoredUsers();
  const existing = users.find((u) => u.email === normalizedEmail);

  if (existing && existing.password !== password) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }

  const sessionUser = existing
    ? { id: existing.id, fullName: existing.fullName, email: existing.email, provider: 'email' }
    : {
        id: `usr-${Date.now()}`,
        fullName: normalizedEmail.split('@')[0],
        email: normalizedEmail,
        provider: 'email',
      };

  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  notifyAuthChange();
  return { ok: true, user: sessionUser };
}

export function loginWithGoogle() {
  const sessionUser = {
    id: `google-${Date.now()}`,
    fullName: 'Google Studio Member',
    email: 'member@obsidianstudio.arch',
    provider: 'google',
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  notifyAuthChange();
  return { ok: true, user: sessionUser };
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  notifyAuthChange();
}

