const HISTORY_KEY = "baldor-trainer-history";
const SETTINGS_KEY = "baldor-trainer-settings";
const USERS_KEY = "baldor-trainer-users";
const CURRENT_USER_KEY = "baldor-trainer-current-user";

export function loadHistory(username = null) {
  try {
    const allHistory = JSON.parse(localStorage.getItem(HISTORY_KEY)) || {};
    if (!username) return [];
    return allHistory[username] || [];
  } catch {
    return [];
  }
}

export function saveSession(username, session) {
  const allHistory = loadAllHistory();
  const history = allHistory[username] || [];
  const next = [session, ...history].slice(0, 80);
  allHistory[username] = next;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(allHistory));
  return next;
}

export function clearHistory(username) {
  const allHistory = loadAllHistory();
  delete allHistory[username];
  localStorage.setItem(HISTORY_KEY, JSON.stringify(allHistory));
}

export function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
  } catch {
    return {};
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

export function registerUser(username, password) {
  const users = loadUsers();
  const normalized = username.trim();
  if (!normalized || !password.trim()) {
    return { ok: false, error: "Escribe usuario y contraseña." };
  }
  if (users.some((user) => user.username.toLowerCase() === normalized.toLowerCase())) {
    return { ok: false, error: "Ese usuario ya existe." };
  }
  const nextUsers = [...users, { username: normalized, password }];
  localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
  localStorage.setItem(CURRENT_USER_KEY, normalized);
  return { ok: true, user: normalized };
}

export function loginUser(username, password) {
  const users = loadUsers();
  const normalized = username.trim();
  const found = users.find((user) => user.username.toLowerCase() === normalized.toLowerCase() && user.password === password);
  if (!found) {
    return { ok: false, error: "Usuario o contraseña incorrectos." };
  }
  localStorage.setItem(CURRENT_USER_KEY, found.username);
  return { ok: true, user: found.username };
}

export function loadCurrentUser() {
  return localStorage.getItem(CURRENT_USER_KEY) || "";
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

function loadAllHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || {};
  } catch {
    return {};
  }
}
