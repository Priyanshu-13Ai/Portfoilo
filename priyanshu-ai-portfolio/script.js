/* =========================================================
   Priyanshu Thakuria — AI Portfolio (Pure Vanilla JS)
   Zero React / Zero Node — Full feature parity
   ========================================================= */

(() => {
  'use strict';

  /* ── 1. PORTFOLIO DATA STORE ── */
  const personalInfo = {
    name: "PRIYANSHU THAKURIA",
    firstName: "Priyanshu",
    role: "AI / GENAI ENGINEER",
    heroSubheading: "Machine Learning • Generative AI • Agentic AI",
    heroDescription:
      "I build intelligent AI applications using Python, LLMs, RAG, LangChain, LangGraph and modern Generative AI technologies.",
    portraitUrl: "./priyanshu_portrait.jpg",
    aboutText:
      "I am a Computer Science Engineering undergraduate with a strong interest in Generative AI and Agentic AI. I work primarily with Python and AI frameworks such as LangChain and LangGraph, and have built projects involving RAG, LLMs, AI Agents, tool calling and Machine Learning.",
    aboutSpecializations: [
      "Generative AI",
      "Agentic AI",
      "AI Agents",
      "RAG",
      "LLMs",
      "Machine Learning",
      "Prompt Engineering"
    ],
    contact: {
      email: "134526priyanshu@gmail.com",
      phone: "+91 8769545673",
      linkedin: "https://www.linkedin.com/in/priyanshu-thakuria-560280291"
    }
  };

  const heroTechBadges = ['Python', 'LLMs', 'RAG', 'LangChain', 'LangGraph'];

  const aboutHighlights = [
    { icon: "Brain", title: "Generative AI", desc: "Building stateful LLM pipelines & prompt architectures." },
    { icon: "Bot", title: "Agentic AI", desc: "Crafting ReAct agent decision loops with tool integration." },
    { icon: "Database", title: "RAG Systems", desc: "Designing ChromaDB vector retrieval with page-wise citations." },
    { icon: "Cpu", title: "ML Engineering", desc: "Preprocessing, model selection, and predictive pipelines." }
  ];

  const educationData = [
    {
      id: 1,
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Poornima Institute of Engineering and Technology",
      location: "Jaipur, Rajasthan",
      level: "Undergraduate Degree",
      icon: "GraduationCap"
    },
    {
      id: 2,
      degree: "Class 12 (CBSE Board)",
      institution: "Railway Senior Secondary School",
      location: "Bandikui, Rajasthan",
      level: "Senior Secondary Education",
      icon: "School"
    },
    {
      id: 3,
      degree: "Class 10 (CBSE Board)",
      institution: "Railway Senior Secondary School",
      location: "Bandikui, Rajasthan",
      level: "Secondary Education",
      icon: "BookOpen"
    }
  ];

  const experienceData = [
    {
      id: "timbuckdo",
      company: "Timbuckdo",
      duration: "Dec 2025 – Present",
      logo: "./logos/timbuckdo.png",
      borderClass: "border-orange",
      iconBgClass: "bg-orange-soft",
      highlights: [
        "Managed promotion of company initiatives and supported student outreach programs to increase engagement, brand awareness, and participation across campus."
      ]
    },
    {
      id: "tgsane",
      company: "TGSane Technologies",
      duration: "May 2026 – Jul 2026",
      logo: "./logos/tgsane.png",
      borderClass: "border-blue",
      iconBgClass: "bg-blue-soft",
      highlights: [
        "Learned ML and Generative AI fundamentals; hands-on experience with RAG, prompt engineering, and LLMs.",
        "Worked on basic AI applications using Python under mentor guidance."
      ]
    },
    {
      id: "rcat",
      company: "RCAT – Rajasthan Centre of Advanced Technology",
      duration: "Jun 2025 – Jul 2025",
      logo: "./logos/rcat.png",
      borderClass: "border-red",
      iconBgClass: "bg-red-soft",
      highlights: [
        "Completed RHCSA (Red Hat Certified System Administrator) certification course."
      ]
    },
    {
      id: "aerophantom",
      company: "Aerophantom",
      duration: "Jul 2024",
      logo: "./logos/aerophantom.png",
      borderClass: "border-cyan",
      iconBgClass: "bg-cyan-soft",
      highlights: [
        "Completed an AI with Python internship covering Python programming and ML fundamentals; presented a final project."
      ]
    }
  ];

  const avatarVoiceData = {
    defaultSpeechText:
      "Hi, I'm Priyanshu. I'm an AI Engineer interested in Machine Learning, Generative AI and Agentic AI. I build intelligent applications using LLMs, RAG, LangChain and LangGraph. Welcome to my portfolio.",
    presetPrompts: [
      {
        label: "👋 Introduction",
        question: "Who are you and what do you do?",
        response:
          "Hi! I'm Priyanshu Thakuria, an AI Engineer. I specialize in Generative AI, Agentic AI, and Machine Learning. I build intelligent systems using Python, LangChain, LangGraph, RAG, and LLMs."
      },
      {
        label: "🤖 What is Agentic AI?",
        question: "What is Agentic AI and how do you use it?",
        response:
          "Agentic AI empowers LLMs to act autonomously using ReAct loops, state machines, and tool calling. In my project FinPilot AI, I used LangGraph to enable an agent to dynamically select tools for EMI calculation and budgeting."
      },
      {
        label: "📚 Tell me about your RAG experience",
        question: "How do you implement RAG?",
        response:
          "I build RAG pipelines with ChromaDB, HuggingFace embeddings, and LangChain. For instance, my InsightPDF app extracts document chunks, performs semantic vector searches, and feeds grounded context to Groq Llama for page-cited answers."
      },
      {
        label: "🛠️ What is your tech stack?",
        question: "What tools and frameworks do you use?",
        response:
          "My primary stack includes Python, LangChain, LangGraph, Groq LLMs, ChromaDB, Hugging Face, Streamlit, and Pydantic for structured LLM output validation."
      }
    ]
  };

  const aiStackCards = [
    {
      id: 1,
      title: "PYTHON & DATA",
      category: "Core Analytics",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      icon: "Code2",
      gradClass: "stack-grad-blue",
      borderClass: "border-blue"
    },
    {
      id: 2,
      title: "GENERATIVE AI",
      category: "LLM & Prompting",
      skills: ["Generative AI", "LLMs", "Prompt Engineering", "Embeddings", "Hugging Face"],
      icon: "Brain",
      gradClass: "stack-grad-purple",
      borderClass: "border-purple"
    },
    {
      id: 3,
      title: "RAG",
      category: "Knowledge Retrieval",
      skills: ["RAG", "Document Processing", "Chunking", "Embeddings", "Vector Search", "ChromaDB", "Retrieval"],
      icon: "Database",
      gradClass: "stack-grad-cyan",
      borderClass: "border-cyan"
    },
    {
      id: 4,
      title: "AGENTIC AI",
      category: "Autonomous Systems",
      skills: ["AI Agents", "Agentic AI", "ReAct Agents", "Tool Calling", "Conversation Memory", "Agent Workflows"],
      icon: "Bot",
      gradClass: "stack-grad-emerald",
      borderClass: "border-emerald"
    },
    {
      id: 5,
      title: "FRAMEWORKS",
      category: "Orchestration & Web",
      skills: ["LangChain", "LangGraph", "Streamlit", "Flask"],
      icon: "Cpu",
      gradClass: "stack-grad-amber",
      borderClass: "border-amber"
    },
    {
      id: 6,
      title: "TOOLS",
      category: "Environment & Versioning",
      skills: ["GitHub", "VS Code", "Google Colab", "Jupyter Notebook"],
      icon: "Wrench",
      gradClass: "stack-grad-pink",
      borderClass: "border-pink"
    }
  ];

  const featuredProjects = [
    {
      id: "tinni-ai",
      name: "TINNI.AI",
      subtitle: "Grounded AI Work Assistant",
      category: "GENERATIVE AI",
      categoryClass: "cat-genai",
      categoryIcon: "Cpu",
      platform: "AI Web App",
      techStack: ["Python", "FastAPI", "LangChain", "Groq", "ChromaDB", "HuggingFace", "Pydantic"],
      liveUrl: "https://tinniai.vercel.app/",
      githubUrl: "https://github.com/Priyanshu-13Ai/TinniTalluGPT",
      description:
        "A grounded, evidence-based AI work assistant powered by Groq LLMs and LangChain. Features intent detection, user-isolated RAG document retrieval, streaming responses, and productivity tools for email drafting, job analysis, and applications.",
      keyFeatures: [
        "Intent Detection",
        "Streaming LLM Responses",
        "Grounded RAG Pipeline",
        "ChromaDB + BM25 Fallback",
        "PDF Q&A with Citations",
        "Email Drafting",
        "Application Generation",
        "Job Description Analysis",
        "Hallucination Defense"
      ]
    },
    {
      id: "insightpdf",
      name: "INSIGHTPDF",
      subtitle: "AI PDF Chatbot",
      category: "RAG",
      categoryClass: "cat-rag",
      categoryIcon: "FileText",
      platform: "Live Streamlit App",
      techStack: ["Python", "LangChain", "ChromaDB", "HuggingFace", "Groq Llama", "Streamlit", "PyMuPDF"],
      liveUrl: "https://pdfreaderanswer-priyanshuthakuria.streamlit.app/",
      description:
        "An AI-powered PDF chatbot using Retrieval Augmented Generation to extract, process and retrieve information from uploaded documents with grounded answers and page citations.",
      keyFeatures: [
        "PDF Upload",
        "Text Extraction",
        "Chunking",
        "HuggingFace Embeddings",
        "ChromaDB",
        "Semantic Retrieval",
        "Groq Llama",
        "Grounded Answers",
        "Page-wise Source Citations"
      ]
    },
    {
      id: "ai-product-assistant",
      name: "AI PRODUCT ASSISTANT",
      subtitle: "AI Agent for Product Support",
      category: "AI AGENT",
      categoryClass: "cat-agent",
      categoryIcon: "Terminal",
      platform: "Live Streamlit App",
      techStack: ["Python", "Streamlit", "LangGraph", "LangChain", "Groq LLM", "ReAct Agent", "Tool Calling"],
      liveUrl: "https://ai-basic-agent-priyanshuthakuria.streamlit.app/",
      description:
        "An AI-powered Product Assistant that answers customer queries about product specifications, pricing and reviews using an LLM-based ReAct Agent.",
      keyFeatures: [
        "ReAct Agent",
        "Tool Calling",
        "Conversation Memory",
        "Product Information Retrieval",
        "Intelligent Decision Making",
        "Structured Product Data"
      ]
    },
    {
      id: "finpilot-ai",
      name: "FINPILOT AI",
      subtitle: "Personal Finance Decision Agent",
      category: "AGENTIC AI",
      categoryClass: "cat-agentic",
      categoryIcon: "Bot",
      platform: "Live Streamlit App",
      techStack: ["Python", "LangGraph", "LangChain", "Groq", "Streamlit", "Pydantic"],
      liveUrl: "https://finpilotai-priyanshuthakuria.streamlit.app/",
      description:
        "An AI-powered personal finance decision agent that uses a ReAct workflow to reason over user queries, dynamically select financial tools through tool calling, and generate personalized financial recommendations.",
      keyFeatures: [
        "ReAct AI Agent",
        "Tool Calling",
        "Budgeting",
        "EMI Calculation",
        "SIP Planning",
        "Affordability Analysis",
        "Goal Prioritization",
        "Structured Pydantic Outputs",
        "Agent Workflow Visualization"
      ]
    }
  ];

  const aiConcepts = [
    { name: "Machine Learning", icon: "Brain", description: "Developing models that infer mathematical patterns and relationships directly from data." },
    { name: "Generative AI", icon: "Code2", description: "Architecting generative models capable of creating realistic code, text, and structured data." },
    { name: "LLMs", icon: "Terminal", description: "Leveraging state-of-the-art Large Language Models for multi-step reasoning and NLP tasks." },
    { name: "RAG", icon: "Database", description: "Augmenting model outputs with context retrieved from high-dimensional vector document stores." },
    { name: "AI Agents", icon: "Bot", description: "Building autonomous software systems that plan, decide, and act to solve complex tasks." },
    { name: "Agentic AI", icon: "Cpu", description: "Orchestrating stateful multi-agent workflows and graph-based execution loops using LangGraph." },
    { name: "Tool Calling", icon: "Sliders", description: "Enabling LLM agents to execute external APIs, database tools, and specialized math calculators." },
    { name: "Prompt Engineering", icon: "AlignLeft", description: "Crafting structured system prompts and Few-Shot templates for deterministic AI responses." },
    { name: "Embeddings", icon: "Binary", description: "Mapping unstructured text into dense semantic vector spaces for accurate similarity matching." },
    { name: "Vector Databases", icon: "HardDrive", description: "Indexing embeddings with ChromaDB to perform sub-second nearest-neighbor vector retrieval." }
  ];

  const certifications = [
    {
      id: 1,
      title: "Red Hat Certified System Administrator (RHCSA)",
      issuer: "Red Hat",
      colorClass: "cert-red",
      link: "https://drive.google.com/file/d/1h6lyQb_httSFQhAyc58DgnLtTQxCifVy/view?usp=sharing"
    },
    {
      id: 2,
      title: "Google Cloud Career Launchpad – Generative AI Leader Track",
      issuer: "Google Cloud",
      colorClass: "cert-blue",
      link: "https://drive.google.com/file/d/1fN7huOqY0QERk2T8VIvYpUw1eXaDnjDE/view?usp=sharing"
    },
    {
      id: 3,
      title: "HackerRank Certificate for Python (Basics)",
      issuer: "HackerRank",
      colorClass: "cert-emerald",
      link: "https://drive.google.com/file/d/1Ly9o2q6xmtpQItu0fDNl_A80DLQpPQR9/view?usp=sharing"
    }
  ];

  /* ── 2. INLINE LUCIDE SVG ICONS ── */
  const ICONS = {
    Brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/>',
    Bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    Database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    Cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    Code2: '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    Wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    Terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    FileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    GraduationCap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    School: '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17"/><path d="m4 6 8-4 8 4"/><path d="M6 5v17"/><circle cx="12" cy="9" r="2"/>',
    BookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    MapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    Circle: '<circle cx="12" cy="12" r="10"/>',
    Check: '<path d="M20 6 9 17l-5-5"/>',
    CheckCircle2: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    ArrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    ExternalLink: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    ShieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    Sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    AlignLeft: '<line x1="21" x2="3" y1="6" y2="6"/><line x1="15" x2="3" y1="12" y2="12"/><line x1="17" x2="3" y1="18" y2="18"/>',
    Binary: '<rect x="14" y="14" width="4" height="6" rx="2"/><rect x="6" y="4" width="4" height="6" rx="2"/><path d="M6 20h4"/><path d="M14 10h4"/><path d="M6 14h2v6"/><path d="M14 4h2v6"/>',
    HardDrive: '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',
    Volume2: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    VolumeX: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    Play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    Copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'
  };

  function svg(name, className = 'icon-md') {
    const body = ICONS[name] || ICONS.Cpu;
    return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ── 3. TEXT-TO-SPEECH SERVICE ── */
  const BACKEND_VOICE_CONFIG = {
    pitch: 0.90,
    rate: 0.95,
    volume: 1.0,
    preferredVoiceKeywords: [
      "david", "guy", "mark", "george", "james", "daniel", "alex",
      "google uk english male", "google us english male", "male", "christopher", "ryan"
    ]
  };

  class TTSService {
    constructor() {
      this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
      this.speaking = false;
      this.voices = [];
      this.selectedVoice = null;

      if (this.synth) {
        this.loadVoices();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = () => this.loadVoices();
        }
      }
    }

    loadVoices() {
      if (!this.synth) return;
      this.voices = this.synth.getVoices();
      const englishVoices = this.voices.filter((v) => v.lang.startsWith("en"));

      let maleVoice = englishVoices.find((v) =>
        BACKEND_VOICE_CONFIG.preferredVoiceKeywords.some((kw) => v.name.toLowerCase().includes(kw))
      );

      if (!maleVoice) {
        const femaleKeywords = ["zira", "hazel", "susan", "catherine", "samantha", "victoria", "karen", "female"];
        maleVoice = englishVoices.find((v) =>
          !femaleKeywords.some((kw) => v.name.toLowerCase().includes(kw))
        );
      }

      this.selectedVoice = maleVoice || englishVoices[0] || this.voices[0] || null;
    }

    speak(text, { onStart, onEnd, onError } = {}) {
      if (!this.synth) {
        if (onError) onError("Browser speech synthesis not supported.");
        return;
      }
      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = BACKEND_VOICE_CONFIG.rate;
      utterance.pitch = BACKEND_VOICE_CONFIG.pitch;
      utterance.volume = BACKEND_VOICE_CONFIG.volume;
      if (this.selectedVoice) utterance.voice = this.selectedVoice;

      utterance.onstart = () => {
        this.speaking = true;
        if (onStart) onStart();
      };
      utterance.onend = () => {
        this.speaking = false;
        if (onEnd) onEnd();
      };
      utterance.onerror = (evt) => {
        this.speaking = false;
        if (onError) onError(evt);
      };

      this.synth.speak(utterance);
    }

    stop() {
      if (this.synth) {
        this.synth.cancel();
        this.speaking = false;
      }
    }
  }

  const ttsService = new TTSService();

  /* ── 4. CONTEXTUAL AI Q&A SERVICE ── */
  function askPriyanshuAI(userQuestion) {
    const query = userQuestion.toLowerCase().trim();

    const preset = avatarVoiceData.presetPrompts.find(
      (p) => p.question.toLowerCase() === query || query.includes(p.question.toLowerCase())
    );
    if (preset) return preset.response;

    if (query.includes("tinni") || query.includes("tinnitallu")) {
      return "TINNI.AI is my grounded, evidence-based AI work assistant built with Python, FastAPI, LangChain, Groq LLMs, and ChromaDB. It features intent detection, streaming responses, user-isolated RAG document retrieval, email drafting, and job description analysis.";
    }

    if (
      query.includes("finpilot") || query.includes("finpiot") || query.includes("fin pilot") ||
      query.includes("fin-pilot") || query.includes("finance") || query.includes("budget") ||
      query.includes("emi") || query.includes("sip")
    ) {
      return "FinPilot AI is my personal finance decision agent built with LangGraph, Groq LLM, and Pydantic. It uses a ReAct workflow to reason over financial queries, dynamically calling tools for EMI calculations, SIP planning, and budgeting.";
    }

    if (
      query.includes("insightpdf") || query.includes("insight pdf") || query.includes("insight") ||
      query.includes("pdf") || query.includes("document") || query.includes("doc")
    ) {
      return "InsightPDF is my RAG-based AI PDF chatbot. It parses uploaded documents with PyMuPDF, extracts text chunks, generates HuggingFace embeddings inside ChromaDB vector database, and uses Groq Llama to deliver page-wise cited answers.";
    }

    if (
      query.includes("product assistant") || query.includes("product") ||
      query.includes("assistant") || query.includes("support") || query.includes("customer")
    ) {
      return "My AI Product Assistant is an intelligent customer support agent built with LangGraph and Streamlit. It uses a ReAct agent loop with conversation memory and tool calling to answer product specifications, pricing, and reviews.";
    }

    if (
      query.includes("project") || query.includes("projects") ||
      query.includes("work") || query.includes("built") || query.includes("created")
    ) {
      return "I have built four major AI applications: 1) FinPilot AI — a personal finance decision agent using LangGraph, 2) AI Product Assistant — a ReAct support agent with tool calling, 3) InsightPDF — a RAG-based document chatbot using ChromaDB and Groq LLMs, and 4) TINNI.AI — a grounded AI work assistant built with FastAPI and LangChain.";
    }

    if (
      query.includes("agentic") || query.includes("langgraph") || query.includes("agent") ||
      query.includes("agents") || query.includes("react") || query.includes("tool calling")
    ) {
      return "I specialize in Agentic AI and stateful multi-agent workflows using LangGraph. I design autonomous ReAct agents with structured Pydantic outputs, conversation memory, and dynamic tool calling capabilities.";
    }

    if (
      query.includes("rag") || query.includes("vector") || query.includes("chromadb") ||
      query.includes("embedding") || query.includes("huggingface") || query.includes("retrieval")
    ) {
      return "My RAG methodology combines smart text chunking, HuggingFace embeddings, and ChromaDB vector search with Groq LLMs to deliver grounded, accurate, hallucination-free document answers with exact source citations.";
    }

    if (
      query.includes("stack") || query.includes("skills") || query.includes("skill") ||
      query.includes("tech") || query.includes("python") || query.includes("tools")
    ) {
      return "My primary technical stack centers around Python, Generative AI, LangChain, LangGraph, Groq LLMs, ChromaDB, Hugging Face, Streamlit, Pandas, NumPy, and Pydantic.";
    }

    if (
      query.includes("certif") || query.includes("rhcsa") || query.includes("redhat") ||
      query.includes("red hat") || query.includes("google") || query.includes("hackerrank")
    ) {
      return "I am a Red Hat Certified System Administrator (RHCSA), completed the Google Cloud Generative AI Leader Track, and hold a HackerRank Python certification.";
    }

    if (
      query.includes("contact") || query.includes("email") || query.includes("hire") ||
      query.includes("reach") || query.includes("linkedin") || query.includes("github")
    ) {
      return "You can reach me directly via email at 134526priyanshu@gmail.com or connect with me on LinkedIn through the contact section below.";
    }

    if (
      query.includes("who") || query.includes("about") || query.includes("yourself") ||
      query.includes("name") || query.includes("priyanshu") || query.includes("hi") || query.includes("hello")
    ) {
      return "Hi, I'm Priyanshu Thakuria, an AI Engineer. I specialize in Machine Learning, Generative AI, RAG, and Agentic AI workflows using Python, LangChain, and LangGraph.";
    }

    return "As an AI Engineer, I specialize in Machine Learning, Generative AI, RAG, and Agentic AI using Python, LangChain, and LangGraph. Feel free to ask about my FinPilot AI agent, InsightPDF chatbot, AI Product Assistant, or TINNI.AI!";
  }

  /* ── 5. RENDER DYNAMIC SECTIONS ── */
  function renderContent() {
    // Hero
    const heroSub = document.getElementById('hero-subheading-text');
    const heroDesc = document.getElementById('hero-description-text');
    const heroBadges = document.getElementById('hero-badges');
    if (heroSub) heroSub.textContent = personalInfo.heroSubheading;
    if (heroDesc) heroDesc.textContent = personalInfo.heroDescription;
    if (heroBadges) {
      heroBadges.innerHTML = heroTechBadges
        .map((tag, idx) => `<span class="hero-badge-pill" style="animation-delay:${0.4 + idx * 0.1}s">${tag}</span>`)
        .join('');
    }

    // About
    const aboutTextEl = document.getElementById('about-text');
    const aboutSpecsEl = document.getElementById('about-specializations');
    const aboutHighlightsEl = document.getElementById('about-highlights');
    if (aboutTextEl) aboutTextEl.textContent = personalInfo.aboutText;
    if (aboutSpecsEl) {
      aboutSpecsEl.innerHTML = personalInfo.aboutSpecializations
        .map((s) => `<span class="spec-pill">${s}</span>`)
        .join('');
    }
    if (aboutHighlightsEl) {
      aboutHighlightsEl.innerHTML = aboutHighlights
        .map(
          (item, idx) => `
          <div class="highlight-card glass-panel glass-panel-hover reveal" data-reveal="right" style="transition-delay:${idx * 0.12}s">
            <div class="highlight-icon-box">${svg(item.icon, 'icon-lg')}</div>
            <div>
              <h4 class="highlight-title font-heading">${item.title}</h4>
              <p class="highlight-desc">${item.desc}</p>
            </div>
          </div>`
        )
        .join('');
    }

    // Education
    const eduGrid = document.getElementById('education-grid');
    if (eduGrid) {
      eduGrid.innerHTML = educationData
        .map((edu, idx) => {
          const revealType = idx === 0 ? 'edu-left' : idx === 2 ? 'edu-right' : 'edu-center';
          return `
            <div class="edu-card glass-panel glass-panel-hover reveal" data-reveal="${revealType}" style="transition-delay:${idx * 0.12}s">
              <div class="edu-card-row">
                <div class="edu-icon-box">${svg(edu.icon, 'icon-lg')}</div>
                <div>
                  <span class="edu-level">${edu.level}</span>
                  <h4 class="edu-degree font-heading">${edu.degree}</h4>
                  <p class="edu-institution">${edu.institution}</p>
                  ${edu.location ? `<div class="edu-location">${svg('MapPin', 'icon-sm')}<span>${edu.location}</span></div>` : ''}
                </div>
              </div>
            </div>`;
        })
        .join('');
    }

    // Experience
    const expList = document.getElementById('experience-list');
    if (expList) {
      expList.innerHTML = experienceData
        .map((exp, idx) => {
          const revealType = idx % 2 === 0 ? 'left-up' : 'right-up';
          return `
            <div class="exp-row reveal" data-reveal="${revealType}" style="transition-delay:${idx * 0.1}s">
              <div class="exp-dot-col">
                <div class="exp-dot ${exp.borderClass}">
                  ${svg('Circle', 'exp-dot-inner')}
                </div>
              </div>
              <div class="exp-card glass-panel glass-panel-hover ${exp.borderClass}">
                <div class="exp-header">
                  <div class="exp-company-wrap">
                    <div class="exp-logo-box ${exp.iconBgClass}">
                      <img src="${exp.logo}" alt="${exp.company}" onerror="this.style.display='none'" />
                    </div>
                    <h3 class="exp-company font-heading">${exp.company}</h3>
                  </div>
                  <span class="exp-duration">${exp.duration}</span>
                </div>
                <ul class="exp-highlights">
                  ${exp.highlights
                    .map((pt) => `<li><span class="exp-bullet"></span><span>${pt}</span></li>`)
                    .join('')}
                </ul>
              </div>
            </div>`;
        })
        .join('');
    }

    // AI Stack
    const stackGrid = document.getElementById('ai-stack-grid');
    if (stackGrid) {
      stackGrid.innerHTML = aiStackCards
        .map((card, idx) => {
          const revealType = idx % 3 === 0 ? 'left-up' : idx % 3 === 2 ? 'right-up' : 'center-up';
          return `
            <div class="stack-card glass-panel glass-panel-hover ${card.borderClass} reveal" data-reveal="${revealType}" style="transition-delay:${idx * 0.08}s">
              <div>
                <div class="stack-card-top">
                  <div class="stack-icon-box ${card.gradClass}">${svg(card.icon, 'icon-lg')}</div>
                  <span class="stack-category">${card.category}</span>
                </div>
                <h3 class="stack-title font-heading">${card.title}</h3>
                <div class="stack-skills">
                  ${card.skills
                    .map((sk) => `<span class="stack-skill-pill">${svg('CheckCircle2', 'icon-sm')}<span>${sk}</span></span>`)
                    .join('')}
                </div>
              </div>
              <div class="stack-footer">
                <span>Verified Resume Toolset</span>
                <span class="stack-arrow">→</span>
              </div>
            </div>`;
        })
        .join('');
    }

    // Projects
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
      projectsGrid.innerHTML = featuredProjects
        .map((p, idx) => {
          const revealType = idx % 2 === 0 ? 'left-up' : 'right-up';
          const href = p.liveUrl || p.githubUrl || '#';
          return `
            <div class="project-card glass-panel glass-panel-hover reveal" data-reveal="${revealType}" style="transition-delay:${idx * 0.12}s">
              <div class="project-card-glow" aria-hidden="true"></div>
              <div>
                <div class="project-top-row">
                  <div class="project-cat-badge ${p.categoryClass}">
                    ${svg(p.categoryIcon, 'icon-sm')}
                    <span>${p.category}</span>
                  </div>
                  <span class="project-platform">${p.platform || 'Live Streamlit App'}</span>
                </div>
                <h3 class="project-name font-heading">${p.name}</h3>
                <p class="project-subtitle">${p.subtitle}</p>
                <p class="project-desc">${p.description}</p>
                <div class="project-tech-wrap">
                  <h4 class="project-mini-label">Tech Stack:</h4>
                  <div class="project-tech-list">
                    ${p.techStack.map((t) => `<span class="project-tech-pill">${t}</span>`).join('')}
                  </div>
                </div>
                <div class="project-features-box">
                  <h4 class="mini-heading-cyan">Key Features &amp; Capabilities:</h4>
                  <div class="project-features-grid">
                    ${p.keyFeatures
                      .map(
                        (feat) => `
                        <div class="project-feature-item">
                          <div class="project-check-circle">${svg('Check', 'icon-sm')}</div>
                          <span>${feat}</span>
                        </div>`
                      )
                      .join('')}
                  </div>
                </div>
              </div>
              <div class="project-footer">
                <span class="project-verified-label">Verified Resume Project</span>
                <a href="${href}" target="_blank" rel="noopener noreferrer" class="project-btn">
                  <span>See Project</span>
                  ${svg('ArrowUpRight', 'icon-sm')}
                </a>
              </div>
            </div>`;
        })
        .join('');
    }

    // AI Concepts
    const conceptsGrid = document.getElementById('concepts-grid');
    if (conceptsGrid) {
      conceptsGrid.innerHTML = aiConcepts
        .map((c, idx) => {
          const mod = idx % 5;
          const revealType = mod <= 1 ? 'concept-left' : mod >= 3 ? 'concept-right' : 'concept-center';
          return `
            <div class="concept-card glass-panel glass-panel-hover reveal" data-reveal="${revealType}" style="transition-delay:${mod * 0.08}s">
              <div>
                <div class="concept-icon-box">${svg(c.icon, 'icon-md')}</div>
                <h3 class="concept-name font-heading">${c.name}</h3>
                <p class="concept-desc">${c.description}</p>
              </div>
              <div class="concept-footer">
                <span>Pillar ${idx + 1}</span>
                <span class="concept-applied">Applied</span>
              </div>
            </div>`;
        })
        .join('');
    }

    // Certifications
    const certsGrid = document.getElementById('certifications-grid');
    if (certsGrid) {
      certsGrid.innerHTML = certifications
        .map(
          (cert) => `
          <div class="cert-card glass-panel glass-panel-hover ${cert.colorClass}">
            <div class="cert-top">
              <div class="cert-icon-box">${svg('ShieldCheck', 'icon-lg')}</div>
              <div>
                <span class="cert-issuer">${cert.issuer}</span>
                <h3 class="cert-title font-heading">${cert.title}</h3>
              </div>
            </div>
            <a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="cert-link">
              <div class="cert-link-left">
                ${svg('ExternalLink', 'icon-sm')}
                <span>View Certificate Link</span>
              </div>
              ${svg('ArrowUpRight', 'icon-sm cert-link-arrow')}
            </a>
          </div>`
        )
        .join('');
    }

    // Voice Modal Preset Prompts
    const presetsGrid = document.getElementById('modal-presets-grid');
    if (presetsGrid) {
      presetsGrid.innerHTML = avatarVoiceData.presetPrompts
        .map(
          (preset, idx) => `
          <button type="button" class="preset-btn" data-preset-idx="${idx}">
            <span>${preset.label}</span>
            ${svg('Play', 'preset-play-icon')}
          </button>`
        )
        .join('');
    }
  }

  /* ── 6. SCROLL REVEAL OBSERVER ── */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ── 7. INTERACTIVE CONTROLS (Navbar, Avatar, Modal, Copy) ── */
  function initInteractions() {
    // Navbar scroll styling
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
      if (window.scrollY > 20) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const iconMenu = document.getElementById('icon-menu');
    const iconClose = document.getElementById('icon-close');
    const setMobileOpen = (open) => {
      mobileDrawer.classList.toggle('hidden', !open);
      iconMenu.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
      mobileToggle.setAttribute('aria-expanded', String(open));
    };
    mobileToggle.addEventListener('click', () => {
      setMobileOpen(mobileDrawer.classList.contains('hidden'));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMobileOpen(false));
    });

    // Speaking UI state
    const avatarCard = document.getElementById('avatar-card');
    const soundwaveBar = document.getElementById('soundwave-bar');
    const speakIntroBtn = document.getElementById('speak-intro-btn');
    const speakIntroIcon = document.getElementById('speak-intro-icon');
    const speakIntroLabel = document.getElementById('speak-intro-label');
    const modal = document.getElementById('talk-modal');
    const closeModalBtn = document.getElementById('close-talk-modal');
    const transcriptBox = document.getElementById('modal-transcript');
    const transcriptText = document.getElementById('modal-transcript-text');
    const queryForm = document.getElementById('modal-query-form');
    const queryInput = document.getElementById('modal-query-input');
    const submitBtn = document.getElementById('modal-submit-btn');

    let isSpeaking = false;

    function setSpeakingUI(active) {
      isSpeaking = active;
      avatarCard.classList.toggle('is-speaking', active);
      avatarCard.classList.toggle('avatar-speaking-pulse', active);
      soundwaveBar.classList.toggle('hidden', !active);
      if (active) {
        speakIntroIcon.innerHTML = svg('VolumeX', 'icon-sm').replace('currentColor', '#fca5a5');
        speakIntroLabel.textContent = 'Pause Voice';
      } else {
        speakIntroIcon.innerHTML = svg('Volume2', 'icon-sm icon-cyan-light');
        speakIntroLabel.textContent = 'Talk to Priyanshu';
      }
    }

    speakIntroBtn.addEventListener('click', () => {
      if (isSpeaking) {
        ttsService.stop();
        setSpeakingUI(false);
        return;
      }
      const text = avatarVoiceData.defaultSpeechText;
      transcriptText.textContent = `"${text}"`;
      transcriptBox.classList.remove('hidden');
      ttsService.speak(text, {
        onStart: () => setSpeakingUI(true),
        onEnd: () => setSpeakingUI(false),
        onError: () => setSpeakingUI(false)
      });
    });

    function openModal() {
      setMobileOpen(false);
      modal.classList.remove('hidden');
    }

    function closeModal() {
      ttsService.stop();
      setSpeakingUI(false);
      modal.classList.add('hidden');
    }

    document.querySelectorAll('.open-talk-modal').forEach((btn) => {
      btn.addEventListener('click', openModal);
    });
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });

    function handleAskQuestion(question) {
      const answer = askPriyanshuAI(question);
      transcriptText.textContent = `"${answer}"`;
      transcriptBox.classList.remove('hidden');
      ttsService.speak(answer, {
        onStart: () => setSpeakingUI(true),
        onEnd: () => setSpeakingUI(false),
        onError: () => setSpeakingUI(false)
      });
    }

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.presetIdx);
        const preset = avatarVoiceData.presetPrompts[idx];
        if (preset) handleAskQuestion(preset.question);
      });
    });

    queryInput.addEventListener('input', () => {
      submitBtn.disabled = !queryInput.value.trim();
    });

    queryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = queryInput.value.trim();
      if (!q) return;
      handleAskQuestion(q);
      queryInput.value = '';
      submitBtn.disabled = true;
    });

    // Copy Email / Phone buttons
    function setupCopy(btnId, text, defaultLabel) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      const defaultHTML = `${svg('Copy', 'icon-sm')}<span>${defaultLabel}</span>`;
      const copiedHTML = `${svg('Check', 'icon-sm')}<span>Copied!</span>`;
      let timer;

      btn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        btn.classList.add('copied');
        btn.innerHTML = copiedHTML;
        clearTimeout(timer);
        timer = setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = defaultHTML;
        }, 2500);
      });
    }

    setupCopy('copy-email-btn', personalInfo.contact.email, 'Copy Email');
    setupCopy('copy-phone-btn', personalInfo.contact.phone, 'Copy Phone');
  }

  /* ── 8. PREMIUM ANIMATED NEURAL NETWORK BACKGROUND ── */
  function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const mouse = { x: W / 2, y: H / 2, tx: W / 2, ty: H / 2 };

    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    });
    window.addEventListener('mousemove', (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    }, { passive: true });

    const rand = (a, b) => a + Math.random() * (b - a);
    const lerp = (a, b, t) => a + (b - a) * t;

    const blobs = [
      { x: 0.18, y: 0.22, rx: 480, ry: 320, hue: 200, speed: 0.00025 },
      { x: 0.82, y: 0.35, rx: 420, ry: 280, hue: 260, speed: 0.00018 },
      { x: 0.50, y: 0.78, rx: 520, ry: 340, hue: 195, speed: 0.00020 },
      { x: 0.30, y: 0.65, rx: 380, ry: 260, hue: 230, speed: 0.00030 }
    ];

    const NODE_COUNT = Math.min(Math.floor((W * H) / 10000), 90);
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: rand(0, W),
      y: rand(0, H),
      vx: rand(-0.4, 0.4),
      vy: rand(-0.4, 0.4),
      r: rand(1.5, 3.2),
      hue: rand(185, 270),
      alpha: rand(0.55, 0.95),
      glowR: rand(6, 14),
      phase: rand(0, Math.PI * 2)
    }));

    const pulses = [];
    const ripples = [];
    const meteors = [];
    let rippleCd = 0;
    let meteorCd = 0;
    let t = 0;

    function spawnPulse(n1, n2) {
      pulses.push({ n1, n2, t: 0, speed: rand(0.005, 0.014), hue: rand(185, 270) });
    }
    function spawnRipple(x, y) {
      ripples.push({ x, y, r: 0, maxR: rand(120, 220), alpha: 0.45, hue: rand(185, 270) });
    }
    function spawnMeteor() {
      const angle = rand(0.3, 0.7);
      const speed = rand(10, 18);
      meteors.push({
        x: rand(0, W * 0.7),
        y: rand(0, H * 0.3),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: rand(80, 160),
        life: 1,
        decay: rand(0.016, 0.030),
        hue: rand(185, 260)
      });
    }

    function render() {
      t += 0.016;
      mouse.x = lerp(mouse.x, mouse.tx, 0.06);
      mouse.y = lerp(mouse.y, mouse.ty, 0.06);
      ctx.clearRect(0, 0, W, H);

      // 1. Aurora blobs
      blobs.forEach((b, i) => {
        const pulse = Math.sin(t * b.speed * 6000 + i) * 0.12 + 0.88;
        const cx = b.x * W + Math.sin(t * b.speed * 3000 + i * 1.4) * 90;
        const cy = b.y * H + Math.cos(t * b.speed * 4000 + i * 2.1) * 70;
        const hue = (b.hue + Math.sin(t * b.speed * 5000 + i) * 25 + 360) % 360;

        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(b.rx, b.ry) * pulse);
        g.addColorStop(0, `hsla(${hue}, 85%, 62%, 0.13)`);
        g.addColorStop(0.4, `hsla(${hue}, 80%, 52%, 0.07)`);
        g.addColorStop(1, `hsla(${hue}, 70%, 42%, 0)`);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(b.rx / b.ry, 1);
        ctx.beginPath();
        ctx.arc(0, 0, b.ry * pulse, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.restore();
      });

      // 2. Neural connections + data pulses
      ctx.lineWidth = 0.9;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 140) continue;

          const lineAlpha = (1 - dist / 140) * 0.22;
          const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
          grad.addColorStop(0, `hsla(${nodes[i].hue},90%,65%,${lineAlpha})`);
          grad.addColorStop(1, `hsla(${nodes[j].hue},90%,65%,${lineAlpha})`);

          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = grad;
          ctx.stroke();

          if (Math.random() < 0.0008) spawnPulse(i, j);
        }
      }

      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.t += p.speed;
        if (p.t >= 1) { pulses.splice(k, 1); continue; }
        const n1 = nodes[p.n1], n2 = nodes[p.n2];
        const px = lerp(n1.x, n2.x, p.t);
        const py = lerp(n1.y, n2.y, p.t);

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},100%,75%,${0.9 * (1 - p.t)})`;
        ctx.shadowColor = `hsla(${p.hue},100%,75%,0.8)`;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 3. Nodes with halos
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;

        const mdx = mouse.x - n.x;
        const mdy = mouse.y - n.y;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 100 && md > 0) {
          const f = (100 - md) / 100;
          n.x -= (mdx / md) * f * 1.8;
          n.y -= (mdy / md) * f * 1.8;
        }

        const twinkle = Math.sin(t * 2.2 + n.phase) * 0.2 + 0.8;
        const alpha = n.alpha * twinkle;
        const haloR = n.glowR + Math.sin(t * 1.5 + n.phase) * 3;
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloR);
        glow.addColorStop(0, `hsla(${n.hue},100%,75%,${alpha * 0.6})`);
        glow.addColorStop(0.5, `hsla(${n.hue},90%,65%,${alpha * 0.2})`);
        glow.addColorStop(1, `hsla(${n.hue},80%,60%,0)`);

        ctx.beginPath();
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${n.hue},100%,80%,${alpha})`;
        ctx.fill();
      });

      // 4. Shockwave ripples
      rippleCd++;
      if (rippleCd > 200 && nodes.length > 0) {
        const rndNode = nodes[Math.floor(Math.random() * nodes.length)];
        spawnRipple(rndNode.x, rndNode.y);
        rippleCd = 0;
      }
      for (let k = ripples.length - 1; k >= 0; k--) {
        const rp = ripples[k];
        rp.r += 2.2;
        rp.alpha *= 0.968;
        if (rp.alpha < 0.01 || rp.r > rp.maxR) { ripples.splice(k, 1); continue; }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${rp.hue},90%,65%,${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // 5. Shooting meteors
      meteorCd++;
      if (meteorCd > 280) { spawnMeteor(); meteorCd = 0; }
      for (let k = meteors.length - 1; k >= 0; k--) {
        const m = meteors[k];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;
        if (m.life <= 0) { meteors.splice(k, 1); continue; }

        const tailX = m.x - (m.vx / Math.hypot(m.vx, m.vy)) * m.len * m.life;
        const tailY = m.y - (m.vy / Math.hypot(m.vx, m.vy)) * m.len * m.life;
        const mg = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        mg.addColorStop(0, `hsla(${m.hue},90%,70%,0)`);
        mg.addColorStop(0.7, `hsla(${m.hue},95%,75%,${0.55 * m.life})`);
        mg.addColorStop(1, `rgba(255,255,255,${0.9 * m.life})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = mg;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${m.life})`;
        ctx.shadowColor = `hsla(${m.hue},100%,75%,${m.life})`;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(render);
    }

    render();
  }

  /* ── INIT ── */
  document.addEventListener('DOMContentLoaded', () => {
    renderContent();
    initScrollReveal();
    initInteractions();
    initParticles();
  });
})();
