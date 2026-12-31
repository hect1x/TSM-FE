const BASE_URL = "http://localhost:5000/api"; // this can be extracted into an env constant in the future, but avoided currently for simplicity

export default async function apiFetch(method, url, body = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (body !== null) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${BASE_URL}${url}`, options);

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed with status ${res.status}`);
  }

  if (res.status === 204) return null; // nothing
  return res.json();
}
