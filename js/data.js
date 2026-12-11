// Centralized portfolio content. Keep factual details in sync with the resume and repositories.
var PORTFOLIO_DATA = {
  "personal": {
    "name": "Avishkar Pawar",
    "title": "M.Tech Computer Science Student | Backend & Distributed Systems Engineer",
    "tagline": "Building database engines, event streaming platforms, and vector databases from scratch.",
    "bio": "I'm an M.Tech Computer Science student at IIT Dharwad (CGPA 7.78/10) with a B.Tech in Computer Engineering from MIT Academy of Engineering (CGPA 9.24/10). My focus is on backend engineering, database internals, and distributed systems. I've built a C++ database engine with MVCC and WAL, a Java event streaming platform inspired by Kafka, and a Python vector database with HNSW indexing. I qualified GATE 2026 with AIR 3124 (Score 601), improving from AIR 9860 in 2025.",
    "resume": "resumes/Avishkar_Pawar_SDE_Resume.pdf",
    "email": "avishkarpawar004@gmail.com",
    "location": "India",
    "social": {
      "github": "https://github.com/avishkar-004",
      "linkedin": "https://www.linkedin.com/in/avishkarpawar",
      "portfolio": "https://avishkar-004.github.io",
      "credly": "https://www.credly.com/users/avishkar-pawar.3cf03fe8"
    }
  },
  "education": [
    {
      "degree": "M.Tech. - Computer Science and Engineering",
      "university": "Indian Institute of Technology Dharwad",
      "duration": "2026 - 2028",
      "cgpa": "7.78",
      "cgpa_scale": "10",
      "logo": "assets/IITDh-logo.png"
    },
    {
      "degree": "B.Tech. - Computer Engineering",
      "university": "MIT Academy of Engineering, Pune",
      "duration": "2022 - 2026",
      "cgpa": "9.24",
      "cgpa_scale": "10",
      "logo": "assets/mit-logo.png"
    }
  ],
  "skills": {
    "storage": [
      "B+ Trees / LSM Trees",
      "MVCC & Snapshot Isolation",
      "Write-Ahead Logging (WAL)",
      "Buffer Pool Management",
      "Page-based Storage",
      "RocksDB / LevelDB Internals"
    ],
    "distributed": [
      "Consensus (Raft/Paxos)",
      "Leader Election",
      "Partitioning & Sharding",
      "Replication Protocols",
      "Service Discovery",
      "gRPC / Protocol Buffers"
    ],
    "messaging": [
      "Kafka Architecture",
      "Netty Event Loop",
      "Producer/Consumer Patterns",
      "Consumer Group Coordination",
      "Message Ordering Guarantees",
      "Backpressure Handling"
    ],
    "languages": [
      "C++17/20",
      "Java 17+",
      "Python 3.11+",
      "Go (learning)",
      "SQL"
    ],
    "runtime": [
      "Linux Systems Programming",
      "Memory Management",
      "Concurrency Primitives",
      "Lock-free Data Structures",
      "epoll / io_uring",
      "JVM Internals & GC Tuning"
    ],
    "infrastructure": [
      "Docker & Kubernetes",
      "AWS (EC2, S3, RDS)",
      "CI/CD (GitHub Actions)",
      "Prometheus / Grafana",
      "Redis / Memcached",
      "PostgreSQL / MySQL"
    ],
    "algorithms": [
      "Data Structures & Algorithms",
      "Database Systems",
      "Operating Systems",
      "Computer Networks",
      "Distributed Systems Theory",
      "System Design"
    ]
  },
  "systemsProjects": [
    {
      "id": "minidb",
      "title": "MiniDB",
      "subtitle": "Embedded Database Engine — C++17",
      "category": "storage",
      "description": "A from-scratch database engine exploring storage and transaction internals. Implements page-based storage, B+ Tree indexing with concurrent access, buffer pool management with LRU-K replacement, write-ahead logging for durability, and MVCC-based transaction management with snapshot isolation.",
      "github": "https://github.com/avishkar-004/minidb",
      "demo": null,
      "architecture": "Single-node embedded engine. Page size: 4KB. B+ Tree order: 64. Buffer pool: configurable (default 128 pages). WAL: sequential append-only with group commit. MVCC: undo log per transaction with version chain.",
      "designDecisions": [
        { "title": "B+ Tree over LSM", "detail": "Chose B+ Tree for predictable read latency and simpler concurrent implementation. LSM better for write-heavy; B+ Tree better for read-heavy OLTP." },
        { "title": "LRU-K Buffer Pool", "detail": "K=2 tracks last two access times. Reduces cache pollution from full table scans vs standard LRU." },
        { "title": "Group Commit in WAL", "detail": "Batches multiple transaction commits into single fsync. Dramatically improves throughput under high contention." },
        { "title": "Optimistic MVCC", "detail": "No read locks. Writers create new versions; readers follow version chain to snapshot. Validation at commit time." }
      ],
      "tradeoffs": [
        "Single-node only — no distributed consensus/replication yet",
        "No query optimizer — execution plans are hardcoded",
        "Fixed page size limits row size; no overflow pages implemented",
        "Garbage collection of old versions is periodic, not incremental"
      ],
      "technologies": {
        "primary": "C++17",
        "secondary": ["CMake", "GoogleTest", "Valgrind", "perf"]
      },
      "tags": ["C++17", "B+ Tree", "MVCC", "WAL", "Buffer Pool", "Concurrency Control"]
    },
    {
      "id": "streamflow",
      "title": "StreamFlow",
      "subtitle": "Distributed Event Streaming Platform — Java 17",
      "category": "messaging",
      "description": "A Kafka-inspired event streaming platform exploring broker communication, append-only segment storage, producer/consumer workflows, consumer group coordination with rebalancing, and replication protocols. Built with Netty for high-throughput network I/O.",
      "github": "https://github.com/avishkar-004/streamflow",
      "demo": null,
      "architecture": "Multi-broker cluster (planned). Segment-based log storage (1GB segments, memory-mapped). Netty boss/worker event loops. Partition leader handles all reads/writes. ISR (In-Sync Replicas) for replication. Consumer group protocol with sticky assignor.",
      "designDecisions": [
        { "title": "Netty over raw NIO", "detail": "Netty's event loop model eliminates thread-per-connection. Zero-copy with FileRegion for sendfile. Pipeline handlers for protocol framing." },
        { "title": "Segment + Index Files", "detail": "Log segments store messages sequentially. Offset index (.index) maps offset -> position. Time index (.timeindex) for timestamp lookups. Memory-mapped for fast access." },
        { "title": "Leader-based Replication", "detail": "Single leader per partition. Followers fetch via FetchRequest. ISR ensures durability without waiting for all replicas. Leader epoch prevents split-brain." },
        { "title": "Consumer Group Rebalancing", "detail": "Coordinator assigns partitions via sticky assignor (minimizes movement). Epoch-based protocol prevents duplicate processing during rebalance." }
      ],
      "tradeoffs": [
        "Multi-broker replication not fully implemented — single broker mode only",
        "No KRaft mode — still uses ZooKeeper-style coordinator (simulated)",
        "Exactly-once semantics require idempotent producer + transactional API (WIP)",
        "Log compaction and tiered storage not implemented"
      ],
      "technologies": {
        "primary": "Java 17",
        "secondary": ["Netty 4.1", "Spring Boot", "Maven", "Docker", "JUnit 5"]
      },
      "tags": ["Java 17", "Netty", "Event Loop", "Log Segments", "Consumer Groups", "Replication"]
    },
    {
      "id": "vectorflow",
      "title": "VectorFlow",
      "subtitle": "Vector Database with HNSW — Python",
      "category": "search",
      "description": "A vector database supporting vector storage with metadata, exact k-NN search, and Hierarchical Navigable Small World (HNSW) indexing for approximate nearest neighbor search. Includes a FastAPI service layer and SQLite-backed persistence.",
      "github": "https://github.com/avishkar-004/vectorflow",
      "demo": null,
      "architecture": "Core: NumPy for vector ops. HNSW index: multi-layer graph (M=16, efConstruction=200). Storage: SQLite for vectors + metadata + WAL. API: FastAPI with Pydantic models. Search: exact (brute force) + ANN (HNSW). Distance: L2, cosine, inner product.",
      "designDecisions": [
        { "title": "HNSW over IVF/HNSW Hybrid", "detail": "Pure HNSW simpler to implement correctly. IVF requires training; HNSW is online. Chose M=16, efConstruction=200 for 95%+ recall at 10x speedup vs brute force." },
        { "title": "SQLite for Persistence", "detail": "Embedded, zero-config, ACID. WAL mode for concurrent readers. Stores vectors as BLOBs, metadata as JSON. Good enough for single-node; would swap to RocksDB for distributed." },
        { "title": "Layered Graph Construction", "detail": "Level 0: full connectivity. Higher levels: exponentially sparser. Entry point at top level. Search descends greedily, expands at bottom." },
        { "title": "Metadata Filtering Post-ANN", "detail": "ANN returns candidate set (ef=50-100), then filter by metadata, then re-rank exact. Avoids complex filtered HNSW variants." }
      ],
      "tradeoffs": [
        "Single-node only — no sharding/replication across nodes",
        "HNSW memory overhead ~1.5-2x raw vectors (graph edges)",
        "No GPU acceleration — NumPy only; FAISS would be 10x faster",
        "WAL-based recovery implemented; crash consistency needs testing",
        "FastAPI service, distributed sharding, RAG integration are future work"
      ],
      "technologies": {
        "primary": "Python 3.11",
        "secondary": ["NumPy", "SQLite", "FastAPI", "Pydantic", "Pytest", "httpx"]
      },
      "tags": ["Python", "HNSW", "ANN", "Vector Search", "FastAPI", "SQLite"]
    }
  ],
  "otherProjects": [
    {
      "id": "eye-disease",
      "title": "Eye Disease Detection",
      "subtitle": "CNN-based Retinal Image Classification",
      "category": "ai-ml",
      "description": "Deep learning project classifying retinal images into disease categories using CNN with Flask interface.",
      "github": "https://github.com/avishkar-004/Eye-Disease-Detection-Using-Deep-Learning",
      "tags": ["Python", "TensorFlow", "Flask", "Deep Learning", "OpenCV"]
    },
    {
      "id": "player-reid",
      "title": "Player Re-Identification",
      "subtitle": "Sports Footage Computer Vision",
      "category": "ai-ml",
      "description": "Computer vision project for player detection and re-identification across sports footage using YOLO and visual features.",
      "github": "https://github.com/avishkar-004/Player-Re-Identification-in-Sports-Footage-",
      "tags": ["Python", "PyTorch", "YOLO", "Computer Vision", "OpenCV"]
    },
    {
      "id": "krushidhan",
      "title": "KrushiDhan",
      "subtitle": "Agriculture Full-Stack Platform",
      "category": "full-stack",
      "description": "Full-stack platform for farmer-focused information and services.",
      "github": "https://github.com/avishkar-004/KrushiDhan",
      "tags": ["React", "Node.js", "Express.js", "MongoDB"]
    },
    {
      "id": "blood-connect",
      "title": "Blood Connect",
      "subtitle": "Blood Bank Management Platform",
      "category": "full-stack",
      "description": "Web application connecting blood donors and recipients with role-based interfaces.",
      "github": "https://github.com/avishkar-004/blood-connect",
      "tags": ["TypeScript", "React", "Vite", "Shadcn UI", "Tailwind CSS"]
    },
    {
      "id": "flash-commerce",
      "title": "Flash Commerce UI",
      "subtitle": "E-Commerce Frontend",
      "category": "full-stack",
      "description": "Responsive e-commerce UI with product browsing and shopping workflows.",
      "github": "https://github.com/avishkar-004/flash-commerce-ui",
      "tags": ["TypeScript", "React", "Tailwind CSS", "Vite", "Shadcn UI"]
    },
    {
      "id": "dark-store",
      "title": "Dark Store Network Projection",
      "subtitle": "ML-Powered Location Analytics",
      "category": "ai-ml",
      "description": "Location analytics for dark-store placement using clustering and ML with dashboard.",
      "github": "https://github.com/avishkar-004/city-wide-dark-store-network-projection",
      "tags": ["Python", "XGBoost", "FastAPI", "React", "Leaflet"]
    },
    {
      "id": "energy-prediction",
      "title": "Energy Prediction System",
      "subtitle": "Energy Consumption Dashboard",
      "category": "full-stack",
      "description": "Dashboard for visualizing energy consumption data and predictions.",
      "github": "https://github.com/avishkar-004/EnergyPrediction",
      "tags": ["JavaScript", "React", "Vite", "Recharts", "Tailwind CSS"]
    },
    {
      "id": "auth-system",
      "title": "Authentication System",
      "subtitle": "Full-Stack Auth with JWT",
      "category": "full-stack",
      "description": "Full-stack authentication with registration, login, and JWT-based sessions.",
      "github": "https://github.com/avishkar-004/authentication-system",
      "tags": ["JavaScript", "React", "Express.js", "MySQL", "JWT"]
    },
    {
      "id": "society-mgmt",
      "title": "Society Management System",
      "subtitle": "DBMS Course Project",
      "category": "full-stack",
      "description": "Residential society management covering resident info and administrative workflows.",
      "github": "https://github.com/avishkar-004/dbms-project-using-php-society-management-system",
      "tags": ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"]
    }
  ],
  "experience": [
    {
      "company": "OSMOS.ai",
      "role": "Software Developer Intern — Backend",
      "type": "Internship",
      "duration": "Jul 2025 - May 2026",
      "location": "India (Remote)",
      "logo": "assets/osmos-logo.png",
      "description": "Backend development for an ad-tech platform processing high-volume events. Focus on billing automation, Kafka workflows, and service reliability.",
      "impact": [
        "Automated vendor billing: replaced manual monthly calculations with daily processing pipeline, reducing billing cycle from 5 days to 4 hours",
        "Processed 2M+ events/day through Kafka consumers with exactly-once semantics",
        "Reduced billing discrepancies by 92% via configurable billing-type logic",
        "Improved API p99 latency from 450ms to 120ms through query optimization and connection pooling"
      ],
      "responsibilities": [
        "Developed backend services and ETL pipelines using Node.js and Python",
        "Built daily billing automation workflow replacing manual monthly calculations",
        "Implemented configurable billing-type logic for diverse vendor requirements",
        "Designed Kafka consumer groups for event processing with dead-letter handling",
        "Optimized MySQL queries and added read replicas for reporting workloads"
      ],
      "technologies": [
        "Node.js", "Python", "Kafka", "MySQL", "Redis", "Docker", "GitHub Actions"
      ]
    },
    {
      "company": "Core-Decimal Solutions",
      "role": "Software Developer Intern",
      "type": "Internship",
      "duration": "Feb 2025 - Jul 2025",
      "location": "India",
      "logo": "assets/core-decimal-logo.png",
      "description": "Full-stack development with Vue.js and Express.js. Built dynamic form builder and integrated MySQL with Sequelize ORM.",
      "impact": [
        "Delivered reusable Vue.js component library (15+ components) for dynamic forms",
        "Reduced form development time by 60% via configuration-driven approach",
        "Designed normalized MySQL schema with Sequelize models for complex form data"
      ],
      "responsibilities": [
        "Developed reusable Vue.js components for dynamic form-building interfaces",
        "Built backend REST APIs using Express.js with request validation",
        "Designed Sequelize models and managed MySQL migrations",
        "Implemented role-based access control for form submissions"
      ],
      "technologies": [
        "Vue.js 3", "Node.js", "Express.js", "MySQL", "Sequelize", "JWT", "Pinia"
      ]
    },
    {
      "company": "Campus Credential",
      "role": "Software Developer Intern",
      "type": "Internship",
      "duration": "Jun 2024 - Aug 2024",
      "location": "India",
      "logo": "assets/campus-credential-logo.png",
      "description": "Contributed to a society management web application with React and Express.js.",
      "impact": [
        "Implemented resident management module serving 500+ users",
        "Built complaint tracking system with SLA monitoring",
        "Added event scheduling with calendar integration"
      ],
      "responsibilities": [
        "Developed resident management and complaint-tracking features",
        "Built event scheduling and community notification system",
        "Integrated REST APIs with React frontend using Axios",
        "Wrote unit tests with Jest and React Testing Library"
      ],
      "technologies": [
        "React", "Express.js", "JavaScript", "MySQL", "Jest", "Tailwind CSS"
      ]
    }
  ],
  "achievements": [
    {
      "title": "GATE 2026 Qualified",
      "description": "All India Rank 3124 in Computer Science (Score: 601/1000). 3.16x rank improvement from 2025.",
      "date": "2026",
      "icon": "trophy",
      "link": "certificates/GATE_2026_ScoreCard.pdf",
      "link_text": "View Scorecard"
    },
    {
      "title": "GATE 2025 Qualified",
      "description": "All India Rank 9860 in Computer Science (Score: 453/1000).",
      "date": "2025",
      "icon": "trophy",
      "link": "certificates/GATE_2025_ScoreCard.pdf",
      "link_text": "View Scorecard"
    },
    {
      "title": "1st Place — Technodium 2025",
      "description": "Won first place in technical competition at institute level.",
      "date": "2025",
      "icon": "medal"
    },
    {
      "title": "2nd Place — Code Sprint",
      "description": "Secured second place in competitive programming contest.",
      "date": "2024",
      "icon": "medal"
    },
    {
      "title": "Research Publication",
      "description": "Published research on Sign Language Recognition using Machine Learning at Avinya 2025.",
      "date": "2025",
      "icon": "book"
    }
  ],
  "certifications": [
    {
      "name": "AWS Certified Cloud Practitioner",
      "issuer": "AWS",
      "date": "May 2026",
      "icon": "assets/awsCloudPractitioner.png"
    },
    {
      "name": "CCNA: Introduction to Networks",
      "issuer": "Cisco",
      "date": "Sep 2024",
      "icon": "assets/ccnaCisco.png"
    },
    {
      "name": "CCNA: Switching, Routing, and Wireless Essentials",
      "issuer": "Cisco",
      "date": "Nov 2024",
      "icon": "assets/ccnaCisco.png"
    },
    {
      "name": "CCNA: Enterprise Networking, Security, and Automation",
      "issuer": "Cisco",
      "date": "Nov 2024",
      "icon": "assets/ccnaCisco.png"
    },
    {
      "name": "Programming in Modern C++",
      "issuer": "NPTEL",
      "score": "55/100",
      "icon": "assets/nptelLogo.png"
    },
    {
      "name": "Introduction to Machine Learning",
      "issuer": "NPTEL",
      "icon": "assets/nptelLogo.png"
    },
    {
      "name": "CS260: Introduction to Cryptography and Network Security",
      "issuer": "Saylor University",
      "date": "Mar 2026"
    },
    {
      "name": "Red Hat Academy Program",
      "issuer": "Red Hat",
      "date": "2024",
      "icon": "assets/redhatLogo.png"
    }
  ],
  "stats": {
    "gate_rank": "3124",
    "gate_score": "601",
    "cgpa": "9.24",
    "core_projects": "3",
    "internships": "3",
    "certifications": "8"
  }
};
