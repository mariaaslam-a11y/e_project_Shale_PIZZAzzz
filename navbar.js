



//carousel area
let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-item");
const totalSlides = slides.length;
const carouselInner = document.getElementById("carouselInner");

function updateCarousel() {
    carouselInner.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

setInterval(nextSlide, 3000);

// 📌 NAVBAR LOCATION UPDATER
function updateNavbarLocation(locationText) {
    const locationSpan = document.getElementById("currentLocationDisplay");
    if (locationSpan) {
        locationSpan.textContent = locationText;
    }
}

// 📌 SIDE PANEL TOGGLE LOGIC
function toggleSidePanel() {
    const panel = document.getElementById("sidePanel");
    const overlay = document.getElementById("sidePanelOverlay");
    
    if (panel && overlay) {
        panel.classList.toggle('open');
        // Overlay ko 'open' class ke hisaab se show/hide karo
        overlay.style.display = panel.classList.contains('open') ? 'block' : 'none';
        
        const carousel = document.getElementById("carouselSection");
        const bucket = document.getElementById("bucketSection");
        
        // Side panel open hone par main content hide karo
        if (panel.classList.contains('open')) {
            if (carousel) carousel.style.display = "none";
            if (bucket) bucket.style.display = "none";
        } else {
            // Side panel close hone par, agar location select ho chuki hai, toh main content dikhao
            if (sessionStorage.getItem('locationSelected')) {
                if (carousel) carousel.style.display = "block";
                if (bucket) bucket.style.display = "block";
            }
        }
    }
}

// ===== CORE LOGIC: SHOW/HIDE MAIN CONTENT =====
function showMainPage() {
    const navbar = document.getElementById("mainNavbar");
    if (navbar) navbar.style.display = "flex"; 

    const carousel = document.getElementById("carouselSection");
    if (carousel) carousel.style.display = "block";

    const bucket = document.getElementById("bucketSection");
    if (bucket) bucket.style.display = "block";
}

// ===== VALIDATION & MODAL CLOSE (handleSelect) =====
function handleSelect(type) {
    let loc, phone;
    let locationElement;

    if (type === 'delivery') {
        locationElement = document.getElementById("deliveryLocation");
        phone = document.getElementById("deliveryPhone").value.trim();
        loc = locationElement.value.trim();
        if (!loc) return alert("⚠️ Please select your location.");
    } else { // pickup
        locationElement = document.getElementById("pickupBranch");
        phone = document.getElementById("pickupPhone").value.trim();
        loc = locationElement.value.trim();
        if (!loc) return alert("⚠️ Please select your branch.");
    }

    if (!phone) return alert("⚠️ Please enter your phone number.");
    // Simple 11-digit phone number validation (e.g., 03331234567)
    if (!/^\d{11}$/.test(phone)) return alert("⚠️ Enter valid 11-digit number (e.g., 03xxxxxxxxx).");

    alert(`✅ ${type === 'delivery' ? 'Delivery' : 'Pick-up'} selected for ${loc}`);
    
    // SAVE SELECTION TO SESSION STORAGE
    sessionStorage.setItem('locationSelected', 'true');
    sessionStorage.setItem('selectedLocationValue', loc);

    updateNavbarLocation(loc);

    document.getElementById("orderModal").style.display = "none"; // MODAL BAND HUA
    showMainPage(); // MAIN CONTENT DIKHA
}

// ===== TOGGLE DELIVERY/PICKUP FORMS =====
document.getElementById("deliveryBtn")?.addEventListener("click", () => {
    document.getElementById("deliveryBtn").classList.add("active");
    document.getElementById("pickupBtn").classList.remove("active");
    document.getElementById("deliveryForm").classList.remove("hidden");
    document.getElementById("pickupForm").classList.add("hidden");
});

document.getElementById("pickupBtn")?.addEventListener("click", () => {
    document.getElementById("pickupBtn").classList.add("active");
    document.getElementById("deliveryBtn").classList.remove("active");
    document.getElementById("pickupForm").classList.remove("hidden");
    document.getElementById("deliveryForm").classList.add("hidden");
});

// ===== SHOW BRANCH ADDRESS (for Pickup form) =====
const pickupBranch = document.getElementById("pickupBranch");
const branchAddress = document.getElementById("branchAddress");

if (pickupBranch && branchAddress) {
    pickupBranch.addEventListener("change", () => {
        const addr = {
            "FB Area": "Shop #7, Block 14, Dastagir Al Islamia Society, FB Area",
            "Gulshan": "Plot #5, Block 10, Gulshan-e-Iqbal",
            "Nazimabad": "Shop #12, Block 3, Nazimabad No.3 Karachi"
        }[pickupBranch.value];
        if (addr) {
            branchAddress.textContent = `📍 ${addr}`;
            branchAddress.classList.remove("hidden");
        } else {
            branchAddress.classList.add("hidden");
        }
    });
}

// ===== MAIN INITIALIZATION LOGIC (Modal Show/Hide) =====
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("orderModal");
    const locationSelected = sessionStorage.getItem('locationSelected');
    const savedLocation = sessionStorage.getItem('selectedLocationValue');

    if (locationSelected) {
        // Agar location save hai, toh modal ko chupa do aur main page dikhao
        modal.style.display = "none";
        showMainPage();
        
        if (savedLocation) {
             updateNavbarLocation(savedLocation);
        }
    } else {
        // Agar location save nahi hai, toh modal ko dikhao
        modal.style.display = "flex"; 
    }
    
    // Select Button Event Listeners
    document.getElementById("deliverySelect")?.addEventListener("click", () => handleSelect('delivery'));
    document.getElementById("pickupSelect")?.addEventListener("click", () => handleSelect('pickup'));

    // Side Panel Location Button Logic (for changing location)
    document.getElementById("sidePanelLocationBtn")?.addEventListener("click", (e) => {
        e.preventDefault();
        toggleSidePanel(); 
        document.getElementById("orderModal").style.display = "flex";
        
        const carousel = document.getElementById("carouselSection");
        if (carousel) carousel.style.display = "none";
    
        const bucket = document.getElementById("bucketSection");
        if (bucket) bucket.style.display = "none";
    });

    // Reopen Modal from "Change Branch" button in Navbar
    document.getElementById("changeBranchBtn")?.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("orderModal").style.display = "flex";
        
        const carousel = document.getElementById("carouselSection");
        if (carousel) carousel.style.display = "none";

        const bucket = document.getElementById("bucketSection");
        if (bucket) bucket.style.display = "none";
    });
});









