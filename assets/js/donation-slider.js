const impactSlider = document.querySelector("[data-donation-slider]");
const impactAmount = impactSlider.querySelector("#donation-amount");
const impactValue = impactSlider.querySelector("[data-impact-value]");
const customToggle = impactSlider.querySelector("[data-impact-custom-toggle]");
const customPanel = impactSlider.querySelector("#donation-custom");
const customAmount = impactSlider.querySelector("#donation-custom-amount");
const customError = impactSlider.querySelector("#donation-custom-error");
const impactPanels = [...impactSlider.querySelectorAll("[data-impact-panel]")];
const impactPhotos = document.querySelectorAll("[data-impact-photo]");
const customStop = Number(impactAmount.max);
const euros = new Intl.NumberFormat("it-IT");
const eurosWithCents = new Intl.NumberFormat("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let currentStage = -1;

function readCustomAmount() {
  const value = customAmount.value.trim();
  if (!/^\d+(?:[,.]\d{1,2})?$/.test(value)) {
    return null;
  }
  const amount = Number(value.replace(",", "."));
  return Number.isFinite(amount) && amount >= 1 ? amount : null;
}

function renderDonationImpact() {
  const position = impactAmount.valueAsNumber;
  const custom = position === customStop;
  const amount = custom ? readCustomAmount() : position;
  const formatter = Number.isInteger(amount) ? euros : eurosWithCents;
  const amountLabel = amount === null ? "Importo libero" : `${formatter.format(amount)} €`;
  impactValue.textContent = amountLabel;
  impactAmount.setAttribute("aria-valuetext", custom ? "Altro importo" : amountLabel);
  customPanel.hidden = !custom;
  customToggle.setAttribute("aria-expanded", String(custom));

  if (amount === null) {
    return;
  }
  const selected = impactPanels.filter((panel) => Number(panel.dataset.impactPanel) <= amount).length - 1;
  if (selected === currentStage) {
    return;
  }
  currentStage = selected;

  impactPanels.forEach((panel, index) => {
    const current = index === selected;
    panel.classList.toggle("is-current", current);
    panel.setAttribute("aria-hidden", String(!current));
    impactPhotos[index].classList.toggle("is-current", current);
    impactPhotos[index].setAttribute("aria-hidden", String(!current));
  });
}

function showCustomError() {
  const invalid = readCustomAmount() === null;
  customAmount.setAttribute("aria-invalid", String(invalid));
  customError.textContent = invalid ? "Inserisci almeno 1 € con al massimo due cifre decimali." : "";
}

renderDonationImpact();
impactAmount.addEventListener("input", renderDonationImpact);
customToggle.addEventListener("click", () => {
  impactAmount.value = customStop;
  renderDonationImpact();
  customAmount.focus();
  customAmount.select();
});
customAmount.addEventListener("input", () => {
  renderDonationImpact();
  if (customError.textContent) {
    showCustomError();
  }
});
customAmount.addEventListener("blur", showCustomError);
impactSlider.hidden = false;
