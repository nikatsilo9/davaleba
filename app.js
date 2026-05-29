const productImages = [
  "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
];

let currentImgIdx = 0;
let basketCount = 0;
let selectQty = 0;

const primaryDisplayImg = document.getElementById("primaryDisplayImg");
const mediaViewerThumbnails = document.getElementById("mediaViewerThumbnails");
const sliderPrevBtn = document.getElementById("sliderPrevBtn");
const sliderNextBtn = document.getElementById("sliderNextBtn");

const modalOverlayContainer = document.getElementById("modalOverlayContainer");
const modalDisplayImg = document.getElementById("modalDisplayImg");
const modalGalleryThumbnails = document.getElementById("modalGalleryThumbnails");
const modalCloseTrigger = document.getElementById("modalCloseTrigger");
const modalBackdropClick = document.getElementById("modalBackdropClick");
const modalPrevControl = document.getElementById("modalPrevControl");
const modalNextControl = document.getElementById("modalNextControl");

const toggleMenuBtn = document.getElementById("toggleMenuBtn");
const sideDrawerMenu = document.getElementById("sideDrawerMenu");
const sideDrawerOverlay = document.getElementById("sideDrawerOverlay");
const sideDrawerCloseBtn = document.getElementById("sideDrawerCloseBtn");

const basketTriggerBtn = document.getElementById("basketTriggerBtn");
const basketFlyoutMenu = document.getElementById("basketFlyoutMenu");
const basketBadgeCount = document.getElementById("basketBadgeCount");
const basketContentList = document.getElementById("basketContentList");
const basketActionArea = document.getElementById("basketActionArea");

const counterDecrementBtn = document.getElementById("counterDecrementBtn");
const counterIncrementBtn = document.getElementById("counterIncrementBtn");
const counterCurrentNum = document.getElementById("counterCurrentNum");
const submitPurchaseBtn = document.getElementById("submitPurchaseBtn");

function initViewer() {
  primaryDisplayImg.src = productImages[currentImgIdx];
  modalDisplayImg.src = productImages[currentImgIdx];
  buildThumbnails();
}

function buildThumbnails() {
  mediaViewerThumbnails.innerHTML = "";
  modalGalleryThumbnails.innerHTML = "";

  productImages.forEach((imgSrc, index) => {
    const mainThumb = document.createElement("div");
    mainThumb.classList.add("media-viewer__thumbnail-item");
    if (index === currentImgIdx) mainThumb.classList.add("active");
    mainThumb.innerHTML = `<img src="${imgSrc}" alt="Thumbnail ${index + 1}">`;
    mainThumb.addEventListener("click", () => changeActiveImage(index));
    mediaViewerThumbnails.appendChild(mainThumb);

    const modalThumb = document.createElement("div");
    modalThumb.classList.add("modal-gallery__thumbnail-item");
    if (index === currentImgIdx) modalThumb.classList.add("active");
    modalThumb.innerHTML = `<img src="${imgSrc}" alt="Modal Thumbnail ${index + 1}">`;
    modalThumb.addEventListener("click", () => changeActiveImage(index));
    modalGalleryThumbnails.appendChild(modalThumb);
  });
}

function changeActiveImage(index) {
  if (index < 0) index = productImages.length - 1;
  if (index >= productImages.length) index = 0;
  currentImgIdx = index;
  primaryDisplayImg.src = productImages[currentImgIdx];
  modalDisplayImg.src = productImages[currentImgIdx];
  
  document.querySelectorAll(".media-viewer__thumbnail-item").forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentImgIdx);
  });
  document.querySelectorAll(".modal-gallery__thumbnail-item").forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentImgIdx);
  });
}

sliderPrevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  changeActiveImage(currentImgIdx - 1);
});
sliderNextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  changeActiveImage(currentImgIdx + 1);
});
modalPrevControl.addEventListener("click", () => changeActiveImage(currentImgIdx - 1));
modalNextControl.addEventListener("click", () => changeActiveImage(currentImgIdx + 1));

primaryDisplayImg.addEventListener("click", () => {
  if (window.innerWidth > 640) {
    modalOverlayContainer.classList.add("open");
  }
});

function hideModal() {
  modalOverlayContainer.classList.remove("open");
}
modalCloseTrigger.addEventListener("click", hideModal);
modalBackdropClick.addEventListener("click", hideModal);

function openMenu() {
  sideDrawerMenu.classList.add("open");
  sideDrawerOverlay.classList.add("open");
}
function closeMenu() {
  sideDrawerMenu.classList.remove("open");
  sideDrawerOverlay.classList.remove("open");
}
toggleMenuBtn.addEventListener("click", openMenu);
sideDrawerCloseBtn.addEventListener("click", closeMenu);
sideDrawerOverlay.addEventListener("click", closeMenu);

basketTriggerBtn.addEventListener("click", () => {
  basketFlyoutMenu.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!basketTriggerBtn.contains(e.target) && !basketFlyoutMenu.contains(e.target)) {
    basketFlyoutMenu.classList.remove("open");
  }
});

counterIncrementBtn.addEventListener("click", () => {
  selectQty++;
  counterCurrentNum.textContent = selectQty;
});

counterDecrementBtn.addEventListener("click", () => {
  if (selectQty > 0) {
    selectQty--;
    counterCurrentNum.textContent = selectQty;
  }
});

submitPurchaseBtn.addEventListener("click", () => {
  if (selectQty > 0) {
    basketCount += selectQty;
    selectQty = 0;
    counterCurrentNum.textContent = selectQty;
    updateBasketUI();
  }
});

function updateBasketUI() {
  if (basketCount > 0) {
    basketBadgeCount.textContent = basketCount;
    basketBadgeCount.classList.add("visible");

    basketContentList.innerHTML = `
      <div class="basket-item">
        <img class="basket-item__img" src="${productImages[0]}" alt="Product Image">
        <div class="basket-item__info">
          <p class="basket-item__name">Fall Limited Edition Sneakers</p>
          <p class="basket-item__price">$125.00 x ${basketCount} <strong>$${(125.00 * basketCount).toFixed(2)}</strong></p>
        </div>
        <button class="basket-item__delete-btn" id="clearBasketItem">
          <svg viewBox="0 0 14 16" xmlns="http://www.w3.org/2000/svg"><path d="M0 2.625V4.h1v10.5A1.5 1.5 0 0 0 2.5 16h9a1.5 1.5 0 0 0 1.5-1.5V4h1V2.625H0zm3.5 11.875a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 1 0v8a.5.5 0 0 1-.5.5zm3.5 0a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 1 0v8a.5.5 0 0 1-.5.5zm3.5 0a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 1 0v8a.5.5 0 0 1-.5.5zM10.5 0h-7a.5.5 0 0 0-.5.5V2h8V.5a.5.5 0 0 0-.5-.5z" fill="#C3CAD9"/></svg>
        </button>
      </div>
    `;
    basketActionArea.style.display = "block";

    document.getElementById("clearBasketItem").addEventListener("click", () => {
      basketCount = 0;
      updateBasketUI();
    });
  } else {
    basketBadgeCount.classList.remove("visible");
    basketBadgeCount.textContent = "0";
    basketContentList.innerHTML = `<p class="basket-empty-message">Your cart is empty.</p>`;
    basketActionArea.style.display = "none";
  }
}

initViewer();