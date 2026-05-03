// particles
particlesJS("particles-js", {
    particles: {
        number: { value: 70 },
        color: { value: "#ffffff" },
        opacity: { value: 0.2 },
        size: { value: 3 },
        move: { speed: 1 }
    }
});

// tabs
function openTab(id) {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// chart
const ctx = document.getElementById("chart");
if (ctx) {
    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "CO₂ Impact",
                data: [12, 18, 10, 20, 25, 22, 30],
                borderColor: "#22c55e"
            }]
        }
    });
}

// AI CHAT (Notion-style assistant brain)
const input = document.getElementById("chat-input");
const body = document.getElementById("chat-body");

function replyAI(msg) {

    msg = msg.toLowerCase();

    // COMPANY KNOWLEDGE
    if (msg.includes("mission"))
        return "🎯 Mission: make sustainability visible, measurable and engaging through AI + IoT.";

    if (msg.includes("vision"))
        return "🌍 Vision: a world where every action contributes to a greener future.";

    if (msg.includes("products") || msg.includes("what do you offer"))
        return "🤖 We offer SmartBin AI (IoT waste detection) and EcoAvatar SaaS (gamified sustainability platform).";

    if (msg.includes("smartbin"))
        return "♻️ SmartBin AI uses sensors + computer vision to classify waste in real time.";

    if (msg.includes("ecoavatar"))
        return "📱 EcoAvatar is a gamified SaaS app tracking CO₂ impact and recycling behavior.";

    if (msg.includes("impact"))
        return "📊 Impact: +40% recycling accuracy, -30% landfill waste, real-time CO₂ tracking.";

    if (msg.includes("company") || msg.includes("about"))
        return "🏢 EcoLoop Systems is a SaaS AI + IoT company founded in 2026 in Cologne.";

    if (msg.includes("business model"))
        return "💰 Revenue: SaaS subscriptions, hardware sales, enterprise ESG dashboards.";

    if (msg.includes("roadmap"))
        return "🚀 2026 research → 2027 MVP → 2028 pilots → 2029 launch → 2030 global scaling";

    if (msg.includes("hello") || msg.includes("hi"))
        return "👋 Hello! I am EcoAI. Ask me about products, impact, mission or roadmap.";

    if (msg.includes("ceo"))
        return "👤 CEO leads strategy. CTO handles AI/IoT systems. COO operations. CMO marketing.";

    if (msg.includes("help"))
        return "💡 Try asking: mission, products, impact, roadmap, SmartBin, EcoAvatar";

    return "🤖 EcoAI: I understand your request about '" + msg + "'. Processing SaaS knowledge graph...";
}

input.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        let text = input.value.trim();
        if (!text) return;

        let msg = document.createElement("p");
        msg.textContent = "You: " + text;
        body.appendChild(msg);

        let ai = document.createElement("p");
        ai.textContent = replyAI(text);
        body.appendChild(ai);

        input.value = "";
        body.scrollTop = body.scrollHeight;
    }
});

// ORG ROLE AI INFO
function showRole(role) {
    const popup = document.getElementById("rolePopup");

    let info = "";

    switch(role) {
        case "CEO":
            info = "CEO: Leads company vision, strategy and global expansion.";
            break;

        case "CTO":
            info = "CTO: Builds AI, IoT systems and SaaS platform architecture.";
            break;

        case "CMO":
            info = "CMO: Responsible for marketing, branding and growth strategy.";
            break;

        case "COO":
            info = "COO: Manages operations, logistics and real-world deployment.";
            break;

        case "CFO":
            info = "CFO: Handles finance, investments and SaaS revenue strategy.";
            break;

        case "HR":
            info = "HR: Recruits talent and builds company culture.";
            break;

        default:
            info = "Role information not found.";
    }

    popup.textContent = info;
    popup.classList.remove("hidden");

    setTimeout(() => {
        popup.classList.add("hidden");
    }, 4000);
}

// =========================
// 💬 CHAT TOGGLE (MINIMIZE)
// =========================

function toggleChat() {
    document.getElementById("chat").classList.toggle("minimized");
}

// =========================
// 🧲 DRAG FUNCTION (MOVE CHAT)
// =========================

const chat = document.getElementById("chat");
const header = document.getElementById("chat-header");

let isDragging = false;
let offsetX, offsetY;

header.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - chat.offsetLeft;
    offsetY = e.clientY - chat.offsetTop;
});

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    chat.style.left = (e.clientX - offsetX) + "px";
    chat.style.top = (e.clientY - offsetY) + "px";
    chat.style.right = "auto";
    chat.style.bottom = "auto";
    chat.style.position = "fixed";
});

document.addEventListener("mouseup", () => {
    isDragging = false;
});
function toggleSidebar() {
    document.querySelector(".sidebar").classList.toggle("collapsed");
}