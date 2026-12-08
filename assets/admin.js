const c = window.NOVA_CONFIG || {};

let client = null;

if (
  window.supabase &&
  c.SUPABASE_URL &&
  c.SUPABASE_ANON_KEY
) {
  client = window.supabase.createClient(
    c.SUPABASE_URL,
    c.SUPABASE_ANON_KEY
  );
}

const form = document.getElementById("loginForm");
const status = document.getElementById("adminStatus");
const dash = document.getElementById("dashboard");

if (!client) {
  status.textContent = "إعدادات Supabase غير مكتملة.";
}

form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!client) return;

  const data = new FormData(form);
  const pin = data.get("pin");

  if (!pin) {
    status.textContent = "أدخل الرمز السري.";
    return;
  }

  status.textContent = "جارٍ التحقق من الرمز...";

  try {
    let { data: sessionData } = await client.auth.getSession();

    if (!sessionData.session) {
      const { error } = await client.auth.signInAnonymously();

      if (error) throw error;
    }

    const { data: result, error } =
      await client.functions.invoke("nova-admin-login", {
        body: { pin }
      });

    if (error) throw error;

    if (!result?.success) {
      throw new Error("الرمز السري غير صحيح.");
    }

    form.hidden = true;
    dash.hidden = false;
    status.textContent = "";

  } catch (error) {
    console.error(error);
    status.textContent =
      error.message || "تعذر تسجيل الدخول.";
  }
});

document.getElementById("logoutBtn")?.addEventListener(
  "click",
  async () => {
    await client?.auth.signOut();

    form.hidden = false;
    dash.hidden = true;
  }
);
