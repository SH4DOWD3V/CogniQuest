const COURSES = [
  {
    id: "csc204",
    code: "CSC 204",
    title: "System Analysis and Design",
    description: "SDLC, requirements gathering, modeling techniques, database design, system implementation, and maintenance.",
    questionsVar: "CSC204_QUESTIONS",
    questionsFile: "csc204.js",
    totalQuestions: 200,
    chapters: [
      { number: 1,  title: "Introduction to System Analysis and Design" },
      { number: 2,  title: "Requirements Gathering" },
      { number: 3,  title: "Modeling Techniques Part 1" },
      { number: 4,  title: "Modeling Techniques Part 2" },
      { number: 5,  title: "Introduction to Database Design" },
      { number: 6,  title: "System Design Principles" },
      { number: 7,  title: "System Implementation" },
      { number: 8,  title: "Testing and Quality Assurance" },
      { number: 9,  title: "System Deployment" },
      { number: 10, title: "System Maintenance" }
    ],
    color: "#00e5ff"
  },
  {
    id: "csc210",
    code: "CSC 210",
    title: "Human Computer Interaction",
    description: "HCI foundations, cognitive theories, interaction models, affordance theory, UCD, interface design, and evaluation.",
    questionsVar: "CSC210_QUESTIONS",
    questionsFile: "csc210.js",
    totalQuestions: 200,
    chapters: [
      { number: 1,  title: "Foundations of HCI" },
      { number: 2,  title: "Human Factors and Ergonomics" },
      { number: 3,  title: "Cognitive Theories in HCI" },
      { number: 4,  title: "Interaction Models" },
      { number: 5,  title: "Affordance Theory and Design Laws" },
      { number: 6,  title: "Social and Emotional Interaction" },
      { number: 7,  title: "Interaction Design" },
      { number: 8,  title: "User-Centered Design" },
      { number: 9,  title: "Interface Design Guidelines" },
      { number: 10, title: "Interaction Styles and Their Effects" },
      { number: 11, title: "Life Cycle Models in HCI" },
      { number: 12, title: "Programming Tools and Evaluation" }
    ],
    color: "#a855f7"
  },
  {
    id: "csc206",
    code: "CSC 206",
    title: "Theory of Computation",
    description: "Computation theory, regular expressions, formal grammars, Chomsky hierarchy, finite automata, pushdown automata, and Turing machines.",
    questionsVar: "CSC206_QUESTIONS",
    questionsFile: "csc206.js",
    totalQuestions: 200,
    chapters: [
      { number: 1, title: "Introduction to Theory of Computation" },
      { number: 2, title: "Regular Expressions" },
      { number: 3, title: "Language Operations" },
      { number: 4, title: "Formal Grammars and Chomsky Hierarchy" },
      { number: 5, title: "Deterministic Finite Automata (DFA)" },
      { number: 6, title: "Non-Deterministic Finite Automata (NFA)" },
      { number: 7, title: "Pushdown Automata (PDA)" },
      { number: 8, title: "Linear Bounded Automata and Turing Machines" }
    ],
    color: "#f59e0b"
  },
  {
    id: "csc212",
    code: "CSC 212",
    title: "Computer Architecture and Organisation",
    description: "Computer architecture, generations, functional units, data representation, instruction sets, addressing modes, memory systems, RAID, and DMA.",
    questionsVar: "CSC212_QUESTIONS",
    questionsFile: "csc212.js",
    totalQuestions: 200,
    chapters: [
      { number: 1,  title: "Introduction to Computer Architecture" },
      { number: 2,  title: "Computer Types and Functional Units" },
      { number: 3,  title: "Bus Structures and Von Neumann Architecture" },
      { number: 4,  title: "Data Representation" },
      { number: 5,  title: "Instruction Set and CPU Organization" },
      { number: 6,  title: "Performance and RISC vs CISC" },
      { number: 7,  title: "Stack, Instruction Formats, and Addressing Modes" },
      { number: 8,  title: "Data Manipulation and Program Control" },
      { number: 9,  title: "Microprogrammed Control" },
      { number: 10, title: "Computer Arithmetic" },
      { number: 11, title: "Memory System" },
      { number: 12, title: "RAID and DMA" }
    ],
    color: "#10b981"
  },
  {
    id: "cyb206",
    code: "CYB 206",
    title: "Computer Network Security",
    description: "Network security fundamentals, protocols and vulnerabilities, firewalls, VPNs, IDS/IPS, cryptography, wireless security, incident response, and emerging threats.",
    questionsVar: "CYB206_QUESTIONS",
    questionsFile: "cyb206.js",
    totalQuestions: 200,
    chapters: [
      { number: 1,  title: "Introduction to Network Security" },
      { number: 2,  title: "Network Protocols and Vulnerabilities" },
      { number: 3,  title: "Firewalls and Access Control" },
      { number: 4,  title: "Virtual Private Networks (VPNs)" },
      { number: 5,  title: "Intrusion Detection and Prevention Systems" },
      { number: 6,  title: "Secure Network Design" },
      { number: 7,  title: "Wireless Network Security" },
      { number: 8,  title: "Cryptography in Networking" },
      { number: 9,  title: "Network Monitoring and Logging" },
      { number: 10, title: "Incident Response and Forensics" },
      { number: 11, title: "Emerging Trends in Network Security" }
    ],
    color: "#e11d48"
  }
];

// Helper: get course by id
function getCourseById(id) {
  return COURSES.find(c => c.id === id) || null;
}

function getCourseQuestions(courseId) {
  const course = getCourseById(courseId);
  if (!course) return Promise.resolve([]);

  if (window[course.questionsVar]) {
    return Promise.resolve(window[course.questionsVar]);
  }

  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = course.questionsFile;
    script.onload = () => resolve(window[course.questionsVar] || []);
    script.onerror = () => resolve([]);
    document.head.appendChild(script);
  });
}
