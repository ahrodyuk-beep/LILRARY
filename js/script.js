const folders = Array.from(document.querySelectorAll(".folder-tab"));
const slots = [
  { top: "95px", zIndex: "10" },
  { top: "112px", zIndex: "20" },
  { top: "129px", zIndex: "30" },
  { top: "146px", zIndex: "40" },
];

const mobileMedia = window.matchMedia("(max-width: 768px)");

function applySlot(folder, slotNumber) {
  if (mobileMedia.matches) {
    folder.style.top = "120px";
    folder.style.zIndex = folder.classList.contains("is-active") ? "40" : "10";
    folder.style.left = "";
    folder.style.right = "";
    return;
  }

  const slot = slots[slotNumber - 1];
  folder.dataset.slot = String(slotNumber);
  folder.style.top = slot.top;
  folder.style.zIndex = slot.zIndex;
}

function setActive(folder) {
  folders.forEach((item) => {
    const isActive = item === folder;
    item.classList.toggle("is-active", isActive);
    if (mobileMedia.matches) {
      item.style.top = "120px";
      item.style.zIndex = isActive ? "40" : "10";
      item.style.left = "";
      item.style.right = "";
    }

    const label = item.querySelector(".folder-tab__label");
    const content = item.querySelector(".folder-tab__content");
    if (label) {
      label.setAttribute("aria-pressed", String(isActive));
    }
    if (content) {
      content.hidden = !isActive;
    }
  });
}

function activateFolder(folder) {
  const activeFolder = folders.find((item) => item.classList.contains("is-active"));
  if (!activeFolder || activeFolder === folder) {
    setActive(folder);
    return;
  }
  if (mobileMedia.matches) {
    setActive(folder);
    return;
  }

  const activeSlot = Number(activeFolder.dataset.slot);
  const selectedSlot = Number(folder.dataset.slot);

  applySlot(folder, activeSlot);
  applySlot(activeFolder, selectedSlot);
  setActive(folder);
}

folders.forEach((folder) => {
  applySlot(folder, Number(folder.dataset.slot));

  const label = folder.querySelector(".folder-tab__label");
  if (!label) {
    return;
  }

  label.addEventListener("click", () => activateFolder(folder));
  label.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activateFolder(folder);
    }
  });
});

mobileMedia.addEventListener("change", () => {
  folders.forEach((folder) => {
    applySlot(folder, Number(folder.dataset.slot));
  });
});

const branchControls = document.querySelectorAll("[data-branch]");

function selectBranch(branchId) {
  branchControls.forEach((control) => {
    const isSelected = control.dataset.branch === branchId;
    control.classList.toggle("is-selected", isSelected);
    control.setAttribute("aria-pressed", String(isSelected));
  });
}

branchControls.forEach((control) => {
  control.addEventListener("click", () => {
    selectBranch(control.dataset.branch);
  });
});

const accountStorageKey = "librar_account";
const authenticationStorageKey = "librar_is_authenticated";
const profileButton = document.querySelector(".topbar__icon--profile");
const accountOverlay = document.querySelector(".account-overlay");
const accountDialog = document.querySelector(".account-dialog");
const accountCloseButton = document.querySelector(".account-dialog__close");
const accountGuest = document.querySelector(".account-guest");
const accountProfile = document.querySelector(".account-profile");
const accountMessage = document.querySelector(".account-message");
const registerForm = document.querySelector("#account-register-panel");
const loginForm = document.querySelector("#account-login-panel");
const accountTabs = Array.from(document.querySelectorAll(".account-tab"));
const accountFields = document.querySelectorAll("[data-account-field]");

function setAccountMessage(message) {
  accountMessage.textContent = message;
}

function switchAccountTab(tabName) {
  const isRegister = tabName === "register";
  accountTabs.forEach((tab) => {
    const active = tab.id === (isRegister ? "account-register-tab" : "account-login-tab");
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  registerForm.hidden = !isRegister;
  loginForm.hidden = isRegister;
  setAccountMessage("");
}

function showGuest(accountExists) {
  accountGuest.hidden = false;
  accountProfile.hidden = true;
  switchAccountTab(accountExists ? "login" : "register");
}

function showAccountProfile(account) {
  accountGuest.hidden = true;
  accountProfile.hidden = false;
  accountFields.forEach((field) => {
    field.textContent = account[field.dataset.accountField] || "";
  });
  setAccountMessage("");
}

function readStoredAccount() {
  const storedAccount = localStorage.getItem(accountStorageKey);
  if (storedAccount === null) {
    return null;
  }

  const account = JSON.parse(storedAccount);
  if (
    !account ||
    typeof account.name !== "string" ||
    typeof account.phone !== "string" ||
    typeof account.email !== "string" ||
    typeof account.ticketNumber !== "string" ||
    typeof account.passwordSalt !== "string" ||
    typeof account.passwordHash !== "string"
  ) {
    throw new Error("Збережений обліковий запис має некоректний формат.");
  }
  return account;
}

function renderAccountView() {
  try {
    const account = readStoredAccount();
    const isAuthenticated = localStorage.getItem(authenticationStorageKey) === "true";
    if (isAuthenticated && account) {
      showAccountProfile(account);
      return;
    }

    if (isAuthenticated && !account) {
      localStorage.setItem(authenticationStorageKey, "false");
    }
    showGuest(Boolean(account));
    if (isAuthenticated && !account) {
      setAccountMessage("Не знайдено збережений профіль. Створіть читацький квиток або увійдіть.");
    }
  } catch (error) {
    console.error("Не вдалося прочитати дані читацького профілю.", error);
    showGuest(true);
    setAccountMessage("Не вдалося прочитати дані профілю у сховищі браузера.");
  }
}

function bytesToBase64(bytes) {
  return btoa(String.fromCharCode(...bytes));
}

function base64ToBytes(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Захищене збереження пароля недоступне в цьому браузері.");
  }

  const passwordKey = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const hash = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 210000,
      hash: "SHA-256",
    },
    passwordKey,
    256,
  );
  return bytesToBase64(new Uint8Array(hash));
}

function passwordsMatch(firstHash, secondHash) {
  if (firstHash.length !== secondHash.length) {
    return false;
  }

  let difference = 0;
  for (let index = 0; index < firstHash.length; index += 1) {
    difference |= firstHash.charCodeAt(index) ^ secondHash.charCodeAt(index);
  }
  return difference === 0;
}

function normalizeEmail(value) {
  return value.trim().toLowerCase();
}

function normalizePhone(value) {
  return value.replace(/\D/g, "");
}

function createTicketNumber() {
  const number = window.crypto.getRandomValues(new Uint16Array(1))[0] % 10000;
  return `№ LIB-${String(number).padStart(4, "0")}`;
}

function openAccountDialog() {
  accountOverlay.hidden = false;
  renderAccountView();
  accountCloseButton.focus();
}

function closeAccountDialog() {
  accountOverlay.hidden = true;
  profileButton.focus();
}

profileButton.addEventListener("click", openAccountDialog);
accountCloseButton.addEventListener("click", closeAccountDialog);
accountOverlay.addEventListener("click", (event) => {
  if (event.target === accountOverlay) {
    closeAccountDialog();
  }
});

document.addEventListener("keydown", (event) => {
  if (accountOverlay.hidden) {
    return;
  }

  if (event.key === "Escape") {
    closeAccountDialog();
    return;
  }

  if (event.key === "Tab") {
    const focusableElements = Array.from(
      accountDialog.querySelectorAll("button:not([disabled]), input:not([disabled])"),
    ).filter((element) => element.getClientRects().length > 0);
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

accountTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    switchAccountTab(tab.id === "account-register-tab" ? "register" : "login");
  });
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setAccountMessage("");
  const submitButton = registerForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;

  try {
    if (readStoredAccount()) {
      switchAccountTab("login");
      setAccountMessage("У цьому браузері вже є читацький акаунт. Увійдіть у нього.");
      return;
    }

    const formData = new FormData(registerForm);
    const name = String(formData.get("name")).trim();
    const phone = String(formData.get("phone")).trim();
    const email = normalizeEmail(String(formData.get("email")));
    const password = String(formData.get("password"));
    if (!name || !phone || !email) {
      setAccountMessage("Заповніть усі поля, щоб створити читацький квиток.");
      return;
    }

    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const account = {
      name,
      phone,
      email,
      ticketNumber: createTicketNumber(),
      passwordSalt: bytesToBase64(salt),
      passwordHash: await hashPassword(password, salt),
    };
    localStorage.setItem(accountStorageKey, JSON.stringify(account));
    localStorage.setItem(authenticationStorageKey, "true");
    registerForm.reset();
    showAccountProfile(account);
  } catch (error) {
    console.error("Не вдалося створити читацький акаунт.", error);
    setAccountMessage("Не вдалося зберегти акаунт. Перевірте, чи доступне сховище браузера, і спробуйте ще раз.");
  } finally {
    submitButton.disabled = false;
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setAccountMessage("");
  const submitButton = loginForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;

  try {
    const account = readStoredAccount();
    if (!account) {
      switchAccountTab("register");
      setAccountMessage("Читацького акаунта ще немає. Спочатку створіть квиток.");
      return;
    }

    const formData = new FormData(loginForm);
    const identifier = String(formData.get("identifier")).trim();
    const password = String(formData.get("password"));
    const matchesIdentifier =
      normalizeEmail(identifier) === account.email ||
      normalizePhone(identifier) === normalizePhone(account.phone);
    const candidateHash = await hashPassword(password, base64ToBytes(account.passwordSalt));
    if (!matchesIdentifier || !passwordsMatch(candidateHash, account.passwordHash)) {
      setAccountMessage("Не вдалося увійти. Перевірте пошту або телефон і пароль.");
      return;
    }

    localStorage.setItem(authenticationStorageKey, "true");
    loginForm.reset();
    showAccountProfile(account);
  } catch (error) {
    console.error("Не вдалося виконати вхід до читацького акаунта.", error);
    setAccountMessage("Не вдалося виконати вхід. Перевірте сховище браузера та спробуйте ще раз.");
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector(".account-logout").addEventListener("click", () => {
  try {
    localStorage.setItem(authenticationStorageKey, "false");
    showGuest(true);
    setAccountMessage("Ви вийшли з акаунта. Ваш читацький квиток збережено.");
  } catch (error) {
    console.error("Не вдалося завершити сесію читацького акаунта.", error);
    setAccountMessage("Не вдалося завершити сесію. Сховище браузера недоступне.");
  }
});
