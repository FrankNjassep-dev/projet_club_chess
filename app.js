const ENDPOINT_URL = "https://script.google.com/macros/s/AKfycbwf_hV_tIHCpERjOcfzbgJ32wgd1dRHB9B3PzoT_pubkxSQlVzjDcytSAUoojKQZ9OCSA/exec";

const form = document.getElementById("form-tournoi");
const statusMsg = document.getElementById("status-msg");
const submitBtn = document.getElementById("btn-submit");

function setStatus(message, type) {
  statusMsg.textContent = message;
  statusMsg.className = type;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());

  // Anti-bot basique
  if (data.website) {
    return;
  }

  if (!data.nom?.trim() || !data.telephone?.trim()) {
    setStatus("Merci de renseigner ton nom et ton numéro.", "err");
    return;
  }

  submitBtn.disabled = true;
  setStatus("Envoi en cours...", "");

  try {
    const response = await fetch(ENDPOINT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        nom: data.nom.trim(),
        telephone: data.telephone.trim(),
        tournoi: data.tournoi,
        niveau: (data.niveau || "").trim(),
        source: window.location.hostname || "local"
      })
    });

    const result = await response.json();
    if (!response.ok || !result.ok) {
      throw new Error(result.error || "Réponse invalide du serveur");
    }

    form.reset();
    setStatus("Inscription enregistrée. À bientôt sur l'échiquier !", "ok");
  } catch (err) {
    setStatus("Impossible d'envoyer l'inscription pour l'instant. Passe par WhatsApp.", "err");
  } finally {
    submitBtn.disabled = false;
  }
});