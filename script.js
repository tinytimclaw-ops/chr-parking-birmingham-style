// CHR Birmingham Parking Style Script - Multi-Product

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
let currentProduct = "parking"; // parking, hotels, hotel-parking, lounges, transfers

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  initializeBranding();
  initializeTabs();
  renderForm();
  initializeForm();
});

// Branding setup
function initializeBranding() {
  const urlParams = new URLSearchParams(window.location.search);
  departCode = (urlParams.get("Location") || urlParams.get("location") || "").toUpperCase();
  brand = CHR_BRANDS[departCode] || DEFAULT_BRAND;

  document.getElementById("brandName").textContent = brand.name;
  document.getElementById("footerBrand").textContent = brand.name;
  updatePageTitle();
  document.title = brand.name;

  const logoUrl = `https://s3.amazonaws.com/theme-media/img/brand/${brand.slug}-icon.png`;
  const logoEl = document.getElementById("brandLogo");
  logoEl.src = logoUrl;
  logoEl.alt = brand.name;
  logoEl.onerror = () => {
    logoEl.src = "https://s3.amazonaws.com/theme-media/img/brand/heathrowparking-icon.png";
  };
}

function updatePageTitle() {
  const titles = {
    parking: `${brand.name.replace(' Parking', '')} Airport Parking`,
    hotels: `${brand.name.replace(' Parking', '')} Airport Hotels`,
    'hotel-parking': `${brand.name.replace(' Parking', '')} Hotel & Parking`,
    lounges: `${brand.name.replace(' Parking', '')} Airport Lounges`,
    transfers: `${brand.name.replace(' Parking', '')} Airport Transfers`
  };

  const subtitles = {
    parking: `${brand.name.split(' ')[0]}'s smartest and quickest way to park`,
    hotels: `${brand.name.split(' ')[0]}'s best hotel deals near the airport`,
    'hotel-parking': `${brand.name.split(' ')[0]}'s combined hotel and parking packages`,
    lounges: `${brand.name.split(' ')[0]}'s exclusive airport lounge access`,
    transfers: `${brand.name.split(' ')[0]}'s reliable airport transfer service`
  };

  document.getElementById("pageTitle").textContent = titles[currentProduct] || titles.parking;
  document.getElementById("pageSubtitle").textContent = subtitles[currentProduct] || subtitles.parking;
}

// Tab initialization
function initializeTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const products = ["parking", "hotels", "hotel-parking", "lounges", "transfers"];
      currentProduct = products[index];

      updatePageTitle();
      renderForm();
    });
  });
}

// Date calculation helpers
function datePlus(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function dateStrPlus(dateStr, days) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

// Render form based on current product
function renderForm() {
  const formContainer = document.querySelector(".search-form");

  if (currentProduct === "parking") {
    formContainer.innerHTML = `
      <div class="form-row">
        <div class="form-group">
          <label for="outDate" class="form-label">Parking from (drop-off)</label>
          <input type="date" id="outDate" class="form-control" required>
        </div>
        <div class="form-group form-group-small">
          <label for="outTime" class="form-label">Drop-off time</label>
          <select id="outTime" class="form-control">
            ${generateTimeOptions("12:00")}
          </select>
        </div>
        <div class="form-group">
          <label for="inDate" class="form-label">Parking until (pick-up)</label>
          <input type="date" id="inDate" class="form-control" required>
        </div>
        <div class="form-group form-group-small">
          <label for="inTime" class="form-label">Pick-up time</label>
          <select id="inTime" class="form-control">
            ${generateTimeOptions("12:00")}
          </select>
        </div>
        <div class="form-group form-group-submit">
          <button type="submit" class="btn-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="white" stroke-width="2"/>
              <path d="M21 21l-4.35-4.35" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Search
          </button>
        </div>
      </div>
    `;

    document.getElementById("outDate").value = datePlus(1);
    document.getElementById("inDate").value = datePlus(9);
    document.getElementById("outDate").min = datePlus(0);
    document.getElementById("inDate").min = datePlus(1);

  } else if (currentProduct === "hotels") {
    formContainer.innerHTML = `
      <div class="form-row">
        <div class="form-group">
          <label for="stayDate" class="form-label">Check-in date</label>
          <input type="date" id="stayDate" class="form-control" required>
        </div>
        <div class="form-group">
          <label for="roomType" class="form-label">Room type</label>
          <select id="roomType" class="form-control">
            <option value="D20">Double - 2 adults</option>
            <option value="T20">Twin - 2 adults</option>
            <option value="S10">Single - 1 adult</option>
            <option value="T21">Triple - 2 adults 1 child</option>
            <option value="F22">Family - 2 adults 2 children</option>
          </select>
        </div>
        <div class="form-group form-group-submit">
          <button type="submit" class="btn-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="white" stroke-width="2"/>
              <path d="M21 21l-4.35-4.35" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Search
          </button>
        </div>
      </div>
    `;

    document.getElementById("stayDate").value = datePlus(1);
    document.getElementById("stayDate").min = datePlus(0);

  } else if (currentProduct === "hotel-parking") {
    formContainer.innerHTML = `
      <div class="form-row">
        <div class="form-group">
          <label for="stayDate" class="form-label">Hotel check-in</label>
          <input type="date" id="stayDate" class="form-control" required>
        </div>
        <div class="form-group">
          <label for="inDate" class="form-label">Flight return</label>
          <input type="date" id="inDate" class="form-control" required>
        </div>
        <div class="form-group">
          <label for="roomType" class="form-label">Room type</label>
          <select id="roomType" class="form-control">
            <option value="D20">Double - 2 adults</option>
            <option value="T20">Twin - 2 adults</option>
            <option value="S10">Single - 1 adult</option>
            <option value="T21">Triple - 2 adults 1 child</option>
            <option value="F22">Family - 2 adults 2 children</option>
          </select>
        </div>
        <div class="form-group form-group-submit">
          <button type="submit" class="btn-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="white" stroke-width="2"/>
              <path d="M21 21l-4.35-4.35" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Search
          </button>
        </div>
      </div>
    `;

    document.getElementById("stayDate").value = datePlus(1);
    document.getElementById("inDate").value = datePlus(9);
    document.getElementById("stayDate").min = datePlus(0);

  } else if (currentProduct === "lounges") {
    formContainer.innerHTML = `
      <div class="form-row">
        <div class="form-group">
          <label for="outDate" class="form-label">Departure date</label>
          <input type="date" id="outDate" class="form-control" required>
        </div>
        <div class="form-group form-group-small">
          <label for="outTime" class="form-label">Arrival time</label>
          <select id="outTime" class="form-control">
            ${generateTimeOptions("09:00")}
          </select>
        </div>
        <div class="form-group form-group-small">
          <label for="adults" class="form-label">Adults (12+)</label>
          <select id="adults" class="form-control">
            <option value="1">1</option>
            <option value="2" selected>2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>
        <div class="form-group form-group-small">
          <label for="children" class="form-label">Children (2-11)</label>
          <select id="children" class="form-control">
            <option value="0" selected>0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>
        <div class="form-group form-group-submit">
          <button type="submit" class="btn-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="white" stroke-width="2"/>
              <path d="M21 21l-4.35-4.35" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Search
          </button>
        </div>
      </div>
    `;

    document.getElementById("outDate").value = datePlus(1);
    document.getElementById("outDate").min = datePlus(0);

  } else if (currentProduct === "transfers") {
    formContainer.innerHTML = `
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Transfer service coming soon</label>
          <p style="color: #666; font-size: 14px; margin: 0;">Airport transfer bookings will be available shortly.</p>
        </div>
      </div>
    `;
  }
}

function generateTimeOptions(selectedTime) {
  const times = [];
  for (let h = 0; h < 24; h++) {
    const time = `${String(h).padStart(2, '0')}:00`;
    const selected = time === selectedTime ? ' selected' : '';
    times.push(`<option value="${time}"${selected}>${time}</option>`);
  }
  return times.join('');
}

function initializeForm() {
  const form = document.getElementById("parkingForm");
  form.addEventListener("submit", handleFormSubmit);
}

function handleFormSubmit(e) {
  e.preventDefault();

  const urlParams = new URLSearchParams(window.location.search);
  const agent = urlParams.get("agent") || "WY992";
  const adcode = urlParams.get("adcode") || "";
  const promotionCode = urlParams.get("promotionCode") || "";
  const flight = urlParams.get("flight") || "default";

  const host = window.location.host;
  const isLocal = host.startsWith("127") || host.includes("github.io");
  const basedomain = isLocal ? "www.holidayextras.com" : host;

  let searchUrl = "";

  if (currentProduct === "parking") {
    const outDate = document.getElementById("outDate").value;
    const outTime = document.getElementById("outTime").value;
    const inDate = document.getElementById("inDate").value;
    const inTime = document.getElementById("inTime").value;

    if (!outDate || !inDate) {
      alert("Please complete all required fields");
      return;
    }

    const outTimeEncoded = outTime.replace(":", "%3A");
    const inTimeEncoded = inTime.replace(":", "%3A");

    searchUrl = `https://${basedomain}/static/?selectProduct=cp&#/categories?agent=${agent}&ppts=&customer_ref=&lang=en&adults=2&depart=${departCode}&terminal=&arrive=&flight=${flight}&in=${inDate}&out=${outDate}&park_from=${outTimeEncoded}&park_to=${inTimeEncoded}&filter_meetandgreet=&filter_parkandride=&children=0&infants=0&redirectReferal=carpark&from_categories=true&adcode=${adcode}&promotionCode=${promotionCode}`;

  } else if (currentProduct === "hotels") {
    const stayDate = document.getElementById("stayDate").value;
    const roomType = document.getElementById("roomType").value;

    if (!stayDate) {
      alert("Please complete all required fields");
      return;
    }

    const outDate = dateStrPlus(stayDate, 1);

    searchUrl = `https://${basedomain}/static/?selectProduct=ho&#/hotel?agent=${agent}&ppts=&customer_ref=&lang=en&depart=${departCode}&terminal=&arrive=&flight=${flight}&out=${outDate}&stay=${stayDate}&room_1=${roomType}&room_2=&adcode=${adcode}&promotionCode=${promotionCode}`;

  } else if (currentProduct === "hotel-parking") {
    const stayDate = document.getElementById("stayDate").value;
    const inDate = document.getElementById("inDate").value;
    const roomType = document.getElementById("roomType").value;

    if (!stayDate || !inDate) {
      alert("Please complete all required fields");
      return;
    }

    const outDate = dateStrPlus(stayDate, 1);

    searchUrl = `https://${basedomain}/static/?selectProduct=hcp&#/hotel_with_parking?agent=${agent}&ppts=0&customer_ref=&lang=en&depart=${departCode}&terminal=&arrive=&flight=${flight}&in=${inDate}&out=${outDate}&stay=${stayDate}&room_1=${roomType}&room_2=&adcode=${adcode}&promotionCode=${promotionCode}`;

  } else if (currentProduct === "lounges") {
    const outDate = document.getElementById("outDate").value;
    const outTime = document.getElementById("outTime").value;
    const adults = document.getElementById("adults").value;
    const children = document.getElementById("children").value;

    if (!outDate) {
      alert("Please complete all required fields");
      return;
    }

    const outTimeEncoded = outTime.replace(":", "%3A");

    searchUrl = `https://${basedomain}/static/?selectProduct=lo&#/lounge?agent=${agent}&ppts=&customer_ref=&lang=en&adults=${adults}&children=${children}&infants=0&depart=${departCode}&terminal=&arrive=&flight=${flight}&from=${outDate}%20${outTimeEncoded}&adcode=${adcode}&promotionCode=${promotionCode}`;
  }

  if (searchUrl) {
    window.location.href = searchUrl;
  }
}

console.log("CHR Birmingham style page loaded:", {
  brand: brand.name,
  departCode: departCode || "not set",
  currentProduct: currentProduct
});
