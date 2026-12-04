(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (window.scrollY > 24) {
      header.classList.add("is-stuck");
    } else {
      header.classList.remove("is-stuck");
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
    });

    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Apri il menu");
      }
    });
  }

  var revealTargets = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  var formatNumber = function (value, decimals) {
    var rounded = Number(value).toFixed(decimals);
    var parts = rounded.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return parts.join(",");
  };

  var donationExample = document.querySelector("[data-donation-example]");
  if (donationExample) {
    var donationPhotos = document.querySelectorAll("[data-donation-photo]");
    var donationValue = donationExample.querySelector("[data-donation-value]");
    var donationCount = donationExample.querySelector("[data-donation-count]");
    var pathCost = Number(donationExample.getAttribute("data-path-cost"));
    var updateDonationExample = function () {
      var selection = donationExample.querySelector("input:checked").value;
      var amount = Number(selection);
      donationValue.textContent = formatNumber(amount, 0) + " €";
      donationCount.textContent = formatNumber(pathCost / amount, 0);
      donationPhotos.forEach(function (photo) {
        var current = photo.getAttribute("data-donation-photo") === selection;
        photo.classList.toggle("is-current", current);
        photo.setAttribute("aria-hidden", String(!current));
      });
    };

    updateDonationExample();
    donationExample.addEventListener("change", updateDonationExample);
    donationExample.hidden = false;
  }

  var animateCounter = function (el) {
    var target = parseFloat(el.getAttribute("data-value"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var duration = 1400;
    var start = null;

    if (document.documentElement.classList.contains("calm")) {
      el.textContent = formatNumber(target, decimals);
      return;
    }

    var step = function (timestamp) {
      if (document.documentElement.classList.contains("calm")) {
        el.textContent = formatNumber(target, decimals);
        return;
      }
      if (start === null) {
        start = timestamp;
      }
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(target * eased, decimals);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = formatNumber(target, decimals);
      }
    };

    window.requestAnimationFrame(step);
  };

  var counters = document.querySelectorAll("[data-counter]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    counters.forEach(function (el) {
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      el.textContent = formatNumber(parseFloat(el.getAttribute("data-value")), decimals);
    });
  } else {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").replace("#", "");
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              var matches = link.getAttribute("href") === "#" + entry.target.id;
              if (matches) {
                link.setAttribute("aria-current", "true");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (section) {
      activeObserver.observe(section);
    });
  }

  var sensoryToggle = document.querySelector("[data-sensory-toggle]");
  var sensoryLabel = sensoryToggle
    ? sensoryToggle.querySelector(".sensory-toggle__label")
    : null;

  var isCalm = function () {
    return document.documentElement.classList.contains("calm");
  };

  var finishCounters = function () {
    counters.forEach(function (el) {
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      el.textContent = formatNumber(parseFloat(el.getAttribute("data-value")), decimals);
    });
  };

  var reflectCalm = function (on) {
    if (sensoryToggle) {
      sensoryToggle.setAttribute("aria-pressed", String(on));
      sensoryToggle.setAttribute(
        "aria-label",
        on ? "Riattiva gli stimoli visivi e il movimento" : "Attenua gli stimoli visivi e il movimento"
      );
      if (sensoryLabel) {
        sensoryLabel.textContent = on ? "Stimoli ridotti" : "Attenua gli stimoli";
      }
    }
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
    if (on) {
      finishCounters();
    }
  };

  if (sensoryToggle) {
    reflectCalm(isCalm());
    sensoryToggle.addEventListener("click", function () {
      var on = document.documentElement.classList.toggle("calm");
      try {
        window.localStorage.setItem("csb-calm", on ? "1" : "0");
      } catch (e) {}
      reflectCalm(on);
    });
  }

  var sensoryDemo = document.querySelector("[data-sensory-demo]");
  if (sensoryDemo) {
    var stage = sensoryDemo.querySelector("[data-sensory-stage]");
    var readout = sensoryDemo.querySelector("[data-sensory-readout]");
    var inputs = {};
    var presets = Array.prototype.slice.call(
      sensoryDemo.querySelectorAll("[data-preset]")
    );

    Array.prototype.forEach.call(
      sensoryDemo.querySelectorAll("[data-sensory]"),
      function (input) {
        inputs[input.getAttribute("data-sensory")] = input;
        input.addEventListener("input", updateDemo);
      }
    );

    presets.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var values = btn.getAttribute("data-preset").split(",");
        inputs.l.value = values[0];
        inputs.s.value = values[1];
        inputs.t.value = values[2];
        updateDemo();
      });
    });

    function updateDemo() {
      var l = Number(inputs.l.value);
      var s = Number(inputs.s.value);
      var t = Number(inputs.t.value);

      stage.style.setProperty("--l", String(l / 100));
      stage.style.setProperty("--s", String(s / 100));
      stage.style.setProperty("--t", String(t / 100));

      inputs.l.nextElementSibling.textContent = l + "%";
      inputs.s.nextElementSibling.textContent = s + "%";
      inputs.t.nextElementSibling.textContent = t + "%";

      if (readout) {
        readout.textContent = "Luce " + l + " · Suono " + s + " · Tocco " + t;
      }

      presets.forEach(function (btn) {
        var values = btn.getAttribute("data-preset").split(",");
        btn.setAttribute(
          "aria-pressed",
          String(
            l === Number(values[0]) &&
              s === Number(values[1]) &&
              t === Number(values[2])
          )
        );
      });
    }

    updateDemo();
  }

  var socioForm = document.querySelector("[data-socio-form]");
  if (socioForm) {
    var formError = socioForm.querySelector("[data-form-error]");
    var formDone = socioForm.querySelector("[data-form-done]");

    socioForm.addEventListener("submit", function (event) {
      event.preventDefault();
      formDone.hidden = true;

      var invalid = Array.prototype.filter.call(socioForm.elements, function (el) {
        return el.willValidate && !el.checkValidity();
      });
      Array.prototype.forEach.call(socioForm.elements, function (el) {
        if (el.willValidate) el.setAttribute("aria-invalid", String(invalid.indexOf(el) !== -1));
      });
      if (invalid.length) {
        formError.textContent = "Controlla i campi evidenziati: " + invalid.length + (invalid.length === 1 ? " campo da completare o correggere." : " campi da completare o correggere.");
        formError.hidden = false;
        invalid[0].focus();
        return;
      }
      formError.hidden = true;

      var lines = ["Richiesta di ammissione a socio — Chirurgia Senza Barriere APS", ""];
      Array.prototype.forEach.call(socioForm.elements, function (el) {
        if (!el.name) return;
        if (el.type === "checkbox") {
          lines.push(el.name + ": " + (el.checked ? "sì" : "no"));
        } else {
          lines.push(el.name + ": " + el.value.trim());
        }
      });
      lines.push("", "Il/La sottoscritto/a conferma le dichiarazioni di adesione riportate nel modulo sul sito.");

      var name = socioForm.elements["Nome"].value.trim() + " " + socioForm.elements["Cognome"].value.trim();
      window.location.href =
        "mailto:" + socioForm.getAttribute("data-to") +
        "?subject=" + encodeURIComponent("Domanda di ammissione a socio — " + name) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      formDone.hidden = false;
    });
  }

  var copyButtons = document.querySelectorAll("[data-copy]");
  Array.prototype.forEach.call(copyButtons, function (btn) {
    btn.addEventListener("click", function () {
      var target = document.querySelector(
        '[data-copy-value="' + btn.getAttribute("data-copy") + '"]'
      );
      if (!target) return;
      var text = target.textContent.trim();

      var done = function () {
        var original = btn.getAttribute("data-label") || btn.textContent;
        btn.setAttribute("data-label", original);
        btn.textContent = "Copiato ✓";
        btn.classList.add("is-copied");
        window.setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove("is-copied");
        }, 2200);
      };

      var fallback = function () {
        var field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try {
          document.execCommand("copy");
          done();
        } catch (e) {}
        document.body.removeChild(field);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  });

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
