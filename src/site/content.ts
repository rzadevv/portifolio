export const EXPERIENCE = [
  {
    when: "Mar 2026 — present",
    org: "NCT National Center for Tumor Diseases",
    role: "Graduate Research Assistant · Dresden",
    body: "I built a multi-modal alignment pipeline that links Mixture-of-Latent-Flow expert activations to CONCH pathology vision-language embeddings, so the latent experts inside a pan-cancer histogenomic model can be read semantically rather than treated as a black box. Around it I built the benchmarking side — UMAP projections and expert-concept ranking — to show where each expert has actually specialised.",
  },
  {
    when: "Jun — Nov 2025",
    org: "SKOLYN",
    role: "Deep Learning Intern · Baku",
    body: "Implemented and compared ResNet-3D, DenseNet-3D, Inception-3D and ViT-3D on brain NCCT volumes, classifying ischemic stroke, intracerebral hemorrhage, mixed cases and normal scans. Most of the work was architecture selection and transfer learning: what separates these classes is subtle texture and density, not shape.",
  },
];

export const PROJECTS = [
  {
    when: "2026",
    name: "Palintrace",
    href: "https://github.com/rzadevv/Palintrace",
    body: "A backend-independent forensic analyzer for persistent AI-agent memory. It audits stored memories for orphaned provenance, redundancy, staleness, privacy-scope violations and unsupported claims, then emits deterministic findings you can run in CI.",
    stack: "Python · Mem0, Graphiti, Letta adapters",
  },
  {
    when: "2026",
    name: "LineClique",
    href: "https://github.com/rzadevv/LINECLIQUE",
    body: "Line-segment detection that generates local candidates from the structure tensor or a sliced-Wasserstein colour score, then groups compatible ones by solving a clique-partition objective with GAEC and KLj local search.",
    stack: "Python · NumPy",
  },
  {
    when: "2025",
    name: "ARES",
    href: "https://github.com/rzadevv/APVDS",
    body: "A multi-stream detector for cloned voices: Wav2Vec2 reading spectral features, a Bi-LSTM reading acoustics and a prosody stream, fused by a gradient-boosting meta-learner. Packaged as a forensic toolkit — Python API, batch CLI and a GUI for single-clip analysis.",
    stack: "PyTorch · TensorFlow · Transformers",
  },
  {
    when: "2025",
    name: "CDC Data Lakehouse",
    href: "https://github.com/rzadevv/CDC-data-lakehouse",
    body: "PostgreSQL WAL into an Iceberg lakehouse. Debezium and Kafka carry row-level changes, Spark Structured Streaming lands them through Bronze, Silver and Gold, and Trino reads the same REST catalog Spark writes to. Airflow orchestrates, with a dead-letter table and replay from earliest offsets.",
    stack: "Kafka · Debezium · Spark · Iceberg · Docker",
  },
  {
    when: "2025",
    name: "GomokuSengine",
    href: "https://github.com/rzadevv/GomokuSengine",
    body: "My bachelor's thesis. A dual-headed residual CNN with dilated convolutions and spatial and channel attention, trained on 5M board states — the policy head proposing moves and the value head judging positions, reaching 59% accuracy on unseen positions and playing in real time.",
    stack: "PyTorch · Pygame",
  },
  {
    when: "2025",
    name: "Voifodas",
    href: "https://github.com/rzadevv/Voifodas",
    body: "An assistant that floats over whatever else is on the desktop. Whisper transcribes locally, Groq answers, replies stream in, and a few quick actions handle summarise, translate, explain and code.",
    stack: "Python · Flask · Whisper · Groq",
  },
  {
    when: "2025",
    name: "HandMouse",
    href: "https://github.com/rzadevv/HandMouse",
    body: "Cursor control from a webcam. MediaPipe hand tracking maps pinches, V-signs and fists onto clicks, scrolling, drag-and-drop and app switching, tracking up to four hands at once.",
    stack: "Python · OpenCV · MediaPipe",
  },
];

export const SKILLS = [
  { label: "Machine learning", body: "PyTorch, TensorFlow, Keras, scikit-learn, OpenCV — 3D CNNs, vision-language models, ensembles" },
  { label: "Languages", body: "Python, Java (Spring Boot), C# (WinForms), SQL, HTML & CSS" },
  { label: "Data", body: "PostgreSQL, MS SQL, Kafka, Spark, Iceberg — schema design and SQL tuning" },
  { label: "Tools", body: "Git, Docker, Maven, MLflow, CVAT, Label Studio" },
];

export const EDUCATION = [
  {
    when: "2025 — present",
    org: "Dresden University of Technology",
    role: "MSc Computer Science · Dresden",
  },
  {
    when: "2022 — 2025",
    org: "Riga Technical University",
    role: "BEng Computer Systems · Riga",
    body: "Including an Erasmus exchange in computer engineering at Yildiz Technical University, Istanbul, from February 2024 to January 2025.",
  },
];
