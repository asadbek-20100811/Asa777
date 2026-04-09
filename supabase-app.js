const supabaseConfig = window.SUPABASE_CONFIG;
const SUPABASE_TOKEN_KEY = "university-supabase-session";

window.supabaseReady = (async () => {
  if (!supabaseConfig?.url || !supabaseConfig?.publishableKey) {
    return null;
  }

  const baseHeaders = {
    apikey: supabaseConfig.publishableKey,
    "Content-Type": "application/json",
  };

  function readSupabaseToken() {
    return localStorage.getItem(SUPABASE_TOKEN_KEY) || "";
  }

  function saveSupabaseToken(token) {
    if (token) {
      localStorage.setItem(SUPABASE_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(SUPABASE_TOKEN_KEY);
    }
  }

  async function request(path, options = {}) {
    const token = readSupabaseToken();
    const headers = {
      ...baseHeaders,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };

    const response = await fetch(`${supabaseConfig.url}${path}`, {
      ...options,
      headers,
    });

    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      const message = typeof payload === "string"
        ? payload
        : payload?.msg || payload?.message || payload?.error_description || "Supabase xatosi";
      throw new Error(message);
    }

    return payload;
  }

  async function upsertProfile(profile) {
    await request("/rest/v1/profiles", {
      method: "POST",
      headers: {
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify([profile]),
    });
  }

  async function getProfileByEmail(email) {
    const rows = await request(`/rest/v1/profiles?select=*&email=eq.${encodeURIComponent(email)}`);
    return Array.isArray(rows) && rows.length ? rows[0] : null;
  }

  return {
    available: true,
    async signup({ name, email, password, premium = false, plan = "free" }) {
      const data = await request("/auth/v1/signup", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const token = data?.session?.access_token || "";
      saveSupabaseToken(token);

      const profile = {
        id: data.user.id,
        email,
        name,
        premium: Boolean(premium),
        plan: premium ? "premium" : plan,
      };

      await upsertProfile(profile);
      return profile;
    },
    async login({ email, password }) {
      const data = await request("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const token = data?.access_token || data?.session?.access_token || "";
      saveSupabaseToken(token);

      const profile = await getProfileByEmail(email);

      return {
        id: data.user.id,
        email,
        name: profile?.name || email.split("@")[0],
        premium: Boolean(profile?.premium),
        plan: profile?.plan || (profile?.premium ? "premium" : "free"),
      };
    },
    async logout() {
      try {
        await request("/auth/v1/logout", { method: "POST" });
      } catch (error) {
        console.error(error);
      }
      saveSupabaseToken("");
    },
    async getUsers() {
      const rows = await request("/rest/v1/profiles?select=*&order=created_at.desc.nullslast");
      return Array.isArray(rows) ? rows : [];
    },
    async setUserPremium(email, premium) {
      await request(`/rest/v1/profiles?email=eq.${encodeURIComponent(email)}`, {
        method: "PATCH",
        body: JSON.stringify({
          premium: Boolean(premium),
          plan: premium ? "premium" : "free",
        }),
      });
    },
    async getCurrentSessionProfile() {
      const token = readSupabaseToken();
      if (!token) {
        return null;
      }

      const data = await request("/auth/v1/user");
      const profile = await getProfileByEmail(data.email);

      return {
        id: data.id,
        email: data.email,
        name: profile?.name || data.email.split("@")[0],
        premium: Boolean(profile?.premium),
        plan: profile?.plan || (profile?.premium ? "premium" : "free"),
      };
    },
  };
})().catch((error) => {
  console.error("Supabase init error:", error);
  return null;
});
