const donationSlider = document.querySelector("[data-donation-slider]");
const donationAmount = donationSlider.querySelector("#donation-amount");
const donationValue = donationSlider.querySelector("[data-donation-value]");
const donationCount = donationSlider.querySelector("[data-donation-count]");
const donationPhotos = [...document.querySelectorAll("[data-donation-photo-from]")];
const pathCost = Number(donationSlider.dataset.pathCost);

function renderDonationExample() {
  const amount = donationAmount.valueAsNumber;
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(pathCost) || pathCost <= 0) {
    return;
  }

  const amountLabel = `${amount} €`;
  donationValue.textContent = amountLabel;
  donationAmount.setAttribute("aria-valuetext", amountLabel);
  donationCount.textContent = Math.ceil(pathCost / amount);

  const activePhoto = donationPhotos.filter((photo) => Number(photo.dataset.donationPhotoFrom) <= amount).pop();
  donationPhotos.forEach((photo) => {
    const current = photo === activePhoto;
    photo.classList.toggle("is-current", current);
    photo.setAttribute("aria-hidden", String(!current));
  });

  donationSlider.hidden = false;
}

renderDonationExample();
donationAmount.addEventListener("input", renderDonationExample);
