const API_URL = "http://localhost:3003/api";

let csrfToken = null;

// LOGIN
export const login = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "mi_api_key_secreta_12345"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  console.log("LOGIN:", data);

  csrfToken = data.csrfToken;

  return data;
};

// TAREAS
export const getTareas = async () => {
  const res = await fetch(`${API_URL}/tareas`, {
    method: "GET",
    credentials: "include",
    headers: {
      "x-csrf-token": csrfToken
    }
  });

  const data = await res.json();
  console.log("TAREAS:", data);

  return data;
};