(() => {
  "use strict";
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  
  let done = new Set(JSON.parse(localStorage.getItem("py-course-progress") || "[]"));

  // ฟังก์ชันไฮไลต์ Prism
  const highlight = (scope = document.getElementById("content")) => {
    if (window.Prism) Prism.highlightAllUnder(scope);
  };

  // Escape HTML
  const esc = (str) => str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  // สร้างบล็อคโค้ด
  const codeBlock = (label, code, lang = "python") => {
    const isOut = lang === "none";
    return `
    <div class="code ${isOut ? "is-output" : ""}">
      ${label ? `<span class="code-label">${label}</span>` : ""}
      <span class="lang-tag">${isOut ? "output" : lang}</span>
      <button class="copy">คัดลอก</button>
      <pre class="${isOut ? "" : "line-numbers"} language-${lang}"><code class="language-${lang}">${esc(code)}</code></pre>
    </div>`;
  };

  // Render เนื้อหา
  const renderContent = () => {
    let html = "";
    COURSE.phases.forEach(p => {
      html += `<div class="phase"><div class="phase-head"><h2>${p.name}</h2></div>`;
      p.chapters.forEach(c => {
        html += `<h4 style="margin:1rem 0 .5rem;color:var(--muted)">${c.name}</h4>`;
        c.lessons.forEach(l => {
          html += `
            <article class="card ${done.has(l.id) ? "is-done" : ""}" data-id="${l.id}">
              <h4>${l.id} ${l.title}</h4>
              <p>🎯 ${l.goal}</p>
              <div class="tabs">
                <button class="tab active" data-panel="prob">โจทย์</button>
                <button class="tab" data-panel="sol">เฉลย</button>
              </div>
              <div class="panel active" data-panel="prob">
                ${codeBlock("โจทย์", l.problem)}
                ${codeBlock("ผลลัพธ์", l.output, "none")}
              </div>
              <div class="panel" data-panel="sol">
                ${codeBlock("เฉลย", l.solution)}
              </div>
              <input type="checkbox" ${done.has(l.id) ? "checked" : ""}> ทำเสร็จแล้ว
            </article>`;
        });
      });
      html += `</div>`;
    });
    $("#content").innerHTML = html;
    highlight();
    updateProgress();
  };

  // อัปเดตความคืบหน้า
  const updateProgress = () => {
    const total = $$(".card").length;
    const completed = $$(".card.is-done").length;
    $("#progressLabel").textContent = `${completed} / ${total}`;
  };

  // Event Listeners (Delegate)
  $("#content").addEventListener("click", (e) => {
    // Tab switching
    if (e.target.classList.contains("tab")) {
      const card = e.target.closest(".card");
      $$(".tab", card).forEach(t => t.classList.toggle("active", t === e.target));
      $$(".panel", card).forEach(p => p.classList.toggle("active", p.dataset.panel === e.target.dataset.panel));
    }
    // Copy code
    if (e.target.classList.contains("copy")) {
      const pre = e.target.parentElement.querySelector("pre");
      const clone = pre.cloneNode(true);
      clone.querySelector(".line-numbers-rows")?.remove();
      navigator.clipboard.writeText(clone.textContent.trim());
      e.target.textContent = "คัดลอกแล้ว ✓";
      setTimeout(() => e.target.textContent = "คัดลอก", 1500);
    }
  });

  $("#content").addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
      const card = e.target.closest(".card");
      const id = card.dataset.id;
      if (e.target.checked) {
        done.add(id);
        card.classList.add("is-done");
      } else {
        done.delete(id);
        card.classList.remove("is-done");
      }
      localStorage.setItem("py-course-progress", JSON.stringify([...done]));
      updateProgress();
    }
  });

  // สร้าง TOC
  const buildTOC = () => {
    let html = "";
    COURSE.phases.forEach(p => {
      html += `<div class="toc-phase"><h3>${p.name}</h3>`;
      p.chapters.forEach(c => {
        c.lessons.forEach(l => {
          html += `<a href="#${l.id}" data-id="${l.id}">${l.id} ${l.title}</a>`;
        });
      });
      html += `</div>`;
    });
    $("#toc").innerHTML = html;
  };

  // ค้นหา
  $("#search").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    $$(".card").forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = (!q || text.includes(q)) ? "" : "none";
    });
  });

  // เมนูมือถือ
  $("#menuBtn").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
  });

  // ธีม
  $("#themeBtn").addEventListener("click", () => {
    const html = document.documentElement;
    const theme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", theme);
    $("#themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("theme", theme);
  });

  // โหลดธีม
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  $("#themeBtn").textContent = savedTheme === "dark" ? "☀️" : "🌙";

  // Init
  buildTOC();
  renderContent();
})();