const folders = Array.from(document.querySelectorAll(".folder-tab"));
const slots = [
  { top: "95px", zIndex: "10" },
  { top: "112px", zIndex: "20" },
  { top: "129px", zIndex: "30" },
  { top: "146px", zIndex: "40" },
];

const mobileMedia = window.matchMedia("(max-width: 768px)");
const folderBackgroundColors = {
  main: "#382142",
  catalog: "#382142",
  branches: "#78805a",
  events: "#b1a5b7",
};
const libraryScreen = document.querySelector(".library-screen");

function applySlot(folder, slotNumber) {
  if (mobileMedia.matches) {
    folder.style.top = folder.classList.contains("is-active") ? "" : "120px";
    folder.style.zIndex = folder.classList.contains("is-active") ? "40" : "10";
    folder.style.left = "";
    folder.style.right = "";
    return;
  }

  const slot = slots[slotNumber - 1];
  folder.dataset.slot = String(slotNumber);
  folder.style.top = folder.classList.contains("is-active") ? "" : slot.top;
  folder.style.zIndex = slot.zIndex;
}

function setActive(folder) {
  folders.forEach((item) => {
    const isActive = item === folder;
    item.classList.toggle("is-active", isActive);
    applySlot(item, Number(item.dataset.slot));

    const label = item.querySelector(".folder-tab__label");
    const content = item.querySelector(".folder-tab__content");
    if (label) {
      label.setAttribute("aria-pressed", String(isActive));
    }
    if (content) {
      content.hidden = !isActive;
    }
  });

  const backgroundColor = folderBackgroundColors[folder.dataset.folder];
  document.body.style.backgroundColor = backgroundColor;
  libraryScreen.style.backgroundColor = backgroundColor;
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

const initiallyActiveFolder = folders.find((folder) => folder.classList.contains("is-active"));
if (initiallyActiveFolder) {
  setActive(initiallyActiveFolder);
}

mobileMedia.addEventListener("change", () => {
  if (!mobileMedia.matches) {
    const activeFolder = folders.find((folder) => folder.classList.contains("is-active"));
    const frontFolder = folders.find((folder) => Number(folder.dataset.slot) === 4);
    if (activeFolder && frontFolder && activeFolder !== frontFolder) {
      const activeSlot = Number(activeFolder.dataset.slot);
      applySlot(activeFolder, 4);
      applySlot(frontFolder, activeSlot);
    }
  }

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

const libraryBranches = [
  { id: "1", name: "Центральна філія", address: "вул. Хрещатик, 22" },
  { id: "2", name: "Подільська філія", address: "вул. Сагайдачного, 41" },
  { id: "3", name: "Печерська філія", address: "вул. Князів Острозьких, 3" },
  { id: "4", name: "Оболонська філія", address: "просп. Оболонський, 16" },
  { id: "5", name: "Лівобережна філія", address: "вул. Раїси Окіпної, 4" },
];

const libraryBooks = [
  { id: "kobzar", title: "Кобзар", author: "Тарас Шевченко", cover: "#704b3b", stock: [[2, 0], [1, 0], [0, 1], [0, 0], [1, 0]] },
  { id: "shadows", title: "Тіні забутих предків", author: "Михайло Коцюбинський", cover: "#53705d", stock: [[0, 0], [0, 0], [1, 0], [0, 0], [0, 0]] },
  { id: "forest-song", title: "Лісова пісня", author: "Леся Українка", cover: "#486b62", stock: [[1, 1], [0, 0], [0, 0], [2, 0], [0, 0]] },
  { id: "the-city", title: "Місто", author: "Валер'ян Підмогильний", cover: "#78634d", stock: [[0, 0], [2, 0], [0, 0], [0, 0], [1, 0]] },
  { id: "zakhar-berkut", title: "Захар Беркут", author: "Іван Франко", cover: "#756044", stock: [[1, 0], [1, 1], [0, 0], [0, 0], [0, 0]] },
  { id: "little-prince", title: "Маленький принц", author: "Антуан де Сент-Екзюпері", cover: "#526786", stock: [[1, 0], [0, 0], [1, 0], [0, 0], [2, 0]] },
  { id: "1984", title: "1984", author: "Джордж Орвелл", cover: "#823f43", stock: [[0, 0], [0, 1], [2, 0], [1, 0], [0, 0]] },
  { id: "pride-and-prejudice", title: "Гордість і упередження", author: "Джейн Остін", cover: "#886b73", stock: [[0, 0], [1, 0], [0, 0], [0, 0], [0, 0]] },
  { id: "the-hobbit", title: "Гобіт, або Туди і звідти", author: "Джон Рональд Руел Толкін", cover: "#61704b", stock: [[1, 0], [0, 0], [0, 0], [1, 0], [1, 0]] },
  { id: "alice", title: "Аліса в Країні Див", author: "Льюїс Керрол", cover: "#655681", stock: [[0, 0], [0, 0], [1, 0], [0, 0], [0, 0]] },
];

const inventoryStorageKey = "librar_inventory";
const favoritesStorageKey = "librar_favorites";
const reservationsStorageKey = "librar_reservations";
const catalogGrid = document.querySelector(".catalog-grid");
const catalogSearchInput = document.querySelector(".catalog-search__input");
const catalogBranchFilter = document.querySelector("#catalog-branch-filter");
const catalogStatus = document.querySelector(".catalog-status");
const homeButton = document.querySelector(".topbar__icon--home");
const searchButton = document.querySelector(".topbar__icon--search");
const catalogFolder = document.querySelector('.folder-tab[data-folder="catalog"]');
const mainFolder = document.querySelector('.folder-tab[data-folder="main"]');
const favoritesButton = document.querySelector(".topbar__icon--favorites");
const favoritesCount = document.querySelector(".favorites-count");
const favoritesOverlay = document.querySelector(".favorites-overlay");
const favoritesDialog = document.querySelector(".favorites-dialog");
const favoritesCloseButton = document.querySelector(".favorites-dialog__close");
const favoritesList = document.querySelector(".favorites-list");
const favoritesMessage = document.querySelector(".favorites-message");
const reservationOverlay = document.querySelector(".reservation-overlay");
const reservationDialog = document.querySelector(".reservation-dialog");
const reservationCloseButton = document.querySelector(".reservation-dialog__close");
const reservationForm = document.querySelector(".reservation-form");
const reservationBookTitle = document.querySelector(".reservation-book-title");
const reservationMessage = document.querySelector(".reservation-message");
const reservationBranchSelect = reservationForm.querySelector('[name="branchId"]');

function createInitialInventory() {
  const inventory = {};
  libraryBooks.forEach((book) => {
    inventory[book.id] = {};
    libraryBranches.forEach((branch, index) => {
      inventory[book.id][branch.id] = {
        available: book.stock[index][0],
        reservedByOthers: book.stock[index][1],
        reservedByReaders: 0,
      };
    });
  });
  return inventory;
}

function validateInventory(inventory) {
  return Boolean(
    inventory &&
      typeof inventory === "object" &&
      libraryBooks.every((book) =>
        libraryBranches.every((branch) => {
          const stock = inventory[book.id] && inventory[book.id][branch.id];
          return (
            stock &&
            Number.isInteger(stock.available) &&
            stock.available >= 0 &&
            Number.isInteger(stock.reservedByOthers) &&
            stock.reservedByOthers >= 0 &&
            Number.isInteger(stock.reservedByReaders) &&
            stock.reservedByReaders >= 0
          );
        }),
      ),
  );
}

function readInventory() {
  const storedInventory = localStorage.getItem(inventoryStorageKey);
  if (storedInventory === null) {
    const inventory = createInitialInventory();
    localStorage.setItem(inventoryStorageKey, JSON.stringify(inventory));
    return inventory;
  }

  const inventory = JSON.parse(storedInventory);
  if (!validateInventory(inventory)) {
    throw new Error("Стан залишків книг має некоректний формат.");
  }
  return inventory;
}

function readFavorites() {
  const storedFavorites = localStorage.getItem(favoritesStorageKey);
  if (storedFavorites === null) {
    return new Set();
  }

  const favorites = JSON.parse(storedFavorites);
  const validBookIds = new Set(libraryBooks.map((book) => book.id));
  if (!Array.isArray(favorites) || favorites.some((bookId) => !validBookIds.has(bookId))) {
    throw new Error("Список обраних книг має некоректний формат.");
  }
  return new Set(favorites);
}

function saveFavorites(favorites) {
  localStorage.setItem(favoritesStorageKey, JSON.stringify(Array.from(favorites)));
}

function readReservations() {
  const storedReservations = localStorage.getItem(reservationsStorageKey);
  if (storedReservations === null) {
    return [];
  }

  const reservations = JSON.parse(storedReservations);
  if (
    !Array.isArray(reservations) ||
    reservations.some(
      (reservation) =>
        !reservation ||
        typeof reservation.bookId !== "string" ||
        typeof reservation.branchId !== "string" ||
        typeof reservation.visitDate !== "string" ||
        typeof reservation.visitTime !== "string" ||
        !libraryBooks.some((book) => book.id === reservation.bookId) ||
        !libraryBranches.some((branch) => branch.id === reservation.branchId),
    )
  ) {
    throw new Error("Список бронювань має некоректний формат.");
  }
  return reservations;
}

function saveReservations(reservations) {
  localStorage.setItem(reservationsStorageKey, JSON.stringify(reservations));
}

function formatCopies(count) {
  if (count === 1) {
    return "1 примірник";
  }
  if (count > 1 && count < 5) {
    return `${count} примірники`;
  }
  return `${count} примірників`;
}

function bookAvailability(bookId, inventory) {
  const branchStocks = Object.values(inventory[bookId]);
  const availableBranches = branchStocks.filter((stock) => stock.available > 0).length;
  const totalAvailable = branchStocks.reduce((total, stock) => total + stock.available, 0);
  const totalReserved = branchStocks.reduce(
    (total, stock) => total + stock.reservedByOthers + stock.reservedByReaders,
    0,
  );

  if (availableBranches > 0) {
    return {
      text: `В наявності у ${availableBranches} ${availableBranches === 1 ? "філії" : "філіях"} · ${formatCopies(totalAvailable)}`,
      className: "is-available",
      available: true,
    };
  }
  if (totalReserved > 0) {
    return { text: "Заброньовано", className: "is-reserved", available: false };
  }
  return { text: "Немає в наявності", className: "is-unavailable", available: false };
}

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function updateFavoritesCount(favorites) {
  favoritesCount.textContent = String(favorites.size);
  favoritesCount.hidden = favorites.size === 0;
  favoritesButton.setAttribute(
    "aria-label",
    favorites.size ? `Обране, книг: ${favorites.size}` : "Обране",
  );
}

function renderCatalog() {
  try {
    const inventory = readInventory();
    const favorites = readFavorites();
    const query = catalogSearchInput.value.trim().toLocaleLowerCase("uk");
    const branchId = catalogBranchFilter.value;
    const matchingBooks = libraryBooks.filter((book) => {
      const matchesQuery = `${book.title} ${book.author}`.toLocaleLowerCase("uk").includes(query);
      const matchesBranch =
        branchId === "all" || inventory[book.id][branchId].available > 0;
      return matchesQuery && matchesBranch;
    });

    catalogGrid.replaceChildren();
    matchingBooks.forEach((book) => {
      const availability = bookAvailability(book.id, inventory);
      const card = document.createElement("article");
      card.className = "catalog-card";

      const cover = document.createElement("div");
      cover.className = "book-cover";
      cover.style.backgroundColor = book.cover;
      cover.append(createTextElement("span", "book-cover__title", book.title));

      const details = document.createElement("div");
      details.className = "catalog-card__details";
      details.append(
        createTextElement("h2", "catalog-card__title", book.title),
        createTextElement("span", "catalog-card__author", book.author),
      );
      const availabilityElement = createTextElement(
        "span",
        `catalog-card__availability ${availability.className}`,
        availability.text,
      );
      details.append(availabilityElement);

      const actions = document.createElement("div");
      actions.className = "catalog-card__actions";
      const favoriteButton = createTextElement(
        "button",
        `book-favorite${favorites.has(book.id) ? " is-favorite" : ""}`,
        favorites.has(book.id) ? "★" : "☆",
      );
      favoriteButton.type = "button";
      favoriteButton.setAttribute("aria-pressed", String(favorites.has(book.id)));
      favoriteButton.setAttribute(
        "aria-label",
        favorites.has(book.id) ? `Видалити «${book.title}» з обраного` : `Додати «${book.title}» до обраного`,
      );
      favoriteButton.addEventListener("click", () => toggleFavorite(book.id));
      actions.append(favoriteButton);
      details.append(actions);
      card.append(cover, details);
      catalogGrid.append(card);
    });

    catalogStatus.textContent = `Знайдено книг: ${matchingBooks.length}`;
    updateFavoritesCount(favorites);
  } catch (error) {
    console.error("Не вдалося завантажити каталог.", error);
    catalogGrid.replaceChildren();
    catalogStatus.textContent = "Не вдалося завантажити каталог зі сховища браузера.";
  }
}

function toggleFavorite(bookId) {
  try {
    const favorites = readFavorites();
    if (favorites.has(bookId)) {
      favorites.delete(bookId);
    } else {
      favorites.add(bookId);
    }
    saveFavorites(favorites);
    renderCatalog();
    if (!favoritesOverlay.hidden) {
      renderFavorites();
    }
  } catch (error) {
    console.error("Не вдалося оновити список обраного.", error);
    catalogStatus.textContent = "Не вдалося зберегти зміни в обраному.";
    favoritesMessage.textContent = "Не вдалося зберегти зміни в обраному.";
  }
}

function renderFavorites() {
  try {
    const favorites = readFavorites();
    const inventory = readInventory();
    favoritesList.replaceChildren();
    updateFavoritesCount(favorites);

    const favoriteBooks = libraryBooks.filter((book) => favorites.has(book.id));
    if (favoriteBooks.length === 0) {
      favoritesList.append(createTextElement("p", "favorites-empty", "Поки що тут немає книг. Додайте їх з каталогу."));
      return;
    }

    favoriteBooks.forEach((book) => {
      const availability = bookAvailability(book.id, inventory);
      const item = document.createElement("article");
      item.className = "favorites-item";
      const info = document.createElement("div");
      info.className = "favorites-item__info";
      info.append(
        createTextElement("strong", "", book.title),
        createTextElement("span", "", book.author),
        createTextElement("span", "", availability.text),
      );

      const reserveButton = createTextElement(
        "button",
        "favorites-reserve",
        availability.available ? "Забронювати" : "Усі примірники заброньовані",
      );
      reserveButton.type = "button";
      reserveButton.disabled = !availability.available;
      if (availability.available) {
        reserveButton.addEventListener("click", () => openReservation(book.id));
      }

      const removeButton = createTextElement("button", "favorites-remove", "Видалити");
      removeButton.type = "button";
      removeButton.setAttribute("aria-label", `Видалити «${book.title}» з обраного`);
      removeButton.addEventListener("click", () => toggleFavorite(book.id));
      item.append(info, reserveButton, removeButton);
      favoritesList.append(item);
    });
  } catch (error) {
    console.error("Не вдалося завантажити список обраного.", error);
    favoritesList.replaceChildren();
    favoritesMessage.textContent = "Не вдалося завантажити обране зі сховища браузера.";
  }
}

function openFavorites() {
  favoritesOverlay.hidden = false;
  favoritesMessage.textContent = "";
  renderFavorites();
  favoritesDialog.focus();
}

function closeFavorites() {
  favoritesOverlay.hidden = true;
  favoritesButton.focus();
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function branchAvailabilityText(stock, bookId, branchId) {
  if (stock.available > 0) {
    return `В наявності: ${formatCopies(stock.available)}`;
  }
  if (stock.reservedByOthers > 0) {
    return "Заброньовано іншим читачем";
  }
  if (stock.reservedByReaders > 0) {
    let account = null;
    try {
      if (localStorage.getItem("librar_is_authenticated") === "true") {
        account = readStoredAccount();
      }
    } catch (error) {
      console.error("Не вдалося перевірити профіль читача.", error);
    }
    const reservations = readReservations();
    const ownReservation = account && reservations.some(
      (reservation) =>
        reservation.bookId === bookId &&
        reservation.branchId === branchId &&
        reservation.readerEmail === account.email,
    );
    return ownReservation ? "Вже заброньовано вами" : "Заброньовано іншим читачем";
  }
  return "Немає в наявності";
}

function renderReservationBranches(bookId) {
  const inventory = readInventory();
  reservationBranchSelect.replaceChildren();
  let firstAvailableOption = null;

  libraryBranches.forEach((branch) => {
    const stock = inventory[bookId][branch.id];
    const option = document.createElement("option");
    option.value = branch.id;
    option.textContent = `${branch.name} — ${branchAvailabilityText(stock, bookId, branch.id)}`;
    option.disabled = stock.available === 0;
    if (!option.disabled && !firstAvailableOption) {
      firstAvailableOption = option;
    }
    reservationBranchSelect.append(option);
  });

  if (firstAvailableOption) {
    firstAvailableOption.selected = true;
  }
}

function openReservation(bookId) {
  const book = libraryBooks.find((item) => item.id === bookId);
  if (!book) {
    return;
  }

  try {
    const inventory = readInventory();
    if (!bookAvailability(bookId, inventory).available) {
      favoritesMessage.textContent = "Наразі немає доступних примірників цієї книги.";
      renderFavorites();
      return;
    }

    reservationForm.reset();
    reservationForm.elements.bookId.value = book.id;
    reservationBookTitle.textContent = `${book.title} — ${book.author}`;
    reservationForm.elements.visitDate.min = localDateString(new Date());
    reservationMessage.textContent = "";
    renderReservationBranches(book.id);
    reservationOverlay.hidden = false;
    reservationDialog.focus();
  } catch (error) {
    console.error("Не вдалося підготувати бронювання.", error);
    favoritesMessage.textContent = "Не вдалося завантажити залишки. Спробуйте ще раз.";
  }
}

function closeReservation() {
  reservationOverlay.hidden = true;
  favoritesDialog.focus();
}

function saveReservationState(inventory, reservations) {
  const previousInventory = localStorage.getItem(inventoryStorageKey);
  const previousReservations = localStorage.getItem(reservationsStorageKey);
  try {
    localStorage.setItem(inventoryStorageKey, JSON.stringify(inventory));
    localStorage.setItem(reservationsStorageKey, JSON.stringify(reservations));
  } catch (error) {
    try {
      if (previousInventory === null) {
        localStorage.removeItem(inventoryStorageKey);
      } else {
        localStorage.setItem(inventoryStorageKey, previousInventory);
      }
      if (previousReservations === null) {
        localStorage.removeItem(reservationsStorageKey);
      } else {
        localStorage.setItem(reservationsStorageKey, previousReservations);
      }
    } catch (rollbackError) {
      console.error("Не вдалося відновити дані після помилки бронювання.", rollbackError);
    }
    throw error;
  }
}

function renderAccountReservations(account) {
  const reservationList = document.querySelector(".account-reservations__list");
  try {
    const reservations = readReservations().filter(
      (reservation) =>
        reservation.status === "active" &&
        reservation.readerEmail === account.email,
    );
    reservationList.replaceChildren();
    if (reservations.length === 0) {
      reservationList.append(
        createTextElement("p", "account-reservations__empty", "У вас поки що немає активних бронювань."),
      );
      return;
    }

    reservations.forEach((reservation) => {
      const book = libraryBooks.find((item) => item.id === reservation.bookId);
      const branch = libraryBranches.find((item) => item.id === reservation.branchId);
      const item = createTextElement("p", "account-reservation", "");
      item.append(
        createTextElement("strong", "", book.title),
        document.createTextNode(
          `${branch.name} · ${branch.address} · ${reservation.visitDate} о ${reservation.visitTime} · Активна`,
        ),
      );
      reservationList.append(item);
    });
  } catch (error) {
    console.error("Не вдалося завантажити бронювання читача.", error);
    reservationList.replaceChildren(
      createTextElement("p", "account-reservations__empty", "Не вдалося завантажити бронювання."),
    );
  }
}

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
  renderAccountReservations(account);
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

catalogSearchInput.addEventListener("input", renderCatalog);
catalogBranchFilter.addEventListener("change", renderCatalog);
searchButton.addEventListener("click", () => {
  activateFolder(catalogFolder);
  catalogFolder.querySelector(".folder-tab__content").scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
  catalogSearchInput.focus({ preventScroll: true });
});
homeButton.addEventListener("click", () => activateFolder(mainFolder));
favoritesButton.addEventListener("click", openFavorites);
favoritesCloseButton.addEventListener("click", closeFavorites);
favoritesOverlay.addEventListener("click", (event) => {
  if (event.target === favoritesOverlay) {
    closeFavorites();
  }
});
reservationCloseButton.addEventListener("click", closeReservation);
reservationOverlay.addEventListener("click", (event) => {
  if (event.target === reservationOverlay) {
    closeReservation();
  }
});

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  reservationMessage.textContent = "";
  const submitButton = reservationForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;

  try {
    const formData = new FormData(reservationForm);
    const bookId = String(formData.get("bookId"));
    const branchId = String(formData.get("branchId"));
    const visitDate = String(formData.get("visitDate"));
    const visitTime = String(formData.get("visitTime"));
    if (visitDate < localDateString(new Date())) {
      reservationMessage.textContent = "Оберіть сьогоднішню або майбутню дату.";
      return;
    }

    const inventory = readInventory();
    const stock = inventory[bookId] && inventory[bookId][branchId];
    if (!stock || stock.available < 1) {
      renderReservationBranches(bookId);
      reservationMessage.textContent = "Цей примірник щойно забронювали. Оберіть іншу філію.";
      return;
    }

    const reservations = readReservations();
    const account =
      localStorage.getItem(authenticationStorageKey) === "true"
        ? readStoredAccount()
        : null;
    const reservation = {
      id: `${Date.now()}-${window.crypto.getRandomValues(new Uint32Array(1))[0]}`,
      bookId,
      branchId,
      visitDate,
      visitTime,
      readerEmail: account ? account.email : null,
      status: "active",
    };

    inventory[bookId][branchId] = {
      ...stock,
      available: stock.available - 1,
      reservedByReaders: stock.reservedByReaders + 1,
    };
    saveReservationState(inventory, [...reservations, reservation]);

    reservationOverlay.hidden = true;
    renderCatalog();
    renderFavorites();
    favoritesMessage.textContent = `Бронювання «${libraryBooks.find((book) => book.id === bookId).title}» підтверджено.`;
    favoritesDialog.focus();
    if (account) {
      renderAccountReservations(account);
    }
  } catch (error) {
    console.error("Не вдалося зберегти бронювання.", error);
    reservationMessage.textContent = "Не вдалося зберегти бронювання. Сховище браузера недоступне.";
  } finally {
    submitButton.disabled = false;
  }
});

document.addEventListener("keydown", (event) => {
  const activeDialog = !reservationOverlay.hidden
    ? reservationDialog
    : !favoritesOverlay.hidden
      ? favoritesDialog
      : null;
  if (!activeDialog) {
    return;
  }

  if (event.key === "Escape") {
    if (!reservationOverlay.hidden) {
      closeReservation();
    } else {
      closeFavorites();
    }
    return;
  }

  if (event.key === "Tab") {
    const focusableElements = Array.from(
      activeDialog.querySelectorAll("button:not([disabled]), input:not([disabled]), select:not([disabled])"),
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

window.addEventListener("storage", (event) => {
  if (
    event.key === inventoryStorageKey ||
    event.key === favoritesStorageKey ||
    event.key === reservationsStorageKey ||
    event.key === null
  ) {
    renderCatalog();
    if (!favoritesOverlay.hidden) {
      renderFavorites();
    }
    if (!reservationOverlay.hidden && reservationForm.elements.bookId.value) {
      renderReservationBranches(reservationForm.elements.bookId.value);
    }
    if (!accountOverlay.hidden && !accountProfile.hidden) {
      try {
        const account = readStoredAccount();
        if (account && localStorage.getItem(authenticationStorageKey) === "true") {
          renderAccountReservations(account);
        }
      } catch (error) {
        console.error("Не вдалося оновити бронювання з іншої вкладки.", error);
      }
    }
  }
});

try {
  readInventory();
  readFavorites();
  readReservations();
  renderCatalog();
} catch (error) {
  console.error("Не вдалося ініціалізувати каталог.", error);
  catalogStatus.textContent = "Каталог не вдалося ініціалізувати через помилку сховища.";
}
