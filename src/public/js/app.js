// Helper functions for frontend auth
window.app = {
  logout() { sessionStorage.removeItem('jwt'); window.location.href = '/signIn'; }
};

// Optional: global fetch wrapper that checks token expiry
async function authFetch(url, opts = {}) {
  const token = sessionStorage.getItem('jwt');
  if (!opts.headers) opts.headers = {};
  if (token) opts.headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(url, opts);
  if (res.status === 401) { sessionStorage.removeItem('jwt'); window.location.href = '/signIn'; }
  return res;
}

window.authFetch = authFetch;
