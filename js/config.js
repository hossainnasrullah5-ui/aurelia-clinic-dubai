/* ==========================================================================
   EASY 30-SECOND BRAND CONFIGURATION (INTERNATIONAL / DYNAMIC DEMO EDITION)
   Supports instant rebranding across all 5 pages via URL:
   ?name=Clinic+Name&city=City&phone=971501234567&ig=handle&email=info@clinic.com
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

/* --- Dynamic Multi-Page Demo Engine (?name=&city=&phone=&ig=&email=) --- */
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
  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function formatPhoneDisplay(raw) {
    const digits = raw.replace(/\D/g, "");
    if (!digits) return "";
    if (/^9715\d{8}$/.test(digits)) {
      return `+971 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
    }
    if (/^971[234679]\d{7}$/.test(digits)) {
      return `+971 ${digits.slice(3, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
    }
    if (/^1\d{10}$/.test(digits)) {
      return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    }
    return `+${digits}`;
  }

  if (params.get("reset") === "1") {
    ["demo_clinic_name", "demo_clinic_city", "demo_clinic_phone", "demo_clinic_ig", "demo_clinic_email"]
      .forEach((k) => safeSet(k, ""));
  }

  const urlName = (params.get("name") || "").trim();
  const urlCity = (params.get("city") || "").trim();
  const urlPhone = (params.get("phone") || "").trim();
  const urlIg = (params.get("ig") || "").trim();
  const urlEmail = (params.get("email") || "").trim();

  const prevName = safeGet("demo_clinic_name");
  const prevCity = safeGet("demo_clinic_city");
  const hasNewClinic = Boolean((urlName && urlName !== prevName) || (urlCity && urlCity !== prevCity));

  if (hasNewClinic) {
    safeSet("demo_clinic_name", urlName);
    safeSet("demo_clinic_city", urlCity);
    safeSet("demo_clinic_phone", urlPhone);
    safeSet("demo_clinic_ig", urlIg);
    safeSet("demo_clinic_email", urlEmail);
  } else {
    if (urlName) safeSet("demo_clinic_name", urlName);
    if (urlCity) safeSet("demo_clinic_city", urlCity);
    if (urlPhone) safeSet("demo_clinic_phone", urlPhone);
    if (urlIg) safeSet("demo_clinic_ig", urlIg);
    if (urlEmail) safeSet("demo_clinic_email", urlEmail);
  }

  const clinicName = urlName || safeGet("demo_clinic_name");
  const clinicCity = urlCity || safeGet("demo_clinic_city");
  const clinicPhoneRaw = urlPhone || safeGet("demo_clinic_phone");
  const clinicIgRaw = urlIg || safeGet("demo_clinic_ig");
  const clinicEmailRaw = urlEmail || safeGet("demo_clinic_email");

  const active = Boolean(clinicName || clinicCity || clinicPhoneRaw || clinicIgRaw || clinicEmailRaw);

  let clinicEmail = C.email;
  if (clinicEmailRaw) {
    clinicEmail = clinicEmailRaw;
    C.email = clinicEmail;
  } else if (clinicName) {
    const slug = clinicName
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 22);
    clinicEmail = slug ? `concierge@${slug}.com` : "concierge@clinic-care.com";
    C.email = clinicEmail;
  }

  if (clinicName) {
    C.brandName = clinicName;
  }

  if (clinicCity) {
    C.locationShort = clinicCity;
    C.address = clinicCity;
    C.mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(clinicCity)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  }

  let formattedPhone = "";
  let phoneDigits = "";
  if (clinicPhoneRaw) {
    phoneDigits = clinicPhoneRaw.replace(/\D/g, "");
    formattedPhone = formatPhoneDisplay(clinicPhoneRaw);
    if (formattedPhone && phoneDigits) {
      C.phonePrimary = formattedPhone;
      C.phoneSecondary = formattedPhone;
      C.whatsappNumber = phoneDigits;
    }
  }

  if (clinicIgRaw) {
    const cleanHandle = clinicIgRaw.replace(/^@+/, "").trim();
    C.instagramUrl = /^https?:\/\//i.test(cleanHandle)
      ? cleanHandle
      : `https://instagram.com/${cleanHandle}`;
  }

  // Build idempotent regexes so repeated passes never duplicate clinicName or clinicCity
  let nameRegex = null;
  if (clinicName) {
    const nameParts = [
      "Aurelia Skin & Laser",
      "Grace Skin and Laser",
      "Sadie Aesthetics",
      "Aurelia"
    ];
    if (!/^(aurelia skin & laser|grace skin and laser|sadie aesthetics|aurelia)$/i.test(clinicName)) {
      nameParts.unshift(escapeRegex(clinicName));
    }
    nameRegex = new RegExp(nameParts.join("|"), "gi");
  }

  let cityRegex = null;
  if (clinicCity) {
    const cityParts = [
      "Villa 42,\\s*Al Wasl Road,\\s*Jumeirah 1,\\s*Dubai(?:,\\s*United Arab Emirates)?",
      "Al Wasl Road,\\s*Jumeirah 1,\\s*Dubai",
      "Villa 42,\\s*Al Wasl Road",
      "Jumeirah 1,\\s*Dubai",
      "Jumeirah,\\s*Dubai",
      "Al Wasl Road",
      "Jumeirah 1",
      "Jumeirah",
      "Dubai"
    ];
    if (!/^(villa 42|al wasl road|jumeirah 1?|dubai)$/i.test(clinicCity)) {
      cityParts.unshift(escapeRegex(clinicCity));
    }
    cityRegex = new RegExp(cityParts.join("|"), "gi");
  }

  function personalizeText(text) {
    if (!active || typeof text !== "string" || !text) return text;
    let updated = text;

    if (clinicName && nameRegex) {
      updated = updated
        .replace(nameRegex, clinicName)
        .replace(/concierge@aureliaclinic\.ae|aureliaclinic\.ae/gi, clinicEmail);
    } else if (clinicEmailRaw) {
      updated = updated.replace(/concierge@aureliaclinic\.ae/gi, clinicEmail);
    }

    if (formattedPhone) {
      updated = updated.replace(/\+971\s*4\s*555\s*0192|\+971\s*50\s*555\s*0192/g, formattedPhone);
    }

    if (clinicCity && cityRegex) {
      const isDubaiArea = /dubai/i.test(clinicCity);
      const DHA_TOKEN = "__DHA_KEEP__";

      if (isDubaiArea) {
        // Keep "Dubai Health Authority" intact instead of turning it into "Business Bay Dubai Health Authority"
        updated = updated.replace(/Dubai Health Authority/gi, DHA_TOKEN);
      } else {
        updated = updated.replace(/Dubai Health Authority\s*\(DHA\)/gi, "recognized medical authorities");
      }

      updated = updated
        .replace(/on\s+Al Wasl Road|at\s+Villa 42,\s*Al Wasl Road/gi, `in ${clinicCity}`)
        .replace(cityRegex, clinicCity);

      if (isDubaiArea) {
        updated = updated.replaceAll(DHA_TOKEN, "Dubai Health Authority");
      }
    }

    return updated;
  }

  if (active) {
    document.addEventListener("DOMContentLoaded", () => {
      if (phoneDigits) {
        document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
          if (/5550192/.test(a.getAttribute("href"))) {
            a.setAttribute("href", `tel:+${phoneDigits}`);
          }
        });
        document.querySelectorAll('a[href*="wa.me/971505550192"]').forEach((a) => {
          a.setAttribute("href", a.getAttribute("href").replace("971505550192", phoneDigits));
        });
      }
      if (clinicIgRaw) {
        document.querySelectorAll('a[href="https://instagram.com"]').forEach((a) => {
          a.setAttribute("href", C.instagramUrl);
        });
      }
    });
  }

  window.DEMO_PERSONALIZATION = {
    active,
    clinicName,
    clinicCity,
    clinicEmail,
    clinicPhone: formattedPhone,
    personalizeText
  };
})();
