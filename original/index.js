/* ===================== GLOBAL VARIABLES ===================== */
let currentInquiry = {};
const randomTitles = [
  "Your Dream Home Awaits",
  "Luxury Living at Akhand",
  "Book Your Perfect Home",
  "Live the Akhand Life"
];

function enforceMobileInputConstraints() {
  const mobileSelectors = [
    "#inqMobile",
    "#sliderMobile",
    "#altMobile",
    "#altMobileNo",
    "input[name='mobile']",
    "input[name='alt_mobile']",
    "input[name='alt_mobile_no']"
  ];

  const mobileInputs = document.querySelectorAll(mobileSelectors.join(","));
  mobileInputs.forEach((input) => {
    input.setAttribute("inputmode", "numeric");
    input.setAttribute("maxlength", "14");

    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, 14);
    });
  });
}

function downloadBrochureFile() {
  const brochurePath = "akhand_brochure.pdf";
  const downloadAnchor = document.getElementById("downloadAnchor");
  if (!downloadAnchor) {
    return;
  }

  downloadAnchor.href = brochurePath;
  downloadAnchor.setAttribute("download", "akhand_brochure.pdf");
  downloadAnchor.click();
}

function normalizeIndianMobile(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length <= 10) {
    return digits;
  }
  return digits.slice(-10);
}

function setInquiryScrollLock(isLocked) {
  document.body.style.overflow = isLocked ? "hidden" : "";
}

function submitInquiryFromForm() {
  const formData = {
    name: document.getElementById("inqName").value.trim(),
    email: document.getElementById("inqEmail").value.trim(),
    mobile: normalizeIndianMobile(document.getElementById("inqMobile").value),
    location: document.getElementById("inqLocation").value.trim(),
  };

  submitInquiryWithoutOtp(formData);
}

function bindInquirySubmitButton() {
  const sendBtn = document.getElementById("sendOtpBtn");
  if (!sendBtn || sendBtn.dataset.bound === "1") {
    return;
  }

  sendBtn.addEventListener("click", function (e) {
    e.preventDefault();
    submitInquiryFromForm();
  });
  sendBtn.dataset.bound = "1";
}

function bindInquiryModalScrollLock() {
  const inquiryModal = document.getElementById("inquiryModal");
  if (!inquiryModal || inquiryModal.dataset.scrollBound === "1") {
    return;
  }

  inquiryModal.addEventListener("shown.bs.modal", function () {
    setInquiryScrollLock(true);
  });

  inquiryModal.addEventListener("hidden.bs.modal", function () {
    setInquiryScrollLock(false);
  });

  inquiryModal.dataset.scrollBound = "1";
}

/* ===================== DOM READY ===================== */
document.addEventListener("DOMContentLoaded", function () {
  enforceMobileInputConstraints();
  bindInquirySubmitButton();
  bindInquiryModalScrollLock();

  /* ===================== AOS ===================== */
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1200,
      once: true,
      easing: "ease-out-cubic"
    });
  }
function updateHeroImages() {
  const isMobile = window.innerWidth <= 768;
  document.querySelectorAll(".hero-img").forEach(img => {
    img.src = isMobile ? img.dataset.mobile : img.dataset.desktop;
  });
}

window.addEventListener("DOMContentLoaded", updateHeroImages);
window.addEventListener("resize", updateHeroImages);

/* SLIDER */
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

if (slides.length > 1) {
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }, 5000);
}

  /* ===================== INQUIRY BUTTONS ===================== */
    ["getBrochureBtn", "downloadBrochureBtn2", "siteVisitBtn", "mobileInquiryBtn", "mobileDownloadBtn"].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener("click", e => {
                e.preventDefault();
                openInquiry({ trigger: id });
            });
        }
    });

});

/* ===================== OPEN INQUIRY MODAL ===================== */
function openInquiry(source = {}) {

  currentInquiry = { source: source.trigger || 'generic', mobile: null };

  document.getElementById('inqName').value = source.prefill?.name || '';
  document.getElementById('inqEmail').value = source.prefill?.email || '';
  document.getElementById('inqMobile').value = source.prefill?.mobile || '';
  document.getElementById('inqLocation').value = source.prefill?.location || '';

  document.getElementById('otpArea').style.display = 'none';
  document.getElementById('otpHelper').innerText = '';
  document.getElementById('inqOTP').value = '';
  document.getElementById('sendOtpBtn').innerText = 'Submit';

  // Open Bootstrap modal
  const modal = new bootstrap.Modal(
    document.getElementById('inquiryModal')
  );
  modal.show();
  setInquiryScrollLock(true);
}

/* ===================== SUBMIT WITHOUT OTP (TEMP) ===================== */
function submitInquiryWithoutOtp(data) {
  console.log("Inquiry Submitted:", data);
  alert("Inquiry submitted successfully!");
}
document.addEventListener("DOMContentLoaded", function () {

  const amenitiesScroller = document.querySelector(
    "#Amenities .config-slider"
  );

  const prevBtn = document.querySelector(
    "#Amenities .amenities-prev"
  );
  const nextBtn = document.querySelector(
    "#Amenities .amenities-next"
  );

  if (!amenitiesScroller || !prevBtn || !nextBtn) {
    console.warn("Amenities slider elements not found");
    return;
  }

  const scrollAmount = 320;

  prevBtn.addEventListener("click", function () {
    amenitiesScroller.scrollBy({
      left: -scrollAmount,
      behavior: "smooth"
    });
  });

  nextBtn.addEventListener("click", function () {
    amenitiesScroller.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  });

});
// function submitInquiryWithoutOtp(formData) {

//   fetch("akhand2/akhand2/api/save_enquiry.php", "akhand2/akhand2/api/save_enquiry.php" {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded"
//     },
//     body: new URLSearchParams({
//       name: formData.name,
//       email: formData.email,
//       mobile: formData.mobile,
//       location: formData.location,
//       source: "Website"
//     })
//   })
//   .then(res => res.json())
//   .then(data => {
//     if (data.status) {
//       alert("Thank you! We will contact you soon.");
//       const modal = bootstrap.Modal.getInstance(
//         document.getElementById("inquiryModal")
//       );
//       modal.hide();
//     } else {
//       alert(data.message);
//     }
//   })
//   .catch(err => {
//     console.error(err);
//     alert("Something went wrong");
//   });
// }

function submitInquiryWithoutOtp(formData) {

  fetch("akhand2/akhand2/api/save_enquiry.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      location: formData.location,
      source: "Website",
      project: "Akhand",
      comment: "Inquiry from website"
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status) {
      alert(data.message);

      const modal = bootstrap.Modal.getInstance(
        document.getElementById("inquiryModal")
      );
      modal.hide();
      downloadBrochureFile();

    } else {
      alert(data.message);
    }
  })
  .catch(err => {
    console.error(err);
    alert("Something went wrong. Please try again.");
  });
}
// ================= AUTO OPEN ENQUIRY AFTER 5 SECONDS =================
window.addEventListener("load", function () {
  setTimeout(function () {
    // Open via the same path so submit button/init logic is always applied
    openInquiry({ trigger: "autoOpen" });
  }, 1000); // 1 seconds
});

/* ================= DESKTOP ENQUIRY SLIDER TOGGLE ================= */
const openEnquirySliderBtn = document.getElementById("openEnquirySlider");
const closeEnquirySliderBtn = document.getElementById("closeEnquirySlider");
const enquirySlider = document.getElementById("enquirySlider");

if (openEnquirySliderBtn && enquirySlider) {
  openEnquirySliderBtn.addEventListener("click", function () {
    enquirySlider.classList.add("active");
  });
}

if (closeEnquirySliderBtn && enquirySlider) {
  closeEnquirySliderBtn.addEventListener("click", function () {
    enquirySlider.classList.remove("active");
  });
}




/* ================= SLIDER FORM SUBMIT ================= */
const sliderForm = document.getElementById("sliderEnquiryForm");

if (sliderForm) {

    sliderForm.addEventListener("submit", function (e) {

        e.preventDefault();
        const submitBtn = sliderForm.querySelector(".slider-submit-btn");

        const formData = {
            name: document.getElementById("sliderName").value.trim(),
            mobile: normalizeIndianMobile(document.getElementById("sliderMobile").value),
            email: document.getElementById("sliderEmail").value.trim(),
            location: document.getElementById("sliderLocation").value.trim()
        };

        if (!/^\d{10}$/.test(formData.mobile)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "SENDING...";
        }

        fetch("akhand2/akhand2/api/save_enquiry.php", {

            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },

            body: new URLSearchParams({
                name: formData.name,
                mobile: formData.mobile,
                email: formData.email,
                location: formData.location,
                source: "Website Slider",
                project: "Akhand",
                comment: "Inquiry from slider form"
            })

        })

            .then(async (res) => {
                const text = await res.text();
                try {
                    return JSON.parse(text);
                } catch (err) {
                    throw new Error("Invalid server response");
                }
            })
            .then(data => {

                if (data && data.status) {

                    enquirySlider.classList.remove("active");

                    sliderForm.reset();

                    alert(data.message || "Inquiry submitted successfully.");
                } else {
                    alert((data && data.message) || "Unable to submit inquiry. Please try again.");

                }

            })

            .catch(err => {
                console.error(err);
                alert("Something went wrong. Please try again.");
            })
            .finally(() => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "SEND";
                }
            });

    });

}

const costBtn1 = document.getElementById("costBtn1");

if (costBtn1) {

    costBtn1.addEventListener("click", function (e) {

        e.preventDefault();

        openInquiry({ trigger: "1bhk-cost" });

    });

}
const costBtn2 = document.getElementById("costBtn2");

if (costBtn2) {

    costBtn2.addEventListener("click", function (e) {

        e.preventDefault();

        openInquiry({ trigger: "2bhk-cost" });

    });

}
const costBtn3 = document.getElementById("costBtn3");

if (costBtn3) {

    costBtn3.addEventListener("click", function (e) {

        e.preventDefault();

        openInquiry({ trigger: "3bhk-cost" });

    });

}
const amenitiesBtn = document.getElementById("amenitiesBtn");

if (amenitiesBtn) {

    amenitiesBtn.addEventListener("click", function (e) {

        e.preventDefault();

        openInquiry({ trigger: "amenities" });

    });

}

const modal = document.getElementById('inquiryModal');

modal.addEventListener('hidden.bs.modal', function () {
  document.body.classList.remove('modal-open');
  document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
});
