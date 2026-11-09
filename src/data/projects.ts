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
    tags: ["Full Stack", "Web App", "Access Control"],
  },
  {
    id: "portfolio-agent",
    category: "Applications",
    title: "Portfolio AI Agent (This Site)",
    description:
      "Next.js site where an LLM agent answers recruiter questions and drives the UI through tool calls, streamed over SSE with a Groq → OpenRouter → local model fallback chain.",
    tech: ["Next.js", "TypeScript", "LLM", "Tool Calling", "SSE"],
    tags: ["Full Stack", "AI Agent", "LLM"],
  },
  {
    id: "chicago-beauty-agent",
    category: "Applications",
    title: "Chicago Beauty Market Agent",
    description:
      "Streamlit map that scores Chicago ZIP codes for beauty-business opportunity from city license and census data. An LLM chatbot answers questions and switches map layers via tool calls.",
    tech: ["Python", "Streamlit", "Plotly", "Pandas", "LLM", "Tool Calling"],
    tags: ["Web App", "AI Agent", "Data Analysis"],
    link: "https://chicago-beauty-market-agent.streamlit.app/",
  },
  {
    id: "localchain",
    category: "Applications",
    title: "LocalChain Miner Portal",
    description:
      "Peer-to-peer proof-of-work blockchain in Python: miner nodes sync over sockets, difficulty self-adjusts, and transactions are RSA-signed. Added a Flask portal and SQLite store for accounts and transfers.",
    tech: ["Python", "Flask", "SQLite", "Sockets", "RSA"],
    tags: ["Full Stack", "Blockchain", "Distributed Systems"],
  },
  {
    id: "android-weather",
    category: "Applications",
    title: "Android Weather App",
    description:
      "Team of 8. Built city validation, the AI weather-insights screen and its Espresso UI tests.",
    tech: ["Java", "Android", "Espresso"],
    tags: ["Mobile", "Testing"],
  },
  {
    id: "bert-sentiment",
    category: "Applications",
    title: "BERT Film Review Sentiment Analyzer",
    description:
      "Enter any film title and it scrapes the latest online reviews live, then rates their sentiment with a BERT model fine-tuned on a self-built review dataset.",
    tech: ["Python", "PyTorch", "BERT", "Web Scraping"],
    tags: ["NLP", "Web Scraping", "Deep Learning"],
  },

  // ─── AI & Machine Learning ────────────────────────────────────────────────────
  {
    id: "code-llm-eval",
    category: "AI & Machine Learning",
    title: "Code LLM & Agent Evaluation Pipeline",
    description:
      "Team of 4. Python pipeline that evaluates code LLMs on generation, test-writing and bug-detection tasks, and analyzes SWE-Agent trajectories with pass@1 and coverage metrics.",
    tech: ["Python", "LLM", "SWE-Agent"],
    tags: ["LLM", "Model Evaluation", "AI Agent"],
  },
  {
    id: "swe-agent-tools",
    category: "AI & Machine Learning",
    title: "Coding Agent File Tools",
    description:
      "Team project on mini-SWE-agent. Built the agent's file search/replace tools and fixed large-file writes failing inside Docker sandboxes; added trajectory checkpoints for long benchmark runs.",
    tech: ["Python", "Docker", "SWE-bench"],
    tags: ["AI Agent", "LLM", "Developer Tools"],
  },
  {
    id: "covid-xray",
    category: "AI & Machine Learning",
    title: "COVID-19 Chest X-ray Detection",
    description:
      "Team of 4, Kaggle SIIM-FISABIO-RSNA challenge. Converted DICOM scans, cropped lung regions and trained EfficientNet to classify COVID-19 abnormalities.",
    tech: ["Python", "PyTorch", "EfficientNet", "Computer Vision"],
    tags: ["Computer Vision", "Deep Learning", "Healthcare"],
  },
  {
    id: "applied-ml",
    category: "AI & Machine Learning",
    title: "Applied Machine Learning Models",
    description:
      "Bayesian PM2.5 prediction with missing data; RBFN, Hopfield and a from-scratch multilayer perceptron with a PyQt GUI; decision tree and logistic regression classifiers.",
    tech: ["Python", "NumPy", "PyQt", "Statistical Modeling"],
    tags: ["Machine Learning", "Data Science"],
  },

  // ─── Systems ──────────────────────────────────────────────────────────────────
  {
    id: "luastatic",
    category: "Systems",
    title: "LUASTATIC — Lua Static Analyzer",
    description:
      "Team project in C++. Wrote the Lua tokenizer and parser, control-flow graph construction with Graphviz output, and custom linear/pool allocators.",
    tech: ["C++", "Compilers", "CMake"],
    tags: ["Compilers", "Systems"],
  },
  {
    id: "mini-lisp",
    category: "Systems",
    title: "Mini LISP Interpreter",
    description:
      "Compiler course final project: an interpreter for Mini LISP written in Python.",
    tech: ["Python", "Compilers"],
    tags: ["Compilers", "Interpreters"],
  },
  {
    id: "iot-camera",
    category: "Systems",
    title: "Secure Authentication for IoT Cameras",
    description:
      "Top 6 in the CSIE Capstone Competition. STM32 + Raspberry Pi camera prototype with secure communication via OP-TEE (ARM TrustZone) and RSA.",
    tech: ["C/C++", "ARM TrustZone", "OP-TEE", "Embedded Systems"],
    tags: ["IoT", "Cybersecurity", "Embedded Systems"],
  },

  // ─── Games ────────────────────────────────────────────────────────────────────
  {
    id: "echoes-of-steel",
    category: "Games",
    title: "Echoes of Steel",
    description:
      "Team of 4, Unreal Engine 5. Built combat (attack, dash, knockback), the enemy class hierarchy, the final boss, health/score systems and level transitions.",
    tech: ["Unreal Engine", "Blueprints"],
    tags: ["Game Dev"],
  },
  {
    id: "unity-platformer",
    category: "Games",
    title: "Bear & Fireball",
    description:
      "Team of 2, Unity. Built player movement, camera, health, scoring, win/lose flow and the fireball mechanic.",
    tech: ["Unity", "C#"],
    tags: ["Game Dev"],
  },
];
