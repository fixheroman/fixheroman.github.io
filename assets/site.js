/* 픽스히어로 — 전화번호 원클릭 복사 */
(function () {
  var NUM = "010-5218-5914";

  function toast(msg) {
    var t = document.getElementById("fh-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "fh-toast";
      t.className = "toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("is-on"); }, 1800);
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); }
      catch (e) { reject(e); }
      finally { document.body.removeChild(ta); }
    });
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    e.preventDefault();
    var value = btn.getAttribute("data-copy") || NUM;
    copy(value).then(function () {
      toast("전화번호 " + value + " 복사됨");
      var label = btn.querySelector(".copy-label");
      if (label) {
        var old = label.textContent;
        label.textContent = "복사됨";
        setTimeout(function () { label.textContent = old; }, 1800);
      }
    }).catch(function () {
      toast("복사가 안 되면 " + value + " 로 저장해 주세요");
    });
  });
})();
