// Add simple animations or messages
document.addEventListener("DOMContentLoaded", () => {
    console.log("🌍 Disaster Preparedness Website Loaded Successfully!");
});
// Fetch and display drills
if (document.getElementById("drillForm")) {
  const form = document.getElementById("drillForm");
  const list = document.getElementById("drillsList");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      type: document.getElementById("type").value,
      date: document.getElementById("date").value,
      status: document.getElementById("status").value
    };
    await fetch("/api/drills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    form.reset();
    loadDrills();
  });

  async function loadDrills() {
    const res = await fetch("/api/drills");
    const drills = await res.json();
    list.innerHTML = drills.map(d => <p>${d.type} - ${d.date} - ${d.status}</p>).join("");
  }
  loadDrills();
}

// Fetch and display alerts
if (document.getElementById("alertForm")) {
  const form = document.getElementById("alertForm");
  const list = document.getElementById("alertsList");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      title: document.getElementById("title").value,
      description: document.getElementById("description").value,
      date: document.getElementById("date").value
    };
    await fetch("/api/alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    form.reset();
    loadAlerts();
  });

  async function loadAlerts() {
    const res = await fetch("/api/alerts");
    const alerts = await res.json();
    list.innerHTML = alerts.map(a => <p>${a.title}: ${a.description} (${a.date})</p>).join("");
  }
  loadAlerts();
}