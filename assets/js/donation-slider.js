const donationSlider = document.querySelector("[data-donation-slider]");
const donationAmount = donationSlider.querySelector("#donation-amount");
const donationValue = donationSlider.querySelector("[data-donation-value]");
const donationTotal = donationSlider.querySelector("[data-donation-total]");
const donationPhotos = [...document.querySelectorAll("[data-donation-photo-from]")];
const exampleDonors = Number(donationSlider.dataset.exampleDonors);
const formatEuros = new Intl.NumberFormat("it-IT", { useGrouping: "always" });

function renderDonationExample() {
  const amount = donationAmount.valueAsNumber;
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isFinite(exampleDonors) || exampleDonors <= 0) {
    return;
  }

  const amountLabel = `${amount} €`;
  donationValue.textContent = amountLabel;
  donationAmount.setAttribute("aria-valuetext", amountLabel);
  donationTotal.textContent = `${formatEuros.format(amount * exampleDonors)} €`;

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
