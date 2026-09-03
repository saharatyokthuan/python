(() => {
  "use strict";
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  
  let done = new Set(JSON.parse(localStorage.getItem("py-course-progress") || "[]"));

  // ฟังก์ชันไฮไลต์ Prism
  const highlight = (scope = document.getElementById("content")) => {
    if (window.Prism) Prism.highlightAllUnder(scope);
  };

  // สร้างบล็อกโค้ด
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

  const esc = (str) => str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  // Render เนื้อหา
  const renderContent = () => {
    let html = "";
    COURSE.phases.forEach(p => {
      html += `<h3 id="${p.id}">${p.name}</h3>`;
      p.chapters.forEach(c => {
        html += `<h4 id="${c.id}">${c.name}</h4>`;
        c.lessons.forEach(l => {
          html += `
            <article class="card ${done.has(l.id) ? "is-done" : ""}" data-id="${l.id}">
              <h4>${l.id} ${l.title}</h4>
              <p>🎯 ${l.goal}</p>
              <div class="tabs"><button class="tab active" data-panel="prob">โจทย์</button><button class="tab" data-panel="sol">เฉลย</button></div>
              <div class="panel active" data-panel="prob">${codeBlock("โจทย์", l.problem)}${codeBlock("ผลลัพธ์", l.output, "none")}</div>
              <div class="panel" data-panel="sol">${codeBlock("เฉลย", l.solution)}</div>
              <input type="checkbox" ${done.has(l.id) ? "checked" : ""}> ทำเสร็จแล้ว
            </article>`;
        });
      });
    });
    $("#content").innerHTML = html;
    highlight();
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
      const id = e.target.closest(".card").dataset.id;
      e.target.checked ? done.add(id) : done.delete(id);
      localStorage.setItem("py-course-progress", JSON.stringify([...done]));
    }
  });

  // Init
  renderContent();
})();