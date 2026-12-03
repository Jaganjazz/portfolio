export interface Project {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  overview: string;
  problem: string;
  approach: string;
  technologies: string[];
  keyFeatures: string[];
  architecture: {
    steps: { title: string; desc: string }[];
    summary: string;
  };
  visualBg: string;
  accentColor: string;
  image?: string;
  visualLabel?: string;
  status: string;
  githubUrl?: string;
  demoUrl?: string;
  stats?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: "ai-agent-automation",
    number: "01",
    slug: "ai-agent-automation",
    title: "AI AGENT AUTOMATION",
    subtitle: "Intelligent Workflow Automation",
    category: "Agentic AI & Workflow Automation",
    shortDescription:
      "Built an AI-powered workflow automation agent using n8n, Groq LLM, and Google Calendar API for natural language scheduling.",
    overview:
      "AI Agent – Intelligent Workflow Automation is a conversational scheduling agent built on n8n. Users interact through a chat interface, and an AI Agent powered by Groq LLM and conversational buffer memory interprets natural language scheduling requests to automatically create events in Google Calendar via OAuth 2.0.",
    problem:
      "Coordinating calendar events manually requires switching contexts, parsing dates and durations, and filling out scheduling forms repeatedly. Turning unstructured conversational requests into accurate calendar entries demands reliable intent extraction, multi-turn context retention, and authenticated API tool execution.",
    approach:
      "Orchestrated a five-node n8n LangChain workflow connecting a Chat Trigger to an AI Agent backed by the Groq Chat Model (openai/gpt-oss-120b), Simple Memory buffer window, and the Google Calendar tool. The agent dynamically extracts start time, end time (defaulting to one hour when omitted), event summary, and reminder preferences directly from natural language.",
    technologies: [
      "n8n",
      "Groq AI",
      "Google Calendar API",
      "OAuth 2.0",
      "LangChain Agent",
      "Conversational Memory",
    ],
    keyFeatures: [
      "AI Agent integration orchestrating reasoning, memory retention, and external tool calls inside n8n.",
      "Groq LLM integration (openai/gpt-oss-120b) for fast natural language understanding and parameter extraction.",
      "Google Calendar integration with OAuth 2.0 authentication for automated event creation.",
      "Natural language event scheduling with dynamic Start, End (1-hour default), Summary, and Reminder extraction.",
      "Conversational context retention via Simple Memory buffer window across multi-turn chat interactions.",
      "Portable, credential-isolated workflow template (AI-agent-workflow.json) ready for n8n import and execution.",
    ],
    architecture: {
      summary:
        "Chat Message Trigger → n8n AI Agent (Groq Chat Model + Simple Memory Buffer) → AI Parameter Extraction ($fromAI) → Google Calendar OAuth 2.0 Event Creation.",
      steps: [
        {
          title: "1. Chat Trigger & Intake",
          desc: "Webhook-backed n8n Chat Trigger captures natural language scheduling requests from the user.",
        },
        {
          title: "2. Groq LLM & Agent Reasoning",
          desc: "LangChain AI Agent queries the Groq Chat Model (openai/gpt-oss-120b) while retaining context in Simple Memory.",
        },
        {
          title: "3. Dynamic Parameter Extraction",
          desc: "Resolves event Summary, Start time, End time (1-hour fallback), and reminder flags via $fromAI expressions.",
        },
        {
          title: "4. Google Calendar Execution",
          desc: "Invokes the Google Calendar Tool over OAuth 2.0 to create the scheduled event automatically.",
        },
      ],
    },
    visualBg: "from-emerald-950/40 via-cyan-950/20 to-neutral-950",
    accentColor: "#10B981",
    image: "/projects/ai-agent-automation.png",
    visualLabel: "WORKFLOW: N8N AI AGENT",
    status:
      "Open-source n8n workflow template published on GitHub (import AI-agent-workflow.json and configure Groq & Google Calendar OAuth2 credentials).",
    githubUrl: "https://github.com/Jaganjazz/AI-Agent-automation",
  },
  {
    id: "triviva",
    number: "02",
    slug: "triviva",
    title: "TRIVIVA",
    subtitle: "AI Travel Planner",
    category: "Generative AI & Backend Architecture",
    shortDescription: "From Dream to Itinerary in Seconds",
    overview:
      "An AI-powered travel planner that turns destination, budget, travel style, duration, interests, and traveler preferences into personalized day-by-day journeys. TRIVIVA combines Google Gemini with a Python/FastAPI service layer and a smart budget engine to generate structured itineraries, recommendations, estimated costs, and travel tips.",
    problem:
      "Planning a trip often requires combining destinations, duration, transportation, number of travelers and budget into a practical itinerary. TRIVIVA aims to simplify this process by combining user preferences with AI-generated planning.",
    approach:
      "Architected a modular AI system: a Python/FastAPI backend executing trip validation and budget estimation engines, integrated with Google Gemini via secure server-side calls to produce validated, structured JSON day-by-day itineraries.",
    technologies: [
      "Python",
      "FastAPI",
      "Google Gemini",
      "Gradio",
      "Pydantic",
      "Vercel",
    ],
    keyFeatures: [
      "AI-generated personalized travel itineraries with day-by-day morning, afternoon, and evening planning.",
      "Smart budget estimation across transport, accommodation, food, and activities.",
      "Personalized recommendations for places, local culinary spots, and curated activities.",
      "Structured JSON-based AI responses validated through Pydantic schemas.",
      "Secure server-side Google Gemini API integration with zero client-side key exposure.",
      "FastAPI backend architecture with Vercel serverless deployment readiness.",
    ],
    architecture: {
      summary:
        "User → TRIVIVA UI → Gradio / FastAPI → Python Services (Trip Validation, Budget Engine, Itinerary Engine) → Google Gemini → Structured Itinerary + Budget Breakdown.",
      steps: [
        {
          title: "1. User Travel Parameters",
          desc: "Captures destination, duration, travelers, budget, travel style, transport, and interests.",
        },
        {
          title: "2. Gradio / FastAPI Interface",
          desc: "Provides reactive web UI and manages asynchronous client-server communication.",
        },
        {
          title: "3. Python Services Engine",
          desc: "Executes Trip Validation, Budget Engine, and Itinerary Engine with Pydantic validation.",
        },
        {
          title: "4. Google Gemini & Structured JSON",
          desc: "Generates structured day-wise itinerary, budget breakdowns, and contextual travel tips.",
        },
      ],
    },
    visualBg: "from-violet-950/40 via-purple-950/20 to-neutral-950",
    accentColor: "#8B5CF6",
    status: "DEPLOYED",
    githubUrl: "https://github.com/Jaganjazz/Trip-planner",
    demoUrl: "https://triviva-jet.vercel.app/",
  },
  {
    id: "fin-tech",
    number: "03",
    slug: "fin-tech",
    title: "FIN TECH",
    subtitle: "NLP Document Parsing",
    category: "Natural Language Processing",
    shortDescription:
      "Developed an NLP system to extract structured information from financial documents.",
    overview:
      "FIN TECH is an intelligent document processing engine engineered to parse unstructured financial paperwork, statements, and reports into validated, structured schemas for downstream analytical pipelines.",
    problem:
      "Financial institutions and analysts face immense overhead manually extracting key tabular data, entities, and line-item disclosures from heterogeneous, semi-structured PDFs and scan documents with varying layouts.",
    approach:
      "Engineered an automated pipeline utilizing OCR preprocessing, context-aware tokenization, Named Entity Recognition (NER) for financial terminologies, and heuristic layout parsers to reconstruct clean key-value structures.",
    technologies: ["Python", "NLP", "Machine Learning", "Document AI", "Regex & Heuristics", "SQL"],
    keyFeatures: [
      "Automated extraction of financial entities, balances, transaction tables, and timestamps.",
      "Support for varying PDF document layouts and semi-structured tabular formats.",
      "Data normalization engine standardizing dates, currencies, and accounting conventions.",
      "Validation layer verifying mathematical consistency and balance reconciliation.",
    ],
    architecture: {
      summary:
        "Multi-stage ingestion: Raw Document Ingestion → Layout-Aware Text & Table Extraction → Financial NER Classification → Schema Normalization → Structured Database Export.",
      steps: [
        {
          title: "1. Document Ingestion & Optical Parsing",
          desc: "Processes incoming multi-page PDFs, raster images, and scans with bounding-box extraction.",
        },
        {
          title: "2. Contextual Tokenization & NER",
          desc: "Identifies financial entities, fiscal identifiers, and line-item semantics.",
        },
        {
          title: "3. Layout Reconstruction",
          desc: "Aligns columns, rows, and headers to prevent data distortion across pages.",
        },
        {
          title: "4. Output Standardization",
          desc: "Exports validated JSON/SQL datasets ready for immediate enterprise consumption.",
        },
      ],
    },
    visualBg: "from-indigo-950/40 via-purple-950/20 to-neutral-950",
    accentColor: "#6366F1",
    status: "Results will be added as the project evolves.",
    githubUrl: "https://github.com/Jaganjazz",
    demoUrl: "https://github.com",
  },
  {
    id: "vision-spec",
    number: "04",
    slug: "vision-spec",
    title: "VISION SPEC",
    subtitle: "Visual Quality Control",
    category: "Computer Vision",
    shortDescription:
      "Built a computer vision model for automated defect detection in manufacturing.",
    overview:
      "VISION SPEC applies state-of-the-art computer vision models to perform automated, real-time quality control on assembly lines, identifying minute surface anomalies and structural imperfections at high throughput.",
    problem:
      "Manual quality control inspection is prone to fatigue, subjective bias, and operational bottlenecks. Traditional rule-based inspection fails under micro-lighting shifts and slight product position variance.",
    approach:
      "Designed a convolutional deep learning architecture fine-tuned on industrial defect benchmarks, paired with image augmentation techniques and optimized edge-inference routines to reliably detect subtle fractures and defects.",
    technologies: ["Python", "Computer Vision", "Machine Learning", "Deep Learning", "Data Analytics"],
    keyFeatures: [
      "High-accuracy localized defect classification and bounding-box anomaly isolation.",
      "Preprocessing pipeline compensating for specular reflection and lighting variances.",
      "Real-time inference capability designed for high-speed manufacturing pipelines.",
      "Visual feedback interface highlighting anomalous regions for human validation.",
    ],
    architecture: {
      summary:
        "Industrial Camera Stream → Preprocessing & Histogram Equalization → Deep Feature Extraction & Anomaly Segmentation → Defect Thresholding → Alert & Metric Pipeline.",
      steps: [
        {
          title: "1. Frame Capture & Normalization",
          desc: "Receives raw camera sensor feeds and normalizes contrast and perspective.",
        },
        {
          title: "2. Convolutional Feature Extraction",
          desc: "Extracts multi-scale spatial features sensitive to microscopic surface defects.",
        },
        {
          title: "3. Heatmap & Bounding Generation",
          desc: "Pinpoints exact coordinates of fractures, bubbles, or misalignment.",
        },
        {
          title: "4. Quality Gate Decision",
          desc: "Applies statistical confidence thresholds to pass or reject items instantly.",
        },
      ],
    },
    visualBg: "from-blue-950/40 via-cyan-950/20 to-neutral-950",
    accentColor: "#38BDF8",
    status: "Results will be added as the project evolves.",
    githubUrl: "https://github.com/Jaganjazz",
    demoUrl: "https://github.com",
  },
  {
    id: "aibnids",
    number: "05",
    slug: "aibnids",
    title: "AI-BASED NIDS",
    subtitle: "Network Intrusion Detection System",
    category: "Machine Learning & Cybersecurity",
    shortDescription:
      "Developed a machine learning model to detect malicious network traffic and cyber threats.",
    overview:
      "AI-BASED NIDS is an automated network security defense system that analyzes packet flow characteristics in real time to classify benign activity versus malicious cyber threats, port scans, and denial-of-service vectors.",
    problem:
      "Traditional signature-based intrusion detection fails against zero-day exploits and polymorphic network attacks. Security teams need anomaly detection that generalizes across novel attack topologies.",
    approach:
      "Applied statistical feature engineering and supervised classification algorithms trained on network benchmark datasets to classify traffic anomalies with minimal false-positive rates.",
    technologies: [
      "Python",
      "Machine Learning",
      "Data Analytics",
      "SQL",
      "Feature Engineering",
    ],
    keyFeatures: [
      "Statistical packet flow profiling (packet lengths, inter-arrival times, protocol ratios).",
      "High-precision binary and multi-class classification of threat vectors.",
      "Robust feature selection isolating high-signal telemetry attributes.",
      "Early warning telemetry logging for SOC review and triage.",
    ],
    architecture: {
      summary:
        "Network Packet Stream → Flow Aggregation & Feature Extraction → Supervised ML Classification → Threat Scoring & Anomaly Flagging → Security Alert Output.",
      steps: [
        {
          title: "1. Telemetry Capture",
          desc: "Captures raw packet headers and session flow metadata from network interfaces.",
        },
        {
          title: "2. Feature Extraction & Scaling",
          desc: "Computes flow duration, byte volume, flags, and packet rate metrics.",
        },
        {
          title: "3. Threat Classification Engine",
          desc: "Evaluates multi-class models to classify attack signatures (DoS, Probe, R2L, U2R).",
        },
        {
          title: "4. Automated Alert Dispatch",
          desc: "Generates forensic logs and flags anomalous IP sessions for immediate mitigation.",
        },
      ],
    },
    visualBg: "from-rose-950/40 via-purple-950/20 to-neutral-950",
    accentColor: "#F43F5E",
    status: "Results will be added as the project evolves.",
    githubUrl: "https://github.com/Jaganjazz",
    demoUrl: "https://github.com",
  },
];
