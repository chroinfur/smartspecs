const textarea = document.getElementById('textInput');
const navPage = document.getElementById('sideNav');
const placeholderText = "Write something...";
const menubtn = document.getElementById('menuBtn');
const navIcon = menubtn.querySelector("img");
const inputs = document.querySelectorAll('#digitInputs input');

const notif = document.getElementById('notif');
const notifText = document.getElementById('notifText');
const statusIcon = document.getElementById('statusIcon');

const loginPage = document.getElementById('loginPage');
const registerPage = document.getElementById('register');
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const forgotPassPage = document.getElementById('forgotPass');
const profilePage = document.getElementById('profilePage');
const loginCard = document.getElementById('loginCard');
const mainContent = document.getElementById('mainContent');
const userMessage = document.querySelectorAll('.user-message');
const loginBtn = document.getElementById('loginAcc');
const forgotPassBtn = document.getElementById('forgotPassBtn');
const registerBtn = document.getElementById('registerBtn');
const backToRegister = document.getElementById('backToRegister');
const goToStep2 = document.getElementById('goToStep2');
const goToStep3 = document.getElementById('goToStep3');
const backToStep1 = document.getElementById('backToStep1');
const backToStep2 = document.getElementById('backToStep2');
const submitBtn = document.getElementById('submitBtn');
const profileBtn = document.getElementById('profileBtn');
const logoutAcc = document.getElementById('logoutAcc');
const nightModeBtn = document.getElementById('nightModeBtn');

const forgotEmail = document.getElementById('forgotEmail');
const toggleNightMode = document.getElementById('toggleNightMode');

const forms = document.querySelectorAll('.submit-form');

const logoImg = document.querySelectorAll('.logo-image');
const userImg = document.getElementById('userImage');
const nightImg = document.getElementById('nightImage');
const switchImg = document.getElementById('switchImage');
const logoutImg = document.getElementById('logoutImage');
const sendImg = document.getElementById('sendImage');
const aboutImg = document.getElementById('aboutImage');

const newPass = document.getElementById('newPass');
const conPass = document.getElementById('confirmPass');
const newPassWarning = document.getElementById('newPassWarning');
const conPassWarning = document.getElementById('conPassWarning');

window.onload = function() {
  changeIcons();
};

document.addEventListener("DOMContentLoaded", function() {
  changeIcons();
});

document.addEventListener('click', function (event) {
  if (profilePage && !profilePage.contains(event.target) && (!profileBtn || !profileBtn.contains(event.target))) {
    profilePage.classList.add('hidden');
  }

  const isMobile = window.innerWidth <= 768;
  if (!isMobile) return;

  if (navPage && !navPage.contains(event.target) && (!menubtn || !menubtn.contains(event.target))) {
    navPage.classList.remove('open');
    navIcon.src = document.body.classList.contains('night') ?  "/assets/light/dots.png" : "/assets/dots.png";
  }
});

function changeIcons() {
  if (document.body.classList.contains('night')) {
    navIcon.src = navIcon.src === "/assets/light/close.png" ? "/assets/light/close.png" : "/assets/light/dots.png";
    logoImg.forEach((logo) => {
      logo.src = "/assets/light/favicon.png";
    });
    userImg.src = "/assets/light/user.png";
    nightImg.src = "/assets/light/moon.png";
    switchImg.src = "/assets/light/switch.png";
    logoutImg.src = "/assets/light/logout.png";
    sendImg.src = "/assets/light/send.png";
    aboutImg.src = "/assets/light/about.png";
    textarea.style.color = "#FEFEFE";
  } else {
    navIcon.src = navIcon.src === "/assets/close.png" ? "/assets/close.png" : "/assets/dots.png";
    logoImg.forEach((logo) => {
      logo.src = "/assets/favicon.png";
    });
    userImg.src = "/assets/user.png";
    nightImg.src = "/assets/moon.png";
    switchImg.src = "/assets/switch.png";
    logoutImg.src = "/assets/logout.png";
    sendImg.src = "/assets/send.png";
    aboutImg.src = "/assets/about.png";
    textarea.style.color = "#1B1B1B";
  }
}

function notification(text, statIcon) {
  notif.classList.remove('hidden');
  notifText.innerText = text;
  if( statIcon === "alert" ) {
    statusIcon.src = "/assets/warning.png";
    notif.classList.remove('info');
    notif.classList.remove('success');
  } else if ( statIcon === "info" ) {
    statusIcon.src = "/assets/info.png";
    notif.classList.add('info');
    notif.classList.remove('success');
  } else {
    statusIcon.src = "/assets/check.png";
    notif.classList.remove('info');
    notif.classList.add('success');
  }
  setTimeout(() => {
    notif.classList.add('hidden');
  }, 3000);
}

// Set initial state
if (!textarea.value.trim()) {
  textarea.value = placeholderText;
  textarea.style.color = "#999";
} else {
  textarea.style.color = "#1B1B1B";
}

// Input handler (resize + text color)
textarea.addEventListener('input', () => {
  textarea.style.height = 'auto';
  textarea.style.height = Math.min(textarea.scrollHeight, 100) + 'px';
  
  if (textarea.value.trim() === "" || textarea.value === placeholderText) {
    textarea.style.color = "#999";
  } else {
    if (document.body.classList.contains('night')) {
      textarea.style.color = "#FEFEFE";
    } else {
      textarea.style.color = "#1B1B1B";
    }
  }
});

// On focus: clear placeholder if present
textarea.addEventListener('focus', () => {
  if (textarea.value === placeholderText) {
    textarea.value = "";
  }
  textarea.style.color = "#1B1B1B";
});

// On blur: restore placeholder if empty
textarea.addEventListener('blur', () => {
  if (textarea.value.trim() === "") {
    textarea.value = placeholderText;
    textarea.style.color = "#999";
  }
});

menubtn.addEventListener("click", () => {
  const isOpen = navPage.classList.toggle("open"); // toggles open class

  navIcon.src = isOpen ? "/assets/close.png" : "/assets/dots.png";
  if (document.body.classList.contains('night')) {
    navIcon.src = isOpen ? "/assets/light/close.png" : "/assets/light/dots.png";
  } else {
    navIcon.src = isOpen ? "/assets/close.png" : "/assets/dots.png";
  }
  navIcon.className = isOpen ? "show-nav-btn" : "close-nav-btn";
});

inputs.forEach((input, index) => {
  // Only allow 1 digit and move to next
  input.addEventListener('input', () => {
    input.value = input.value.slice(0, 1); // enforce 1 character max

    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  // On click: if input has value, clear itself and all following inputs
  input.addEventListener('focus', () => {
    if (input.value !== '') {
      for (let i = index; i < inputs.length; i++) {
        inputs[i].value = '';
      }
    }
  });
});

loginBtn.addEventListener('click', () => {
  loginPage.classList.add('hidden');
  notification("Signed up successfully.", "success");
});

forgotPassBtn.addEventListener('click', () => {
  registerPage.classList.add('hidden');
  forgotPassPage.classList.remove('hidden');
  if (step1.classList.contains('hidden')) { step1.classList.remove('hidden'); }
});

registerBtn.addEventListener('click', () => {
  forgotPassPage.classList.add('hidden');
  registerPage.classList.remove('hidden');
});

backToRegister.addEventListener('click', () => {
  forgotPassPage.classList.add('hidden');
  registerPage.classList.remove('hidden');
});

goToStep2.addEventListener('click', () => {
  if (forgotEmail.value !== '') {
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
  }
});

goToStep3.addEventListener('click', () => {
  if (forgotEmail.value !== '') {
    step1.classList.add('hidden');
    step2.classList.add('hidden');
    step3.classList.remove('hidden');
  }
});

backToStep1.addEventListener('click', () => {
  step2.classList.add('hidden');
  step1.classList.remove('hidden');
  step3.classList.add('hidden');
});

backToStep2.addEventListener('click', () => {
  step3.classList.add('hidden');
  step2.classList.remove('hidden');
  step1.classList.add('hidden');
});

submitBtn.addEventListener('click', () => {
  if (newPass.value.trim() !== "" && conPass.value.trim() !== "" && newPass.value === conPass.value) {
    step3.classList.add('hidden');
    step2.classList.add('hidden');
    step1.classList.remove('hidden');
    forgotPassPage.classList.add('hidden');
    registerPage.classList.remove('hidden');
    loginPage.classList.add('hidden');
  } else {
    notification("Password is either invalid or not matched. Please try again", "info");
  }
});

profileBtn.addEventListener('click', () => {
  profilePage.classList.toggle('hidden');
});

logoutAcc.addEventListener('click', () => {
  loginPage.classList.toggle('hidden');
  notification("Logged out successfully.", "success");
});

forms.forEach((form) => {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
  });
});

nightModeBtn.addEventListener('click', () => {
  toggleNightMode.classList.toggle('turned-on');
  document.body.classList.toggle('night');
  loginCard.classList.toggle('night');
  mainContent.classList.toggle('night-messages');
  userMessage.forEach((message) => {
    message.classList.toggle('night-thread');
  })
  changeIcons();
});

newPass.addEventListener('input', () => {
  newPassWarning.classList.remove('hidden'); 
  if (newPass.value.length < 8) { 
    newPassWarning.innerText = "Password should contain minimum of 8 characters.";
    newPassWarning.style.color = "#CF0505";
  } else {
    newPassWarning.innerText = "✔ Strong Password";
    newPassWarning.style.color = "limegreen";
  }
});

conPass.addEventListener('input', () => {
  conPassWarning.classList.remove('hidden');
  if (conPass.value !== newPass.value) { 
    conPassWarning.innerText = "Password does not match.";
    conPassWarning.style.color = "#CF0505";
  } else {
    conPassWarning.innerText = "✔ Password Match";
    conPassWarning.style.color = "limegreen";
  }
});