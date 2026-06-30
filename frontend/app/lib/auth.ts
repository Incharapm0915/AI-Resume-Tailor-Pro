import Cookies from "js-cookie";

const TOKEN_KEY = "resumai_token";
const USER_KEY = "resumai_user";

export function saveAuth(token: string, user: { email: string; full_name: string }) {
  Cookies.set(TOKEN_KEY, token, { expires: 7, sameSite: "strict" });
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getToken(): string | null {
  return Cookies.get(TOKEN_KEY) ?? null;
}

export function getUser(): { email: string; full_name: string } | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearAuth() {
  Cookies.remove(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isLoggedIn(): boolean {
  return !!getToken();
}
