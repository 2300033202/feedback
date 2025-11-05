// ✅ api.js — Universal API Handler (Final Pro Max Version 🚀)

const BASE_URL = "http://localhost:8419"; // backend base URL

export function callApi(reqmethod, endpoint, data, ResponseHandler) {

    const token = localStorage.getItem("token"); // get JWT token

    // ✅ Headers
    const headers = {
        "Content-Type": "application/json",
    };

    // ✅ Attach token if exists
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    // ✅ Build fetch options
    let options = {
        method: reqmethod,
        headers: headers,
    };

    // ✅ Attach JSON body for methods that support body
    if (reqmethod !== "GET" && reqmethod !== "DELETE" && data) {
        options.body = JSON.stringify(data);
    }

    // ✅ API Call
    fetch(`${BASE_URL}${endpoint}`, options)
        .then(async (response) => {
            const text = await response.text(); // backend sometimes returns plain text

            if (!response.ok) {
                throw new Error(`❌ Error ${response.status}: ${text}`);
            }

            // ✅ Try parsing as JSON
            try {
                return JSON.parse(text);
            } catch {
                return text; // fallback if plain text
            }
        })
        .then((data) => {
            ResponseHandler(data);
        })
        .catch((error) => {
            console.error("🔥 API Error:", error.message);
            alert(error.message || "Something went wrong 😭");
        });
}


// ✅ Cookies-based Session Management (unchanged but cleaned-up)
export function setSession(name, value, expDays) {
    const d = new Date();
    d.setTime(d.getTime() + expDays * 24 * 60 * 60 * 1000);

    document.cookie = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/;secure`;
}

export function getSession(name) {
    let decoded = decodeURIComponent(document.cookie);
    let cookies = decoded.split(";");

    for (let cookie of cookies) {
        const [key, val] = cookie.split("=");

        if (key.trim() === name) {
            return val.trim();
        }
    }
    return "";
}
