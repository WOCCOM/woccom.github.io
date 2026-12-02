/* WOCCOM site script. The pages read fine without it; it adds four conveniences. */
(function () {
  "use strict";

  /* 1. Menu button on small screens. */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll(".site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* 2. Photos that have not been supplied yet.
        Each photo slot holds an <img> and a placeholder. If the image file
        does not exist, the image is hidden and the placeholder shows.
        To add a photo, save it under the file name in the <img src>. */
  document.querySelectorAll("[data-photo] img").forEach(function (img) {
    var slot = img.closest("[data-photo]");
    function missing() { img.hidden = true; }
    function loaded() {
      var empty = slot.querySelector(".portrait-empty");
      if (empty) { empty.hidden = true; }
    }
    if (img.complete) {
      if (img.naturalWidth === 0) { missing(); } else { loaded(); }
    } else {
      img.addEventListener("error", missing);
      img.addEventListener("load", loaded);
    }
  });

  /* 3. Long abstracts are shortened, with a button to read the rest. */
  var count = 0;
  document.querySelectorAll(".abstract:not(.is-pending)").forEach(function (box) {
    var lineHeight = parseFloat(getComputedStyle(box).lineHeight) || 27;
    if (box.scrollHeight <= lineHeight * 6.5) { return; }
    count += 1;
    box.id = box.id || "abstract-" + count;
    box.classList.add("is-clamped");
    var button = document.createElement("button");
    button.type = "button";
    button.className = "abstract-toggle";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", box.id);
    button.textContent = "Read full abstract";
    button.addEventListener("click", function () {
      var clamped = box.classList.toggle("is-clamped");
      button.setAttribute("aria-expanded", clamped ? "false" : "true");
      button.textContent = clamped ? "Read full abstract" : "Show less";
    });
    box.insertAdjacentElement("afterend", button);
  });

  /* 4. Social media logos.
        Each social link has an empty icon slot, e.g. data-logo="images/social/linkedin".
        If images/social/linkedin.svg (or .png) exists it is shown beside the
        link text; if not, the link stays as text. Nothing else needs editing. */
  var slotsByLogo = {};
  document.querySelectorAll("[data-logo]").forEach(function (slot) {
    var base = slot.getAttribute("data-logo");
    (slotsByLogo[base] = slotsByLogo[base] || []).push(slot);
  });
  Object.keys(slotsByLogo).forEach(function (base) {
    var candidates = [base + ".svg", base + ".png"];
    function tryNext() {
      if (!candidates.length) { return; }
      var src = candidates.shift();
      var probe = new Image();
      probe.onload = function () {
        slotsByLogo[base].forEach(function (slot) {
          var img = document.createElement("img");
          img.src = src;
          img.alt = "";
          slot.appendChild(img);
          slot.hidden = false;
        });
      };
      probe.onerror = tryNext;
      probe.src = src;
    }
    tryNext();
  });
})();
