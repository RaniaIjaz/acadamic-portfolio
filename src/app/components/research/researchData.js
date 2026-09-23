// Content for the research profile and its project pages.
// Figures and numbers come from the project repositories' own READMEs.

export const profile = {
  name: "Rania Ijaz",
  credential: "BS Computer Science (Gold Medalist), KFUEIT",
  focus: "Machine Learning · Deep Learning · Computer Vision · NLP",
  focusNote:
    "Machine learning and deep learning, with applications in computer vision and natural language processing.",
  photo: "/images/projects/youu.jpg",
  email: "raniaijaz03@gmail.com",
  phone: "+92 313 6111274",
  phoneHref: "tel:+923136111274",
  github: "https://github.com/RaniaIjaz",
  linkedin: "https://www.linkedin.com/in/rania-ijaz",
  cv: "/Rania_Ijaz_CV.pdf",
  location: "Rahim Yar Khan, Pakistan",
};

export const researchInterests = [
  "Generalization under domain shift: cross-domain few-shot learning, domain adaptation, and learning from limited data.",
  "Robustness to adversarial and out-of-distribution inputs.",
  "Rigorous evaluation methodology and dataset leakage.",
];

export const intro = [
  "I started out in pre-medical and moved to computer science, which means I came to machine learning by way of a field where a wrong answer has a cost attached to it. That framing stuck.",
  "What I keep running into is that a reported score and a working model are not the same object. In two of my recent projects, a model that looked close to solved on a standard split turned out to have learned which batch or which corpus a sample came from. Both times, finding that took a different evaluation protocol rather than a better model.",
  "So my work is mostly about the protocol: designing evaluations that can fail, and reporting what happens when they do — including the experiments where my own prediction was wrong.",
  "That is the direction I want to keep going in: generalization under domain shift — cross-domain few-shot learning, domain adaptation, and learning from limited data — and robustness to adversarial and out-of-distribution inputs.",
];

// --- Headline charts -------------------------------------------------------

export const waterChart = {
  title: "Every model collapses when whole batches are held out",
  subtitle:
    "Pooled out-of-fold PR-AUC on the water-safety dataset. The models that look best on a random split lose the most.",
  categories: [
    { label: "XGBoost", values: [0.947, 0.125] },
    { label: "Random Forest", values: [0.946, 0.155] },
    { label: "Decision Tree", values: [0.861, 0.129] },
    { label: "AdaBoost", values: [0.735, 0.144] },
    { label: "k-NN", values: [0.633, 0.108] },
    { label: "Logistic Regression", values: [0.501, 0.162] },
  ],
  series: [
    { name: "Random 5-fold", light: "#2a78d6", dark: "#3987e5" },
    { name: "Held-out block", light: "#eb6834", dark: "#d95926" },
  ],
  reference: { value: 0.114, label: "No-skill (0.114)" },
  max: 1,
  valueLabel: "PR-AUC",
};

export const phishingChart = {
  title: "A 0.987 benchmark that misses one in three real phishing emails",
  subtitle:
    "Recall on each held-out corpus under leave-one-corpus-out, against the same model's pooled random-split score.",
  categories: [
    { label: "nigerian", values: [0.991] },
    { label: "spamassassin", values: [0.9598] },
    { label: "ceas", values: [0.9435] },
    { label: "ling", values: [0.8472] },
    { label: "enron", values: [0.8274] },
    { label: "nazario (modern phishing)", values: [0.6575], emphasis: true },
  ],
  series: [{ name: "Recall on unseen corpus", light: "#2a78d6", dark: "#3987e5" }],
  reference: { value: 0.9873, label: "Pooled benchmark F1 (0.987)" },
  max: 1,
  valueLabel: "Recall",
};

// --- Projects --------------------------------------------------------------

export const projects = [
  {
    slug: "phishing-spam-robustness",
    title: "Robustness-Aware Text Classification for Phishing and Spam Detection",
    tagline: "A 0.987 benchmark that misses one in three real phishing emails.",
    context: "Independent research project",
    summary:
      "Builds spam and phishing classifiers on two corpora, then attacks its own results three ways: duplicate leakage, corpus leakage, and adversarial evasion. All three hold up badly — and that is the finding.",
    stack: ["Python", "scikit-learn", "NumPy", "TF-IDF", "word2vec", "FastText", "GloVe"],
    code: "https://github.com/RaniaIjaz/robust-phishing-spam-detection",
    chart: "phishing",
    spark: { from: 0.9873, to: 0.6575, fromLabel: "pooled", toLabel: "unseen" },
    headline: [
      { value: "0.919", label: "Corpus-identity probe accuracy (chance 0.167)" },
      { value: "0.9873", label: "F1 on the naive pooled split" },
      { value: "34%", label: "of modern phishing missed under leave-one-corpus-out" },
    ],
    sections: [
      {
        heading: "The question",
        body: [
          "Building a spam classifier is easy. Building one whose reported accuracy means anything is not. The phishing collection used across a lot of published work pools six source corpora that differ enormously in era, encoding and house style.",
          "If a model can tell which corpus a message came from, it can score well on the pooled benchmark by learning corpus fingerprints that correlate with the label — without ever learning what phishing looks like.",
        ],
      },
      {
        heading: "Four evaluations, in increasing order of honesty",
        body: [
          "A corpus-identity probe predicts the source corpus from text alone with 0.919 accuracy against a 0.167 baseline. That single number explains everything that follows.",
          "The naive pooled random split scores F1 0.9873. Within a single corpus, F1 runs 0.97–0.9965. Both hide the shortcut, because their test sets contain the same corpora as training. Only leave-one-corpus-out exposes it, dropping to F1 0.83–0.93.",
          "The `nazario` row is the result that matters: real captured phishing mail from 2015–2022, the most operationally realistic data in the archive. A model trained on the other five corpora misses 34% of it, while advertising F1 0.9873 on the pooled benchmark.",
          "The contrast with `nigerian` (0.991 recall) is instructive. Advance-fee fraud is formulaic and lexically distinctive, so it transfers almost perfectly. Credential-harvesting phishing deliberately imitates legitimate business email — it sits close to the ham it hides among, which is exactly why it is both harder and more important to catch.",
        ],
      },
      {
        heading: "Word features collapse under evasion; character features do not",
        body: [
          "Trained on clean SMS text and tested on adversarially rewritten text, at 50% perturbation, word-level TF-IDF falls from 0.972 to 0.644 spam recall under zero-width character insertion. Character n-grams hold at 0.966.",
          "Invisible characters split words into fragments the word model has never seen. Character n-grams containing an inserted character stop matching too, but the many short 2–3-character n-grams between insertions still match, so most of the signal survives.",
          "Character n-grams are not a marginal accuracy tweak here — they are the difference between a filter that works under attack and one that does not.",
        ],
        figure: {
          src: "/images/research/phishing-robustness.png",
          alt: "Spam recall against perturbation strength for five evasion attacks, comparing word and character TF-IDF features",
          caption:
            "Spam recall as perturbation strength increases, across five evasion attacks.",
        },
      },
      {
        heading: "Near-duplicate leakage reorders the model ranking",
        body: [
          "18.3% of SMS messages sit in near-duplicate clusters; one template appears 31 times. Splitting randomly puts copies of the same message on both sides of the boundary.",
          "Under a leakage-aware split, the model that wins the naive evaluation (`svm_union`, F1 0.9783) drops to fourth (0.9218). The ranking itself was an artifact of the split.",
        ],
      },
      {
        heading: "Where my prediction was wrong",
        body: [
          "I expected FastText, which can build a vector for a mangled word from subwords, to survive character attacks the way character TF-IDF did, while word2vec collapsed. It did not. FastText beats word2vec only on zero-width evasion (0.763 vs 0.565); on homoglyphs, leetspeak, typos and spacing, word2vec loses the same or less.",
          "The likely reason is that a bad vector can be worse than no vector. An attacked word is unknown to word2vec and simply dropped, leaving the untouched tokens — phone numbers, prize amounts — still saying 'spam'. FastText produces a vector for the mangled word, but it is a noisy guess, and averaging it in dilutes the signal.",
          "A methodological note worth recording: the first run appeared to confirm my prediction. That was a confound — the embedding tokenizer kept single characters while scikit-learn's drops them, and these attacks shatter words into letters. With the tokenizers aligned the effect disappeared. Tokenization is part of the representation, so it has to be held fixed when representations are compared.",
        ],
      },
      {
        heading: "Implementation note",
        body: [
          "gensim has no build for Python 3.14 and the machine had no C compiler, so word2vec (skip-gram with negative sampling) and FastText (the same objective plus character 3–5-gram subwords) are implemented from scratch in NumPy. Nearest-neighbour checks confirm they learned the domain: GloVe's neighbours for `free` are *through, without, allowed*; the SMS-trained models give *ringtone, tone, chat*.",
        ],
      },
    ],
    limitations: [
      "The 52% phishing base rate is fiction — real mailflow is a few percent, so precision is flattered throughout.",
      "Holding out `nazario` or `nigerian` leaves a single-class test set, so only recall is defined there.",
      "Attacks are non-adaptive and test-time only; adversarial training is the obvious defence and is not evaluated.",
      "No temporal evaluation is possible: only 59.7% of messages carry a date, the header is attacker-controlled, and ham exists in two years only, so date is confounded with label.",
      "No contextual models. Whether a fine-tuned transformer closes the `nazario` gap is the natural next experiment.",
    ],
  },
  {
    slug: "water-safety-shift",
    title: "Water Safety Classification Under Distribution Shift",
    tagline: "When a 95% score doesn't generalize.",
    context: "Independent research project",
    summary:
      "Can drinking-water safety be predicted from 20 contaminant measurements? On a random split, tuned tree ensembles reach PR-AUC 0.94. An audit shows the file is a concatenation of batches — and when whole batches are held out, all six models fall to near the no-skill level.",
    stack: ["Python", "XGBoost", "scikit-learn", "SHAP", "Pandas", "Jupyter"],
    code: "https://github.com/RaniaIjaz/water-safety-generalization",
    chart: "water",
    spark: { from: 0.947, to: 0.125, fromLabel: "random", toLabel: "held-out" },
    headline: [
      { value: "0.94", label: "Test PR-AUC on a random split" },
      { value: "0.11–0.16", label: "PR-AUC when whole batches are held out" },
      { value: "0.114", label: "No-skill baseline — the collapse lands here" },
    ],
    sections: [
      {
        heading: "The question",
        body: [
          "This project is mostly about a gap: how the evaluation protocol, not only the choice of model, determines what a score means.",
          "On a standard random train/test split, tuned tree ensembles reach a test PR-AUC of 0.94 on this dataset. That number does not survive contact with the way the data was actually assembled.",
        ],
      },
      {
        heading: "The published safety limits don't explain the labels",
        body: [
          "The dataset lists a 'dangerous if greater than' limit for each contaminant. A rule built from those limits labels only 1 of 7,996 samples as safe, and 91% of the samples labelled safe exceed the lead limit. Whatever generated these labels, it was not the stated thresholds.",
        ],
      },
      {
        heading: "The row order hides batch structure",
        body: [
          "The share of safe samples falls from 65% in the first 800 rows to 0% later in the file, and the feature distributions shift in steps at the same boundaries. A random forest can tell which of 10 row blocks a sample came from with 76% accuracy, against a 10% chance baseline.",
          "That is the tell. The file is a concatenation of batches with different distributions, and a random split scatters each batch across both sides of the boundary.",
        ],
        figure: {
          src: "/images/research/water-row-structure.png",
          alt: "Feature means and share of safe samples plotted by block of consecutive rows, showing step changes at block boundaries",
          caption:
            "Feature means and the share of safe samples, by block of consecutive rows.",
        },
      },
      {
        heading: "Random-split scores don't carry over to unseen batches",
        body: [
          "Under leave-one-block-out cross-validation, all six models drop to PR-AUC 0.11–0.16, against a no-skill level of 0.114. The ranking does not survive either: Logistic Regression, the weakest model on a random split, has the highest held-out PR-AUC — though all six sit within a few hundredths of each other, which is its own kind of answer.",
        ],
        figure: {
          src: "/images/research/water-random-vs-heldout.png",
          alt: "PR-AUC and MCC for six models under random cross-validation versus held-out-block cross-validation",
          caption:
            "PR-AUC and MCC under random versus held-out-block cross-validation.",
        },
      },
      {
        heading: "The most important feature points the wrong way",
        body: [
          "SHAP shows higher aluminium pushing predictions towards 'safe': 33% of samples above the aluminium limit are labelled safe, against 8.8% below it. Aluminium is high only in the batches that hold most of the safe samples, so the model is most likely using it as a batch marker rather than as a safety signal.",
          "This is the part I find most worth showing. Feature importance told a clean, plausible story about water chemistry. It was describing the file layout.",
        ],
        figure: {
          src: "/images/research/water-shap.png",
          alt: "SHAP summary plot showing aluminium as the highest-impact feature, pushing predictions toward the safe class",
          caption: "SHAP summary — aluminium dominates, in the wrong direction.",
        },
      },
      {
        heading: "A safety-oriented threshold removes false 'safe' calls",
        body: [
          "A threshold chosen on training data only, targeting at least 99% precision for 'safe', gives zero unsafe samples called safe on the test set while still finding 54% of the safe samples. With 98 positive predictions, the 95% upper bound on the false-'safe' share is about 3%.",
          "For a safety problem that asymmetry is the whole point: missing a safe sample is an inconvenience, calling an unsafe one safe is not.",
        ],
        figure: {
          src: "/images/research/water-threshold.png",
          alt: "Threshold selection curve showing precision and recall for the safe class against decision threshold",
          caption: "Threshold selection on out-of-fold training predictions.",
        },
      },
      {
        heading: "Method",
        body: [
          "80/20 split stratified by label with a fixed seed; the test set is used once. Hyperparameters tuned by randomized search (25 settings per model) with stratified 5-fold cross-validation on the training set, maximizing PR-AUC. Scaling fitted inside pipelines to avoid leakage, class imbalance handled with class weights.",
          "PR-AUC and MCC are primary, with 95% bootstrap confidence intervals. SHAP (TreeExplainer) cross-checked against permutation importance. The shift experiment is leave-one-block-out over 5 contiguous blocks, compared against random stratified 5-fold with the same tuned hyperparameters.",
        ],
      },
    ],
    limitations: [
      "The data are synthetic — the dataset's author describes it as imaginary data intended for practice, so none of these results say anything about real water quality.",
      "Batches are approximated by equal-sized blocks of rows; the real generation process is unknown.",
      "The first block holds 74% of all safe samples, so holding it out also removes most positive training examples, which explains part of the drop on that block.",
      "Hyperparameters were tuned under random cross-validation; tuning under grouped cross-validation might recover some held-out performance.",
    ],
  },
  {
    slug: "crop-disease-detection",
    title: "AI-Powered Wheat & Cotton Disease Detection and Solution",
    tagline: "A deployed bilingual crop-disease classifier, built to be used by growers.",
    context: "Final Year Project — supervised by Dr. Shahzad Hussain",
    summary:
      "A full-stack system for detecting wheat and cotton diseases from leaf images: trained deep-learning models behind a FastAPI service, with a bilingual English/Urdu web application, authentication, prediction history and report management.",
    stack: [
      "TensorFlow/Keras",
      "PyTorch",
      "MobileNetV2",
      "CLIP",
      "FastAPI",
      "MongoDB",
      "Next.js",
      "Redux Toolkit",
    ],
    code: "https://github.com/RaniaIjaz/cropDiseaseDetection",
    chart: null,
    image: "/images/projects/disease.png",
    imageAlt: "The AgriDoctor crop disease detection web application",
    imageFit: "cover",
    gallery: [
      { src: "/images/research/crop-wheat.png", alt: "Wheat leaf sample from the training data" },
      { src: "/images/research/crop-cotton.png", alt: "Cotton leaf sample from the training data" },
      { src: "/images/research/crop-flow.png", alt: "System flow from image upload through CLIP validation to prediction" },
    ],
    headline: [
      { value: "92.38%", label: "Validation accuracy on cotton (7 classes)" },
      { value: "79.42%", label: "Validation accuracy on wheat (15 imbalanced classes)" },
      { value: "0.92", label: "Macro precision, recall and F1 on cotton" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Crop disease diagnosis in Pakistan often depends on an extension officer being physically available. The target user here is a grower with a mid-range phone and an intermittent connection, not a researcher with a workstation — which set most of the engineering constraints.",
        ],
      },
      {
        heading: "Model selection",
        body: [
          "Several deep learning architectures were trained and compared before settling on MobileNetV2, fine-tuned with transfer learning and data augmentation. It was chosen for the accuracy–efficiency trade-off rather than for top-line accuracy alone: the model has to run for a user on a phone.",
          "Cotton reaches 92.38% validation accuracy across 7 classes with macro precision, recall and F1 of 0.92. Wheat reaches 79.42% across 15 classes, evaluated per class through confusion matrices — the gap is largely class imbalance, and the per-class breakdown is where the weakness is visible rather than in the headline number.",
        ],
      },
      {
        heading: "Rejecting inputs the model has no business classifying",
        body: [
          "A classifier trained on leaves will confidently classify a photograph of a face. CLIP-based image validation runs before inference and rejects non-crop images, which was the single largest reliability improvement on real-world uploads.",
          "This is the same instinct as the evaluation work in my other projects: the failure mode that matters is not the one on the test set, it is the one that shows up when real inputs arrive.",
        ],
      },
      {
        heading: "The system around the model",
        body: [
          "The models are served through a FastAPI backend with MongoDB for persistent prediction reports and image metadata, JWT authentication, and email OTP password recovery. The frontend is a Next.js 15 / React 19 application with Redux Toolkit and next-intl, giving full English and Urdu interfaces — the Urdu path is not a translation afterthought, it is the one most target users will actually use.",
        ],
      },
    ],
    limitations: [
      "Wheat performance at 79.42% across 15 imbalanced classes is not deployment-grade for the rarer classes; per-class recall is the honest number to read.",
      "Validation accuracy is measured on held-out images from the same public datasets, so it carries the same generalization caveats my other projects are about — field images from a different region and camera are the real test.",
      "CLIP validation reduces but does not eliminate out-of-distribution inputs.",
    ],
  },
];

export const education = [
  {
    degree: "BS Computer Science",
    institution:
      "Khwaja Fareed University of Engineering & Information Technology (KFUEIT)",
    period: "Feb 2022 – Jan 2026",
    detail: "CGPA 3.81/4.00 — Gold Medalist, Dean's Honour Roll",
    points: [
      "Graduated first in the Department of Computer Science, awarded the Gold Medal.",
      "Final Year Project: AI-Powered Wheat & Cotton Disease Detection and Solution, supervised by Dr. Shahzad Hussain.",
      "Coursework: Machine Learning, Deep Learning and Applications, Introduction to NLP, Artificial Intelligence, Data Science, Linear Algebra, Probability and Statistics, Design & Analysis of Algorithms.",
    ],
  },
  {
    degree: "Intermediate (Pre-Medical)",
    institution: "Punjab College, Rahim Yar Khan",
    period: "Apr 2018 – May 2020",
    detail: "1019/1100",
    points: ["Pre-medical stream, before moving to computer science."],
  },
];

export const awards = [
  {
    title: "Gold Medal",
    issuer: "KFUEIT",
    detail: "Highest academic standing in the Department of Computer Science.",
  },
  {
    title: "Dean's Honour Roll",
    issuer: "KFUEIT",
    detail: "Sustained academic excellence.",
  },
  {
    title: "CM Punjab Honhaar Undergraduate Scholarship",
    issuer: "Government of Punjab, 2025–2026",
    detail:
      "Competitive provincial merit scholarship awarded above the Punjab HEC aggregate thresholds.",
  },
  {
    title: "Prime Minister's Laptop Scheme",
    issuer: "HEC & PM Youth Programme, Dec 2023",
    detail: "Awarded on academic merit at public sector universities.",
  },
];

export const industry = [
  {
    role: "Fullstack Software Engineer",
    company: "Swirly Donut Inc. — Remote, Canada",
    period: "Jun 2026 – Present",
    points: [
      "Built human-in-the-loop review interfaces for AI-generated suggestions — evidence display, approve/edit/dismiss flows, batch review and handling of uncertain output — and contributed to the pipeline that turns team activity into reviewable proposals.",
      "Owned full-stack features from planning to release across a Next.js web app, an Electron desktop shell and TypeScript APIs.",
      "Designed tenant-aware backend workflows, data models and permission rules with PostgreSQL and Drizzle ORM, standardising security across 10+ API modules.",
      "Reviewed pull requests and expanded unit, integration, contract and Playwright end-to-end coverage in a 10-person distributed team.",
    ],
  },
  {
    role: "Full Stack Web Developer",
    company: "Unibotech — Lahore, Pakistan",
    period: "Aug 2025 – May 2026",
    points: [
      "Sole developer across the full lifecycle: requirements, UI design, development, testing, SEO and deployment.",
      "Built a centralised printer management system for Unilever production lines with real-time SKU control over WebSockets and Node-RED, reducing manual effort by roughly 60%.",
      "Delivered a reporting service, an admin panel and a multi-currency e-commerce platform, with CI/CD for automated testing and deployment.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Byte Scripterz — Remote, Pakistan",
    period: "Jan 2025 – Aug 2025",
    points: [
      "Integrated OpenAI and other LLM APIs into client platforms through a standardised adapter pattern, and built multi-vendor marketplaces with Stripe and PayPal.",
      "Replaced REST polling with Supabase Realtime subscriptions to deliver live dashboards, notifications and messaging for 500+ concurrent users.",
      "Created a reusable React component library and Express middleware suite adopted across four projects.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Fauji Fertilizer Company Limited — Pakistan",
    period: "Aug 2024 – Sep 2024",
    points: [
      "Exposure to agile delivery, SAP systems, cybersecurity practice and enterprise IT operations while contributing front-end improvements.",
    ],
  },
];

// --- Development projects --------------------------------------------------

export const webProjects = [
  {
    title: "Printer Centralization Dashboard",
    org: null,
    description:
      "A centralized dashboard letting operators assign and control SKU printing for wrappers and boxes across a whole production floor from one interface. Real-time synchronisation over WebSockets and Node-RED cut manual coordination effort by roughly 60%.",
    image: "/images/projects/printer.png",
    stack: ["TypeScript", "React", "Redux", "Node.js", "Express", "MySQL", "Node-RED"],
    code: "https://github.com/RaniaIjaz/printerVisualization-frontend",
    live: null,
  },
  {
    title: "Unibotech Commerce Platform",
    org: null,
    period: null,
    description:
      "A business site with an integrated multi-currency store and admin panel: Stripe payments and webhooks, product, order and transaction management, and SEO-optimised ISR pages.",
    image: "/images/projects/uni.png",
    stack: ["Next.js", "Node.js", "Express", "Stripe", "PostgreSQL", "Prisma"],
    code: "https://github.com/RaniaIjaz/ecomerece-frontend",
    live: "https://www.unibotech.com/",
  },
  {
    title: "Career Craft",
    org: null,
    period: null,
    description:
      "An AI-assisted career tool that generates tailored resumes, cover letters and industry insight. Built around the Gemini API with a standardised prompt and response layer so the model can be swapped without touching feature code.",
    image: "/images/projects/career.png",
    stack: ["Next.js", "Prisma", "MongoDB", "Clerk", "Gemini", "Tailwind CSS"],
    code: "https://github.com/RaniaIjaz/careerCraft",
    live: "https://career-craft-steel.vercel.app/",
  },
  {
    title: "5Crest",
    org: null,
    period: null,
    description:
      "A platform connecting businesses with offshore professionals, covering the hiring flow end to end with Firebase authentication and Firestore-backed listings.",
    image: "/images/projects/5crest.png",
    stack: ["Next.js", "Tailwind CSS", "Firebase", "Firestore"],
    code: "https://github.com/techLover1122/5crestWeb",
    live: "https://www.5crest.com/",
  },
  {
    title: "Food Delivery Platform",
    org: null,
    period: "Dec 2024 – Jan 2025",
    description:
      "A full-stack MERN ordering application with cart, Stripe checkout, and an admin panel for menu management and live order tracking.",
    image: "/images/projects/food.png",
    stack: ["MongoDB", "Express", "React", "Node.js", "Stripe"],
    code: "https://github.com/RaniaIjaz/Food-Dilevery-app",
    live: "https://food-dilevery-app-frontend.onrender.com/",
  },
  {
    title: "Sniffari",
    org: "Unibotech",
    period: "Apr – Jun 2025",
    description:
      "A community platform for dog owners: playdate matching by breed, size, energy level and personality, a sitting and walking exchange, local events with a shared calendar, direct messaging, dog profiles and a photo gallery.",
    image: "/images/projects/sniffari.png",
    stack: ["Next.js", "React", "Redux Toolkit", "redux-persist", "Tailwind CSS"],
    code: "https://github.com/techLover1122/sniffariWeb",
    live: null,
  },
  {
    title: "Unibotech Task Manager",
    org: null,

    description:
      "An internal task and reporting system for assigning work across departments and employees. A daily dashboard shows every department's pending, complete and transferred counts against its coordinator, tasks can be transferred between employees, and reports export to Excel. JWT authentication separates manager and employee permissions.",
    image: "/images/projects/reports.png",
    stack: [
      "React", "Vite", "Redux Toolkit", "Recharts", "Tailwind CSS",
      "Express", "Prisma", "PostgreSQL", "JWT",
    ],
    code: "https://github.com/RaniaIjaz/uniboteck-reports",
    live: "https://www.unibotechreports.com/",
  },
];

// --- Skills, certifications, languages -------------------------------------

export const skills = [
  {
    group: "Programming Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "C#", "Java"],
  },
  {
    group: "Machine Learning & AI",
    items: [
      "Python", "PyTorch", "TensorFlow/Keras", "scikit-learn", "OpenCV",
      "NumPy", "Pandas", "Hugging Face",
    ],
  },
  {
    group: "Software Engineering",
    items: [
      "Next.js", "React", "Node.js", "Express", "Electron.js", "FastAPI",
      "WebSockets", "Redux Toolkit", "Tailwind CSS",
    ],
  },
  {
    group: "Databases & Tools",
    items: [
      "PostgreSQL", "MySQL", "MongoDB", "Prisma", "Git", "Docker",
      "CI/CD (GitHub Actions)", "Jupyter", "Google Colab",
    ],
  },
];

// Concepts rather than tools, so these carry no logo.
export const focusAreas = [
  "Deep Learning",
  "Computer Vision",
  "Natural Language Processing",
  "CNN architectures",
  "Transfer Learning",
  "Model Robustness",
  "Explainable AI (SHAP)",
  "LLM API integration",
];

export const certifications = [
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    link: "https://coursera.org/share/48c53891b4e4a0f05e384aa4168e2757",
  },
  {
    title: "AI for Everyone",
    issuer: "DeepLearning.AI",
    link: "https://coursera.org/share/cc4e593b894a099116794a32f8484f6f",
  },
  {
    title: "IELTS Academic — Overall Band 7",
    issuer: "Sep 2026",
    link: null,
  },
];

export const languages = [
  { name: "Urdu", detail: "Mother tongue" },
  { name: "English", detail: "C1 listening and reading · B2 writing and speaking" },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
