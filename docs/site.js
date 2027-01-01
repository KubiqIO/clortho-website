const menu = document.querySelector(".toggle");
menu.hidden = false;

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.firstChild.textContent = open ? "Close " : "Menu ";
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
document.querySelector("#nav").addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

// Illustrative responses only. The static site never sends a license key.
const examples = {
  valid: { key: "DEMO-7H2K9", expiry: null },
  expired: { key: "DEMO-4X8T5", expiry: "2024-12-31T23:59:59Z", reason: "License has expired" },
  feature: { key: "DEMO-7H2K9", expiry: null, params: "?feature=sso", reason: "Feature not enabled: sso" }
};

const scenarios = document.querySelector(".scenarios");
scenarios.hidden = false;
scenarios.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  const example = examples[button.dataset.example];
  for (const option of scenarios.children) {
    option.setAttribute("aria-pressed", String(option === button));
  }
  document.querySelector("#key").textContent = example.key;
  document.querySelector("#params").textContent = example.params || "";
  const valid = document.querySelector("#valid");
  valid.textContent = String(!example.reason);
  valid.classList.toggle("false", Boolean(example.reason));
  document.querySelector("#expiry").textContent = JSON.stringify(example.expiry);
  document.querySelector("#reason").textContent = example.reason ? '\n  "reason": "' + example.reason + '",' : "";
});

for (const button of document.querySelectorAll("[data-copy]")) {
  if (!navigator.clipboard?.writeText) break;
  button.hidden = false;
  const status = button.querySelector("span");
  let clear;
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Copied";
    } catch {
      window.getSelection().selectAllChildren(code);
      status.textContent = "Selected for copying";
    }
    clearTimeout(clear);
    clear = setTimeout(() => { status.textContent = ""; }, 1800);
  });
}

const key = document.querySelector(".try-key");
const caption = document.querySelector("figcaption");
key.hidden = false;
key.addEventListener("click", () => {
  const unlocked = key.getAttribute("aria-pressed") !== "true";
  key.setAttribute("aria-pressed", String(unlocked));
  caption.firstChild.textContent = unlocked ? "1984 " : "Fig. 01 ";
  caption.lastChild.textContent = unlocked ? " Keymaster verified" : " License check";
});
