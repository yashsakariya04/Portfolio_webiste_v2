export type Project = (
  { role: string; work?: never } | { work: [string, string][]; role?: never }
) & {
  slug: string;
  name: string;
  kind: "Professional" | "Personal" | "Internship";
  focus: string;
  stage?: string;
  discovery?: string;
  check?: string;
  topics: string[];
  highlight?: string;
  featuredStack?: string[];
  summary: string;
  stack: string[];
  problem: string;
  overview?: string;
  flow: string[];
  decision: string;
  outcome: string;
  repo?: string;
  ongoing?: boolean;
};
export const projects: Project[] = [
  {
    slug: "market-intelligence-os",
    name: "Market Intelligence OS",
    highlight: "AI research and competitor reports with source citations.",
    featuredStack: ["Graph RAG", "PostgreSQL", "Gemini"],
    focus: "Agricultural market intelligence",
    kind: "Professional",
    summary:
      "I turned scattered agricultural market updates into searchable, source-cited comparisons and reports.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Gemini",
      "Graph RAG",
      "Docker",
    ],
    problem:
      "Market updates arrive in different formats and often repeat the same story. Analysts need to find relevant changes and check the evidence behind a comparison.",
    flow: [
      "Collect sources",
      "Filter & review",
      "Index content",
      "Retrieve evidence",
      "Cited answers",
    ],
    decision:
      "A repeated story can look like independent evidence. Deduplicating before retrieval reduces repetition, but similar updates may contain new details. Source citations let analysts inspect the evidence behind each answer. Graph retrieval adds a way to follow relationships across signals alongside semantic search.",
    outcome:
      "Analysts can trace an answer back to its sources and use the same research for comparisons, reports and alerts.",
    overview:
      "Agricultural research teams can search market updates, compare competitors and trace AI summaries back to the original evidence.",
    work: [
      [
        "Frontend",
        "I built the research interface for asking questions, comparing findings and reviewing cited reports.",
      ],
      [
        "Backend",
        "I connected data collection, duplicate detection and search to PostgreSQL and the application APIs.",
      ],
      [
        "AI workflows",
        "I automated classification, summaries and alerts, then used RAG and Graph RAG to ground answers in source material.",
      ],
      [
        "Delivery",
        "I investigated collection issues, fixed problems raised during review and deployed updates with Docker.",
      ],
    ],
    stage: "In production",
    discovery:
      "I designed the search and reporting views so analysts could move from a comparison to the original source behind each finding.",
    check:
      "A useful check for a cited answer is whether the linked source actually supports the claim. The review view lets analysts check this directly.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "tenderos",
    name: "TenderOS",
    highlight: "Recovered 2,912+ missed tenders and automated bid screening.",
    featuredStack: ["OCR", "LLMs", "PostgreSQL"],
    focus: "AI tender & procurement",
    kind: "Professional",
    summary:
      "I recovered 2,912+ missed tenders and automated eligibility screening for bid teams.",
    stack: [
      "Next.js",
      "React",
      "PostgreSQL",
      "Supabase",
      "OCR",
      "LLMs",
      "Docker",
    ],
    problem:
      "Missed listings left gaps in the opportunity pipeline. Reviewers also had to read long tender documents to find eligibility criteria and quantities.",
    flow: [
      "Public notices",
      "Collection",
      "OCR",
      "Document analysis",
      "Bid review",
    ],
    decision:
      "Discovery and screening fail in different ways. Repairing collection restores coverage, while screening still depends on the quality of each scanned document. A bid assessment is a starting point for review.",
    outcome:
      "Fixing collection recovered 2,912+ missed tenders. Reviewers also get a first pass through eligibility requirements before deciding whether to bid.",
    overview:
      "TenderOS helps teams find tender notices and decide which opportunities warrant a closer look.",
    work: [
      [
        "Troubleshooting",
        "I investigated gaps in tender collection and repaired the scraper to recover missed listings.",
      ],
      [
        "AI workflows",
        "I combined OCR with language models to extract eligibility requirements and quantities from documents.",
      ],
      [
        "Bid review",
        "I automated initial bid screening so reviewers can focus on the requirements behind a recommendation.",
      ],
      [
        "Full stack",
        "I connected deduplication and eligibility checks to the bid dashboard, reviewed issues with stakeholders and deployed fixes.",
      ],
    ],
    stage: "Collection fix delivered",
    discovery:
      "I separated two problems in procurement. The team had to find each opportunity before it could assess eligibility. I prioritized coverage, then connected document analysis to bid review.",
    check:
      "A repeat listing should appear once, while an updated notice should remain visible. Those cases matter as much as a successful document extraction.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "enterprise-erp",
    name: "Craft Production ERP",
    highlight: "Mapped legacy workflows and planned a phased ERP migration.",
    overview:
      "I assessed a legacy craft production system and designed its modernization plan. I’m now building the production tracker and have automated work updates through WhatsApp.",
    focus: "Architecture & migration planning",
    stage: "Assessment and plan",
    kind: "Professional",
    summary:
      "I assessed a legacy ERP and documented a phased plan to modernize the application and database.",
    stack: ["PostgreSQL", "Next.js", "Data modeling", "API design"],
    problem:
      "Operations teams depended on a legacy system whose screens and business rules were tightly connected. Replacing a module without understanding those dependencies could interrupt daily work.",
    discovery:
      "I mapped how staff moved between tasks, reviewed the existing modules and identified which behavior the new application needed to preserve.",
    work: [
      [
        "Discovery",
        "I reviewed business logic and module dependencies with stakeholders.",
      ],
      [
        "Architecture",
        "I planned application boundaries, the database transition and the user journeys for the replacement system.",
      ],
      [
        "Documentation",
        "I documented the target architecture, migration sequence and delivery phases for engineering review.",
      ],
    ],
    flow: [
      "Workflow review",
      "Module assessment",
      "Target design",
      "Migration plan",
      "Phased rollout",
    ],
    decision:
      "A phased rollout takes more coordination but gives users a chance to check individual workflows before the next module changes.",
    check:
      "The plan calls for comparing representative workflows with the legacy behavior before approving a transition.",
    outcome:
      "I delivered the modernization assessment and phased roadmap. The craft production tracker is a separate implementation milestone within the same program.",
    topics: ["enterprise", "backend"],
  },
  {
    slug: "sales-os",
    name: "Sales OS",
    highlight: "Cut sales workflow costs by about 98% with PostgreSQL.",
    focus: "Sales & marketing operations",
    kind: "Professional",
    summary:
      "I moved a spreadsheet-based CRM to PostgreSQL and reduced the sales workflow’s cost by about 98%.",
    stack: ["PostgreSQL", "PostgREST", "React", "Vite", "Docker"],
    problem:
      "Sales records were spread across spreadsheets. The workflow repeatedly fetched related records from separate tabs, increasing its operating cost.",
    flow: ["Spreadsheet data", "Migration", "PostgreSQL", "API", "CRM"],
    decision:
      "Spreadsheets made ad hoc changes easy. A relational schema requires more planning when fields change, but gives the interface and automations a shared way to query sales records.",
    outcome:
      "The migrated sales workflow cost about 98% less to run. This figure applies to that workflow alone.",
    overview:
      "Sales OS is a CRM that gives sales teams a shared view of their pipeline and connects it to automated workflows.",
    work: [
      [
        "Data migration",
        "I moved CRM records from spreadsheets into related PostgreSQL tables.",
      ],
      [
        "Backend",
        "I simplified data access through PostgREST so the sales workflow could query related records together.",
      ],
      [
        "Automation",
        "I reworked the workflow to reduce repeated spreadsheet calls.",
      ],
      [
        "Delivery",
        "I connected the React dashboard to the updated API and handled deployment and issue resolution.",
      ],
    ],
    stage: "Migration delivered",
    discovery:
      "I mapped how sales records moved between the dashboard and automations. Repeated lookups made a shared data model the first priority.",
    check:
      "A record visible on the dashboard must also reach the right downstream workflow. A migration needs checks on both sides of the API.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "jantri-os",
    name: "Jantri OS",
    focus: "Land valuation intelligence",
    kind: "Professional",
    summary:
      "Separated multilingual questions from rule-based land-rate calculations.",
    stack: ["Next.js", "PostgreSQL", "React", "i18n", "Docker"],
    problem:
      "People ask about Gujarat land rates in English, Gujarati and Gujlish. The same valuation rules need to apply across all three.",
    flow: [
      "Multilingual question",
      "AI interpretation",
      "Rate inputs",
      "Rules engine",
      "Calculated rate",
    ],
    decision:
      "Keeping the calculation outside the model makes the arithmetic repeatable. The rules still need maintenance and the result depends on correctly interpreted inputs.",
    outcome:
      "People can ask in three language variants while every calculation follows the same rules engine.",
    overview:
      "Jantri OS lets people ask about Gujarat land rates in English, Gujarati or Gujlish.",
    work: [
      [
        "Interface",
        "I built a multilingual chat interface for land-rate questions.",
      ],
      [
        "AI workflows",
        "I used a language model to translate questions into inputs for a rate lookup.",
      ],
      [
        "Backend",
        "I kept the valuation logic in a rules engine so the same inputs follow the same calculation.",
      ],
      [
        "Delivery",
        "I integrated the rate data through APIs, tested the lookup experience and deployed the application.",
      ],
    ],
    stage: "Delivered",
    discovery:
      "People describe the same property in several languages. I designed a conversational interface over one rate lookup and a single calculation path.",
    check:
      "Equivalent questions in different languages should produce the same result when the inputs match. Keeping the rules separate makes that comparison possible.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "multilingual-voice-ai",
    name: "Multilingual Voice AI Agents",
    focus: "Voice assistants",
    kind: "Professional",
    summary:
      "I built multilingual voice agents and a dashboard for reviewing outreach and feedback.",
    stack: ["Voice AI", "LLMs", "PostgreSQL", "React"],
    problem:
      "Teams needed to collect feedback in multiple languages and review the recurring themes across conversations.",
    flow: [
      "Voice agent",
      "Conversation",
      "Transcription",
      "Analysis",
      "Dashboard",
    ],
    decision:
      "Natural conversation captures nuance that a fixed survey can miss. Automated summaries can also lose context, so the dashboard retains transcripts alongside analysis.",
    outcome:
      "Teams can review individual conversations and use feedback patterns to plan follow-up work.",
    overview:
      "The system helps teams conduct outbound conversations in multiple languages and review feedback across calls.",
    work: [
      [
        "AI workflows",
        "I integrated speech and language models into outbound agents that conduct conversations in multiple languages.",
      ],
      [
        "Backend",
        "I connected call transcripts to AI analysis for review by the team.",
      ],
      [
        "Frontend",
        "I built a dashboard that brings transcripts, call history and feedback summaries together.",
      ],
    ],
    stage: "Agents delivered",
    discovery:
      "I translated outreach requirements into multilingual conversation flows and designed a reporting view for the teams following up on calls.",
    check:
      "A transcript gives reviewers a way to compare a summary with what the caller actually said.",
    topics: ["agents", "enterprise", "backend", "fullstack"],
  },
  {
    slug: "cpms",
    name: "Craft Production Management",
    focus: "Enterprise operations",
    kind: "Professional",
    ongoing: true,
    summary:
      "I’m building a craft production tracker and have automated work updates through WhatsApp.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "WhatsApp Flows", "Docker"],
    problem:
      "Coordinators need to know which items are ready for collection without following up with every artisan manually.",
    flow: [
      "Status request",
      "Work update",
      "Grouped responses",
      "Collection planning",
    ],
    decision:
      "A group summary helps with collection planning. Individual item history needs a separate identifier, which is where barcode tracking fits.",
    outcome:
      "The status poll is automated. I’m continuing work on the broader production platform.",
    overview:
      "This platform helps teams follow items through production and plan collections based on work status.",
    work: [
      [
        "Automation",
        "I built a WhatsApp poll that collects work updates through a structured form.",
      ],
      [
        "Backend",
        "I grouped the replies by location so coordinators can plan collections.",
      ],
      [
        "In progress",
        "I’m developing the production interface and item tracking with serial numbers and barcodes.",
      ],
    ],
    discovery:
      "I separated the immediate collection-planning need from the longer effort to track each item through production.",
    check:
      "A group’s work status and the history of an individual item serve different decisions. The product needs both views.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "accounting",
    name: "Accounting Operations",
    focus: "Finance workflows",
    stage: "Deployed",
    kind: "Professional",
    summary:
      "I built and deployed a dashboard that connects invoice, payment and ledger review.",
    stack: ["React", "Supabase", "Vite", "Docker"],
    problem:
      "Finance teams need to see how invoices and payments relate to ledger entries when reviewing discrepancies.",
    discovery:
      "I mapped the path from an invoice to payment review with stakeholders and organized the dashboard around those checks.",
    work: [
      [
        "Frontend",
        "I built dashboard views for invoices, payments and reconciliation.",
      ],
      [
        "Backend",
        "I connected the application to accounting records through the data layer.",
      ],
      [
        "Delivery",
        "I handled stakeholder feedback, troubleshooting and deployment.",
      ],
    ],
    flow: [
      "Accounting records",
      "Integration",
      "Dashboard",
      "Reconciliation review",
    ],
    decision:
      "A consolidated view is easy to scan, but reviewers still need the individual entries behind the totals.",
    check:
      "An unmatched payment needs to stay visible until someone can reconcile it.",
    outcome:
      "Finance users can review connected accounting records in a single application.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "steel-operations",
    name: "Steel Procurement & Inventory",
    focus: "Procurement",
    stage: "Deployed",
    kind: "Professional",
    summary:
      "I delivered a procurement dashboard that brings purchasing and stock information together.",
    stack: ["React", "Supabase", "Vite", "Tailwind CSS"],
    problem:
      "Purchasing teams need to see inventory alongside procurement activity before placing an order.",
    discovery:
      "I walked through purchasing and stock review with stakeholders and brought those decisions into one interface.",
    work: [
      ["Frontend", "I developed the procurement and stock dashboard."],
      [
        "Backend",
        "I connected inventory records and invoice workflows to the backend.",
      ],
      [
        "Delivery",
        "I worked through review feedback and deployed the application.",
      ],
    ],
    flow: [
      "Purchasing records",
      "Backend",
      "Stock overview",
      "Procurement review",
    ],
    decision:
      "A summary is easy to scan. Access to the underlying invoice context is important when staff need to explain a stock change.",
    check:
      "The dashboard and the underlying stock records should agree when a purchase changes inventory.",
    outcome:
      "The deployed dashboard lets users review purchasing activity in the context of current stock.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "costing",
    name: "Costing & Reporting",
    focus: "Business operations",
    stage: "Deployed",
    kind: "Professional",
    summary:
      "I connected costing calculations and ledger inputs to a reporting dashboard.",
    stack: ["React", "TypeScript", "Supabase", "Vite"],
    problem:
      "Operations and finance teams needed a consistent way to review cost estimates alongside accounting inputs.",
    discovery:
      "I mapped the inputs that users review before accepting a calculation and used them to organize the costing screens.",
    work: [
      [
        "Frontend",
        "I built the input and report views and refined them with stakeholders.",
      ],
      [
        "Backend",
        "I integrated ledger data and updated the calculation logic.",
      ],
      [
        "Delivery",
        "I investigated discrepancies and deployed the revised application.",
      ],
    ],
    flow: ["Ledger inputs", "Validation", "Calculation", "Review", "Report"],
    decision:
      "Moving formulas into the application makes calculations consistent but requires deliberate updates when requirements change.",
    check:
      "A useful regression check is to run the same input through the calculation and its report and compare the totals.",
    outcome:
      "Users can review calculation inputs and results within the same reporting workflow.",
    topics: ["enterprise", "backend", "fullstack"],
  },
  {
    slug: "footfall-analytics",
    name: "Footfall Analytics",
    focus: "Client computer vision system",
    kind: "Professional",
    stage: "Deployed",
    summary:
      "I deployed a camera analytics service and a dashboard for monitoring footfall without identifying individuals.",
    overview:
      "Operations teams can review attendance patterns through aggregate counts and see when a camera needs attention.",
    stack: ["FastAPI", "Next.js", "OpenCV", "PostgreSQL", "Docker"],
    topics: ["enterprise", "backend", "fullstack"],
    problem:
      "Staff needed a view of activity across spaces without having to watch live feeds throughout the day.",
    discovery:
      "I worked with stakeholders to identify which counts were useful and how operators should see interruptions in the live feed.",
    work: [
      [
        "Vision",
        "I connected video processing to anonymous headcounts and entry and exit counts.",
      ],
      [
        "Full stack",
        "I built the API and dashboard that bring counts and camera status together.",
      ],
      [
        "Delivery",
        "I handled review feedback, troubleshooting and deployment for the client application.",
      ],
    ],
    flow: ["Video input", "Detection", "Anonymous counts", "API", "Dashboard"],
    decision:
      "Counting activity without identifying individuals keeps the system focused on occupancy. It cannot answer who entered a space.",
    check:
      "A feed interruption and an empty room can both produce a zero count. The interface needs to distinguish those conditions.",
    outcome:
      "The client application gives operators a live view of footfall and camera status. The public VisionOps pilot is a separate project.",
  },
  {
    slug: "ai-action-assistant",
    name: "AI Action Assistant",
    focus: "Agent tools",
    kind: "Internship",
    stage: "Deployed",
    featuredStack: ["Python", "FastAPI", "MCP"],
    repo: "Ai-action-assistant",
    summary:
      "Deployed an assistant with approval steps for email and calendar actions.",
    stack: [
      "FastAPI",
      "MCP",
      "Groq",
      "ChromaDB",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    problem:
      "Users wanted to search the web, send email and book meetings in plain language while retaining control over external actions.",
    flow: [
      "Request",
      "Plan & select tool",
      "Validate inputs",
      "Review & approve",
      "Execute action",
    ],
    decision:
      "Confirmation adds a step before sending a message or scheduling a meeting. It gives users a chance to catch an incorrect recipient or time.",
    outcome:
      "The deployed assistant supports email, calendar and web search, with nine MCP tools available to compatible clients.",
    overview:
      "This assistant turns plain-language requests into searches, draft emails and calendar actions. Users review external actions before execution.",
    work: [
      [
        "AI workflows",
        "I connected retrieval and model routing to tools for search, email and calendars.",
      ],
      [
        "Backend",
        "I built the FastAPI service and exposed nine MCP tools for Claude Desktop and Cursor. The action controller validates fields such as recipients and dates before the user approves a send or calendar action.",
      ],
      [
        "Deployment",
        "I packaged the assistant with Docker and deployed it on AWS EC2 and RDS.",
      ],
    ],
    topics: ["agents", "backend"],
  },
  {
    slug: "voice-assistant",
    name: "Voice Action Assistant",
    focus: "Voice interfaces",
    stage: "Prototype",
    kind: "Internship",
    summary:
      "I connected spoken requests to an assistant that can retrieve information and use productivity tools.",
    stack: ["FastAPI", "LangGraph", "MCP", "WebSockets", "Redis", "ChromaDB"],
    problem:
      "A voice interface has to carry a request from speech to a tool and back while preserving conversational context.",
    discovery:
      "I treated speech capture, intent and tool execution as separate steps so the voice interface could use the same kinds of tools as a text assistant.",
    work: [
      [
        "Voice",
        "I connected speech recognition and spoken responses to the assistant.",
      ],
      [
        "Backend",
        "I worked on the FastAPI service and connected retrieval and MCP tools for email, search and scheduling.",
      ],
    ],
    flow: [
      "Speech",
      "Transcription",
      "Agent routing",
      "Tool or retrieval",
      "Spoken response",
    ],
    decision:
      "Speech makes hands-free use possible but adds recognition errors. External actions need an explicit review step.",
    check:
      "Ambiguous contact names and dates are useful test cases for a voice workflow.",
    outcome:
      "The prototype connects speech, knowledge retrieval and productivity tools in one conversation.",
    topics: ["agents", "backend"],
  },
  {
    slug: "visionops-ai",
    name: "VisionOps AI",
    focus: "Footfall analysis",
    kind: "Personal",
    repo: "VisionOPS-AI",
    ongoing: true,
    summary:
      "I built a personal footfall analysis pilot that counts entries and exits without identifying students.",
    stack: [
      "YOLO26n",
      "ByteTrack",
      "OpenCV",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
    ],
    problem:
      "Classroom operators needed to see occupancy, late starts and mismatches with attendance registers while avoiding identity recognition.",
    role: "I implemented live detection, tracking, entry and exit counts, camera reconnection and dashboard alerts.",
    flow: [
      "Camera feed",
      "Object detection",
      "Tracking",
      "Anonymous counts",
      "Alerts",
    ],
    decision:
      "Anonymous tracking can flag a mismatch in totals but cannot identify an absent student. That boundary keeps the system focused on occupancy.",
    outcome:
      "The pipeline ran twice as fast on CPU as the previous model in my tests. Work on the broader system continues.",
    discovery:
      "I focused the pilot on aggregate activity to avoid building identity profiles.",
    check:
      "Live testing needs to cover camera interruptions as well as people entering and leaving.",
    topics: ["backend", "fullstack"],
  },
  {
    slug: "hrms",
    stage: "Backend project",
    name: "HRMS Check-In/Out Backend",
    focus: "Backend services",
    kind: "Personal",
    repo: "HRMS-CheckIn-Out",
    summary:
      "Built attendance and leave APIs with four scheduled reporting and admin jobs.",
    stack: ["FastAPI", "PostgreSQL", "Redis", "JWT", "SQLAlchemy", "Alembic"],
    problem:
      "Attendance, leave and administrative reports needed a shared backend with authenticated access.",
    role: "I built APIs for check-in and checkout, leave, task reporting and administration. I added JWT login, Redis rate limits and scheduled jobs.",
    flow: [
      "API request",
      "Authentication & limits",
      "FastAPI",
      "PostgreSQL",
      "Scheduled reports",
    ],
    decision:
      "Moving repeat work into scheduled jobs reduces manual reporting. Reports reflect the latest scheduled run, so current attendance still needs a direct query.",
    outcome:
      "Four scheduled jobs automate monthly leave processing, attendance flags and CSV reporting.",
    topics: ["enterprise", "backend"],
  },
  {
    slug: "justice-ai",
    stage: "Prototype",
    name: "JusticeAI",
    focus: "Multi-agent systems",
    kind: "Personal",
    repo: "JusticeAI-Multi-Agent-Legal-Assistance-Platform",
    summary:
      "Routed legal questions to specialist agents and checked for conflicting responses.",
    stack: ["Python", "Flask", "NLP"],
    problem:
      "A legal question can touch several specialties. A reader needs to see where their answers disagree.",
    role: "I built a classifier, specialist routing, conflict detection and automatic PDF generation.",
    flow: [
      "Question",
      "Classification",
      "Specialist agents",
      "Conflict checks",
      "PDF report",
    ],
    decision:
      "Routing narrows the context each agent handles, but a classification error can steer the question to the wrong specialist. The output still needs human review.",
    outcome:
      "The prototype brings specialist responses and conflict checks together in a downloadable report.",
    topics: ["agents", "backend"],
  },
  {
    slug: "road-damage",
    stage: "Camera-tested model",
    name: "Road Damage Detection",
    focus: "Computer vision",
    kind: "Personal",
    summary:
      "Trained a detector on 10,000+ road images and tested it on a live camera feed.",
    stack: ["YOLOv8", "RDD2022", "Computer vision"],
    problem:
      "Road inspection needs a way to spot cracks and potholes in a moving camera feed.",
    role: "I trained and tuned a YOLOv8 model on more than 10,000 images from RDD2022, then tested detection on live camera input.",
    flow: [
      "RDD2022 images",
      "YOLOv8 training",
      "Live camera test",
      "Damage detections",
    ],
    decision:
      "A fixed dataset makes training repeatable. A live feed adds changing viewpoints and lighting that can affect detection.",
    outcome:
      "The model detected cracks and potholes in real time during camera testing.",
    topics: [],
  },
  {
    slug: "code-review",
    stage: "Local tool",
    name: "Local AI Code Review",
    kind: "Personal",
    repo: "git-lrc-agent",
    focus: "Developer tools",
    stack: ["Git", "PR-Agent", "LLMs"],
    summary: "Integrated a local AI review step into the Git commit workflow.",
    problem:
      "Developers need a chance to review changes before committing them.",
    role: "I connected a commit hook to an AI review and a local dashboard where the developer can inspect findings.",
    flow: [
      "Staged changes",
      "AI review",
      "Local dashboard",
      "Developer decision",
    ],
    decision:
      "A review at commit time adds latency. Keeping the final choice with the developer lets them handle irrelevant findings.",
    outcome:
      "The developer can inspect issues and decide whether to revise, commit or skip the review.",
    topics: ["agents"],
  },
  {
    slug: "rag-pipeline",
    stage: "Demo",
    name: "RAG Pipeline Demo",
    kind: "Personal",
    repo: "Rag-pipeline-demo",
    focus: "Retrieval",
    stack: ["Python", "ChromaDB", "Embeddings", "LLMs"],
    summary:
      "Built a small example of how retrieved documents inform a model’s answer.",
    problem:
      "It can be hard to see where the context for a generated answer comes from.",
    role: "I indexed sample text in ChromaDB and passed relevant results into a language model.",
    flow: ["Sample text", "Embeddings", "Vector search", "Answer"],
    decision:
      "Retrieving a smaller set of passages limits context size but makes retrieval quality especially important.",
    outcome:
      "The demo separates indexing, retrieval and generation into steps that can be studied individually.",
    topics: ["backend"],
  },
  {
    slug: "prepmaster",
    name: "PrepMaster+ AI",
    kind: "Personal",
    focus: "Interview practice",
    stack: ["React", "TypeScript", "Gemini", "Tailwind CSS"],
    summary:
      "Built a mock interview interface with AI feedback and study plans.",
    problem: "Independent interview practice often lacks immediate feedback.",
    role: "I worked on mock interviews, AI feedback and personalized study paths in a React application.",
    flow: ["Practice prompt", "Response", "Feedback", "Study plan"],
    decision:
      "Generated feedback is useful for practice, but it depends on the context provided by the learner.",
    outcome:
      "Learners can use feedback from a practice session to choose what to study next.",
    topics: ["fullstack"],
  },
  {
    slug: "job-search",
    name: "Job Search Agent",
    kind: "Personal",
    repo: "-AI-Powered-Job-Search-Ranking-Application-Management-Agent",
    focus: "Agent workflows",
    stack: ["Python", "Gemini", "JobSpy"],
    summary:
      "Created a job discovery and ranking workflow with approval before external actions.",
    problem:
      "Job listings repeat across sources and vary in how they describe requirements.",
    role: "I combined listing collection, duplicate removal and filtering with model-assisted analysis and ranking.",
    flow: ["Job listings", "Deduplication", "Filters", "Ranking", "Review"],
    decision:
      "Applying filters first reduces model calls but can exclude unusual matches. The user reviews the results before taking action.",
    outcome:
      "The agent organizes a review queue while keeping the user in control of applications.",
    topics: ["agents", "backend"],
  },
  {
    slug: "anihealth",
    stage: "Educational project",
    name: "AniHealth AI",
    kind: "Personal",
    repo: "Animal-Health-Classifier-Website",
    focus: "Machine learning",
    stack: ["Flask", "Python", "Random Forest"],
    summary:
      "Built a Flask interface for a symptom-based animal health classifier.",
    problem:
      "I wanted to connect a trained classifier to a form people could use without a notebook.",
    role: "I connected species and symptom inputs to a Random Forest model and displayed the predicted category in a web interface.",
    flow: ["Form inputs", "Model features", "Classification", "Web result"],
    decision:
      "The available inputs limit what the model can infer. This is an educational project.",
    outcome: "The web app demonstrates an end-to-end classification workflow.",
    topics: ["backend", "fullstack"],
  },
  {
    slug: "image-classifier",
    stage: "Experiment",
    name: "Cattle Image Classification",
    kind: "Personal",
    repo: "Cow-Lumpy-Disease-Detection",
    focus: "Computer vision",
    stack: ["CNNs", "Python", "Transfer learning"],
    summary:
      "Developed an image classification project for recognizing signs of lumpy skin disease in cattle.",
    problem:
      "I wanted to compare approaches to image classification on an animal health dataset.",
    role: "I prepared image inputs and worked with convolutional networks and transfer learning for classification.",
    flow: ["Images", "Preprocessing", "Training", "Classification"],
    decision:
      "Transfer learning reuses existing visual features but still needs evaluation on the intended image domain.",
    outcome:
      "The project brings preprocessing and model training together in one experimental pipeline.",
    topics: [],
  },
];
export const findProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
export const filters = [
  ["all", "All"],
  ["professional", "Professional"],
  ["internship", "Internship"],
  ["personal", "Personal"],
  ["agents", "AI agents"],
  ["enterprise", "Enterprise"],
  ["backend", "Backend"],
  ["fullstack", "Full-stack"],
] as const;
