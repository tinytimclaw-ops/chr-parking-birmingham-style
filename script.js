// CHR Birmingham Parking Style Script

// CHR brand mapping
const CHR_BRANDS = {
  LHR: { name: "Heathrow Parking", slug: "heathrowparking" },
  LGW: { name: "Gatwick Parking", slug: "gatwickparking" },
  MAN: { name: "Manchester Parking", slug: "manchesterairport" },
  STN: { name: "Stansted Parking", slug: "stanstedparking" },
  LTN: { name: "Luton Parking", slug: "lutonparking" },
  BHX: { name: "Birmingham Parking", slug: "birminghamairport" },
  EDI: { name: "Edinburgh Parking", slug: "edinburghairport" },
  BRS: { name: "Bristol Parking", slug: "bristolairport" },
  NCL: { name: "Newcastle Parking", slug: "newcastleairport" },
  LBA: { name: "Leeds Bradford Parking", slug: "leedsbradfordairport" },
};

const DEFAULT_BRAND = { name: "Airport Parking", slug: "birminghamairport" };

// State
let departCode = "";
let brand = DEFAULT_BRAND;
let inDateManuallyChanged = false;

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  initializeBranding();
  initializeDates();
  initializeForm();
});

// Branding setup
function initializeBranding() {
  const urlParams = new URLSearchParams(window.location.search);
  departCode = (urlParams.get("Location") || urlParams.get("location") || "").toUpperCase();
  brand = CHR_BRANDS[departCode] || DEFAULT_BRAND;

  // Set brand name
  document.getElementById("brandName").textContent = brand.name;
  document.getElementById("footerBrand").textContent = brand.name;
  document.getElementById("pageTitle").textContent = `${brand.name.replace(' Parking', '')} Airport Parking`;
  document.getElementById("pageSubtitle").textContent = `${brand.name.split(' ')[0]}'s smartest and quickest way to park`;
  document.title = brand.name;

  // Set logo
  const logoUrl = `https://s3.amazonaws.com/theme-media/img/brand/${brand.slug}-icon.png`;
  const logoEl = document.getElementById("brandLogo");
  logoEl.src = logoUrl;
  logoEl.alt = brand.name;
  logoEl.onerror = () => {
    logoEl.src = "https://s3.amazonaws.com/theme-media/img/brand/heathrowparking-icon.png";
  };
}

// Date calculation helpers
function datePlus(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function defaultInFromOut(outDateStr) {
  const d = new Date(outDateStr);
  d.setDate(d.getDate() + 8);
  return d.toISOString().split("T")[0];
}

function initializeDates() {
  const outDateInput = document.getElementById("outDate");
  const inDateInput = document.getElementById("inDate");

  // Pre-fill dates
  outDateInput.value = datePlus(1);
  inDateInput.value = datePlus(9);

  // Set min dates
  outDateInput.min = new Date().toISOString().split("T")[0];
  inDateInput.min = datePlus(1);

  // Track manual changes
  inDateInput.addEventListener("change", () => {
    inDateManuallyChanged = true;
  });

  // Recalculate inDate when outDate changes (unless manually changed)
  outDateInput.addEventListener("change", () => {
    if (!inDateManuallyChanged) {
      inDateInput.value = defaultInFromOut(outDateInput.value);
    }
    // Update inDate minimum
    inDateInput.min = outDateInput.value;
  });
}

function initializeForm() {
  const form = document.getElementById("parkingForm");
  form.addEventListener("submit", handleFormSubmit);
}

function handleFormSubmit(e) {
  e.preventDefault();

  const outDate = document.getElementById("outDate").value;
  const outTime = document.getElementById("outTime").value;
  const inDate = document.getElementById("inDate").value;
  const inTime = document.getElementById("inTime").value;

  if (!outDate || !inDate) {
    alert("Please complete all required fields");
    return;
  }

  // Validate dates
  if (new Date(inDate) < new Date(outDate)) {
    alert("Collection date must be on or after drop-off date");
    return;
  }

  // URL params
  const urlParams = new URLSearchParams(window.location.search);
  const agent = urlParams.get("agent") || "WY992";
  const adcode = urlParams.get("adcode") || "";
  const promotionCode = urlParams.get("promotionCode") || "";
  const flight = urlParams.get("flight") || "default";

  // Encode times
  const outTimeEncoded = outTime.replace(":", "%3A");
  const inTimeEncoded = inTime.replace(":", "%3A");

  // Domain resolution (CHR stays on www)
  const host = window.location.host;
  const isLocal = host.startsWith("127") || host.includes("github.io");
  const basedomain = isLocal ? "www.holidayextras.com" : host;

  // Build search URL
  const searchUrl = `https://${basedomain}/static/?selectProduct=cp&#/categories?agent=${agent}&ppts=&customer_ref=&lang=en&adults=2&depart=${departCode}&terminal=&arrive=&flight=${flight}&in=${inDate}&out=${outDate}&park_from=${outTimeEncoded}&park_to=${inTimeEncoded}&filter_meetandgreet=&filter_parkandride=&children=0&infants=0&redirectReferal=carpark&from_categories=true&adcode=${adcode}&promotionCode=${promotionCode}`;

  window.location.href = searchUrl;
}

console.log("CHR Birmingham style page loaded:", {
  brand: brand.name,
  departCode: departCode || "not set"
});
