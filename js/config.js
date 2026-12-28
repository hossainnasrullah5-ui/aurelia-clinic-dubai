/* ==========================================================================
   EASY 30-SECOND BRAND CONFIGURATION (INTERNATIONAL / DYNAMIC DEMO EDITION)
   Supports instant rebranding across all 5 pages via URL:
   ?name=Clinic+Name&city=City+Name
   ========================================================================== */
window.CLINIC_CONFIG = {
  brandName: "Aurelia Skin & Laser",
  brandTagline: "DHA LICENSED • AESTHETIC & LASER CLINIC",
  locationShort: "Jumeirah 1, Dubai",
  address: "Villa 42, Al Wasl Road, Jumeirah 1, Dubai, United Arab Emirates",
  phonePrimary: "+971 4 555 0192",
  phoneSecondary: "+971 50 555 0192",
  whatsappNumber: "971505550192", // Demo UAE format (digits only, no + or spaces)
  email: "concierge@aureliaclinic.ae",
  hours: "Daily: 10:00 AM – 9:00 PM",
  hoursShort: "Daily • 10:00 AM – 9:00 PM",
  currency: "AED",
  licenseBadge: "DHA Licensed Medical Center",
  googleRating: "4.9",
  reviewCount: "180+",
  facebookUrl: "https://facebook.com",
  instagramUrl: "https://instagram.com",
  youtubeUrl: "https://youtube.com",
  mapEmbedUrl: "https://maps.google.com/maps?q=Al+Wasl+Road,+Jumeirah+1,+Dubai,+UAE&t=&z=14&ie=UTF8&iwloc=&output=embed",
  developerCredit: "Nasrullah Visuals",
  bookingSheetUrl: "https://script.google.com/macros/s/AKfycbwiBalArbFQMfikjQkbBcrYfy7YqUC3MgIpJxA3DKnff_92KCCqFmU5dRy3DIqb3RcyvQ/exec"
};

/* --- Dynamic Multi-Page Demo Engine (?name=...&city=...) --- */
(function () {
  const C = window.CLINIC_CONFIG;
  const params = new URLSearchParams(window.location.search);

  function safeGet(key) {
    try { return sessionStorage.getItem(key) || ""; } catch (e) { return ""; }
  }
  function safeSet(key, val) {
    try {
      if (val) sessionStorage.setItem(key, val);
      else sessionStorage.removeItem(key);
    } catch (e) {}
  }

  if (params.get("reset") === "1") {
    safeSet("demo_clinic_name", "");
    safeSet("demo_clinic_city", "");
  }

  const urlName = (params.get("name") || "").trim();
  const urlCity = (params.get("city") || "").trim();

  if (urlName || urlCity) {
    safeSet("demo_clinic_name", urlName);
    safeSet("demo_clinic_city", urlCity);
  }

  const clinicName = urlName || safeGet("demo_clinic_name");
  const clinicCity = urlCity || safeGet("demo_clinic_city");
  const active = Boolean(clinicName || clinicCity);

  let clinicEmail = C.email;
  if (clinicName) {
    const slug = clinicName
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 22);
    clinicEmail = slug ? `concierge@${slug}.com` : "concierge@clinic-care.com";
    C.brandName = clinicName;
    C.email = clinicEmail;
  }

  if (clinicCity) {
    C.locationShort = clinicCity;
    C.address = clinicCity;
    C.mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(clinicCity)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  }

  function personalizeText(text) {
    if (!active || typeof text !== "string" || !text) return text;
    let updated = text;
    if (clinicName) {
      updated = updated
        .replace(/Aurelia Skin & Laser|Aurelia|Sadie Aesthetics|Grace Skin and Laser/gi, clinicName)
        .replace(/concierge@aureliaclinic\.ae|aureliaclinic\.ae/gi, clinicEmail);
    }
    if (clinicCity) {
      if (!/dubai/i.test(clinicCity)) {
        updated = updated.replace(/Dubai Health Authority\s*\(DHA\)/gi, "recognized medical authorities");
      }
      updated = updated
        .replace(/on\s+Al Wasl Road|at\s+Villa 42,\s*Al Wasl Road/gi, `in ${clinicCity}`)
        .replace(
          /Villa 42,\s*Al Wasl Road,\s*Jumeirah 1,\s*Dubai(?:,\s*United Arab Emirates)?|Al Wasl Road,\s*Jumeirah 1,\s*Dubai|Villa 42,\s*Al Wasl Road|Al Wasl Road|Jumeirah 1,\s*Dubai|Jumeirah,\s*Dubai|Jumeirah 1|Jumeirah|Dubai/gi,
          clinicCity
        );
    }
    return updated;
  }

  window.DEMO_PERSONALIZATION = {
    active,
    clinicName,
    clinicCity,
    clinicEmail,
    personalizeText
  };
})();
