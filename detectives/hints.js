// Hint pages: reveal the three hints one at a time, and remember how many were revealed.
(function () {
  var hints = Array.prototype.slice.call(document.querySelectorAll("details.hint"));
  if (!hints.length) return;
  var key = "dnd-hints-" + document.body.getAttribute("data-case");
  var tally = document.getElementById("tally");
  var note = document.getElementById("note");
  var reset = document.getElementById("reset");

  function load() {
    try { return parseInt(window.localStorage.getItem(key), 10) || 0; } catch (e) { return 0; }
  }
  function save(n) {
    try { window.localStorage.setItem(key, String(n)); } catch (e) { /* private mode: nothing to keep */ }
  }

  var used = Math.max(0, Math.min(load(), hints.length));

  function render() {
    hints.forEach(function (d, i) {
      d.open = i < used;
      d.classList.toggle("locked", i > used);
    });
    tally.textContent = "Hints revealed: " + used + " of " + hints.length + ". Points to subtract: " + used + ".";
    reset.hidden = used === 0;
  }

  hints.forEach(function (d, i) {
    d.querySelector("summary").addEventListener("click", function (event) {
      event.preventDefault();
      if (i < used) return;
      if (i > used) {
        note.textContent = "Reveal hint " + (used + 1) + " first.";
        return;
      }
      used = i + 1;
      save(used);
      note.textContent = "";
      render();
    });
  });

  reset.addEventListener("click", function () {
    used = 0;
    save(0);
    note.textContent = "Hints hidden again.";
    render();
  });

  render();
})();
