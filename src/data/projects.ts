import type { Project, ProjectCategory } from "@/types";

// Display order of the category sections on the page.
export const projectCategories: ProjectCategory[] = [
  "Applications",
  "AI & Machine Learning",
  "Systems",
  "Games",
];

// Optional note shown in parentheses after a category heading.
export const categoryNotes: Partial<Record<ProjectCategory, string>> = {
  Applications: "including AI-powered apps",
};

export const projects: Project[] = [
  // ─── Applications ─────────────────────────────────────────────────────────────
  {
    id: "riverstone-care",
    category: "Applications",
    title: "Riverstone Care",
    description:
      "Church care app that turns member data into a weekly to-contact list for each pastor and leader. Role-based access enforced on the server; cleans duplicates, timezone errors and broken syncs.",
    tech: ["Next.js", "TypeScript", "SQLite", "Vitest"],
    tags: ["Full Stack", "Web App", "Backend", "Access Control", "Testing"],
  },
  {
    id: "portfolio-agent",
    category: "Applications",
    title: "Portfolio AI Agent (This Site)",
    description:
      "Next.js site where an LLM agent answers recruiter questions and drives the UI through tool calls, streamed over SSE with a Groq → OpenRouter → local model fallback chain.",
    tech: ["Next.js", "TypeScript", "LLM", "Tool Calling", "SSE"],
    tags: ["Full Stack", "Web App", "AI", "AI Agent", "LLM"],
  },
  {
    id: "chicago-beauty-agent",
    category: "Applications",
    title: "Chicago Beauty Market Agent",
    description:
      "Streamlit map that scores Chicago ZIP codes for beauty-business opportunity from city license and census data. An LLM chatbot answers questions and switches map layers via tool calls.",
    tech: ["Python", "Streamlit", "Plotly", "Pandas", "LLM", "Tool Calling"],
    tags: ["Web App", "AI", "AI Agent", "LLM", "Data Analysis"],
    link: "https://chicago-beauty-market-agent.streamlit.app/",
  },
  {
    id: "localchain",
    category: "Applications",
    title: "LocalChain Miner Portal",
    description:
      "Peer-to-peer proof-of-work blockchain in Python: miner nodes sync over sockets, difficulty self-adjusts, and transactions are RSA-signed. Added a Flask portal and SQLite store for accounts and transfers.",
    tech: ["Python", "Flask", "SQLite", "Sockets", "RSA"],
    tags: ["Full Stack", "Web App", "Backend", "Blockchain", "Distributed Systems"],
  },
  {
    id: "android-weather",
    category: "Applications",
    title: "Android Weather App",
    description:
      "Team of 8. Built city validation, the AI weather-insights screen and its Espresso UI tests.",
    tech: ["Java", "Android", "Espresso"],
    tags: ["Mobile", "AI", "Testing"],
  },
  {
    id: "bert-sentiment",
    category: "Applications",
    title: "BERT Film Review Sentiment Analyzer",
    description:
      "Enter any film title and it scrapes the latest online reviews live, then rates their sentiment with a BERT model fine-tuned on a self-built review dataset.",
    tech: ["Python", "PyTorch", "BERT", "Web Scraping"],
    tags: ["AI", "NLP", "Deep Learning", "Web Scraping"],
  },

  // ─── AI & Machine Learning ────────────────────────────────────────────────────
  {
    id: "code-llm-eval",
    category: "AI & Machine Learning",
    title: "Code LLM & Agent Evaluation Pipeline",
    description:
      "Team of 4. Python pipeline that evaluates code LLMs on generation, test-writing and bug-detection tasks, and analyzes SWE-Agent trajectories with pass@1 and coverage metrics.",
    tech: ["Python", "LLM", "SWE-Agent"],
    tags: ["AI", "LLM", "AI Agent", "Model Evaluation"],
  },
  {
    id: "swe-agent-tools",
    category: "AI & Machine Learning",
    title: "Coding Agent File Tools",
    description:
      "Team project on mini-SWE-agent. Built the agent's file search/replace tools and fixed large-file writes failing inside Docker sandboxes; added trajectory checkpoints for long benchmark runs.",
    tech: ["Python", "Docker", "SWE-bench"],
    tags: ["AI", "AI Agent", "LLM", "Developer Tools"],
  },
  {
    id: "covid-xray",
    category: "AI & Machine Learning",
    title: "COVID-19 Chest X-ray Detection",
    description:
      "Team of 4, Kaggle SIIM-FISABIO-RSNA challenge. Converted DICOM scans, cropped lung regions and trained EfficientNet to classify COVID-19 abnormalities.",
    tech: ["Python", "PyTorch", "EfficientNet", "Computer Vision"],
    tags: ["AI", "Computer Vision", "Deep Learning", "Healthcare"],
  },
  {
    id: "applied-ml",
    category: "AI & Machine Learning",
    title: "Applied Machine Learning Models",
    description:
      "Bayesian PM2.5 prediction with missing data; RBFN, Hopfield and a from-scratch multilayer perceptron with a PyQt GUI; decision tree and logistic regression classifiers.",
    tech: ["Python", "NumPy", "PyQt", "Statistical Modeling"],
    tags: ["AI", "Machine Learning", "Data Science"],
  },

  // ─── Systems ──────────────────────────────────────────────────────────────────
  {
    id: "luastatic",
    category: "Systems",
    title: "LUASTATIC — Lua Static Analyzer",
    description:
      "Team project in C++. Built the memory layer (linear and pool allocators, usage-tagged heap), a C++ wrapper over the Lua C API, and the AST visitor that feeds the control-flow graph.",
    tech: ["C++", "Compilers", "CMake"],
    tags: ["Systems", "Compilers", "Memory Management"],
  },
  {
    id: "mini-lisp",
    category: "Systems",
    title: "Mini LISP Interpreter",
    description:
      "Compiler course final project: an interpreter for Mini LISP written in Python.",
    tech: ["Python", "Compilers"],
    tags: ["Systems", "Compilers", "Interpreters"],
  },
  {
    id: "iot-camera",
    category: "Systems",
    title: "Secure Authentication for IoT Cameras",
    description:
      "Top 6 in the CSIE Capstone Competition. STM32 + Raspberry Pi camera prototype with secure communication via OP-TEE (ARM TrustZone) and RSA.",
    tech: ["C/C++", "ARM TrustZone", "OP-TEE", "Embedded Systems"],
    tags: ["Systems", "IoT", "Cybersecurity", "Embedded Systems"],
  },

  // ─── Games ────────────────────────────────────────────────────────────────────
  {
    id: "echoes-of-steel",
    category: "Games",
    title: "Echoes of Steel",
    description:
      "Team of 4, Unreal Engine 5. Built combat (attack, dash, knockback), the enemy class hierarchy, the final boss, health/score systems and level transitions.",
    tech: ["Unreal Engine", "Blueprints"],
    tags: ["Game Dev", "Gameplay Programming"],
  },
  {
    id: "unity-platformer",
    category: "Games",
    title: "Bear & Fireball",
    description:
      "Team of 2, Unity. Built player movement, camera, health, scoring, win/lose flow and the fireball mechanic.",
    tech: ["Unity", "C#"],
    tags: ["Game Dev", "Gameplay Programming"],
  },
];
