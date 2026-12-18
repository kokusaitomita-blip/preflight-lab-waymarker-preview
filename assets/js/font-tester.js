(function () {
  "use strict";
  var G = window.WM_GLYPHS;
  var SET = new Set(G.codepoints);
  var input = document.getElementById("tt-input");
  var out = document.getElementById("tt-output");
  var status = document.getElementById("tt-status");

  function hex(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }
  function label(cp) {
    if (cp < 0x21 || (cp >= 0x7f && cp <= 0xa0)) return hex(cp); // control / invisible
    return String.fromCodePoint(cp) + " " + hex(cp);
  }

  function render() {
    var text = input.value;
    var chars = Array.from(text);
    out.textContent = "";
    var run = "";
    var missing = new Map();
    var supported = 0;
    chars.forEach(function (ch) {
      var cp = ch.codePointAt(0);
      if (ch === "\n") { run += ch; return; }
      if (SET.has(cp)) { run += ch; supported++; return; }
      if (run) { out.appendChild(document.createTextNode(run)); run = ""; }
      var s = document.createElement("span");
      s.className = "missing";
      s.textContent = ch;
      s.title = "Not in Waymarker Regular: " + hex(cp);
      s.setAttribute("data-cp", hex(cp));
      out.appendChild(s);
      missing.set(cp, (missing.get(cp) || 0) + 1);
    });
    if (run) out.appendChild(document.createTextNode(run));

    status.textContent = "";
    status.className = "status";
    if (chars.length === 0) {
      status.textContent = "Type something to preview it.";
      return;
    }
    if (missing.size === 0) {
      status.classList.add("ok");
      status.textContent = "All characters you typed are in Waymarker Regular.";
      return;
    }
    var n = 0;
    missing.forEach(function (c) { n += c; });
    status.classList.add("warn");
    status.appendChild(document.createTextNode(
      n + (n === 1 ? " character is" : " characters are") +
      " not in Waymarker Regular and " + (n === 1 ? "is" : "are") +
      " shown in a dashed box with a system font: "));
    var first = true;
    missing.forEach(function (count, cp) {
      if (!first) status.appendChild(document.createTextNode(", "));
      first = false;
      var c = document.createElement("span");
      c.className = "cp";
      c.textContent = label(cp);
      status.appendChild(c);
    });
    status.setAttribute("data-missing", String(missing.size));
  }

  function setSize(px) {
    out.style.fontSize = px + "px";
    out.style.lineHeight = (px * 1.5) + "px"; // 12 px grid x 1.5 stays a whole number
  }
  function setBg(v) {
    document.querySelectorAll(".stage").forEach(function (el) { el.setAttribute("data-bg", v); });
  }

  document.querySelectorAll('input[name="tt-size"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) setSize(parseInt(r.value, 10)); });
  });
  document.querySelectorAll('input[name="tt-bg"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) setBg(r.value); });
  });
  document.querySelectorAll("[data-insert]").forEach(function (b) {
    b.addEventListener("click", function () {
      input.value = input.value + (input.value ? " " : "") + b.getAttribute("data-insert");
      render();
      input.focus();
    });
  });
  input.addEventListener("input", render);

  // character list, generated from the font's cmap at build time
  var cs = document.getElementById("charset");
  document.getElementById("cs-count").textContent =
    G.count + " characters, read from the font file\u2019s character map (cmap). Hover or tap a cell for its code point.";
  G.groups.forEach(function (grp) {
    var h = document.createElement("h3");
    h.textContent = grp.label + " (" + grp.codepoints.length + ")";
    cs.appendChild(h);
    var grid = document.createElement("div");
    grid.className = "glyphs";
    grp.codepoints.forEach(function (cp) {
      var cell = document.createElement("div");
      cell.className = "glyph";
      cell.title = hex(cp);
      var g = document.createElement("span");
      g.className = "g wm";
      g.textContent = cp === 0x20 ? "" : String.fromCodePoint(cp);
      var u = document.createElement("span");
      u.className = "u";
      u.textContent = cp === 0x20 ? "space" : hex(cp).slice(2);
      cell.appendChild(g);
      cell.appendChild(u);
      grid.appendChild(cell);
    });
    cs.appendChild(grid);
  });

  var checked = document.querySelector('input[name="tt-size"]:checked');
  setSize(checked ? parseInt(checked.value, 10) : 24);
  render();
})();
