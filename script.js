const form = document.getElementById("launchForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  lane: document.getElementById("lane"),
  later: document.getElementById("later"),
  riskNote: document.getElementById("riskNote"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Launch operations sprint",
  goal: "Go live with the highest-impact assets by Friday",
  deadline: "Friday 5 PM launch cutoff",
  tasks: [
    "Finalize landing page hero",
    "Approve ad copy",
    "Resize social image set",
    "Check analytics tags",
    "Polish internal notes",
  ].join("\n"),
  laneRule: "Only work directly tied to traffic, conversion, or launch QA stays active",
  risk: "The launch slips and the critical assets lose execution quality",
};

function toItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildLane(values) {
  const items = toItems(values.tasks);
  const active = items.slice(0, 3);
  const later = items.slice(3);

  outputs.lane.textContent = [
    `Launch cutoff: ${values.deadline || "No cutoff entered yet."}`,
    `Launch-lane rule: ${values.laneRule || "No launch-lane rule entered yet."}`,
    active.length > 0
      ? active.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add launch tasks to generate the current lane.",
  ].join("\n");

  outputs.later.textContent =
    later.length > 0
      ? later.map((item) => `- ${item}`).join("\n")
      : "- No post-launch queue yet.";

  outputs.riskNote.textContent = [
    `Project: ${values.project || "No project entered yet."}`,
    `Launch goal: ${values.goal || "No goal entered yet."}`,
    `Hard cutoff: ${values.deadline || "No cutoff entered yet."}`,
    `If too much stays active, ${values.risk || "delivery quality will drop"}.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, I am narrowing the current work down to a launch lane that can move before ${values.deadline || "the current cutoff"}.`,
    ``,
    `Launch lane: ${active.join(", ") || "no active launch work yet"}.`,
    `Post-launch queue: ${later.join(", ") || "nothing parked yet"}.`,
    ``,
    `This protects ${values.goal || "the current launch goal"} and reduces the chance that ${values.risk || "the launch slips"}.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    goal: String(data.get("goal") || "").trim(),
    deadline: String(data.get("deadline") || "").trim(),
    tasks: String(data.get("tasks") || "").trim(),
    laneRule: String(data.get("laneRule") || "").trim(),
    risk: String(data.get("risk") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildLane(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildLane(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildLane(sampleData);
