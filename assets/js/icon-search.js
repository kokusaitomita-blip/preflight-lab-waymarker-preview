(function () {
  "use strict";
  var D = window.WM_ICONS;
  var grid = document.getElementById("ic-grid");
  var q = document.getElementById("ic-q");
  var count = document.getElementById("ic-count");
  var state = { q: "", cat: "", scale: 4 };

  function norm(s) { return s.toLowerCase().replace(/[_\-]+/g, " ").replace(/\s+/g, " ").trim(); }
  function pretty(s) { return s.replace(/_/g, " "); }

  function render() {
    var needle = norm(state.q);
    var list = D.icons.filter(function (ic) {
      if (state.cat && ic.category !== state.cat) return false;
      if (!needle) return true;
      return norm(ic.name).indexOf(needle) !== -1;
    });
    grid.textContent = "";
    list.forEach(function (ic) {
      var fig = document.createElement("figure");
      fig.className = "icon-card";
      fig.setAttribute("data-name", ic.name);
      fig.setAttribute("data-category", ic.category);
      var tile = document.createElement("div");
      tile.className = "tile";
      var img = document.createElement("img");
      img.src = "../" + ic.files[String(state.scale)];
      img.width = 16 * state.scale;
      img.height = 16 * state.scale;
      img.alt = pretty(ic.name);
      img.decoding = "async";
      tile.appendChild(img);
      var cap = document.createElement("figcaption");
      cap.textContent = ic.name;
      var cat = document.createElement("span");
      cat.className = "cat";
      cat.textContent = ic.category;
      cap.appendChild(cat);
      fig.appendChild(tile);
      fig.appendChild(cap);
      grid.appendChild(fig);
    });
    if (list.length === 0) {
      var p = document.createElement("p");
      p.className = "empty";
      p.textContent = "No demo icon matches. Try another word or choose All.";
      grid.appendChild(p);
    }
    count.textContent = "Showing " + list.length + " of " + D.count + " demo icons at " +
      state.scale + "x (" + (16 * state.scale) + " px).";
    count.setAttribute("data-shown", String(list.length));
  }

  q.addEventListener("input", function () { state.q = q.value; render(); });
  document.querySelectorAll("#ic-cats .chip").forEach(function (b) {
    b.addEventListener("click", function () {
      state.cat = b.getAttribute("data-cat");
      document.querySelectorAll("#ic-cats .chip").forEach(function (o) {
        o.setAttribute("aria-pressed", o === b ? "true" : "false");
      });
      render();
    });
  });
  document.querySelectorAll('input[name="ic-scale"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) { state.scale = parseInt(r.value, 10); render(); } });
  });
  document.querySelectorAll('input[name="ic-bg"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) grid.setAttribute("data-bg", r.value); });
  });
  var c = document.querySelector('input[name="ic-scale"]:checked');
  if (c) state.scale = parseInt(c.value, 10);
  render();
})();
