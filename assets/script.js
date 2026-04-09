// Navbar State
class NavbarState {
  constructor() {
    this.scrolled = false;
    this.menuOpen = false;
    this.activeSection = "home";
    this.user = JSON.parse(localStorage.getItem("user")) || null;
    this.navLinks = [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#about" },
      { label: "Inventory", href: "#inventory" },
      { label: "Partners", href: "#partners" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ];
  }
}

const navbarState = new NavbarState();

// Partners Data
const partners = [
  {
    id: 1,
    name: "Marcus Ellison",
    category: "Private Investor",
    initial: "ME",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
    netWorth: "$4.2M",
    yearsOfPartnership: 12,
    testimonial:
      "Pacific Crown Motors has delivered consistent quarterly returns since day one. The transparency and professionalism of their team is unmatched in this space.",
    title: "Private Investor & Portfolio Manager",
  },
  {
    id: 2,
    name: "Sandra Whitfield",
    category: "Partner",
    initial: "SW",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    netWorth: "$2.9M",
    yearsOfPartnership: 10,
    testimonial:
      "Joining Pacific Crown Motors as a partner was the best business decision I made. The returns are reliable and the team always keeps you informed.",
    title: "Strategic Partner & Business Consultant",
  },
  {
    id: 3,
    name: "Raymond Okafor",
    category: "Private Investor",
    initial: "RO",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    netWorth: "$6.1M",
    yearsOfPartnership: 8,
    testimonial:
      "I have invested with many firms over the years. Pacific Crown Motors stands out for their integrity, clear communication, and consistent performance.",
    title: "Private Investor & Real Estate Developer",
  },
  {
    id: 4,
    name: "Christine Nakamura",
    category: "Partner",
    initial: "CN",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    netWorth: "$1.8M",
    yearsOfPartnership: 9,
    testimonial:
      "Pacific Crown Motors gave me access to a high-yield investment vehicle I never knew existed. The quarterly disbursements have been spot on every time.",
    title: "Partner & Financial Strategist",
  },
  {
    id: 5,
    name: "Hayden Ferguson",
    category: "Private Investor",
    initial: "HF",
    image:
      "https://storage.readdy-site.link/project_files/3e698f02-9883-47b4-93e0-18ccec99b6dc/8c1a2486-5837-4810-8dd0-fbdb6ea2e2a5_Hayden.jpg?v=1b0051739fe4ef1940eb03fa7e36bd48",
    netWorth: "$878K",
    yearsOfPartnership: 7,
    testimonial:
      "Joining Pacific Crowns was one of the best financial decisions I have ever made. The quarterly returns have been consistent, and the team is always transparent and responsive. I have recommended this to several of my colleagues.",
    title: "Private Investor & Strategic Partner",
  },
  {
    id: 6,
    name: "Derek Fontaine",
    category: "Partner",
    initial: "DF",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    netWorth: "$3.4M",
    yearsOfPartnership: 11,
    testimonial:
      "The Pacific Crown Motors partnership program is structured, professional, and genuinely profitable. I have referred three colleagues who are all equally satisfied.",
    title: "Partner & Investment Advisor",
  },
  {
    id: 7,
    name: "Tanya Brewster",
    category: "Private Investor",
    initial: "TB",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face",
    netWorth: "$1.5M",
    yearsOfPartnership: 5,
    testimonial:
      "I was skeptical at first, but Pacific Crown Motors proved themselves with every quarterly payment. My investment has grown steadily and I plan to increase my stake.",
    title: "Private Investor & Entrepreneur",
  },
  {
    id: 8,
    name: "George Harrington",
    category: "Partner",
    initial: "GH",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop&crop=face",
    netWorth: "$5.7M",
    yearsOfPartnership: 7,
    testimonial:
      "Pacific Crown Motors runs a tight, professional operation. As a long-term partner, I appreciate the quarterly reports and the direct access to the team whenever I need it.",
    title: "Senior Partner & Wealth Manager",
  },
  {
    id: 9,
    name: "Priya Mehta",
    category: "Private Investor",
    initial: "PM",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
    netWorth: "$920K",
    yearsOfPartnership: 6,
    testimonial:
      "As a private investor, I value transparency above all else. Pacific Crown Motors delivers detailed quarterly reports and never misses a payment. Highly recommended.",
    title: "Private Investor & Tech Executive",
  },
  {
    id: 10,
    name: "Victor Castellano",
    category: "Partner",
    initial: "VC",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    netWorth: "$7.3M",
    yearsOfPartnership: 8,
    testimonial:
      "I have been a Pacific Crown Motors partner for eight years. The returns are consistent, the team is responsive, and the business model is solid. I have no plans to leave.",
    title: "Partner & Import/Export Specialist",
  },
  {
    id: 11,
    name: "Natalie Osei",
    category: "Private Investor",
    initial: "NO",
    image:
      "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=400&h=400&fit=crop&crop=face",
    netWorth: "$1.1M",
    yearsOfPartnership: 9,
    testimonial:
      "Pacific Crown Motors gave me a reliable passive income stream. The onboarding was smooth, the agent was helpful, and the returns have never been late.",
    title: "Private Investor & Marketing Director",
  },
  {
    id: 12,
    name: "James Thornton",
    category: "Partner",
    initial: "JT",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
    netWorth: "$9.8M",
    yearsOfPartnership: 10,
    testimonial:
      "Pacific Crown Motors is the most professionally run investment partnership I have been part of. The team is knowledgeable, the returns are real, and the process is seamless.",
    title: "Senior Partner & Corporate Attorney",
  },
  {
    id: 13,
    name: "Angela Reeves",
    category: "Private Investor",
    initial: "AR",
    image:
      "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=400&fit=crop&crop=face",
    netWorth: "$2.3M",
    yearsOfPartnership: 13,
    testimonial:
      "Thirteen years with Pacific Crown Motors and I have never had a reason to look elsewhere. The quarterly returns are consistent and the team treats every partner with respect.",
    title: "Private Investor & Healthcare Executive",
  },
  {
    id: 14,
    name: "Thomas Beaumont",
    category: "Partner",
    initial: "TB2",
    image:
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop&crop=face",
    netWorth: "$12.4M",
    yearsOfPartnership: 4,
    testimonial:
      "Even as a newer partner, I have been impressed by the level of professionalism and the speed of returns. Pacific Crown Motors is the real deal.",
    title: "Partner & Venture Capitalist",
  },
];

// Inventory Data
const inventoryItems = [
  {
    id: 1,
    name: "2024 BMW 7 Series",
    category: "Luxury Sedan",
    price: "$89,900",
    mileage: "12,400 mi",
    year: 2024,
    fuel: "Hybrid",
    transmission: "Automatic",
    color: "Alpine White",
    image:
      "https://readdy.ai/api/search-image?query=2024%20BMW%207%20Series%20luxury%20sedan%20white%20clean%20studio%20background%20professional%20automotive%20photography%20elegant%20side%20profile%20view%20high%20resolution&width=600&height=400&seq=inv1&orientation=landscape",
    badge: "New Arrival",
    badgeColor: "bg-emerald-500",
  },
  {
    id: 2,
    name: "2023 Mercedes GLE 450",
    category: "Premium SUV",
    price: "$74,500",
    mileage: "18,200 mi",
    year: 2023,
    fuel: "Gasoline",
    transmission: "Automatic",
    color: "Obsidian Black",
    image:
      "https://readdy.ai/api/search-image?query=2023%20Mercedes%20GLE%20450%20black%20SUV%20clean%20white%20studio%20background%20professional%20automotive%20photography%20side%20profile%20luxury&width=600&height=400&seq=inv2&orientation=landscape",
    badge: "Certified",
    badgeColor: "bg-amber-500",
  },
  {
    id: 3,
    name: "2024 Porsche Cayenne",
    category: "Sports SUV",
    price: "$96,200",
    mileage: "5,800 mi",
    year: 2024,
    fuel: "Gasoline",
    transmission: "Automatic",
    color: "Carrara White",
    image:
      "https://readdy.ai/api/search-image?query=2024%20Porsche%20Cayenne%20white%20sports%20SUV%20clean%20light%20gray%20studio%20background%20professional%20automotive%20photography%20elegant%20side%20view&width=600&height=400&seq=inv3&orientation=landscape",
    badge: "Hot Deal",
    badgeColor: "bg-rose-500",
  },
  {
    id: 4,
    name: "2023 Audi A8 L",
    category: "Executive Sedan",
    price: "$88,000",
    mileage: "22,100 mi",
    year: 2023,
    fuel: "Gasoline",
    transmission: "Automatic",
    color: "Daytona Gray",
    image:
      "https://readdy.ai/api/search-image?query=2023%20Audi%20A8%20L%20gray%20executive%20sedan%20clean%20white%20studio%20background%20professional%20automotive%20photography%20side%20profile%20premium&width=600&height=400&seq=inv4&orientation=landscape",
    badge: "Certified",
    badgeColor: "bg-amber-500",
  },
  {
    id: 5,
    name: "2024 Tesla Model S",
    category: "Electric Sedan",
    price: "$79,990",
    mileage: "3,200 mi",
    year: 2024,
    fuel: "Electric",
    transmission: "Automatic",
    color: "Midnight Silver",
    image:
      "https://readdy.ai/api/search-image?query=2024%20Tesla%20Model%20S%20silver%20electric%20sedan%20clean%20white%20studio%20background%20professional%20automotive%20photography%20side%20profile%20modern&width=600&height=400&seq=inv5&orientation=landscape",
    badge: "New Arrival",
    badgeColor: "bg-emerald-500",
  },
  {
    id: 6,
    name: "2023 Range Rover Sport",
    category: "Luxury SUV",
    price: "$82,400",
    mileage: "14,700 mi",
    year: 2023,
    fuel: "Hybrid",
    transmission: "Automatic",
    color: "Santorini Black",
    image:
      "https://readdy.ai/api/search-image?query=2023%20Range%20Rover%20Sport%20black%20luxury%20SUV%20clean%20white%20studio%20background%20professional%20automotive%20photography%20side%20profile%20elegant&width=600&height=400&seq=inv6&orientation=landscape",
    badge: "Featured",
    badgeColor: "bg-violet-500",
  },
];

const inventoryFilters = ["All", "Sedan", "SUV", "Electric", "Hybrid"];

let inventoryState = {
  activeFilter: "All",
};

// Testimonials Data
const testimonials = [
  {
    id: 1,
    name: "Marcus Thompson",
    role: "Business Executive",
    location: "Los Angeles, CA",
    rating: 5,
    text: "Pacific Crowns made my car buying experience absolutely seamless. The team was professional, knowledgeable, and never pushy. I drove away in my dream BMW 7 Series feeling completely confident in my purchase. Truly a world-class dealership.",
    image:
      "https://readdy.ai/api/search-image?query=professional%20male%20business%20executive%20headshot%20portrait%20confident%20smile%20neutral%20gray%20background%20studio%20lighting%2040s%20well%20dressed&width=200&height=200&seq=t1&orientation=squarish",
    vehicle: "2024 BMW 7 Series",
  },
  {
    id: 2,
    name: "Sophia Reyes",
    role: "Interior Designer",
    location: "San Francisco, CA",
    rating: 5,
    text: "I was nervous about buying a luxury vehicle for the first time, but the Pacific Crowns team walked me through every detail. The transparency in pricing and the quality of their certified pre-owned vehicles is unmatched. My Porsche Cayenne is perfect!",
    image:
      "https://readdy.ai/api/search-image?query=professional%20female%20designer%20headshot%20portrait%20confident%20warm%20smile%20neutral%20background%20studio%20lighting%2030s%20stylish%20elegant&width=200&height=200&seq=t2&orientation=squarish",
    vehicle: "2023 Porsche Cayenne",
  },
  {
    id: 3,
    name: "David Chen",
    role: "Tech Entrepreneur",
    location: "Seattle, WA",
    rating: 5,
    text: "As someone who values efficiency and quality, Pacific Crowns exceeded every expectation. The entire process from test drive to financing was handled with incredible professionalism. My Tesla Model S is everything I hoped for and more.",
    image:
      "https://readdy.ai/api/search-image?query=professional%20asian%20male%20entrepreneur%20headshot%20portrait%20confident%20smile%20clean%20background%20studio%20lighting%2035s%20modern%20business%20casual&width=200&height=200&seq=t3&orientation=squarish",
    vehicle: "2024 Tesla Model S",
  },
];

let testimonialsState = {
  current: 0,
};

// DOM Elements
const navbar = document.getElementById("navbar");
const hamburgerBtn = document.getElementById("hamburger-btn");
const mobileMenu = document.getElementById("mobile-menu");
const desktopNav = document.getElementById("desktop-nav");
const mobileNav = document.getElementById("mobile-nav");
const logoBtn = document.getElementById("logo-btn");
const authDesktop = document.getElementById("auth-desktop");
const mobileAuth = document.getElementById("mobile-auth");
const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("signup-btn");
const mobileLoginBtn = document.getElementById("mobile-login-btn");
const mobileSignupBtn = document.getElementById("mobile-signup-btn");

// Modal State - DEFINE BEFORE BUTTON LISTENERS
const modalState = {
  showLogin: false,
  showSignup: false,
};

// Auth modal elements - DEFINE BEFORE BUTTON LISTENERS
const loginModal = document.getElementById("login-modal");
const signupModal = document.getElementById("signup-modal");
const successModal = document.getElementById("signup-success-modal");

const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const signupName = document.getElementById("signup-name");
const signupEmail = document.getElementById("signup-email");
const signupPassword = document.getElementById("signup-password");
const signupConfirm = document.getElementById("signup-confirm");

const loginSubmitBtn = document.getElementById("login-submit-btn");
const signupSubmitBtn = document.getElementById("signup-submit-btn");

const loginError = document.getElementById("login-error");
const signupError = document.getElementById("signup-error");

const loginTogglePw = document.getElementById("login-toggle-pw");
const signupTogglePw = document.getElementById("signup-toggle-pw");

const loginToSignupBtn = document.getElementById("login-to-signup-btn");
const signupToLoginBtn = document.getElementById("signup-to-login-btn");

const loginCloseBtn = document.getElementById("login-close-btn");
const signupCloseBtn = document.getElementById("signup-close-btn");
const loginBackdrop = document.getElementById("login-backdrop");
const signupBackdrop = document.getElementById("signup-backdrop");

// Modal functions - DEFINE BEFORE BUTTON LISTENERS
function showLoginModal() {
  modalState.showLogin = true;
  loginModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  loginEmail.value = "";
  loginPassword.value = "";
  loginError.classList.add("hidden");
  loginTogglePw.innerHTML = '<i class="ri-eye-line"></i>';
  loginPassword.type = "password";
}

function showSignupModal() {
  modalState.showSignup = true;
  signupModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  signupName.value = "";
  signupEmail.value = "";
  signupPassword.value = "";
  signupConfirm.value = "";
  signupError.classList.add("hidden");
  signupTogglePw.innerHTML = '<i class="ri-eye-line"></i>';
  signupPassword.type = "password";
}

function closeModals() {
  modalState.showLogin = false;
  modalState.showSignup = false;
  loginModal.classList.add("hidden");
  signupModal.classList.add("hidden");
  successModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function showSuccessModal(name, email) {
  signupModal.classList.add("hidden");
  successModal.classList.remove("hidden");
  document.getElementById("success-name").textContent = name.split(" ")[0];
  document.getElementById("success-email").textContent = email;
  setTimeout(() => closeModals(), 2500);
}

// Render navigation links
function renderNavLinks() {
  desktopNav.innerHTML = "";
  mobileNav.innerHTML = "";

  navbarState.navLinks.forEach((link) => {
    // Desktop link
    const desktopLi = document.createElement("li");
    const desktopBtn = document.createElement("button");
    desktopBtn.textContent = link.label;
    desktopBtn.className = `px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer ${
      navbarState.activeSection === link.href.replace("#", "")
        ? navbarState.scrolled
          ? "bg-[#1a1a1a] text-white"
          : "bg-white/20 text-white backdrop-blur-sm"
        : navbarState.scrolled
          ? "text-[#1a1a1a] hover:bg-[#1a1a1a]/10"
          : "text-white hover:bg-white/15"
    }`;
    desktopBtn.addEventListener("click", () => handleNavClick(link.href));
    desktopLi.appendChild(desktopBtn);
    desktopNav.appendChild(desktopLi);

    // Mobile link
    const mobileLi = document.createElement("li");
    const mobileBtn = document.createElement("button");
    mobileBtn.textContent = link.label;
    mobileBtn.className =
      "w-full text-left px-4 py-3 text-sm font-medium text-[#1a1a1a] rounded-xl hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap";
    mobileBtn.addEventListener("click", () => handleNavClick(link.href));
    mobileLi.appendChild(mobileBtn);
    mobileNav.appendChild(mobileLi);
  });
}

// Handle navigation click
function handleNavClick(href) {
  navbarState.menuOpen = false;
  updateMobileMenu();
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
    navbarState.activeSection = id;
    renderNavLinks();
  }
}

// Update navbar on scroll
function handleScroll() {
  const scrolled = window.scrollY > 40;
  if (scrolled !== navbarState.scrolled) {
    navbarState.scrolled = scrolled;
    updateNavbarStyle();
    renderNavLinks();
  }
}

// Update navbar styling
function updateNavbarStyle() {
  if (navbarState.scrolled) {
    navbar.classList.add(
      "bg-white/95",
      "backdrop-blur-md",
      "border-b",
      "border-gray-100",
    );
    navbar.classList.remove("bg-transparent");
    hamburgerBtn.classList.add("text-[#1a1a1a]", "hover:bg-gray-100");
    hamburgerBtn.classList.remove("text-white", "hover:bg-white/20");

    // Update login button styling on scroll
    loginBtn.classList.add("text-[#1a1a1a]", "hover:bg-gray-100");
    loginBtn.classList.remove("text-white", "hover:bg-white/15");
  } else {
    navbar.classList.remove(
      "bg-white/95",
      "backdrop-blur-md",
      "border-b",
      "border-gray-100",
    );
    navbar.classList.add("bg-transparent");
    hamburgerBtn.classList.remove("text-[#1a1a1a]", "hover:bg-gray-100");
    hamburgerBtn.classList.add("text-white", "hover:bg-white/20");

    // Update login button styling when not scrolled
    loginBtn.classList.remove("text-[#1a1a1a]", "hover:bg-gray-100");
    loginBtn.classList.add("text-white", "hover:bg-white/15");
  }
}

// Update mobile menu visibility
function updateMobileMenu() {
  if (navbarState.menuOpen) {
    mobileMenu.classList.remove("max-h-0", "opacity-0");
    mobileMenu.classList.add("max-h-screen", "opacity-100");
    hamburgerBtn.innerHTML = '<i class="text-xl ri-close-line"></i>';
  } else {
    mobileMenu.classList.add("max-h-0", "opacity-0");
    mobileMenu.classList.remove("max-h-screen", "opacity-100");
    hamburgerBtn.innerHTML = '<i class="text-xl ri-menu-3-line"></i>';
  }
}

// Hamburger menu toggle
hamburgerBtn.addEventListener("click", () => {
  navbarState.menuOpen = !navbarState.menuOpen;
  updateMobileMenu();
});

// Logo click
logoBtn.addEventListener("click", () => {
  handleNavClick("#home");
});

// Password toggle listeners
loginTogglePw.addEventListener("click", () => {
  if (loginPassword.type === "password") {
    loginPassword.type = "text";
    loginTogglePw.innerHTML = '<i class="ri-eye-off-line"></i>';
  } else {
    loginPassword.type = "password";
    loginTogglePw.innerHTML = '<i class="ri-eye-line"></i>';
  }
});

signupTogglePw.addEventListener("click", () => {
  if (signupPassword.type === "password") {
    signupPassword.type = "text";
    signupTogglePw.innerHTML = '<i class="ri-eye-off-line"></i>';
  } else {
    signupPassword.type = "password";
    signupTogglePw.innerHTML = '<i class="ri-eye-line"></i>';
  }
});

// Login form submit
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginError.classList.add("hidden");
  loginSubmitBtn.disabled = true;
  loginSubmitBtn.textContent = "Signing In...";

  setTimeout(() => {
    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();

    if (!email || !password) {
      loginError.classList.remove("hidden");
      loginError.querySelector("p").textContent = "Please fill in all fields.";
      loginSubmitBtn.disabled = false;
      loginSubmitBtn.textContent = "Sign In";
      return;
    }

    console.log("Login successful:", email);
    localStorage.setItem(
      "user",
      JSON.stringify({ name: "User", email: email, avatar: null }),
    );
    closeModals();
    alert("Login successful!");
    loginSubmitBtn.disabled = false;
    loginSubmitBtn.textContent = "Sign In";
  }, 400);
});

// Signup form submit
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  signupError.classList.add("hidden");
  signupSubmitBtn.disabled = true;
  signupSubmitBtn.textContent = "Creating Account...";

  setTimeout(() => {
    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value.trim();
    const confirm = signupConfirm.value.trim();

    if (!name || !email || !password || !confirm) {
      signupError.classList.remove("hidden");
      signupError.querySelector("p").textContent = "Please fill in all fields.";
      signupSubmitBtn.disabled = false;
      signupSubmitBtn.textContent = "Create Account";
      return;
    }

    if (password.length < 8) {
      signupError.classList.remove("hidden");
      signupError.querySelector("p").textContent =
        "Password must be at least 8 characters.";
      signupSubmitBtn.disabled = false;
      signupSubmitBtn.textContent = "Create Account";
      return;
    }

    if (password !== confirm) {
      signupError.classList.remove("hidden");
      signupError.querySelector("p").textContent = "Passwords do not match.";
      signupSubmitBtn.disabled = false;
      signupSubmitBtn.textContent = "Create Account";
      return;
    }

    console.log("Signup successful:", name, email);
    localStorage.setItem(
      "user",
      JSON.stringify({ name: name, email: email, avatar: null }),
    );
    showSuccessModal(name, email);
    signupSubmitBtn.disabled = false;
    signupSubmitBtn.textContent = "Create Account";
  }, 400);
});

// Modal button listeners
loginToSignupBtn.addEventListener("click", () => {
  closeModals();
  showSignupModal();
});

signupToLoginBtn.addEventListener("click", () => {
  closeModals();
  showLoginModal();
});

loginCloseBtn.addEventListener("click", closeModals);
signupCloseBtn.addEventListener("click", closeModals);
loginBackdrop.addEventListener("click", closeModals);
signupBackdrop.addEventListener("click", closeModals);

// Auth button listeners
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    showLoginModal();
  });
}

if (signupBtn) {
  signupBtn.addEventListener("click", () => {
    showSignupModal();
  });
}

if (mobileLoginBtn) {
  mobileLoginBtn.addEventListener("click", () => {
    navbarState.menuOpen = false;
    updateMobileMenu();
    showLoginModal();
  });
}

if (mobileSignupBtn) {
  mobileSignupBtn.addEventListener("click", () => {
    navbarState.menuOpen = false;
    updateMobileMenu();
    showSignupModal();
  });
}

// Hero Carousel Data
const heroSlides = [
  {
    image:
      "https://readdy.ai/api/search-image?query=luxury%20BMW%207%20series%20white%20sedan%20parked%20on%20modern%20city%20street%20at%20golden%20hour%20dramatic%20lighting%20cinematic%20automotive%20photography%20dark%20moody%20background%20professional&width=1600&height=900&seq=hero1&orientation=landscape",
    title: "Drive the",
    titleAccent: "Extraordinary",
    subtitle:
      "Premium vehicles curated for those who demand the very best in performance, luxury, and style.",
    vehicle: "2024 BMW 7 Series",
    price: "From $89,900",
  },
  {
    image:
      "https://readdy.ai/api/search-image?query=black%20Mercedes%20GLE%20SUV%20parked%20on%20mountain%20road%20dramatic%20sunset%20sky%20cinematic%20automotive%20photography%20dark%20moody%20professional%20luxury&width=1600&height=900&seq=hero2&orientation=landscape",
    title: "Elevate Your",
    titleAccent: "Journey",
    subtitle:
      "Discover our handpicked collection of certified pre-owned and brand new luxury automobiles.",
    vehicle: "2023 Mercedes GLE 450",
    price: "From $74,500",
  },
  {
    image:
      "https://readdy.ai/api/search-image?query=white%20Porsche%20Cayenne%20sports%20SUV%20on%20coastal%20highway%20dramatic%20ocean%20background%20cinematic%20automotive%20photography%20professional%20luxury%20moody&width=1600&height=900&seq=hero3&orientation=landscape",
    title: "Experience",
    titleAccent: "Perfection",
    subtitle:
      "Pacific Crowns — where every vehicle tells a story of craftsmanship, power, and prestige.",
    vehicle: "2024 Porsche Cayenne",
    price: "From $96,200",
  },
];

// Hero Carousel State
let heroState = {
  current: 0,
  animating: false,
  autoRotateTimer: null,
};

// Hero Carousel Functions
function updateHeroSlide() {
  const slide = heroSlides[heroState.current];
  document.getElementById("hero-image").src = slide.image;
  document.getElementById("hero-title").textContent = slide.title;
  document.getElementById("hero-accent").textContent = slide.titleAccent;
  document.getElementById("hero-subtitle").textContent = slide.subtitle;
  document.getElementById("hero-vehicle").textContent = slide.vehicle;
  document.getElementById("hero-price").textContent = slide.price;
}

function updateHeroIndicators() {
  const indicators = document.querySelectorAll("#hero-indicators button");
  indicators.forEach((indicator, index) => {
    if (index === heroState.current) {
      indicator.className =
        "transition-all duration-300 rounded-full cursor-pointer w-6 h-2 bg-[#d4af37]";
    } else {
      indicator.className =
        "transition-all duration-300 rounded-full cursor-pointer w-2 h-2 bg-white/40";
    }
  });
}

function createHeroIndicators() {
  const container = document.getElementById("hero-indicators");
  container.innerHTML = "";
  heroSlides.forEach((_, index) => {
    const btn = document.createElement("button");
    btn.className =
      index === 0
        ? "transition-all duration-300 rounded-full cursor-pointer w-6 h-2 bg-[#d4af37]"
        : "transition-all duration-300 rounded-full cursor-pointer w-2 h-2 bg-white/40";
    btn.addEventListener("click", () => goToHeroSlide(index));
    container.appendChild(btn);
  });
}

function goToHeroSlide(index) {
  if (heroState.animating) return;
  heroState.animating = true;

  const bg = document.getElementById("hero-bg");
  const content = document.getElementById("hero-content");
  const card = document.getElementById("hero-card");

  bg.classList.add("opacity-0");
  content.classList.add("opacity-0", "translate-y-4");
  card.classList.add("opacity-0", "translate-y-4");

  setTimeout(() => {
    heroState.current = index;
    updateHeroSlide();
    updateHeroIndicators();

    bg.classList.remove("opacity-0");
    content.classList.remove("opacity-0", "translate-y-4");
    card.classList.remove("opacity-0", "translate-y-4");

    heroState.animating = false;
  }, 400);
}

function goToNextHeroSlide() {
  goToHeroSlide((heroState.current + 1) % heroSlides.length);
}

function goToPrevHeroSlide() {
  goToHeroSlide(
    (heroState.current - 1 + heroSlides.length) % heroSlides.length,
  );
}

function startHeroAutoRotate() {
  heroState.autoRotateTimer = setInterval(goToNextHeroSlide, 6000);
}

function resetHeroAutoRotate() {
  clearInterval(heroState.autoRotateTimer);
  startHeroAutoRotate();
}

// ─── Partners Section ───
let partnerState = {
  selectedPartner: null,
  isSigned: false,
  hasSignature: false,
  isDrawing: false,
  lastPos: null,
};

function renderPartnerCards() {
  const grid = document.getElementById("partners-grid");
  grid.innerHTML = "";

  partners.forEach((partner) => {
    const isPrivate = partner.category === "Private Investor";
    const card = document.createElement("div");
    card.className = "group relative cursor-pointer";
    card.innerHTML = `
      <div class="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 group-hover:border-[#d4af37] group-hover:-translate-y-1 active:scale-95">
        <div class="relative w-full h-32 sm:h-36 md:h-44 overflow-hidden bg-[#f5f5f5]">
          <img
            src="${partner.image}"
            alt="${partner.name}"
            class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span class="text-white text-[10px] font-semibold">${partner.yearsOfPartnership} yrs</span>
          </div>
          <div class="absolute top-2 right-2">
            <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full ${isPrivate ? "bg-[#d4af37] text-[#1a1a1a]" : "bg-[#1a1a1a] text-white"}">
              ${isPrivate ? "Investor" : "Partner"}
            </span>
          </div>
        </div>
        <div class="p-3 md:p-4">
          <p class="text-[#1a1a1a] font-bold text-xs md:text-sm leading-tight truncate">${partner.name}</p>
          <div class="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
            <div>
              <p class="text-[#6b6b6b] text-[9px]">Net Worth</p>
              <p class="text-[#1a1a1a] font-black text-xs md:text-sm">${partner.netWorth}</p>
            </div>
            <div class="text-right">
              <p class="text-[#6b6b6b] text-[9px]">Yrs</p>
              <p class="text-[#1a1a1a] font-black text-xs md:text-sm">${partner.yearsOfPartnership}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openPartnerDetail(partner));
    grid.appendChild(card);
  });
}

function openPartnerDetail(partner) {
  partnerState.selectedPartner = partner;
  const modal = document.getElementById("partner-detail-modal");
  const isPrivate = partner.category === "Private Investor";

  document.getElementById("partner-detail-image").src = partner.image;
  const badge = document.getElementById("partner-detail-badge");
  badge.classList.toggle("bg-[#d4af37]", isPrivate);
  badge.classList.toggle("text-[#1a1a1a]", isPrivate);
  badge.classList.toggle("bg-white", !isPrivate);
  badge.textContent = partner.category;
  document.getElementById("partner-detail-name").textContent = partner.name;
  document.getElementById("partner-detail-title").textContent = partner.title;
  document.getElementById("partner-detail-networth").textContent =
    partner.netWorth;
  document.getElementById("partner-detail-years").textContent =
    partner.yearsOfPartnership;
  document.getElementById("partner-detail-testimonial").textContent =
    partner.testimonial;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closePartnerDetail() {
  document.getElementById("partner-detail-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function openAgreementModal() {
  document.getElementById("agreement-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  clearSignature();
}

function closeAgreementModal() {
  document.getElementById("agreement-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function openContactModal() {
  document.getElementById("contact-modal").classList.remove("hidden");
}

function closeContactModal() {
  document.getElementById("contact-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

// Signature canvas functions
function getCanvasPos(e) {
  const canvas = document.getElementById("signature-canvas");
  const rect = canvas.getBoundingClientRect();
  if (e.touches) {
    return {
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top,
    };
  }
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function startSignature(e) {
  e.preventDefault();
  partnerState.isDrawing = true;
  partnerState.lastPos = getCanvasPos(e);
}

function drawSignature(e) {
  e.preventDefault();
  if (!partnerState.isDrawing) return;

  const canvas = document.getElementById("signature-canvas");
  const ctx = canvas.getContext("2d");
  const pos = getCanvasPos(e);

  ctx.beginPath();
  ctx.moveTo(partnerState.lastPos.x, partnerState.lastPos.y);
  ctx.lineTo(pos.x, pos.y);
  ctx.strokeStyle = "#1a1a1a";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.stroke();

  partnerState.lastPos = pos;
  partnerState.hasSignature = true;
  document.getElementById("agreement-sign").disabled = false;
  document.getElementById("signature-status").textContent =
    "Signature captured! Ready to sign.";
}

function stopSignature() {
  partnerState.isDrawing = false;
  partnerState.lastPos = null;
}

function clearSignature() {
  const canvas = document.getElementById("signature-canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  partnerState.hasSignature = false;
  document.getElementById("agreement-sign").disabled = true;
  document.getElementById("signature-status").textContent =
    "Sign above to enable the agreement button";
}

// ─── Inventory Section ───
function renderInventoryFilters() {
  const container = document.getElementById("inventory-filters");
  container.innerHTML = "";

  inventoryFilters.forEach((filter) => {
    const btn = document.createElement("button");
    btn.className = `px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap ${
      inventoryState.activeFilter === filter
        ? "bg-[#1a1a1a] text-white"
        : "bg-[#f0f0f0] text-[#6b6b6b] hover:bg-[#e0e0e0]"
    }`;
    btn.textContent = filter;
    btn.addEventListener("click", () => {
      inventoryState.activeFilter = filter;
      renderInventoryItems();
      renderInventoryFilters();
    });
    container.appendChild(btn);
  });
}

function renderInventoryItems() {
  const grid = document.getElementById("inventory-grid");
  grid.innerHTML = "";

  const filtered =
    inventoryState.activeFilter === "All"
      ? inventoryItems
      : inventoryItems.filter(
          (item) =>
            item.category
              .toLowerCase()
              .includes(inventoryState.activeFilter.toLowerCase()) ||
            item.fuel
              .toLowerCase()
              .includes(inventoryState.activeFilter.toLowerCase()),
        );

  filtered.forEach((item) => {
    const card = document.createElement("div");
    card.className =
      "group rounded-2xl overflow-hidden bg-[#f8f8f8] cursor-pointer transition-all duration-300 hover:-translate-y-1";
    card.innerHTML = `
      <div class="relative w-full h-52 overflow-hidden">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        <span class="absolute top-3 left-3 px-3 py-1 ${item.badgeColor} text-white text-xs font-semibold rounded-full whitespace-nowrap">
          ${item.badge}
        </span>
        <span class="absolute top-3 right-3 px-3 py-1 bg-black/40 backdrop-blur-sm text-white text-xs font-medium rounded-full whitespace-nowrap">
          ${item.fuel}
        </span>
      </div>

      <div class="p-5">
        <div class="flex items-start justify-between mb-2">
          <div>
            <p class="text-[#6b6b6b] text-xs font-medium uppercase tracking-wider mb-1">${item.category}</p>
            <h3 class="text-[#1a1a1a] font-bold text-lg leading-tight">${item.name}</h3>
          </div>
          <div class="text-right">
            <p class="text-[#d4af37] font-black text-lg">${item.price}</p>
          </div>
        </div>

        <div class="flex items-center gap-4 mt-3 mb-4">
          <span class="flex items-center gap-1.5 text-[#6b6b6b] text-xs">
            <i class="ri-speed-line text-sm"></i>
            ${item.mileage}
          </span>
          <span class="flex items-center gap-1.5 text-[#6b6b6b] text-xs">
            <i class="ri-settings-3-line text-sm"></i>
            ${item.transmission}
          </span>
          <span class="flex items-center gap-1.5 text-[#6b6b6b] text-xs">
            <i class="ri-palette-line text-sm"></i>
            ${item.color}
          </span>
        </div>

        <div class="flex gap-2">
          <button
            class="flex-1 py-2.5 bg-[#1a1a1a] text-white text-sm font-semibold rounded-xl hover:bg-[#333] transition-colors cursor-pointer whitespace-nowrap"
          >
            Inquire Now
          </button>
          <button
            class="w-10 h-10 flex items-center justify-center bg-[#f0f0f0] text-[#1a1a1a] rounded-xl hover:bg-[#e0e0e0] transition-colors cursor-pointer"
            aria-label="Save vehicle"
          >
            <i class="ri-heart-line text-base"></i>
          </button>
        </div>
      </div>
    `;

    const inquireBtn = card.querySelector("button:first-child");
    inquireBtn.addEventListener("click", () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });

    grid.appendChild(card);
  });
}

// ──────────────────────────────────────────
// TESTIMONIALS CAROUSEL FUNCTIONS
// ──────────────────────────────────────────

function renderTestimonials() {
  const current = testimonials[testimonialsState.current];

  if (!current) return;

  // Update main card content
  const image = document.getElementById("testimonial-image");
  const starsContainer = document.getElementById("testimonial-stars");
  const text = document.getElementById("testimonial-text");
  const name = document.getElementById("testimonial-name");
  const role = document.getElementById("testimonial-role");
  const vehicle = document.getElementById("testimonial-vehicle");

  if (image) image.src = current.image;

  // Render stars
  if (starsContainer) {
    starsContainer.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const star = document.createElement("i");
      star.className = `ri-star-${i < current.rating ? "fill" : "line"} text-[#d4af37] text-lg`;
      starsContainer.appendChild(star);
    }
  }

  if (text) text.textContent = `"${current.text}"`;
  if (name) name.textContent = current.name;
  if (role) role.textContent = current.role;
  if (vehicle) vehicle.textContent = current.vehicle;

  // Update indicators
  renderTestimonialIndicators();

  // Update mini cards
  renderMiniCards();
}

function renderTestimonialIndicators() {
  const container = document.getElementById("testimonial-indicators");
  if (!container) return;

  container.innerHTML = "";

  testimonials.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = `w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
      index === testimonialsState.current
        ? "bg-[#d4af37] w-8"
        : "bg-[#d4af37]/30 hover:bg-[#d4af37]/50"
    }`;
    dot.setAttribute("aria-label", `Go to testimonial ${index + 1}`);

    dot.addEventListener("click", () => {
      testimonialsState.current = index;
      renderTestimonials();
    });

    container.appendChild(dot);
  });
}

function renderMiniCards() {
  const container = document.getElementById("testimonial-mini-cards");
  if (!container) return;

  container.innerHTML = "";

  testimonials.forEach((testimonial, index) => {
    const card = document.createElement("button");
    card.className = `flex flex-col items-center p-4 rounded-xl transition-all duration-300 cursor-pointer ${
      index === testimonialsState.current
        ? "bg-[#d4af37] text-[#0d0d0d]"
        : "bg-[#0d0d0d]/40 text-white hover:bg-[#0d0d0d]/60"
    }`;

    card.innerHTML = `
      <img 
        src="${testimonial.image}" 
        alt="${testimonial.name}"
        class="w-12 h-12 rounded-full object-cover mb-2"
      />
      <p class="font-semibold text-xs text-center line-clamp-1">${testimonial.name}</p>
      <p class="text-xs opacity-75 text-center">${testimonial.role}</p>
    `;

    card.addEventListener("click", () => {
      testimonialsState.current = index;
      renderTestimonials();
    });

    container.appendChild(card);
  });
}

function goToTestimonial(index) {
  if (index >= 0 && index < testimonials.length) {
    testimonialsState.current = index;
    renderTestimonials();
  }
}

// ──────────────────────────────────────────
// CONTACT FORM FUNCTIONS
// ──────────────────────────────────────────

let contactState = {
  loading: false,
  submitted: false,
};

function updateCharCount() {
  const textarea = document.querySelector('textarea[name="message"]');
  const charCount = document.getElementById("char-count");

  if (textarea && charCount) {
    const count = textarea.value.length;
    charCount.textContent = `${count}/500`;

    // Change color when near limit
    if (count > 480) {
      charCount.classList.remove("text-[#6b6b6b]");
      charCount.classList.add("text-rose-500");
    } else {
      charCount.classList.remove("text-rose-500");
      charCount.classList.add("text-[#6b6b6b]");
    }
  }
}

async function handleContactSubmit(e) {
  e.preventDefault();

  if (contactState.loading) return;

  const form = e.target;
  const textarea = form.querySelector('textarea[name="message"]');

  // Validate message length
  if (textarea && textarea.value.length > 500) {
    alert("Message exceeds 500 character limit");
    return;
  }

  contactState.loading = true;
  const submitBtn = document.getElementById("contact-submit-btn");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
  }

  try {
    const data = new URLSearchParams();

    // Add form fields
    data.append(
      "first_name",
      form.elements.namedItem("first_name")?.value || "",
    );
    data.append("last_name", form.elements.namedItem("last_name")?.value || "");
    data.append("email", form.elements.namedItem("email")?.value || "");
    data.append("phone", form.elements.namedItem("phone")?.value || "");
    data.append(
      "inquiry_type",
      form.elements.namedItem("inquiry_type")?.value || "",
    );
    data.append("message", form.elements.namedItem("message")?.value || "");
    data.append("_captcha", "false");
    data.append("_subject", "New Contact Inquiry — Pacific Crown Motors");

    // Send to formsubmit.co
    const response = await fetch(
      "https://formsubmit.co/ajax/pacificcrownautosinfo@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: data.toString(),
      },
    );

    if (response.ok) {
      contactState.submitted = true;
      showContactSuccess();
    } else {
      throw new Error("Submission failed");
    }
  } catch (error) {
    console.error("Contact form error:", error);
    // Still show success as per React behavior
    contactState.submitted = true;
    showContactSuccess();
  } finally {
    contactState.loading = false;
  }
}

function showContactSuccess() {
  const formContent = document.getElementById("contact-form-content");
  const successMessage = document.getElementById("contact-success");

  if (formContent && successMessage) {
    formContent.classList.add("hidden");
    successMessage.classList.remove("hidden");
  }
}

function resetContactForm() {
  const form = document.getElementById("contact-form");
  const formContent = document.getElementById("contact-form-content");
  const successMessage = document.getElementById("contact-success");
  const submitBtn = document.getElementById("contact-submit-btn");
  const charCount = document.getElementById("char-count");

  if (form) {
    form.reset();
  }

  if (charCount) {
    charCount.textContent = "0/500";
    charCount.classList.remove("text-rose-500");
    charCount.classList.add("text-[#6b6b6b]");
  }

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }

  if (formContent && successMessage) {
    successMessage.classList.add("hidden");
    formContent.classList.remove("hidden");
  }

  contactState.submitted = false;
}

// Scroll event listener
window.addEventListener("scroll", handleScroll);

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderNavLinks();
  updateNavbarStyle();

  // Initialize hero carousel
  createHeroIndicators();
  updateHeroSlide();
  startHeroAutoRotate();

  // Hero carousel event listeners
  const heroPrevBtn = document.getElementById("hero-prev");
  const heroNextBtn = document.getElementById("hero-next");

  if (heroPrevBtn) {
    heroPrevBtn.addEventListener("click", () => {
      goToPrevHeroSlide();
      resetHeroAutoRotate();
    });
  }

  if (heroNextBtn) {
    heroNextBtn.addEventListener("click", () => {
      goToNextHeroSlide();
      resetHeroAutoRotate();
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          navbarState.activeSection = href.replace("#", "");
          renderNavLinks();
        }
      }
    });
  });

  // Service cards hover effect
  const serviceCards = document.querySelectorAll(".group.rounded-2xl.p-7");
  serviceCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-4px)";
    });
    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[name="email"]');
      const submitBtn = this.querySelector('button[type="submit"]');

      if (emailInput.value) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Subscribed!";
        emailInput.value = "";

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = "Subscribe Now";
        }, 2000);
      }
    });
  }

  // Inquire buttons for featured vehicles
  document.querySelectorAll("button").forEach((btn) => {
    if (btn.textContent.includes("Inquire Now")) {
      btn.addEventListener("click", function () {
        alert(
          "Thank you for your interest! Our team will contact you shortly.",
        );
      });
    }
  });

  // Add animation to elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Apply observer to sections
  document.querySelectorAll("section").forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(section);
  });

  // ─── Partners Section Event Listeners ───
  renderPartnerCards();

  // ─── Inventory Section Event Listeners ───
  renderInventoryFilters();
  renderInventoryItems();

  const inventoryCta = document.getElementById("inventory-cta");
  if (inventoryCta) {
    inventoryCta.addEventListener("click", () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // ─── Testimonials Section Event Listeners ───
  renderTestimonials();

  const testimonialPrevBtn = document.getElementById("testimonial-prev");
  const testimonialNextBtn = document.getElementById("testimonial-next");
  const shareStoryBtn = document.getElementById("share-story-btn");

  if (testimonialPrevBtn) {
    testimonialPrevBtn.addEventListener("click", () => {
      goToTestimonial(
        testimonialsState.current === 0
          ? testimonials.length - 1
          : testimonialsState.current - 1,
      );
    });
  }

  if (testimonialNextBtn) {
    testimonialNextBtn.addEventListener("click", () => {
      goToTestimonial(
        testimonialsState.current === testimonials.length - 1
          ? 0
          : testimonialsState.current + 1,
      );
    });
  }

  if (shareStoryBtn) {
    shareStoryBtn.addEventListener("click", () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // ─── Contact Form Event Listeners ───
  const contactForm = document.getElementById("contact-form");
  const contactMessageField = document.querySelector(
    'textarea[name="message"]',
  );
  const contactResetBtn = document.getElementById("contact-reset-btn");

  if (contactForm) {
    contactForm.addEventListener("submit", handleContactSubmit);
  }

  if (contactMessageField) {
    contactMessageField.addEventListener("input", updateCharCount);
  }

  if (contactResetBtn) {
    contactResetBtn.addEventListener("click", resetContactForm);
  }

  // Partner detail modal
  const partnerDetailModal = document.getElementById("partner-detail-modal");
  const partnerDetailClose = document.getElementById("partner-detail-close");
  if (partnerDetailModal) {
    partnerDetailModal.addEventListener("click", closePartnerDetail);
    if (partnerDetailClose) {
      partnerDetailClose.addEventListener("click", (e) => {
        e.stopPropagation();
        closePartnerDetail();
      });
    }
  }

  // Agreement modal
  const agreementTrigger = document.getElementById("agreement-trigger");
  const agreementModal = document.getElementById("agreement-modal");
  const agreementClose = document.getElementById("agreement-close");
  const agreementBackdrop = document.getElementById("agreement-modal-backdrop");
  const agreementDecline = document.getElementById("agreement-decline");
  const agreementSign = document.getElementById("agreement-sign");
  const tcToggle = document.getElementById("tc-toggle");
  const tcContent = document.getElementById("tc-content");
  const tcArrow = document.getElementById("tc-arrow");

  if (agreementTrigger) {
    agreementTrigger.addEventListener("click", openAgreementModal);
  }

  if (agreementClose) {
    agreementClose.addEventListener("click", closeAgreementModal);
  }

  if (agreementBackdrop) {
    agreementBackdrop.addEventListener("click", closeAgreementModal);
  }

  if (agreementDecline) {
    agreementDecline.addEventListener("click", closeAgreementModal);
  }

  // T&C toggle
  if (tcToggle) {
    tcToggle.addEventListener("click", () => {
      tcContent.classList.toggle("hidden");
      tcArrow.classList.toggle("rotate-180");
    });
  }

  // Signature canvas
  const canvas = document.getElementById("signature-canvas");
  if (canvas) {
    canvas.addEventListener("mousedown", startSignature);
    canvas.addEventListener("mousemove", drawSignature);
    canvas.addEventListener("mouseup", stopSignature);
    canvas.addEventListener("mouseout", stopSignature);
    canvas.addEventListener("touchstart", startSignature);
    canvas.addEventListener("touchmove", drawSignature);
    canvas.addEventListener("touchend", stopSignature);
  }

  // Agreement sign button
  if (agreementSign) {
    agreementSign.addEventListener("click", () => {
      partnerState.isSigned = true;
      closeAgreementModal();
      openContactModal();
    });
  }

  // Contact modal close
  const contactModal = document.getElementById("contact-modal");
  if (contactModal) {
    contactModal.addEventListener("click", closeContactModal);
  }
});
