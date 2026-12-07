(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "sealedsponsor-analytics-v1";
  var SAMPLE = [
    "SPONSORSHIP AGREEMENT — Brand: NovaDrink. Creator fee USD 4,500, paid Net 90 after campaign ends.",
    "Brand receives perpetual, unlimited usage rights in all media now known or later devised.",
    "Creator grants category exclusivity for 12 months and shall not promote competing drinks.",
    "Creator will provide unlimited revisions until Brand gives final approval in its sole discretion.",
    "Brand may cancel at any time without cause. Contact: deals@novadrink.example, +1 555 010 2233.",
    "Payout wallet 0x1234567890abcdef1234567890abcdef12345678."
  ].join("\n");

  function loadStats() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function saveStats(s) { localStorage.setItem(KEY, JSON.stringify(s)); }

  function renderStats() {
    var s = loadStats();
    $("statReviews").textContent = s.reviews || 0;
    $("statRedactions").textContent = s.redactions || 0;
    $("statFlags").textContent = s.flags || 0;
    $("analytics").innerHTML = [
      [s.reviews || 0, "total reviews"],
      [s.uniqueDays ? Object.keys(s.uniqueDays).length : 0, "active days"],
      [s.redactions || 0, "private items sealed"],
      [s.shares || 0, "summaries copied/downloaded"]
    ].map(function (x) { return "<div><strong>" + x[0] + "</strong><span>" + x[1] + "</span></div>"; }).join("");
  }

  function analyze() {
    var text = $("input").value.trim();
    if (!text) { $("score").textContent = "Paste a document first."; return; }
    var r = window.SealedSponsor.analyze(text);
    $("score").textContent = r.verdict + " · " + r.score + "/100";
    $("flags").innerHTML = r.flags.length ? r.flags.map(function (f) {
      return '<div class="flag ' + f.level + '"><b>' + f.title + "</b><span>" + f.advice + "</span></div>";
    }).join("") : '<p class="hint">No risky clauses detected.</p>';
    $("output").textContent = r.summary;
    var s = loadStats();
    s.reviews = (s.reviews || 0) + 1;
    s.redactions = (s.redactions || 0) + r.redactionTotal;
    s.flags = (s.flags || 0) + r.flags.length;
    s.uniqueDays = s.uniqueDays || {};
    s.uniqueDays[new Date().toISOString().slice(0, 10)] = true;
    saveStats(s); renderStats();
  }

  $("analyzeBtn").addEventListener("click", analyze);
  $("sampleBtn").addEventListener("click", function () { $("input").value = SAMPLE; analyze(); });
  $("clearBtn").addEventListener("click", function () {
    $("input").value = ""; $("score").textContent = "—";
    $("flags").innerHTML = '<p class="hint">Your risk flags will appear here.</p>';
    $("output").textContent = "Run a review to generate a summary you can safely share.";
  });
  function shared() { var s = loadStats(); s.shares = (s.shares || 0) + 1; saveStats(s); renderStats(); }
  $("copyBtn").addEventListener("click", function () {
    if (navigator.clipboard) navigator.clipboard.writeText($("output").textContent);
    shared();
  });
  $("downloadBtn").addEventListener("click", function () {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([$("output").textContent], { type: "text/plain" }));
    a.download = "sealedsponsor-summary.txt"; a.click(); shared();
  });
  renderStats();
})();
