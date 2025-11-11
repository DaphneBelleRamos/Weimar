/* ---------- POPUP (Standard Intro) ---------- */
const POPUP_SEEN_FLAG = 'weimarIntroPopupSeen';
const popup = document.getElementById("intro-popup");
const closePopup = document.getElementById("close-popup");

// 1️⃣ Check if the popup has been seen in this browser session
if (sessionStorage.getItem(POPUP_SEEN_FLAG) === 'true') {
  if (popup) popup.style.display = 'none';
} else {
  if (popup) popup.style.display = 'flex';
}

// 2️⃣ Close button logic
if (closePopup) {
  closePopup.addEventListener("click", () => {
    if (popup) popup.style.display = "none";
    // Save flag only for this session (not permanently)
    sessionStorage.setItem(POPUP_SEEN_FLAG, 'true');
  });
}

/* ---------- TOOLTIP & ICON LOGIC ---------- */

// Find the tooltip and its new parts
const tooltip = document.getElementById("tooltip");
const tooltipImg = document.getElementById("tooltip-img");
const tooltipTitle = document.getElementById("tooltip-title");
const tooltipBody = document.getElementById("tooltip-body");

const icons = document.querySelectorAll(".icon");
const customTrigger = document.getElementById("custom-trigger");
const customPopup = document.getElementById("custom-popup");

icons.forEach(icon => {
  // Check if it's the custom icon, skip standard tooltip logic if so
  if (icon.id === 'custom-trigger') return; 

  // Standard Tooltip Logic (for red dots)
  icon.addEventListener("mousemove", e => {
    
    // 1. Get the text from the icon's data attribute
    const title = icon.dataset.title;
    const text = icon.dataset.text;
    
    // 2. Determine the image source for the tooltip
    const tooltipImageOverride = icon.dataset.tooltipImg; // Check for the new attribute

    let imgSrc;
    if (tooltipImageOverride) {
      imgSrc = tooltipImageOverride; // Use the override if provided
    } else {
      // Fallback to the larger landmark image if no override is specified
      const parentLandmark = icon.closest('.landmark');
      const landmarkImgElement = parentLandmark ? parentLandmark.querySelector('.landmark-img') : null;
      imgSrc = landmarkImgElement ? landmarkImgElement.src : ''; 
    }

    // 3. Populate the tooltip parts
    if (tooltipTitle) tooltipTitle.textContent = title;
    if (tooltipBody) tooltipBody.textContent = text;
    if (tooltipImg) tooltipImg.src = imgSrc;

    // 4. Show and position the tooltip
    if (tooltip) {
      tooltip.style.display = "flex";
  
      // Calculate potential position
      let xPos = e.pageX + 15;
      let yPos = e.pageY - 20;

      // Get viewport dimensions
     const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Get tooltip dimensions (needs to be visible to get accurate dimensions)
      // Temporarily make it visible to measure, then re-hide if needed.
      // Or better, set opacity 0, display flex, measure, then set opacity 1.
      tooltip.style.visibility = 'hidden'; // Make it invisible but layout
      tooltip.style.display = 'flex'; // Ensure flex layout for measurement
      const tooltipRect = tooltip.getBoundingClientRect();
      tooltip.style.visibility = ''; // Reset visibility

      // Adjust if it goes off the right side
     if (xPos + tooltipRect.width > viewportWidth - 20) { // -20 for a small margin
       xPos = e.pageX - tooltipRect.width - 15; // Position to the left of the cursor
      }

      // Adjust if it goes off the bottom side
      if (yPos + tooltipRect.height > viewportHeight - 20) { // -20 for a small margin
        yPos = viewportHeight - tooltipRect.height - 20; // Position it just above the bottom
       if (yPos < 0) yPos = 0; // Ensure it doesn't go off the top either
      }

      // Apply final positions
     tooltip.style.left = xPos + "px";
      tooltip.style.top = yPos + "px";
    }
  });

  icon.addEventListener("mouseleave", () => {
    if (tooltip) tooltip.style.display = "none";
    if (tooltipImg) tooltipImg.src = '';
  });
});

/* ---------- CUSTOM SPEECH BUBBLE LOGIC (CLICK TOGGLE) ---------- */

if (customTrigger && customPopup) {
    // ✅ NEW: Add a click event listener for toggle behavior
    customTrigger.addEventListener("click", () => {
        // toggle() switches the 'active' class on and off with each click
        customPopup.classList.toggle('active');
        
        // Hide standard tooltip if it's visible
        tooltip.style.display = "none";
    });
    
    // All previous mouseenter and mouseleave listeners are removed
    // to ensure the popup only responds to clicks.
}

const closeAboutPopup = document.getElementById("close-about-popup");

if (closeAboutPopup && customPopup) {
  closeAboutPopup.addEventListener("click", () => {
    customPopup.classList.remove('active');
  });
}
/* ---------- ARROWS (PAGE SWITCHING) ---------- */

const arrowBuchenwald = document.getElementById("arrow-buchenwald");
if (arrowBuchenwald) {
  arrowBuchenwald.onclick = () => {
    window.location.href = "buchenwald.html";
  };
}

const arrowBack = document.getElementById("arrow-back");
if (arrowBack) {
  arrowBack.onclick = () => {
    window.location.href = "index.html";
  };
}