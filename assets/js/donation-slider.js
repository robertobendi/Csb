const impactSlider = document.querySelector("[data-donation-slider]");
const impactAmount = impactSlider.querySelector("#donation-amount");
const impactValue = impactSlider.querySelector("[data-impact-value]");
const impactPanels = [...impactSlider.querySelectorAll("[data-impact-panel]")];
const impactPhotos = document.querySelectorAll("[data-impact-photo]");
let currentStage = -1;

function renderDonationImpact() {
  const amount = impactAmount.valueAsNumber;
  const amountLabel = `${amount} €`;
  impactValue.textContent = amountLabel;
  impactAmount.setAttribute("aria-valuetext", amountLabel);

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

renderDonationImpact();
impactAmount.addEventListener("input", renderDonationImpact);
impactSlider.hidden = false;
