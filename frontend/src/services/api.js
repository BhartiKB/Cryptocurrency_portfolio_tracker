// Use REACT_APP_API_URL if set, otherwise use relative path for single-server deployment
const API = process.env.REACT_APP_API_URL ? process.env.REACT_APP_API_URL : "";

// Add headers required by free tunnel services like localtunnel / ngrok
const getHeaders = (customHeaders = {}) => ({
  "Bypass-Tunnel-Reminder": "true",
  "ngrok-skip-browser-warning": "true",
  ...customHeaders
});

const handleResponse = async (res) => {
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  const contentType = res.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return res.json();
  }
  return res.text();
};

export const getPortfolio = (username) => 
  fetch(`${API}/portfolio/${username}`, { headers: getHeaders() }).then(handleResponse).catch(err => {
    console.error("Portfolio fetch failed:", err);
    return [];
  });

export const getAnalytics = (username) => 
  fetch(`${API}/analytics/${username}`, { headers: getHeaders() }).then(handleResponse).catch(err => {
    console.error("Analytics fetch failed:", err);
    return null;
  });

export const getPredictions = (username) => 
  fetch(`${API}/predict/${username}`, { headers: getHeaders() }).then(handleResponse).catch(err => {
    console.error("Predictions fetch failed:", err);
    return [];
  });

export const addCrypto = (data) => 
  fetch(`${API}/portfolio/add`, {
    method: "POST",
    headers: getHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data)
  }).then(handleResponse);

export const deleteCrypto = (id) => 
  fetch(`${API}/portfolio/delete/${id}`, {
    method: "DELETE",
    headers: getHeaders()
  }).then(handleResponse).catch(err => {
    console.error("Delete failed:", err);
    throw err;
  });

export const updateCrypto = (id, data) =>
  fetch(`${API}/portfolio/update/${id}`, {
    method: "PUT",
    headers: getHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data)
  }).then(handleResponse).catch(err => {
    console.error("Update failed:", err);
    throw err;
  });

export const login = (data) => 
  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: getHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data)
  }).then(handleResponse);

export const register = (data) => 
  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: getHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data)
  }).then(handleResponse);

export const getMarketGlobal = () => 
  fetch(`${API}/market/global`, { headers: getHeaders() }).then(handleResponse).catch(err => {
    console.error("Market data fetch failed:", err);
    return [];
  });
