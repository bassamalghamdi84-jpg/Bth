// ALMOGHANI — نسخة ثابتة: تشغيل الأزرار بدون خادم
(function () {
  var SITE = "https://almoghani.net/";
  function btn(label) { return document.querySelector('[aria-label="' + label + '"]'); }
  function on(label, fn) { var b = btn(label); if (b) b.addEventListener("click", function (e) { e.preventDefault(); fn(b); }); }
  function toast(msg) {
    var t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#111;color:#fff;border:1px solid #ff4545;padding:10px 18px;border-radius:10px;z-index:9999;font-family:Cairo,sans-serif";
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200);
  }
  var stage = document.querySelector(".royal-red-home video, .royal-red-home iframe") ? null : null;
  function screen() { return document.querySelector(".royal-red-home .screen, .royal-red-home [class*='screen'], .royal-red-home [class*='stage']") || document.documentElement; }

  on("نسخ الرابط", function () {
    if (navigator.clipboard) navigator.clipboard.writeText(SITE).then(function () { toast("تم نسخ الرابط"); });
    else { var i = document.querySelector('[aria-label="رابط الصفحة"]'); i.select(); document.execCommand("copy"); toast("تم نسخ الرابط"); }
  });
  on("مشاركة", function () {
    if (navigator.share) navigator.share({ title: document.title, url: SITE }).catch(function () {});
    else { window.open("https://wa.me/?text=" + encodeURIComponent(SITE), "_blank"); }
  });
  on("ملء الشاشة", function () { var s = screen(); if (s.requestFullscreen) s.requestFullscreen(); });
  on("تحديث", function () { location.reload(); });
  on("تشغيل البث المباشر", function () { window.open(SITE + "bth", "_blank"); });
  on("فتح البث في مشغل VLC", function () { window.open(SITE + "bth", "_blank"); });
  on("تبديل اللغة", function () {
    var r = document.documentElement; var ar = r.dir === "rtl";
    r.dir = ar ? "ltr" : "rtl"; r.lang = ar ? "en" : "ar"; btn("تبديل اللغة").textContent = ar ? "AR" : "EN";
  });
  ["إيقاف المعاينة", "تصغير الشاشة", "تشغيل الصوت"].forEach(function (l) { on(l, function () { toast("هذه الميزة تعمل في الموقع الأصلي"); }); });

  var form = document.querySelector(".contact-form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(form);
    if (f.get("website")) return;
    var body = "الاسم: " + f.get("name") + "\nالبريد: " + f.get("email") + "\n\n" + f.get("message");
    location.href = "mailto:ahmed@almoghani.net?subject=" + encodeURIComponent("رسالة من الموقع") + "&body=" + encodeURIComponent(body);
  });
})();
