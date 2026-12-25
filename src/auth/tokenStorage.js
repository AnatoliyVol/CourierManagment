const TOKEN_KEY = 'cms_token'
const USER_KEY = 'cms_user'
const LEGACY_TOKEN_KEY = 'auth_token'
const LEGACY_USER_KEY = 'current_user'
const SESSION_KEY = 'session_id'

export const tokenStorage = {
  getToken() {
    return localStorage.getItem(TOKEN_KEY)
  },

  getUser() {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  },

  saveSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    localStorage.setItem(LEGACY_TOKEN_KEY, token)
  },

  saveToken(token) {
    localStorage.setItem(TOKEN_KEY, token)
  },

  saveUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  },

  clear() {
    ;[TOKEN_KEY, USER_KEY, LEGACY_TOKEN_KEY, LEGACY_USER_KEY, SESSION_KEY].forEach((key) =>
      localStorage.removeItem(key)
    )
  }
}