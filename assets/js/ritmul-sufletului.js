/* =========================================================================
   „RITMUL SUFLETULUI” — interacțiuni pe paginile proiectului
   1. Roata emoțiilor  2. Cuprinsul care urmărește secțiunea curentă
   Fără dependențe externe.
   ========================================================================= */
(function () {
  "use strict";

  /* 1. Roata emoțiilor ---------------------------------------------------- */
  var EMO = {
    bucurie: {
      t: "Bucuria",
      i: "Bucuria vrea să sară, să se învârtă și să-i cheme și pe alții în joc.",
      m: "Sărituri mici pe loc, brațele sus, o învârtire și bătăi din palme pe ritmul unei sârbe.",
      h: "Puneți o melodie de joc veselă și dansați împreună un minut. La final, fiecare spune: „Mă bucur când…”.",
      w: "vesel · fericit · entuziasmat · mândru · recunoscător"
    },
    tristete: {
      t: "Tristețea",
      i: "Tristețea e grea și lentă. Are nevoie de cineva care să o observe, nu de grabă.",
      m: "Pași rari și lenți, umerii lăsați, brațele „grele”. Apoi, încet, ne ridicăm și ne prindem de mână în horă.",
      h: "După dansul lent, îmbrățișarea „în cerc”: stați aproape și întrebați „Ce te-ar ajuta acum?”. Ascultați fără să grăbiți răspunsul.",
      w: "trist · dezamăgit · singur · supărat · dor"
    },
    furie: {
      t: "Furia",
      i: "Furia are multă putere. În joc, învățăm s-o lăsăm să iasă în siguranță — și s-o domolim.",
      m: "Bătăi apăsate din picior, ca la bătută: întâi tare, în ritm, apoi tot mai încet, până la liniște.",
      h: "„Bătuta furiei”: opt bătăi tari, opt mai ușoare, opt în șoaptă, apoi trei respirații adânci împreună.",
      w: "furios · nervos · frustrat · iritat · înciudat"
    },
    frica: {
      t: "Frica",
      i: "Frica ne face mici. Curajul crește pas cu pas — și e mai ușor când cineva ne ține de mână.",
      m: "Corpul strâns, ghemuit. Apoi un pas mic înainte, unul mai mare, mâna în mâna celuilalt și intrăm în cerc.",
      h: "„Pasul curajos”: copilul alege cât de mare e pasul de azi, iar adultul îl ține de mână. Lăudați încercarea, nu mărimea pasului.",
      w: "speriat · îngrijorat · emoționat · nesigur · timid"
    },
    calm: {
      t: "Liniștea",
      i: "Liniștea se aude abia după ce muzica se oprește. Ne ajută să ne odihnim și să ne ascultăm.",
      m: "Legănare lentă stânga–dreapta; brațele urcă la inspirație și coboară la expirație, ca un balon.",
      h: "„Balonul”: inspirați pe patru timpi, expirați pe patru timpi, de trei ori — de exemplu, înainte de culcare.",
      w: "liniștit · relaxat · împăcat · odihnit · în siguranță"
    },
    surpriza: {
      t: "Surpriza",
      i: "Surpriza vine pe neașteptate — și ne face curioși.",
      m: "Joc „stop”: când muzica se oprește, toată lumea îngheață într-o statuie cu fața surprinsă.",
      h: "„Statuile emoțiilor”: la fiecare oprire a muzicii, strigați o emoție, iar copilul o arată cu tot corpul.",
      w: "uimit · surprins · curios · nedumerit · încântat"
    }
  };
  var card = document.getElementById("rs-emo-card");
  var btns = document.querySelectorAll("[data-emo]");
  if (card && btns.length) {
    var f = function (sel) { return card.querySelector(sel); };
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var d = EMO[b.getAttribute("data-emo")];
        if (!d) return;
        btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        f("[data-emo-title]").textContent = d.t;
        f("[data-emo-intro]").textContent = d.i;
        f("[data-emo-move]").textContent = d.m;
        f("[data-emo-home]").textContent = d.h;
        f("[data-emo-words]").textContent = d.w;
        var h2 = document.querySelector("#emotii h2 em");
        if (h2) h2.textContent = d.t.toLowerCase() + "?";
      });
    });
  }

  /* 2. Cuprinsul care urmărește secțiunea curentă ------------------------- */
  var toc = document.querySelector(".rs-toc");
  if (toc && "IntersectionObserver" in window) {
    var links = toc.querySelectorAll("a[href^='#']");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove("is-active"); });
        var a = map[e.target.id];
        if (a) {
          a.classList.add("is-active");
          var box = toc.querySelector(".rs-toc__inner");
          if (box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: a.offsetLeft - 24, behavior: "smooth" });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
