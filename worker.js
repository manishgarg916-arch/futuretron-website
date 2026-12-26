const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/enquiry") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL) {
        return json({ error: "Email service is not configured yet." }, 503);
      }
      let data;
      try { data = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
      const name = String(data.name || "").trim().slice(0, 120);
      const email = String(data.email || "").trim().slice(0, 254);
      const company = String(data.company || "").trim().slice(0, 160);
      const phone = String(data.phone || "").trim().slice(0, 40);
      const interest = String(data.interest || "").trim().slice(0, 120);
      const message = String(data.message || "").trim().slice(0, 4000);
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !interest) {
        return json({ error: "Please provide a name, valid email and enquiry type." }, 400);
      }
      const text = [
        "New enquiry from futuretron.in",
        "",
        "Name: " + name,
        "Email: " + email,
        "Company: " + (company || "Not provided"),
        "Phone / WhatsApp: " + (phone || "Not provided"),
        "Interested in: " + interest,
        "",
        "Message:",
        message || "Not provided"
      ].join("\n");
      const sent = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Authorization": "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.RESEND_FROM_EMAIL,
          to: ["support@futuretron.in"],
          reply_to: email,
          subject: "Website enquiry - " + interest,
          text
        })
      });
      if (!sent.ok) {
        const resendError = await sent.text();
        console.error("Resend API error:", sent.status, resendError.slice(0, 1500));
        return json({ error: "The enquiry could not be sent right now. Please try again later." }, 502);
      }
      return json({ ok: true });
    }
    return env.ASSETS.fetch(request);
  }
};