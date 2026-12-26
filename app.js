const projectTypeSelect = document.querySelector("#project-type");
const toolChecksSection = document.querySelector("#tool-checks");
const toolLists = document.querySelector("#tool-lists");
const projectPathSection = document.querySelector("#project-path");
const pathOptions = document.querySelector("#path-options");
const guideSteps = document.querySelector("#guide-steps");
const copyChecklistButton = document.querySelector("#copy-checklist");
const copyStatus = document.querySelector("#copy-status");
const cursorGlow = document.querySelector("#cursor-glow");

if (cursorGlow && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let pointerUpdateScheduled = false;

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") {
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (pointerUpdateScheduled) {
        return;
      }

      pointerUpdateScheduled = true;
      window.requestAnimationFrame(() => {
        cursorGlow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        pointerUpdateScheduled = false;
      });
    },
    { passive: true }
  );
}

const toolsByProjectType = {
  basic: [
    {
      id: "editor",
      name: "Code editor",
      options: ["Visual Studio Code", "WebStorm", "Sublime Text", "Other"],
      help: "Choose an editor such as Visual Studio Code and install it from its official website.",
    },
    {
      id: "browser",
      name: "Web browser",
      options: ["Chrome", "Firefox", "Safari", "Edge", "Other"],
      help: "Choose a browser such as Safari, Chrome, or Firefox. Install it from its official website if needed.",
    },
  ],
  "js-app": [
    {
      id: "editor",
      name: "Code editor",
      options: ["Visual Studio Code", "WebStorm", "Sublime Text", "Other"],
      help: "Choose an editor such as Visual Studio Code and install it from its official website.",
    },
    {
      id: "browser",
      name: "Web browser",
      options: ["Chrome", "Firefox", "Safari", "Edge", "Other"],
      help: "Choose a browser such as Safari, Chrome, or Firefox. Install it from its official website if needed.",
    },
    {
      id: "node",
      name: "Node.js",
      help: "Install Node.js from its official website. Follow the installer's instructions for your computer.",
    },
    {
      id: "npm",
      name: "npm",
      help: "npm is usually installed together with Node.js. Reinstall Node.js if npm is missing.",
    },
  ],
};

let selectedTools = [];
let statuses = {};
let softwareChoices = {};
let customSoftwareNames = {};
let selectedProjectPath = "";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getToolDisplayName(tool) {
  if (softwareChoices[tool.id] === "Other") {
    return customSoftwareNames[tool.id]?.trim() || "Other";
  }

  return softwareChoices[tool.id] || tool.name;
}

function renderTools() {
  const installed = selectedTools.filter((tool) => statuses[tool.id] === "installed");
  const uninstalled = selectedTools.filter((tool) => statuses[tool.id] === "uninstalled");

  toolLists.innerHTML = `
    <h3>Mark each tool</h3>
    ${selectedTools
      .map(
        (tool) => `
          <p>
            <strong>${tool.name}</strong>
            ${
              tool.options
                ? `
                  <label>
                    <span class="visually-hidden">Choose ${tool.name}</span>
                    <select data-choice="${tool.id}" aria-label="Choose ${tool.name}">
                      <option value="">Choose one</option>
                      ${tool.options
                        .map(
                          (option) =>
                            `<option value="${option}" ${softwareChoices[tool.id] === option ? "selected" : ""}>${option}</option>`
                        )
                        .join("")}
                    </select>
                    ${
                      softwareChoices[tool.id] === "Other"
                        ? `<input type="text" data-custom-choice="${tool.id}" value="${escapeHtml(customSoftwareNames[tool.id] || "")}" placeholder="Enter ${tool.name.toLowerCase()} name" aria-label="Enter ${tool.name.toLowerCase()} name">`
                        : ""
                    }
                  </label>
                `
                : ""
            }
            <button type="button" data-tool="${tool.id}" data-status="installed">Installed</button>
            <button type="button" data-tool="${tool.id}" data-status="uninstalled">Uninstalled</button>
          </p>
        `
      )
      .join("")}

    <h3>Installed</h3>
    <ul>
      ${installed.map((tool) => `<li>${escapeHtml(getToolDisplayName(tool))}</li>`).join("") || "<li>None marked yet</li>"}
    </ul>

    <h3>Uninstalled</h3>
    <ul>
      ${
        uninstalled
          .map(
            (tool) => `
              <li>
                ${escapeHtml(getToolDisplayName(tool))}
                <details>
                  <summary>Need help</summary>
                  <p>${tool.help}</p>
                </details>
              </li>
            `
          )
          .join("") || "<li>None marked yet</li>"
      }
    </ul>
  `;
}

projectTypeSelect.addEventListener("change", () => {
  const selectedType = projectTypeSelect.value;

  if (!selectedType) {
    toolChecksSection.hidden = true;
    toolLists.innerHTML = "";
    selectedTools = [];
    statuses = {};
    softwareChoices = {};
    customSoftwareNames = {};
    projectPathSection.hidden = true;
    guideSteps.innerHTML = "";
    selectedProjectPath = "";
    copyChecklistButton.hidden = true;
    copyStatus.textContent = "";
    return;
  }

  selectedTools = toolsByProjectType[selectedType];
  statuses = {};
  softwareChoices = {};
  customSoftwareNames = {};
  selectedProjectPath = "";
  copyChecklistButton.hidden = true;
  copyStatus.textContent = "";
  renderTools();
  toolChecksSection.hidden = false;
  projectPathSection.hidden = false;
});

toolLists.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-tool]");

  if (!button) {
    return;
  }

  statuses[button.dataset.tool] = button.dataset.status;
  renderTools();
});

toolLists.addEventListener("change", (event) => {
  const select = event.target.closest("select[data-choice]");

  if (select) {
    softwareChoices[select.dataset.choice] = select.value;
    renderTools();
    return;
  }

  const input = event.target.closest("input[data-custom-choice]");

  if (input) {
    customSoftwareNames[input.dataset.customChoice] = input.value;
  }
});
const guides = {
  basic: {
    existing: [
      "Read the repository README and contribution guide. Check for setup instructions and open issues.",
      "Open the project folder and find its main HTML file, often index.html. Open it in a browser.",
      "If something is unclear or broken, search existing issues first, then ask a clear question or report the issue.",
      "Create a branch for your change. Make one focused improvement and check it in the browser.",
      "Commit your change and open a pull request with a short description and what you checked.",
    ],
    own: [
      "Create a project folder with index.html, style.css, and app.js.",
      "Build a small first version, then open it in a browser and check it at different window sizes.",
      "Use Git to save your work in commits. Add a README explaining what the project does and how to run it.",
      "Choose a static site hosting service and follow its deployment guide to publish the site.",
      "After deployment, open the live site and check that its links and features work.",
    ],
  },
  "js-app": {
    existing: [
      "Read the repository README and contribution guide. Check the required Node.js version and open issues.",
      "Open the project folder in a terminal and run the install command documented by the project, often npm install.",
      "Check package.json for the documented start or development command, run it, and open the local address in a browser.",
      "If something is unclear or broken, search existing issues first, then ask a clear question or report the issue.",
      "Create a branch, make one focused change, and run the project’s documented checks.",
      "Commit your change and open a pull request describing the change and checks you ran.",
    ],
    own: [
      "Create a project folder. Choose a framework if your app needs one, then follow its current starter instructions.",
      "Install the project dependencies and use the command documented in package.json to run the app locally.",
      "Build a small first version and check it in a browser. Add a README with setup and run instructions.",
      "Use Git to save your work in commits, then publish the project to a hosting service that supports your app’s framework.",
      "Open the deployed site and check that its main features work.",
    ],
  },
};

pathOptions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-path]");

  if (!button) {
    return;
  }

  const projectType = projectTypeSelect.value;
  const projectPath = button.dataset.path;
  const steps = guides[projectType][projectPath];

  selectedProjectPath = projectPath;
  copyChecklistButton.hidden = false;
  copyStatus.textContent = "";
  guideSteps.innerHTML = steps.map((step) => `<li>${step}</li>`).join("");
});

copyChecklistButton.addEventListener("click", async () => {
  if (!projectTypeSelect.value || !selectedProjectPath) {
    return;
  }

  const projectTypeLabel = projectTypeSelect.options[projectTypeSelect.selectedIndex].text;
  const projectPathLabel =
    selectedProjectPath === "existing" ? "Joining an existing project" : "Starting my own project";
  const toolSummary = selectedTools
    .map((tool) => `- ${getToolDisplayName(tool)}: ${statuses[tool.id] || "Not checked"}`)
    .join("\n");
  const guideSummary = guides[projectTypeSelect.value][selectedProjectPath]
    .map((step, index) => `${index + 1}. ${step}`)
    .join("\n");
  const checklist = `${projectTypeLabel}\n${projectPathLabel}\n\nTools:\n${toolSummary}\n\nSetup guide:\n${guideSummary}`;

  try {
    await navigator.clipboard.writeText(checklist);
    copyStatus.textContent = "Checklist copied to clipboard.";
  } catch {
    copyStatus.textContent = "Clipboard access is unavailable in this browser context.";
  }
});
