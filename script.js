// =========================================
// 1. EDUCATIONAL DATA: 18 COMPUTER SCIENCE TRACKS
// =========================================
const tracksData = [
  {
    id: "frontend",
    code: "A",
    category: "Core Track",
    name: "Front-End Development",
    shortDesc: "Build the visual, interactive parts of websites that users see and click.",
    realLife: "Creates responsive web pages, navigation menus, forms, and interactive dashboards in web browsers.",
    mainSkills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    whatIs: "Front-End Development focuses on designing and coding the user-facing side of websites and web applications. Everything you read, click, or type into inside a web browser is built by a front-end developer.",
    dailyWork: "Converts visual designs into clean HTML/CSS layouts, adds interactive behavior with JavaScript, ensures sites work on phones and laptops, and connects interfaces to back-end data.",
    whereUsed: "E-commerce stores, educational platforms, online banking portals, media websites, and software dashboards.",
    tools: ["HTML5", "CSS3", "JavaScript", "VS Code", "Git & GitHub", "Browser DevTools", "React"],
    beginnerNote: "Great starting point for beginners because you can immediately see your code come to life visually in a web browser.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — HTML Structure", detail: "Learn semantic HTML tags, headings, links, images, lists, tables, and accessible forms." },
      { stage: "Stage 2: Core Concepts — CSS & Responsive Layout", detail: "Master colors, typography, the box model, Flexbox, CSS Grid, and media queries for mobile screens." },
      { stage: "Stage 3: Core Concepts — JavaScript & the DOM", detail: "Learn variables, functions, arrays, objects, events, and how to update webpage elements dynamically." },
      { stage: "Stage 4: Important Tools — Git, GitHub & APIs", detail: "Track code changes with Git, host projects on GitHub, and fetch JSON data from web APIs." },
      { stage: "Stage 5: Practical Projects — Portfolio & Interactive Apps", detail: "Build a personal portfolio, a weather lookup app, and a task manager from scratch." },
      { stage: "Stage 6: Intermediate Development — Modern UI Framework", detail: "Learn component-based UI architecture with React fundamentals and state management." }
    ]
  },
  {
    id: "backend",
    code: "B",                             
    category: "Core Track",
    name: "Back-End Development",
    shortDesc: "Power the server logic, databases, and APIs behind websites and apps.",
    realLife: "Handles user logins, processes payments, stores records in databases, and sends data to the front end.",
    mainSkills: ["Server Language", "SQL & Databases", "REST APIs", "Authentication"],
    whatIs: "Back-End Development builds the behind-the-scenes engine of software applications. While the front end handles appearance, the back end manages business rules, security, and data storage on servers.",
    dailyWork: "Writes server-side code, designs database tables, creates API endpoints for web and mobile apps, and ensures user accounts and sensitive data remain secure.",
    whereUsed: "Social networks, online stores, booking platforms, banking backends, and cloud services.",
    tools: ["Node.js or Python", "PostgreSQL or MySQL", "Postman", "Git & GitHub", "Linux Basics", "REST APIs"],
    beginnerNote: "Ideal if you enjoy logic, data organization, and solving behind-the-scenes puzzles rather than visual styling.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Programming Logic", detail: "Learn variables, loops, functions, data structures, and error handling in one language." },
      { stage: "Stage 2: Core Concepts — Choose a Back-End Language", detail: "Build basic command-line and server programs using Python, JavaScript (Node.js), Java, or C#." },
      { stage: "Stage 3: Core Concepts — HTTP & REST APIs", detail: "Understand client-server communication, HTTP methods (GET, POST, PUT, DELETE), status codes, and JSON." },
      { stage: "Stage 4: Important Tools — Databases & SQL", detail: "Design relational tables and write SQL queries to insert, read, update, and join data." },
      { stage: "Stage 5: Practical Projects — Build a Complete API", detail: "Create a blog or library API with user registration, password hashing, and database storage." },
      { stage: "Stage 6: Intermediate Development — Caching & Deployment", detail: "Learn input validation, automated testing, environment variables, and deploying an app to a server." }
    ]
  },
  {
    id: "fullstack",
    code: "C",
    category: "Core Track",
    name: "Full-Stack Development",
    shortDesc: "Combine front-end interfaces and back-end server systems into complete web apps.",
    realLife: "Builds entire web applications from the database layer all the way to the user interface.",
    mainSkills: ["HTML/CSS/JS", "Back-End Language", "Databases", "API Integration"],
    whatIs: "Full-Stack Development bridges both Front-End and Back-End development. A full-stack developer understands how a user clicks a button on screen, how that request travels to a server, and how data is saved.",
    dailyWork: "Designs database schemas, builds server APIs, creates responsive user interfaces, connects front-end pages to back-end routes, and deploys full applications.",
    whereUsed: "Startups, small product teams, internal company tools, and independent software projects.",
    tools: ["HTML/CSS/JavaScript", "React", "Node.js or Python", "SQL Database", "Git & GitHub"],
    beginnerNote: "Start with Front-End or Back-End fundamentals first—trying to learn both on day one can feel overwhelming.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Web & Programming Basics", detail: "Learn HTML, CSS, and core programming concepts in JavaScript." },
      { stage: "Stage 2: Core Concepts — Front-End Interactivity", detail: "Build responsive pages and interactive browser interfaces using DOM manipulation." },
      { stage: "Stage 3: Core Concepts — Server & API Development", detail: "Create back-end routes, handle form submissions, and serve JSON responses." },
      { stage: "Stage 4: Important Tools — Databases & Authentication", detail: "Connect your server to a SQL or NoSQL database and implement user login sessions." },
      { stage: "Stage 5: Practical Projects — End-to-End Web App", detail: "Build a full task tracker or study planner with user accounts, database persistence, and clean UI." },
      { stage: "Stage 6: Intermediate Development — Full-Stack Architecture", detail: "Organize larger codebases, manage environment configurations, and deploy full-stack apps online." }
    ]
  },
  {
    id: "mobile",
    code: "D",
    category: "Core Track",
    name: "Mobile App Development",
    shortDesc: "Create native and cross-platform applications for Android and iOS devices.",
    realLife: "Builds smartphone apps that use touch gestures, cameras, GPS location, and push notifications.",
    mainSkills: ["Mobile UI Layouts", "Kotlin/Swift or Dart/JS", "API Consumption", "App Lifecycle"],
    whatIs: "Mobile App Development focuses on building software specifically for smartphones and tablets, taking advantage of mobile hardware and screen sizes.",
    dailyWork: "Designs touch-friendly screens, connects apps to cloud APIs, stores offline data on the phone, and tests performance across different screen sizes.",
    whereUsed: "Messaging apps, delivery services, fitness trackers, mobile banking, and educational apps.",
    tools: ["Android Studio", "Xcode", "Flutter or React Native", "Kotlin or Swift", "Git"],
    beginnerNote: "Cross-platform tools let you build for both Android and iOS with one codebase, while native tools offer deep platform access.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Programming Basics", detail: "Learn variables, object-oriented basics, functions, and lists in Dart, JavaScript, Kotlin, or Swift." },
      { stage: "Stage 2: Core Concepts — Mobile UI & Layouts", detail: "Build screens using mobile widgets, navigation stacks, buttons, lists, and responsive layouts." },
      { stage: "Stage 3: Core Concepts — State & Device Features", detail: "Manage user input, screen transitions, local storage, and device permissions." },
      { stage: "Stage 4: Important Tools — Emulators & External APIs", detail: "Test apps on phone emulators, debug crashes, and fetch live data from REST APIs." },
      { stage: "Stage 5: Practical Projects — Multi-Screen Mobile App", detail: "Build an expense tracker or habit app with local data saving and clean navigation." },
      { stage: "Stage 6: Intermediate Development — Performance & Publishing", detail: "Optimize app speed, handle offline states gracefully, and prepare release builds." }
    ]
  },
  {
    id: "swe",
    code: "E",
    category: "Core Track",
    name: "Software Engineering",
    shortDesc: "Design, test, and maintain reliable large-scale software systems in teams.",
    realLife: "Applies engineering discipline, automated testing, and clean architecture so software stays reliable over years.",
    mainSkills: ["Object-Oriented Design", "Automated Testing", "Version Control", "System Architecture"],
    whatIs: "Software Engineering is broader than just writing code—it is the structured process of planning, designing, building, testing, and maintaining complex software systems cleanly and collaboratively.",
    dailyWork: "Breaks big problems into modular components, writes unit and integration tests, reviews teammates' code, documents architecture, and fixes production bugs.",
    whereUsed: "Enterprise software, operating systems, financial platforms, healthcare systems, and large technology companies.",
    tools: ["Git & GitHub", "Unit Testing Frameworks", "Design Patterns", "Issue Trackers", "CI Pipelines"],
    beginnerNote: "Unlike single-platform tracks (like Front-End or Mobile), Software Engineering focuses on how any large codebase is structured and maintained.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Clean Programming & Data Structures", detail: "Write readable functions and learn arrays, hash maps, stacks, queues, and trees." },
      { stage: "Stage 2: Core Concepts — Object-Oriented & Modular Design", detail: "Organize code into cohesive modules, classes, and clear interfaces." },
      { stage: "Stage 3: Core Concepts — Software Testing & Debugging", detail: "Write automated unit tests, reproduce bugs systematically, and handle edge cases." },
      { stage: "Stage 4: Important Tools — Collaborative Git Workflows", detail: "Use branches, pull requests, code reviews, and issue tracking in team projects." },
      { stage: "Stage 5: Practical Projects — Tested Multi-Module Application", detail: "Build a structured inventory or scheduling system with full test coverage and documentation." },
      { stage: "Stage 6: Intermediate Development — Design Patterns & System Design", detail: "Learn common design patterns, refactoring techniques, and scalable architecture principles." }
    ]
  },
  {
    id: "datascience",
    code: "F",
    category: "Core Track",
    name: "Data Science",
    shortDesc: "Analyze raw data to uncover patterns, build visualizations, and guide decisions.",
    realLife: "Cleans messy datasets, runs statistical analysis, and creates clear charts that answer business or scientific questions.",
    mainSkills: ["Python", "Statistics", "SQL", "Data Visualization"],
    whatIs: "Data Science combines programming, statistics, and domain knowledge to extract meaningful insights from large collections of structured and unstructured data.",
    dailyWork: "Collects and cleans datasets, writes SQL and Python scripts to explore trends, performs statistical tests, and presents visual reports to decision-makers.",
    whereUsed: "Healthcare research, retail forecasting, sports analytics, finance, and public policy.",
    tools: ["Python", "Pandas & NumPy", "Jupyter Notebooks", "SQL", "Matplotlib / Seaborn"],
    beginnerNote: "You do not need advanced artificial intelligence on day one—solid spreadsheet logic, SQL, and basic statistics take you very far.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Python & Data Types", detail: "Learn Python syntax, lists, dictionaries, functions, and reading CSV files." },
      { stage: "Stage 2: Core Concepts — Statistics & Probability", detail: "Understand mean, median, variance, distributions, correlation, and basic hypothesis testing." },
      { stage: "Stage 3: Important Tools — Data Analysis with Pandas", detail: "Filter rows, handle missing values, group data, and summarize datasets in Python." },
      { stage: "Stage 4: Core Concepts — Data Visualization", detail: "Create clear bar charts, line graphs, scatter plots, and histograms to communicate findings." },
      { stage: "Stage 5: Important Tools — SQL & Relational Databases", detail: "Extract and aggregate large datasets directly from databases using SQL queries." },
      { stage: "Stage 6: Practical Projects — End-to-End Data Analysis Report", detail: "Analyze a real public dataset and publish a clean notebook explaining your insights." }
    ]
  },
  {
    id: "aiml",
    code: "G",
    category: "Core Track",
    name: "Artificial Intelligence & Machine Learning",
    shortDesc: "Teach computers to recognize patterns and make predictions from data.",
    realLife: "Builds recommendation engines, spam filters, speech recognition, and predictive models.",
    mainSkills: ["Python", "Linear Algebra & Calculus Basics", "Machine Learning Algorithms", "Model Evaluation"],
    whatIs: "Artificial Intelligence and Machine Learning focus on algorithms that learn patterns from historical data rather than following hardcoded rules for every scenario.",
    dailyWork: "Prepares training datasets, selects and trains machine learning models, evaluates accuracy, avoids overfitting, and integrates models into applications.",
    whereUsed: "Search engines, medical image screening, fraud detection, language translation, and recommendation systems.",
    tools: ["Python", "NumPy & Pandas", "Scikit-Learn", "PyTorch or TensorFlow", "Jupyter Notebooks"],
    beginnerNote: "Strong Python and basic math skills make Machine Learning much easier to understand than jumping straight into deep neural networks.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Python Programming", detail: "Master Python fundamentals, functions, libraries, and working with numerical arrays." },
      { stage: "Stage 2: Core Concepts — Mathematics for AI", detail: "Learn vectors, matrices, probability basics, and how functions change (gradients)." },
      { stage: "Stage 3: Core Concepts — Data Preparation & Exploration", detail: "Clean datasets, normalize features, and split data into training and testing sets." },
      { stage: "Stage 4: Important Tools — Classical Machine Learning", detail: "Train linear regression, decision trees, and classification models using Scikit-Learn." },
      { stage: "Stage 5: Intermediate Development — Neural Networks & Deep Learning", detail: "Understand perceptrons, activation functions, backpropagation, and basic neural networks." },
      { stage: "Stage 6: Practical Projects — Predictive AI Applications", detail: "Build a house-price predictor, spam classifier, and image recognizer." }
    ]
  },
  {
    id: "cybersecurity",
    code: "H",
    category: "Core Track",
    name: "Cybersecurity",
    shortDesc: "Protect computers, networks, and software from unauthorized access and attacks.",
    realLife: "Finds security weaknesses, monitors networks for threats, encrypts data, and secures applications.",
    mainSkills: ["Networking", "Linux & OS Internals", "Security Principles", "Web Security"],
    whatIs: "Cybersecurity is the practice of defending digital systems, networks, and sensitive information against theft, damage, and unauthorized access.",
    dailyWork: "Audits systems for vulnerabilities, configures firewalls, analyzes security logs, tests web applications safely in lab environments, and responds to incidents.",
    whereUsed: "Banks, hospitals, government agencies, cloud providers, and every organization handling user data.",
    tools: ["Linux Command Line", "Wireshark", "Nmap", "OWASP Guidelines", "Virtual Machines"],
    beginnerNote: "You must understand how operating systems and networks normally work before you can learn how to protect them.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Computer & OS Basics", detail: "Understand file systems, user permissions, processes, and how operating systems manage memory." },
      { stage: "Stage 2: Core Concepts — Networking Fundamentals", detail: "Learn IP addresses, DNS, TCP/UDP ports, HTTP/HTTPS, and how packets travel across networks." },
      { stage: "Stage 3: Important Tools — Linux Command Line Basics", detail: "Navigate Linux directories, manage permissions, inspect logs, and write simple shell scripts." },
      { stage: "Stage 4: Core Concepts — Security Fundamentals", detail: "Study encryption, hashing, authentication, least privilege, and common threat models." },
      { stage: "Stage 5: Core Concepts — Web Security Concepts", detail: "Understand common web vulnerabilities like SQL injection and cross-site scripting and how to prevent them." },
      { stage: "Stage 6: Practical Projects — Legal Cybersecurity Labs", detail: "Practice defensive analysis and capture-the-flag challenges inside legal training labs." }
    ]
  },
  {
    id: "networks",
    code: "I",
    category: "Core Track",
    name: "Computer Networks",
    shortDesc: "Design, configure, and maintain the communication infrastructure connecting devices.",
    realLife: "Configures routers, switches, Wi-Fi networks, VPNs, and internet routing protocols.",
    mainSkills: ["TCP/IP Model", "Subnetting", "Routing & Switching", "Network Troubleshooting"],
    whatIs: "Computer Networks focuses on how computers and servers communicate reliably over local networks and the global internet.",
    dailyWork: "Designs office and data center network topologies, configures switches and routers, diagnoses connection bottlenecks, and secures network traffic.",
    whereUsed: "Internet service providers, data centers, universities, hospitals, and corporate offices.",
    tools: ["Packet Tracer", "Wireshark", "Linux Networking Tools", "Routers & Switches", "DNS/DHCP"],
    beginnerNote: "Networking knowledge is a superpower that also helps back-end, cloud, and cybersecurity learners.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — How Devices Communicate", detail: "Learn bandwidth, latency, MAC addresses, IP addresses, and local area networks (LAN)." },
      { stage: "Stage 2: Core Concepts — OSI & TCP/IP Models", detail: "Understand how data is packaged into layers from physical cables up to application protocols." },
      { stage: "Stage 3: Core Concepts — IP Addressing & Subnetting", detail: "Practice IPv4/IPv6 addressing, subnet masks, gateways, and DHCP address assignment." },
      { stage: "Stage 4: Core Concepts — Routing, Switching & DNS", detail: "Learn how switches forward frames, how routers connect networks, and how DNS resolves names." },
      { stage: "Stage 5: Important Tools — Network Simulation & Packet Analysis", detail: "Build virtual networks in simulation tools and inspect live network packets with Wireshark." },
      { stage: "Stage 6: Practical Projects — Small Office Network Design", detail: "Design and test a segmented multi-department network with firewall rules and troubleshooting docs." }
    ]
  },
  {
    id: "cloud",
    code: "J",
    category: "Core Track",
    name: "Cloud Computing",
    shortDesc: "Deploy, scale, and manage applications on remote cloud servers instead of local hardware.",
    realLife: "Sets up virtual servers, cloud storage, databases, and scalable web hosting on cloud platforms.",
    mainSkills: ["Linux Servers", "Networking Basics", "Cloud Services", "Security & Permissions"],
    whatIs: "Cloud Computing provides on-demand computing power, storage, and databases over the internet, allowing companies to scale applications globally without buying physical servers.",
    dailyWork: "Launches cloud virtual machines, configures cloud storage buckets, manages user access permissions, monitors server uptime, and optimizes cloud costs.",
    whereUsed: "Streaming platforms, SaaS applications, mobile app backends, and global websites.",
    tools: ["AWS / Azure / Google Cloud", "Linux", "Virtual Machines", "Object Storage", "IAM Permissions"],
    beginnerNote: "Learn basic Linux and networking first so cloud dashboards and server settings make clear sense.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Servers, Linux & Networking", detail: "Learn SSH remote login, Linux file commands, IP addresses, and ports." },
      { stage: "Stage 2: Core Concepts — Cloud Computing Models", detail: "Understand IaaS, PaaS, SaaS, regions, availability zones, and shared security responsibility." },
      { stage: "Stage 3: Important Tools — Core Cloud Compute & Storage", detail: "Launch a virtual machine, configure storage buckets, and host a static website in the cloud." },
      { stage: "Stage 4: Core Concepts — Cloud Identity & Networking", detail: "Set up least-privilege IAM roles, virtual private networks, and firewall security groups." },
      { stage: "Stage 5: Practical Projects — Deploy a Web Application", detail: "Host a dynamic web app connected to a managed cloud database with automated backups." },
      { stage: "Stage 6: Intermediate Development — Scaling & Monitoring", detail: "Configure load balancers, auto-scaling groups, and uptime alerts." }
    ]
  },
  {
    id: "database",
    code: "K",
    category: "Core Track",
    name: "Database Administration",
    shortDesc: "Organize, optimize, back up, and protect critical organizational data systems.",
    realLife: "Keeps databases fast, prevents data loss with backups, and designs clean relational schemas.",
    mainSkills: ["Advanced SQL", "Database Design", "Indexing & Performance", "Backup & Recovery"],
    whatIs: "Database Administration (DBA) focuses on storing, organizing, securing, and retrieving massive amounts of data quickly and reliably.",
    dailyWork: "Designs normalized database tables, tunes slow SQL queries using indexes, manages user access privileges, and tests disaster recovery backups.",
    whereUsed: "Banking systems, hospital records, airline reservations, e-commerce catalogs, and university systems.",
    tools: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Database Monitoring Tools"],
    beginnerNote: "Every serious application relies on a database—learning SQL cleanly is one of the highest-value habits in Computer Science.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Relational Data Concepts", detail: "Understand tables, rows, columns, primary keys, and foreign keys." },
      { stage: "Stage 2: Core Concepts — SQL Querying", detail: "Master SELECT, WHERE, JOIN, GROUP BY, aggregates, and subqueries." },
      { stage: "Stage 3: Core Concepts — Database Schema Design", detail: "Learn entity-relationship diagrams and normalization rules to avoid duplicate data." },
      { stage: "Stage 4: Important Tools — Indexing & Query Performance", detail: "Use indexes and query execution plans to make slow searches run in milliseconds." },
      { stage: "Stage 5: Core Concepts — Transactions, Security & Backups", detail: "Understand ACID properties, user roles, automated backups, and point-in-time recovery." },
      { stage: "Stage 6: Practical Projects — University or Hospital Database", detail: "Design, populate, optimize, and back up a multi-table relational database system." }
    ]
  },
  {
    id: "uiux",
    code: "L",
    category: "Core Track",
    name: "UI/UX Design",
    shortDesc: "Design intuitive, accessible, and visually clear digital product experiences.",
    realLife: "Researches user needs, sketches wireframes, designs interfaces, and tests usability before coding starts.",
    mainSkills: ["User Research", "Wireframing", "Visual Hierarchy", "Prototyping"],
    whatIs: "UI/UX Design combines User Experience (how easy and logical a product feels to use) with User Interface design (the visual layout, typography, colors, and interactive components).",
    dailyWork: "Interviews users, maps user flows, creates low-fidelity wireframes, builds clickable prototypes, and collaborates with front-end developers.",
    whereUsed: "Mobile apps, websites, software tools, smart devices, and digital kiosks.",
    tools: ["Figma", "Pen & Paper Wireframes", "Design Systems", "Accessibility Checkers"],
    beginnerNote: "Good UI/UX is about clarity and solving user confusion—not just making screens look decorative.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Design & Usability Principles", detail: "Learn alignment, contrast, visual hierarchy, spacing, and readable typography." },
      { stage: "Stage 2: Core Concepts — User Research & User Flows", detail: "Identify user goals, map step-by-step user journeys, and organize information architecture." },
      { stage: "Stage 3: Important Tools — Wireframing & Prototyping", detail: "Sketch low-fidelity screens and build interactive clickable prototypes in Figma." },
      { stage: "Stage 4: Core Concepts — Accessibility & Responsive Layouts", detail: "Design for color contrast, readable font sizes, keyboard navigation, and mobile/desktop screens." },
      { stage: "Stage 5: Practical Projects — Complete App Redesign Case Study", detail: "Redesign an everyday app workflow, test it with 5 users, and document improvements." },
      { stage: "Stage 6: Intermediate Development — Design Systems & Developer Handoff", detail: "Create reusable component libraries and prepare clear specifications for front-end developers." }
    ]
  },
  {
    id: "gamedev",
    code: "M",
    category: "Advanced & Specialized Track",
    name: "Game Development",
    shortDesc: "Build interactive 2D and 3D video games combining code, physics, art, and sound.",
    realLife: "Programs player movement, game rules, enemy behavior, collision detection, and user interfaces.",
    mainSkills: ["Programming (C# or C++)", "Game Loop & Physics", "2D/3D Math Basics", "Game Engine Workflows"],
    whatIs: "Game Development brings together software engineering, mathematics, graphics, and storytelling to create real-time interactive experiences.",
    dailyWork: "Writes gameplay scripts, configures physics and collisions, builds menus and score systems, optimizes frame rates, and playtests levels.",
    whereUsed: "PC and console games, mobile games, educational simulations, and virtual training environments.",
    tools: ["Unity (C#)", "Godot (GDScript/C#)", "Unreal Engine (C++)", "Git"],
    beginnerNote: "Start by finishing tiny 2D games (like Pong or a simple platformer) before attempting a large 3D world.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Programming Basics", detail: "Learn variables, conditionals, loops, functions, and object-oriented basics in C# or GDScript." },
      { stage: "Stage 2: Core Concepts — Game Engine & Game Loop", detail: "Understand scenes, game objects, delta time, input handling, and frame updates." },
      { stage: "Stage 3: Core Concepts — 2D Physics, Collisions & Math", detail: "Work with 2D coordinates, vectors, velocity, gravity, and collision triggers." },
      { stage: "Stage 4: Important Tools — Audio, Animation & Game UI", detail: "Add sprite animations, sound effects, health bars, and start/pause menus." },
      { stage: "Stage 5: Practical Projects — Complete Mini-Games", detail: "Build and polish two complete 2D games with scoring, levels, and game-over states." },
      { stage: "Stage 6: Intermediate Development — 3D Worlds & Optimization", detail: "Explore 3D cameras, lighting, basic enemy AI state machines, and frame-rate profiling." }
    ]
  },
  {
    id: "embedded",
    code: "N",
    category: "Advanced & Specialized Track",
    name: "Embedded Systems & IoT",
    shortDesc: "Program microcontrollers and smart hardware devices that interact with the physical world.",
    realLife: "Writes firmware that reads temperature sensors, controls motors, and connects smart devices to networks.",
    mainSkills: ["C / C++ Programming", "Microcontrollers", "Basic Electronics", "Communication Protocols"],
    whatIs: "Embedded Systems & Internet of Things (IoT) focuses on small dedicated computers built inside physical machines, appliances, and sensors.",
    dailyWork: "Writes memory-efficient C/C++ code, reads sensor signals, controls actuators and LEDs, and sends device telemetry over Wi-Fi or Bluetooth.",
    whereUsed: "Smart home devices, automotive electronics, medical monitors, industrial sensors, and wearables.",
    tools: ["Arduino", "ESP32", "C / C++", "Multimeter & Breadboard", "MQTT / Serial Monitor"],
    beginnerNote: "Affordable boards like Arduino and ESP32 make it easy to start blinking LEDs and reading sensors on your desk.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — C Programming Basics", detail: "Learn variables, pointers, bitwise operations, arrays, and functions in C." },
      { stage: "Stage 2: Core Concepts — Basic Electronics & Circuits", detail: "Understand voltage, current, resistors, breadboards, digital pins, and analog signals." },
      { stage: "Stage 3: Important Tools — Microcontroller Programming", detail: "Program an Arduino or ESP32 to read buttons, temperature sensors, and control outputs." },
      { stage: "Stage 4: Core Concepts — Hardware Communication Protocols", detail: "Learn UART serial communication, I2C, and SPI to connect external modules and displays." },
      { stage: "Stage 5: Core Concepts — IoT Connectivity", detail: "Connect an ESP32 to Wi-Fi and send sensor readings to a dashboard using HTTP or MQTT." },
      { stage: "Stage 6: Practical Projects — Smart Monitoring System", detail: "Build a smart weather station or automated plant-watering controller." }
    ]
  },
  {
    id: "devops",
    code: "O",
    category: "Advanced & Specialized Track",
    name: "DevOps Engineering",
    shortDesc: "Automate software testing, deployment, and infrastructure reliability.",
    realLife: "Builds automated pipelines so developers can safely ship code updates multiple times a day.",
    mainSkills: ["Linux & Scripting", "CI/CD Pipelines", "Containers (Docker)", "Cloud & Monitoring"],
    whatIs: "DevOps Engineering connects software development (Dev) and IT operations (Ops) using automation so software is built, tested, and deployed reliably.",
    dailyWork: "Configures automated build-and-test pipelines, packages apps in containers, manages cloud infrastructure with code, and monitors live system health.",
    whereUsed: "Modern software companies, cloud platforms, e-commerce infrastructure, and high-traffic web services.",
    tools: ["Linux", "GitHub Actions", "Docker", "Bash / Python Scripting", "Cloud Platforms"],
    beginnerNote: "DevOps makes the most sense after you have built at least one small web app and understand how it runs on a server.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Linux & Command Line", detail: "Master Linux file permissions, processes, services, SSH, and shell scripting." },
      { stage: "Stage 2: Core Concepts — Git Workflows & Networking", detail: "Understand branching strategies, DNS, HTTP, ports, and reverse proxies." },
      { stage: "Stage 3: Important Tools — Containers with Docker", detail: "Package an application and its dependencies into portable Docker containers." },
      { stage: "Stage 4: Core Concepts — CI/CD Automation Pipelines", detail: "Use GitHub Actions to automatically run tests whenever new code is pushed." },
      { stage: "Stage 5: Practical Projects — Automated Deployment Pipeline", detail: "Containerize a web app and deploy it automatically to a cloud server on every update." },
      { stage: "Stage 6: Intermediate Development — Infrastructure as Code & Monitoring", detail: "Define cloud resources using configuration files and set up logs and uptime alerts." }
    ]
  },
  {
    id: "systems",
    code: "P",
    category: "Advanced & Specialized Track",
    name: "Systems Programming",
    shortDesc: "Build high-performance, low-level software close to the operating system and hardware.",
    realLife: "Develops operating system components, compilers, database engines, and performance-critical tools.",
    mainSkills: ["C / C++ or Rust", "Memory Management", "Operating Systems", "Concurrency"],
    whatIs: "Systems Programming focuses on writing foundational software that manages computer hardware and provides services to other programs.",
    dailyWork: "Manages memory allocation directly, writes multi-threaded programs, optimizes CPU and disk performance, and debugs low-level system behavior.",
    whereUsed: "Operating systems, web browsers, game engines, databases, compilers, and networking infrastructure.",
    tools: ["C / C++ or Rust", "Linux", "GCC / Clang", "GDB Debugger", "Make / CMake"],
    beginnerNote: "Ideal for learners who want to truly understand what happens inside memory and the CPU underneath high-level languages.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — C Programming & Pointers", detail: "Learn memory addresses, pointers, manual memory allocation, and structs in C." },
      { stage: "Stage 2: Core Concepts — Computer Architecture Basics", detail: "Understand CPU registers, stack vs. heap memory, caching, and binary representation." },
      { stage: "Stage 3: Core Concepts — Operating System Internals", detail: "Study processes, threads, system calls, file descriptors, and virtual memory." },
      { stage: "Stage 4: Important Tools — Compilers, Build Tools & Debuggers", detail: "Compile programs with GCC/Clang, write Makefiles, and inspect memory using debuggers." },
      { stage: "Stage 5: Practical Projects — Build Core System Utilities", detail: "Implement your own mini Linux shell, custom memory allocator, or file compression tool." },
      { stage: "Stage 6: Intermediate Development — Concurrency & Rust", detail: "Handle thread synchronization safely without race conditions and explore modern Rust." }
    ]
  },
  {
    id: "robotics",
    code: "Q",
    category: "Advanced & Specialized Track",
    name: "Robotics",
    shortDesc: "Combine software, sensors, and mechanics to build autonomous moving machines.",
    realLife: "Programs robots to sense obstacles, plan paths, balance, and perform physical tasks.",
    mainSkills: ["Python & C++", "Mathematics & Kinematics", "Sensors & Control Loops", "Robot Simulation"],
    whatIs: "Robotics integrates computer science, mechanical engineering, and electronics so machines can perceive their environment, make decisions, and move physically.",
    dailyWork: "Processes data from cameras and distance sensors, writes navigation and control algorithms, tests robots in physics simulators, and calibrates hardware.",
    whereUsed: "Warehouse automation, manufacturing arms, autonomous drones, agricultural robots, and medical robotics.",
    tools: ["Python & C++", "ROS (Robot Operating System)", "Gazebo Simulator", "Microcontrollers", "Linux"],
    beginnerNote: "You can start practicing robotics software using free 3D robot simulators on your laptop before buying expensive hardware.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Python, C++ & Linux", detail: "Learn Python and basic C++ programming inside a Linux environment." },
      { stage: "Stage 2: Core Concepts — Linear Algebra & Physics", detail: "Understand 2D/3D coordinate frames, vectors, rotation, velocity, and acceleration." },
      { stage: "Stage 3: Core Concepts — Sensors, Actuators & Control", detail: "Learn how motors, encoders, ultrasonic sensors, and PID feedback loops keep robots stable." },
      { stage: "Stage 4: Important Tools — Robot Operating System (ROS)", detail: "Connect sensor nodes and motor controllers using ROS topics and messages." },
      { stage: "Stage 5: Practical Projects — Simulated Autonomous Robot", detail: "Program a simulated wheeled robot to map a room and navigate around obstacles." },
      { stage: "Stage 6: Intermediate Development — Path Planning & Sensor Fusion", detail: "Combine multiple sensors for localization and implement A* path-planning algorithms." }
    ]
  },
  {
    id: "cv",
    code: "R",
    category: "Advanced & Specialized Track",
    name: "Computer Vision",
    shortDesc: "Enable computers to interpret and understand images and live video streams.",
    realLife: "Builds face detection, document scanners, quality-inspection cameras, and object tracking.",
    mainSkills: ["Python", "Image Processing", "Linear Algebra", "Deep Learning for Vision"],
    whatIs: "Computer Vision is a branch of Artificial Intelligence that teaches computers how to extract useful information from digital images and video frames.",
    dailyWork: "Processes pixel matrices, detects edges and objects, trains image classification models, and optimizes video analysis for real-time cameras.",
    whereUsed: "Autonomous vehicles, medical scan analysis, factory defect detection, augmented reality, and document OCR.",
    tools: ["Python", "OpenCV", "NumPy", "PyTorch or TensorFlow", "Jupyter Notebooks"],
    beginnerNote: "Start with classic image operations (resizing, color filters, edge detection) in OpenCV before training deep neural networks.",
    roadmap: [
      { stage: "Stage 1: Fundamentals — Python & NumPy Arrays", detail: "Learn how digital images are stored as 2D and 3D grids of RGB pixel numbers." },
      { stage: "Stage 2: Important Tools — Image Processing with OpenCV", detail: "Perform cropping, resizing, color conversions, thresholding, and edge detection." },
      { stage: "Stage 3: Core Concepts — Feature & Object Detection", detail: "Detect shapes, contours, faces, and barcodes in images and webcam streams." },
      { stage: "Stage 4: Core Concepts — Convolutional Neural Networks", detail: "Understand how CNNs learn visual patterns for image classification." },
      { stage: "Stage 5: Practical Projects — Real-Time Vision Apps", detail: "Build a document scanner, color-based object tracker, and image classifier." },
      { stage: "Stage 6: Intermediate Development — Custom Object Detection", detail: "Label custom image datasets and fine-tune modern vision models for specific tasks." }
    ]
  }
];

// =========================================
// 2. EDUCATIONAL DATA: 10 FOUNDATIONAL SKILLS
// =========================================
const skillsData = [
  {
    name: "Programming Fundamentals",
    description: "Understanding variables, data types, conditionals (if/else), loops, and functions in at least one programming language.",
    why: "Every Computer Science specialization relies on giving clear, logical instructions to a computer."
  },
  {
    name: "Problem Solving",
    description: "Breaking a large, confusing problem into smaller, manageable steps and testing each piece systematically.",
    why: "Employers and real projects value how you think through unknown problems far more than memorizing syntax."
  },
  {
    name: "Data Structures and Algorithms",
    description: "Learning how to organize data (arrays, lists, hash maps, trees) and write efficient step-by-step procedures to search or sort it.",
    why: "Choosing the right data structure makes software fast and scalable instead of slow and memory-heavy."
  },
  {
    name: "HTML and CSS",
    description: "The standard building blocks of the web: HTML structures content, while CSS controls layout, colors, and responsive sizing.",
    why: "Even back-end, data, and AI developers frequently need to display results or documentation on a web page."
  },
  {
    name: "JavaScript",
    description: "The programming language of web browsers that makes pages interactive and powers modern full-stack tools.",
    why: "JavaScript runs everywhere—in browsers, on servers, and in mobile/desktop app frameworks."
  },
  {
    name: "Databases",
    description: "Systems for storing, organizing, querying, and protecting structured information reliably over time.",
    why: "Almost every useful application—from a simple to-do list to a banking platform—needs to remember user data."
  },
  {
    name: "Networking Basics",
    description: "Knowing how IP addresses, DNS, HTTP requests, and servers exchange information across the internet.",
    why: "Understanding how data moves between devices helps you debug web apps, APIs, cloud servers, and security issues."
  },
  {
    name: "Operating Systems",
    description: "Understanding how Windows, Linux, or macOS manage files, processes, memory, and user permissions.",
    why: "Software runs on top of an operating system; knowing command-line basics and processes makes deployment and debugging easier."
  },
  {
    name: "Git and GitHub",
    description: "Version control tools that record code history, let you undo mistakes safely, and allow teams to collaborate on projects.",
    why: "Git is the universal industry standard for saving code and sharing your portfolio projects with others."
  },
  {
    name: "Communication and Teamwork",
    description: "Explaining technical ideas clearly, writing helpful documentation, asking good questions, and collaborating respectfully.",
    why: "Real software is built by teams; clear communication prevents misunderstandings and accelerates learning."
  }
];

// =========================================
// 3. GLOBAL STATE & DOM ELEMENT REFERENCES
// =========================================
let selectedTrackId = "frontend";

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mainNav = document.getElementById("main-nav");
const coreTracksGrid = document.getElementById("core-tracks-grid");
const advancedTracksGrid = document.getElementById("advanced-tracks-grid");
const coreTracksWrapper = document.getElementById("core-tracks-wrapper");
const advancedTracksWrapper = document.getElementById("advanced-tracks-wrapper");
const noResultsMessage = document.getElementById("no-results-message");

const trackSearchInput = document.getElementById("track-search");
const clearSearchBtn = document.getElementById("clear-search-btn");

const detailCategoryBadge = document.getElementById("detail-category-badge");
const detailTitle = document.getElementById("detail-title");
const detailBeginnerNote = document.getElementById("detail-beginner-note");
const detailWhatIs = document.getElementById("detail-what-is");
const detailDailyWork = document.getElementById("detail-daily-work");
const detailWhereUsed = document.getElementById("detail-where-used");
const detailSkillsList = document.getElementById("detail-skills-list");
const detailToolsList = document.getElementById("detail-tools-list");
const detailRoadmapBtn = document.getElementById("detail-roadmap-btn");

const skillsGrid = document.getElementById("skills-grid");
const trackQuizForm = document.getElementById("track-quiz-form");
const quizResults = document.getElementById("quiz-results");
const quizRecommendations = document.getElementById("quiz-recommendations");
const retakeQuizBtn = document.getElementById("retake-quiz-btn");
const backToTopBtn = document.getElementById("back-to-top");

const roadmapSelect = document.getElementById("roadmap-select");
const roadmapPills = document.getElementById("roadmap-pills");
const roadmapTrackTitle = document.getElementById("roadmap-track-title");
const roadmapTrackSubtitle = document.getElementById("roadmap-track-subtitle");
const roadmapStagesList = document.getElementById("roadmap-stages-list");

// =========================================
// 4. HELPER FUNCTION TO FIND A TRACK BY ID
// =========================================
function findTrackById(trackId) {
  for (let i = 0; i < tracksData.length; i++) {
    if (tracksData[i].id === trackId) {
      return tracksData[i];
    }
  }
  return tracksData[0];
}

// =========================================
// 5. RENDER TRACK CARDS DYNAMICALLY
// =========================================
function createTrackCardElement(track) {
  const card = document.createElement("article");
  card.className = "track-card";

  if (track.id === selectedTrackId) {
    card.classList.add("selected-card");
  }

  // Build skills text separated by commas
  const skillsText = track.mainSkills.join(", ");

  card.innerHTML =
    "<div>" +
      '<div class="track-card-header">' +
        "<h4>" + track.name + "</h4>" +
        '<span class="track-code">' + track.code + "</span>" +
      "</div>" +
      '<p class="track-short-desc">' + track.shortDesc + "</p>" +
      '<p class="track-real-life"><strong>In real life:</strong> ' + track.realLife + "</p>" +
      '<p class="track-skills-preview"><strong>Main skills:</strong> ' + skillsText + "</p>" +
    "</div>" +
    '<div class="track-card-actions">' +
      '<button type="button" class="btn btn-outline details-action-btn">Track Details</button>' +
      '<button type="button" class="btn btn-primary roadmap-action-btn">View Roadmap</button>' +
    "</div>";

  // Clicking the card or "Track Details" opens the details section
  const detailsBtn = card.querySelector(".details-action-btn");
  detailsBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    selectTrack(track.id, "track-details-section");
  });

  // Clicking "View Roadmap" opens the roadmap for this track
  const roadmapBtn = card.querySelector(".roadmap-action-btn");
  roadmapBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    selectTrack(track.id, "roadmaps");
  });

  // Clicking anywhere else on the card shows its details
  card.addEventListener("click", function () {
    selectTrack(track.id, "track-details-section");
  });

  return card;
}

function renderTrackCards(tracksList) {
  coreTracksGrid.innerHTML = "";
  advancedTracksGrid.innerHTML = "";

  let coreCount = 0;
  let advancedCount = 0;

  tracksList.forEach(function (track) {
    const cardElement = createTrackCardElement(track);

    if (track.category === "Core Track") {
      coreTracksGrid.appendChild(cardElement);
      coreCount++;
    } else {
      advancedTracksGrid.appendChild(cardElement);
      advancedCount++;
    }
  });

  // Show or hide category headings based on search results
  if (coreCount === 0) {
    coreTracksWrapper.classList.add("hidden");
  } else {
    coreTracksWrapper.classList.remove("hidden");
  }

  if (advancedCount === 0) {
    advancedTracksWrapper.classList.add("hidden");
  } else {
    advancedTracksWrapper.classList.remove("hidden");
  }

  // Show message if zero tracks matched
  if (coreCount === 0 && advancedCount === 0) {
    noResultsMessage.classList.remove("hidden");
  } else {
    noResultsMessage.classList.add("hidden");
  }
}

// =========================================
// 6. SHOW SELECTED TRACK DETAILS
// =========================================
function renderTrackDetails(trackId) {
  const track = findTrackById(trackId);

  detailCategoryBadge.textContent = track.category;
  detailTitle.textContent = track.name;
  detailBeginnerNote.textContent = "Beginner Tip: " + track.beginnerNote;
  detailWhatIs.textContent = track.whatIs;
  detailDailyWork.textContent = track.dailyWork;
  detailWhereUsed.textContent = track.whereUsed;

  // Populate required skills list
  detailSkillsList.innerHTML = "";
  track.mainSkills.forEach(function (skill) {
    const listItem = document.createElement("li");
    listItem.textContent = skill;
    detailSkillsList.appendChild(listItem);
  });

  // Populate recommended tools tags
  detailToolsList.innerHTML = "";
  track.tools.forEach(function (tool) {
    const tag = document.createElement("span");
    tag.className = "tool-tag";
    tag.textContent = tool;
    detailToolsList.appendChild(tag);
  });
}

// =========================================
// 7. RENDER LEARNING ROADMAP & SELECTORS
// =========================================
function populateRoadmapControls() {
  roadmapSelect.innerHTML = "";
  roadmapPills.innerHTML = "";

  tracksData.forEach(function (track) {
    // Add option to dropdown menu
    const option = document.createElement("option");
    option.value = track.id;
    option.textContent = track.code + ". " + track.name;
    roadmapSelect.appendChild(option);

    // Add quick-select pill button
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "pill-btn";
    pill.textContent = track.name;
    pill.setAttribute("data-track-id", track.id);

    pill.addEventListener("click", function () {
      selectTrack(track.id, null);
    });

    roadmapPills.appendChild(pill);
  });
}

function renderRoadmap(trackId) {
  const track = findTrackById(trackId);

  roadmapSelect.value = track.id;
  roadmapTrackTitle.textContent = track.name + " — Learning Roadmap";
  roadmapTrackSubtitle.textContent = "Step-by-step path from beginner fundamentals to practical projects.";

  // Highlight the active pill button
  const allPills = roadmapPills.querySelectorAll(".pill-btn");
  allPills.forEach(function (pill) {
    if (pill.getAttribute("data-track-id") === track.id) {
      pill.classList.add("active-pill");
    } else {
      pill.classList.remove("active-pill");
    }
  });

  // Render numbered roadmap stages
  roadmapStagesList.innerHTML = "";
  track.roadmap.forEach(function (step, index) {
    const li = document.createElement("li");
    li.className = "roadmap-step-item";

    li.innerHTML =
      '<div class="step-number">' + (index + 1) + "</div>" +
      '<div class="step-content">' +
        "<h4>" + step.stage + "</h4>" +
        "<p>" + step.detail + "</p>" +
      "</div>";

    roadmapStagesList.appendChild(li);
  });
}

// =========================================
// 8. SELECT TRACK & SYNCHRONIZE SECTIONS
// =========================================
function selectTrack(trackId, targetSectionId) {
  selectedTrackId = trackId;

  // Update both Track Details and Roadmap views so they stay in sync
  renderTrackDetails(trackId);
  renderRoadmap(trackId);

  // Re-render filtered track cards to highlight the selected card
  filterTracks();

  // Smoothly scroll to the requested section if provided
  if (targetSectionId) {
    const section = document.getElementById(targetSectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }
}

// Each selected answer adds points to tracks that fit that preference.
const quizAnswerScores = {
  interest: {
    visual: { frontend: 2, uiux: 2, mobile: 1, fullstack: 1 },
    logic: { backend: 2, swe: 2, systems: 1, database: 1 },
    data: { datascience: 2, aiml: 2, cv: 1, database: 1 },
    physical: { robotics: 2, embedded: 2, gamedev: 1, networks: 1 }
  },
  activity: {
    web: { frontend: 2, fullstack: 2, backend: 1, mobile: 1 },
    secure: { cybersecurity: 3, networks: 1, swe: 1 },
    analyze: { datascience: 2, aiml: 2, database: 1, cv: 1 },
    build: { gamedev: 2, robotics: 2, embedded: 1, systems: 1 }
  },
  skill: {
    design: { uiux: 3, frontend: 1, mobile: 1 },
    engineering: { swe: 2, backend: 1, devops: 1, systems: 1 },
    math: { aiml: 2, datascience: 2, cv: 1, robotics: 1 },
    hardware: { embedded: 2, networks: 1, robotics: 1, systems: 1 }
  },
  goal: {
    products: { fullstack: 2, frontend: 1, mobile: 2, swe: 1 },
    infrastructure: { cloud: 2, devops: 2, backend: 1, networks: 1, database: 1 },
    intelligence: { aiml: 2, cv: 2, datascience: 1 },
    devices: { robotics: 2, gamedev: 2, embedded: 2, systems: 1 }
  }
};

function showQuizRecommendations(event) {
  event.preventDefault();

  const answers = new FormData(trackQuizForm);
  const scores = {};

  answers.forEach(function (answer, question) {
    const trackScores = quizAnswerScores[question][answer];
    Object.keys(trackScores).forEach(function (trackId) {
      scores[trackId] = (scores[trackId] || 0) + trackScores[trackId];
    });
  });

  const recommendedTracks = tracksData
    .filter(function (track) {
      return scores[track.id] > 0;
    })
    .sort(function (first, second) {
      return scores[second.id] - scores[first.id];
    })
    .slice(0, 3);

  quizRecommendations.innerHTML = "";
  recommendedTracks.forEach(function (track) {
    const card = document.createElement("article");
    card.className = "quiz-recommendation";

    const title = document.createElement("h4");
    title.textContent = track.name;

    const description = document.createElement("p");
    description.textContent = track.shortDesc;

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "btn btn-primary";
    detailsButton.textContent = "Explore Track Details";
    detailsButton.addEventListener("click", function () {
      selectTrack(track.id, "track-details-section");
    });

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(detailsButton);
    quizRecommendations.appendChild(card);
  });

  trackQuizForm.classList.add("hidden");
  quizResults.classList.remove("hidden");
}

function resetTrackQuiz() {
  trackQuizForm.reset();
  quizResults.classList.add("hidden");
  trackQuizForm.classList.remove("hidden");
  trackQuizForm.querySelector("input").focus();
}

// =========================================
// 9. SEARCH / FILTER TRACKS BY NAME
// =========================================
function filterTracks() {
  // Normalize the query so searches are case-insensitive and ignore extra spaces.
  const query = trackSearchInput.value.toLowerCase().trim().replace(/\s+/g, " ");

  if (query === "") {
    renderTrackCards(tracksData);
    updateSearchResultsCount(tracksData.length);
    return;
  }

  // Search all useful track information, not only its name and short description.
  const filteredList = tracksData.filter(function (track) {
    const searchableContent = [
      track.name,
      track.category,
      track.shortDesc,
      track.realLife,
      track.whatIs,
      track.dailyWork,
      track.whereUsed,
      track.beginnerNote,
      ...(track.mainSkills || []),
      ...(track.tools || []),
      ...(track.roadmap || []).map(function (stage) {
        return stage.stage + " " + stage.detail;
      })
    ].join(" ").toLowerCase();

    return searchableContent.indexOf(query) !== -1;
  });

  renderTrackCards(filteredList);
  updateSearchResultsCount(filteredList.length);
}

function updateSearchResultsCount(count) {
  const resultsCount = document.getElementById("results-count");
  if (!resultsCount) return;

  if (trackSearchInput.value.trim() === "") {
    resultsCount.textContent = "Showing all " + tracksData.length + " tracks";
  } else {
    resultsCount.textContent = "Showing " + count + " of " + tracksData.length + " tracks";
  }
}

// =========================================
// 10. RENDER ESSENTIAL SKILLS SECTION
// =========================================
function renderSkills() {
  skillsGrid.innerHTML = "";

  skillsData.forEach(function (skill) {
    const card = document.createElement("div");
    card.className = "skill-card";

    card.innerHTML =
      "<h3>" + skill.name + "</h3>" +
      '<p class="skill-desc">' + skill.description + "</p>" +
      '<p class="skill-why"><strong>Why it matters:</strong> ' + skill.why + "</p>";

    skillsGrid.appendChild(card);
  });
}

// =========================================
// 11. MOBILE NAVIGATION & EVENT LISTENERS
// =========================================
function setupEventListeners() {
  // Reveal the back-to-top control after the visitor scrolls down the page.
  function updateBackToTopVisibility() {
    const isVisible = window.scrollY > 450;
    backToTopBtn.classList.toggle("is-visible", isVisible);
    backToTopBtn.setAttribute("aria-hidden", String(!isVisible));
    backToTopBtn.tabIndex = isVisible ? 0 : -1;
  }

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Toggle mobile menu open/closed
  mobileMenuBtn.addEventListener("click", function () {
    if (mainNav.classList.contains("nav-open")) {
      mainNav.classList.remove("nav-open");
    } else {
      mainNav.classList.add("nav-open");
    }
  });

  // Close mobile menu when a link is clicked
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("nav-open");
    });
  });

  // Live search input listener
  trackSearchInput.addEventListener("input", function () {
    filterTracks();
  });

  // Clear search button listener
  clearSearchBtn.addEventListener("click", function () {
    trackSearchInput.value = "";
    filterTracks();
    trackSearchInput.focus();
  });

  // Roadmap dropdown change listener
  roadmapSelect.addEventListener("change", function () {
    selectTrack(roadmapSelect.value, null);
  });

  // Button inside Track Detailso that scrlls to the Roadmap section
  detailRoadmapBtn.addEventListener("click", function () {
    selectTrack(selectedTrackId, "roadmaps");
  });

  trackQuizForm.addEventListener("submit", showQuizRecommendations);
  retakeQuizBtn.addEventListener("click", resetTrackQuiz);
}

// =========================================
// 12. INITIALIZE WEBSITE ON PAGE LOAD
// =========================================
function initWebsite() {
  renderTrackCards(tracksData);
  renderSkills();
  populateRoadmapControls();
  renderTrackDetails(selectedTrackId);
  renderRoadmap(selectedTrackId);
  setupEventListeners();
}

initWebsite();