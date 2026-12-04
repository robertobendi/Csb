const impactSlider = document.querySelector("[data-donation-slider]");
const impactStage = impactSlider.querySelector("#donation-stage");
const impactSteps = impactSlider.querySelectorAll("[data-impact-step]");
const impactPanels = impactSlider.querySelectorAll("[data-impact-panel]");
const impactPhotos = document.querySelectorAll("[data-impact-photo]");

function renderDonationImpact() {
  const selected = impactStage.valueAsNumber;
  impactStage.setAttribute("aria-valuetext", impactPanels[selected].querySelector("h3").textContent);

  impactPanels.forEach((panel, index) => {
    const current = index === selected;
    impactSteps[index].classList.toggle("is-current", current);
    panel.classList.toggle("is-current", current);
    panel.setAttribute("aria-hidden", String(!current));
    impactPhotos[index].classList.toggle("is-current", current);
    impactPhotos[index].setAttribute("aria-hidden", String(!current));
  });
}

renderDonationImpact();
impactStage.addEventListener("input", renderDonationImpact);
impactSlider.hidden = false;
