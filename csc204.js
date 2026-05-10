var CSC204_QUESTIONS = [
  // ─── CHAPTER 1: Introduction to System Analysis and Design ───────────────
  {
    id: "csc204_001",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "What is a system?",
    options: [
      "A single computer program",
      "An organized collection of components that work together to achieve a specific goal",
      "A database management tool",
      "A programming language"
    ],
    answer: "An organized collection of components that work together to achieve a specific goal",
    explanation: "A system is defined as an organized collection of components that work together to achieve a specific goal or set of goals."
  },
  {
    id: "csc204_002",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "Which of the following is NOT a key component of a system?",
    options: ["Inputs", "Processes", "Outputs", "Algorithms"],
    answer: "Algorithms",
    explanation: "The key components of a system are Inputs, Processes, Outputs, Feedback, Control, Environment, and Boundaries. Algorithms are not listed as a key system component."
  },
  {
    id: "csc204_003",
    chapter: 1,
    type: "truefalse",
    difficulty: "easy",
    question: "A closed system interacts with its environment by receiving inputs and producing outputs.",
    options: ["True", "False"],
    answer: "False",
    explanation: "An open system interacts with its environment. A closed system does NOT interact with its environment — all inputs and outputs are contained within the system."
  },
  {
    id: "csc204_004",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "What does feedback in a system refer to?",
    options: [
      "The final output of a system",
      "Information about the output used to make adjustments to inputs or processes",
      "The external environment of the system",
      "The boundary that separates the system from its environment"
    ],
    answer: "Information about the output used to make adjustments to inputs or processes",
    explanation: "Feedback is information about the output of a system that is used to make adjustments or improvements to the inputs or processes."
  },
  {
    id: "csc204_005",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "Which component of an information system refers to physical devices and equipment?",
    options: ["Software", "Data", "Hardware", "Networks"],
    answer: "Hardware",
    explanation: "Hardware refers to the physical devices and equipment that perform input, processing, storage, and output activities, such as computers, servers, and peripherals."
  },
  {
    id: "csc204_006",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "The System Development Life Cycle (SDLC) provides a systematic process for:",
    options: [
      "Writing source code only",
      "Planning, creating, testing, and deploying information systems",
      "Managing employee records",
      "Designing hardware components"
    ],
    answer: "Planning, creating, testing, and deploying information systems",
    explanation: "The SDLC provides a systematic process for planning, creating, testing, and deploying information systems, ensuring high-quality systems that meet customer expectations."
  },
  {
    id: "csc204_007",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "What is the PRIMARY purpose of the Planning phase in SDLC?",
    options: [
      "To write code",
      "To test the system",
      "To define the scope, objectives, and feasibility of the project",
      "To deploy the system to users"
    ],
    answer: "To define the scope, objectives, and feasibility of the project",
    explanation: "The Planning phase's purpose is to define the scope, objectives, and feasibility of the project, including activities like feasibility analysis and resource allocation."
  },
  {
    id: "csc204_008",
    chapter: 1,
    type: "mcq",
    difficulty: "hard",
    question: "Which SDLC model combines iterative development with risk assessment in each cycle?",
    options: ["Waterfall Model", "V-Model", "Spiral Model", "Agile Model"],
    answer: "Spiral Model",
    explanation: "The Spiral Model combines iterative development with risk assessment. Each iteration involves planning, risk analysis, engineering, and evaluation."
  },
  {
    id: "csc204_009",
    chapter: 1,
    type: "truefalse",
    difficulty: "easy",
    question: "The Waterfall Model is highly flexible and easily accommodates changes during development.",
    options: ["True", "False"],
    answer: "False",
    explanation: "The Waterfall Model is inflexible and difficult to accommodate changes once a phase is completed. It is linear and sequential."
  },
  {
    id: "csc204_010",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "A system analyst acts as a bridge between:",
    options: [
      "Hardware and software",
      "Business problems and technology solutions",
      "Developers and testers",
      "Users and administrators"
    ],
    answer: "Business problems and technology solutions",
    explanation: "System analysts act as a bridge between business problems and technology solutions, ensuring that business needs are met with appropriate technical solutions."
  },
  {
    id: "csc204_011",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "Which type of system analyst focuses on managing and analyzing data to support decision-making?",
    options: [
      "Business System Analyst",
      "Technical System Analyst",
      "Data System Analyst",
      "Infrastructure System Analyst"
    ],
    answer: "Data System Analyst",
    explanation: "Data System Analysts focus on managing and analyzing data to support decision-making, including designing data models and implementing data management solutions."
  },
  {
    id: "csc204_012",
    chapter: 1,
    type: "shortanswer",
    difficulty: "medium",
    question: "What deliverable is produced during the Planning phase of the SDLC?",
    answer: "Project charter, feasibility study report, and project plan",
    explanation: "The Planning phase produces the project charter, feasibility study report, and project plan as its key deliverables."
  },
  {
    id: "csc204_013",
    chapter: 1,
    type: "mcq",
    difficulty: "hard",
    question: "The DevOps model is best suited for projects that aim for:",
    options: [
      "Waterfall-based development",
      "Continuous integration and delivery",
      "Projects with fixed requirements",
      "Large-scale risk management"
    ],
    answer: "Continuous integration and delivery",
    explanation: "The DevOps Model integrates development and operations, and is suitable for projects aiming for continuous integration and delivery."
  },
  {
    id: "csc204_014",
    chapter: 1,
    type: "truefalse",
    difficulty: "medium",
    question: "The Agile model uses iterative cycles called sprints to develop system increments.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Agile methodology uses iterative cycles called sprints, typically lasting 2-4 weeks, to develop system increments while emphasizing flexibility and customer feedback."
  },
  {
    id: "csc204_015",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "What are the boundaries of a system?",
    options: [
      "The inputs that enter the system",
      "The outputs produced by the system",
      "The limits that define and differentiate the system from its environment",
      "The feedback mechanisms within the system"
    ],
    answer: "The limits that define and differentiate the system from its environment",
    explanation: "Boundaries define the limits of the system and differentiate it from its environment, such as organizational boundaries or the scope of a project."
  },
  {
    id: "csc204_016",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "Which SDLC phase produces the System Requirements Specification (SRS)?",
    options: ["Planning", "Analysis", "Design", "Implementation"],
    answer: "Analysis",
    explanation: "The Analysis phase produces the System Requirements Specification (SRS), use cases, and process diagrams as its deliverables."
  },
  {
    id: "csc204_017",
    chapter: 1,
    type: "shortanswer",
    difficulty: "easy",
    question: "Name three examples of hardware components in an information system.",
    answer: "Computers, servers, peripherals (also acceptable: keyboards, monitors, printers)",
    explanation: "Hardware includes physical devices such as computers, servers, and peripherals that perform input, processing, storage, and output activities."
  },
  {
    id: "csc204_018",
    chapter: 1,
    type: "mcq",
    difficulty: "hard",
    question: "Which weakness is shared by both the Waterfall Model and the V-Model?",
    options: [
      "Both lack structured phases",
      "Both are rigid and challenging to handle changes",
      "Both have poor documentation",
      "Both are unsuitable for any type of project"
    ],
    answer: "Both are rigid and challenging to handle changes",
    explanation: "The V-Model is similar to the Waterfall Model in that it can be rigid and challenging to handle changes, though it emphasizes verification and validation."
  },
  {
    id: "csc204_019",
    chapter: 1,
    type: "truefalse",
    difficulty: "easy",
    question: "Networks are components of information systems that connect hardware and allow data sharing.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Networks are communication systems that connect hardware components and allow data sharing, including LANs, WANs, and the internet."
  },
  {
    id: "csc204_020",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "A Functional System Analyst specializes in:",
    options: [
      "Providing technical expertise for system development",
      "Specific functions within an organization such as finance or HR",
      "Ensuring the IT infrastructure supports business operations",
      "Bridging the gap between business needs and IT solutions"
    ],
    answer: "Specific functions within an organization such as finance or HR",
    explanation: "Functional System Analysts specialize in specific functions within an organization, such as finance or HR, ensuring the system meets those functional requirements."
  },

  // ─── CHAPTER 2: Requirements Gathering ───────────────────────────────────
  {
    id: "csc204_021",
    chapter: 2,
    type: "mcq",
    difficulty: "easy",
    question: "What is the primary goal of requirements gathering?",
    options: [
      "To write code for the system",
      "To ensure the final system meets users' requirements and provides value",
      "To test the completed system",
      "To deploy the system to production"
    ],
    answer: "To ensure the final system meets users' requirements and provides value",
    explanation: "The primary goal of requirements gathering is to ensure that the final system meets the users' requirements and provides value to the organization."
  },
  {
    id: "csc204_022",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "Which requirement elicitation technique involves direct interaction between the system analyst and stakeholders?",
    options: ["Questionnaires", "Interviews", "Workshops", "Document Analysis"],
    answer: "Interviews",
    explanation: "Interviews involve direct interaction between the system analyst and stakeholders, either one-on-one or in a group setting, to gather information."
  },
  {
    id: "csc204_023",
    chapter: 2,
    type: "truefalse",
    difficulty: "easy",
    question: "Questionnaires can be distributed to a large number of stakeholders simultaneously.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Questionnaires can be distributed electronically or on paper to a large number of stakeholders simultaneously, making them efficient for large groups."
  },
  {
    id: "csc204_024",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "What is a key merit of using interviews for requirements gathering?",
    options: [
      "They are cost-effective for large groups",
      "They provide rich qualitative data through open-ended questions",
      "They standardize data collection",
      "They can be conducted anonymously"
    ],
    answer: "They provide rich qualitative data through open-ended questions",
    explanation: "A key merit of interviews is that they provide rich qualitative data through open-ended questions and allow building rapport with stakeholders."
  },
  {
    id: "csc204_025",
    chapter: 2,
    type: "mcq",
    difficulty: "hard",
    question: "Which is a demerit of using questionnaires for requirements elicitation?",
    options: [
      "They are time-consuming for small groups",
      "They cannot be distributed electronically",
      "They have limited depth of information compared to interviews",
      "They are prone to interviewer bias"
    ],
    answer: "They have limited depth of information compared to interviews",
    explanation: "Questionnaires have limited depth of information compared to interviews and lack the opportunity for clarification or follow-up questions."
  },
  {
    id: "csc204_026",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "What does requirements validation involve?",
    options: [
      "Writing test cases",
      "Verifying and validating requirements with stakeholders for accuracy",
      "Coding the system features",
      "Deploying the system to users"
    ],
    answer: "Verifying and validating requirements with stakeholders for accuracy",
    explanation: "Requirements validation involves verifying and validating requirements with stakeholders to ensure accuracy and alignment with business objectives."
  },
  {
    id: "csc204_027",
    chapter: 2,
    type: "truefalse",
    difficulty: "medium",
    question: "Workshops and brainstorming sessions can be characterized by dominant personalities influencing outcomes.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A demerit of workshops is that dominant personalities or groupthink may influence outcomes, which is a known challenge in group settings."
  },
  {
    id: "csc204_028",
    chapter: 2,
    type: "mcq",
    difficulty: "easy",
    question: "In requirements documentation, what does 'traceability' mean?",
    options: [
      "Writing requirements in simple language",
      "Establishing links between requirements and other SDLC artifacts",
      "Tracking the number of requirements",
      "Organizing requirements alphabetically"
    ],
    answer: "Establishing links between requirements and other SDLC artifacts",
    explanation: "Traceability means establishing links between requirements and other SDLC artifacts such as design documents and test cases to ensure alignment and manage changes."
  },
  {
    id: "csc204_029",
    chapter: 2,
    type: "shortanswer",
    difficulty: "medium",
    question: "List three steps in the requirements analysis process.",
    answer: "Requirements Elicitation, Requirements Documentation, Requirements Validation (also: Requirements Prioritization, Requirements Traceability)",
    explanation: "The requirements analysis process includes: Elicitation, Documentation, Validation, Prioritization, and Traceability."
  },
  {
    id: "csc204_030",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "Which of the following is a functional requirement in a CRM system example?",
    options: [
      "System must be accessible via mobile devices",
      "Track customer interactions across multiple channels",
      "Require high availability and data security",
      "Support integration with email platforms"
    ],
    answer: "Track customer interactions across multiple channels",
    explanation: "Functional requirements describe what the system should do, such as tracking customer interactions. The others are non-functional requirements."
  },
  {
    id: "csc204_031",
    chapter: 2,
    type: "mcq",
    difficulty: "hard",
    question: "What is the purpose of requirements prioritization?",
    options: [
      "To eliminate all requirements",
      "To prioritize requirements based on importance, feasibility, and impact",
      "To document requirements in a database",
      "To assign requirements to developers"
    ],
    answer: "To prioritize requirements based on importance, feasibility, and impact",
    explanation: "Requirements prioritization involves ranking requirements based on their importance, feasibility, and impact on project success."
  },
  {
    id: "csc204_032",
    chapter: 2,
    type: "truefalse",
    difficulty: "easy",
    question: "Requirements documentation helps serve as a foundation for system design and development.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Requirements documentation serves as a foundation for system design, development, and testing activities, guiding the implementation process."
  },
  {
    id: "csc204_033",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "Observation and shadowing during requirements gathering helps to:",
    options: [
      "Standardize data collection",
      "Identify pain points and inefficiencies in current systems",
      "Reduce the number of stakeholders involved",
      "Generate cost estimates for the project"
    ],
    answer: "Identify pain points and inefficiencies in current systems",
    explanation: "Observation and shadowing helps identify pain points and inefficiencies by observing stakeholders as they use the current system."
  },
  {
    id: "csc204_034",
    chapter: 2,
    type: "mcq",
    difficulty: "easy",
    question: "Which requirements elicitation technique is best for exploring complex issues and building consensus?",
    options: ["Questionnaires", "Document Analysis", "Workshops/Brainstorming Sessions", "Observation"],
    answer: "Workshops/Brainstorming Sessions",
    explanation: "Workshops/brainstorming sessions are effective for exploring complex issues, generating innovative solutions, and building consensus among stakeholders."
  },
  {
    id: "csc204_035",
    chapter: 2,
    type: "shortanswer",
    difficulty: "hard",
    question: "Why is risk management an important benefit of requirements analysis and documentation?",
    answer: "It helps identify and address potential risks and challenges early in the project lifecycle, minimizing rework and cost overruns.",
    explanation: "Early identification of risks during requirements analysis reduces the chance of costly problems later in the development process."
  },
  {
    id: "csc204_036",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "What type of requirement states that a system 'must support integration with existing email and social media platforms'?",
    options: ["Functional requirement", "Non-functional requirement", "Business requirement", "Technical requirement"],
    answer: "Non-functional requirement",
    explanation: "Non-functional requirements describe system qualities such as performance, security, and integration constraints. Integration with platforms is a non-functional requirement."
  },
  {
    id: "csc204_037",
    chapter: 2,
    type: "truefalse",
    difficulty: "medium",
    question: "Interviews are always the most cost-effective method for requirements gathering from large groups.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Interviews are time-consuming, especially for large groups. Questionnaires are more cost-effective for large and diverse groups."
  },
  {
    id: "csc204_038",
    chapter: 2,
    type: "mcq",
    difficulty: "hard",
    question: "Version control in requirements documentation refers to:",
    options: [
      "Managing software versions",
      "Tracking changes and facilitating collaboration among project stakeholders",
      "Numbering each requirement uniquely",
      "Archiving old requirements documents"
    ],
    answer: "Tracking changes and facilitating collaboration among project stakeholders",
    explanation: "Version control in requirements documentation involves maintaining version history to track changes and facilitate collaboration among project stakeholders."
  },
  {
    id: "csc204_039",
    chapter: 2,
    type: "mcq",
    difficulty: "easy",
    question: "Competitive analysis during requirements gathering helps to:",
    options: [
      "Replace all existing requirements",
      "Identify industry best practices and innovative features from competitors",
      "Eliminate stakeholder interviews",
      "Determine project cost"
    ],
    answer: "Identify industry best practices and innovative features from competitors",
    explanation: "Competitive analysis involves analyzing competitors' platforms to identify strengths and potential improvements, helping identify industry best practices."
  },
  {
    id: "csc204_040",
    chapter: 2,
    type: "truefalse",
    difficulty: "easy",
    question: "Requirements gathered must be aligned with the organization's business objectives.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A key importance of requirements analysis is alignment with stakeholder needs, ensuring the system meets both user requirements and business objectives."
  },

  // ─── CHAPTER 3: Modeling Techniques Part 1 ───────────────────────────────
  {
    id: "csc204_041",
    chapter: 3,
    type: "mcq",
    difficulty: "easy",
    question: "What does DFD stand for?",
    options: ["Data Flow Diagram", "Design Framework Document", "Database Function Diagram", "Dynamic Flow Design"],
    answer: "Data Flow Diagram",
    explanation: "DFD stands for Data Flow Diagram, a graphical representation technique used to depict the flow of data within a system."
  },
  {
    id: "csc204_042",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "Which symbol represents a process in a DFD?",
    options: ["Rectangle", "Arrow", "Circle", "Square"],
    answer: "Circle",
    explanation: "DFDs use circles (or rounded rectangles) to represent processes, rectangles for data stores, arrows for data flows, and squares for external entities."
  },
  {
    id: "csc204_043",
    chapter: 3,
    type: "truefalse",
    difficulty: "easy",
    question: "Data Flow Diagrams can be decomposed into multiple levels of detail.",
    options: ["True", "False"],
    answer: "True",
    explanation: "DFDs have a hierarchical structure and can be decomposed into multiple levels of detail, from a high-level overview to detailed diagrams."
  },
  {
    id: "csc204_044",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "In an online shopping DFD, the 'Payment Gateway' would be classified as:",
    options: ["A process", "A data store", "An external entity", "A data flow"],
    answer: "An external entity",
    explanation: "The Payment Gateway is an external entity in the DFD because it is outside the system boundary but interacts with the system by processing payment information."
  },
  {
    id: "csc204_045",
    chapter: 3,
    type: "mcq",
    difficulty: "hard",
    question: "What is a major demerit of Data Flow Diagrams?",
    options: [
      "They cannot show data flows",
      "They provide static representation and may not capture dynamic aspects",
      "They do not use standardized symbols",
      "They cannot be decomposed into levels"
    ],
    answer: "They provide static representation and may not capture dynamic aspects",
    explanation: "A demerit of DFDs is that they represent a snapshot of the system at a specific point in time and may not capture dynamic aspects such as real-time interactions."
  },
  {
    id: "csc204_046",
    chapter: 3,
    type: "mcq",
    difficulty: "easy",
    question: "What does ERD stand for?",
    options: ["Entity Reference Document", "Entity-Relationship Diagram", "Event-Response Design", "Extended Relational Database"],
    answer: "Entity-Relationship Diagram",
    explanation: "ERD stands for Entity-Relationship Diagram, a graphical representation used in database design to illustrate relationships between entities."
  },
  {
    id: "csc204_047",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "In an ERD, what do entities represent?",
    options: [
      "Relationships between tables",
      "Real-world objects or concepts within the system",
      "Database queries",
      "User interfaces"
    ],
    answer: "Real-world objects or concepts within the system",
    explanation: "In an ERD, entities represent real-world objects or concepts within the system, such as customers, products, or orders."
  },
  {
    id: "csc204_048",
    chapter: 3,
    type: "truefalse",
    difficulty: "medium",
    question: "Cardinality in an ERD specifies the maximum and minimum number of occurrences of one entity related to another.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Cardinality specifies the maximum and minimum number of occurrences of one entity that may be related to another entity in an ERD."
  },
  {
    id: "csc204_049",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "In a Library Management System ERD, which relationship exists between Book and Borrowing?",
    options: [
      "One-to-One",
      "Many-to-Many",
      "One-to-Many",
      "Many-to-One"
    ],
    answer: "One-to-Many",
    explanation: "There is a One-to-Many relationship between Book and Borrowing because one book can be borrowed by many members."
  },
  {
    id: "csc204_050",
    chapter: 3,
    type: "mcq",
    difficulty: "hard",
    question: "What is the purpose of a primary key in an ERD?",
    options: [
      "To link tables to external systems",
      "To uniquely identify each record within a table",
      "To define the type of relationship",
      "To specify the cardinality of a relationship"
    ],
    answer: "To uniquely identify each record within a table",
    explanation: "A primary key uniquely identifies each record within a table, serving as the unique identifier for entities in an ERD."
  },
  {
    id: "csc204_051",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "Which of the following is a merit of ERDs?",
    options: [
      "They support real-time data updates",
      "They facilitate communication using a common visual language for database design",
      "They automatically generate SQL queries",
      "They eliminate the need for normalization"
    ],
    answer: "They facilitate communication using a common visual language for database design",
    explanation: "A merit of ERDs is that they facilitate communication between stakeholders by providing a common visual language for discussing database design."
  },
  {
    id: "csc204_052",
    chapter: 3,
    type: "shortanswer",
    difficulty: "medium",
    question: "Name the four main components of a Data Flow Diagram.",
    answer: "Processes, Data Stores, Data Flows, and External Entities",
    explanation: "DFDs consist of four main components: processes (circles), data stores (rectangles), data flows (arrows), and external entities (squares)."
  },
  {
    id: "csc204_053",
    chapter: 3,
    type: "truefalse",
    difficulty: "easy",
    question: "In a DFD, data stores are represented by arrows.",
    options: ["True", "False"],
    answer: "False",
    explanation: "In a DFD, arrows represent data flows. Data stores are typically represented by rectangles or open-ended rectangles."
  },
  {
    id: "csc204_054",
    chapter: 3,
    type: "mcq",
    difficulty: "hard",
    question: "What does the hierarchical structure of DFDs allow?",
    options: [
      "Automatic code generation from diagrams",
      "Decomposition into multiple levels from overview to specific processes",
      "Real-time monitoring of data flows",
      "Automatic normalization of data"
    ],
    answer: "Decomposition into multiple levels from overview to specific processes",
    explanation: "The hierarchical structure of DFDs allows decomposition from a high-level overview (context diagram) down to more detailed diagrams focusing on specific processes."
  },
  {
    id: "csc204_055",
    chapter: 3,
    type: "mcq",
    difficulty: "easy",
    question: "Attributes in an ERD describe:",
    options: [
      "The relationships between entities",
      "The properties or characteristics of entities",
      "The boundaries of the system",
      "The flow of data between processes"
    ],
    answer: "The properties or characteristics of entities",
    explanation: "Attributes describe the properties or characteristics of entities, such as customer name, product price, or order date."
  },
  {
    id: "csc204_056",
    chapter: 3,
    type: "truefalse",
    difficulty: "medium",
    question: "DFDs help identify inefficiencies, redundancies, and bottlenecks in data flow.",
    options: ["True", "False"],
    answer: "True",
    explanation: "One merit of DFDs is their analytical capability to help identify inefficiencies, redundancies, and bottlenecks in data flow and processing."
  },
  {
    id: "csc204_057",
    chapter: 3,
    type: "shortanswer",
    difficulty: "hard",
    question: "What is the difference between a DFD and an ERD in terms of purpose?",
    answer: "A DFD shows how data flows through processes and stores in a system, while an ERD shows the structure of a database including entities, attributes, and their relationships.",
    explanation: "DFDs focus on data movement and processing, while ERDs focus on the logical structure and relationships within a database."
  },
  {
    id: "csc204_058",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "In the online shopping DFD example, 'Shopping Cart' would be classified as:",
    options: ["A process", "A data store", "An external entity", "A data flow"],
    answer: "A data store",
    explanation: "The Shopping Cart stores data about selected items, making it a data store in the DFD."
  },
  {
    id: "csc204_059",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "Which component of an ERD represents the connections between entities?",
    options: ["Attributes", "Keys", "Relationships", "Cardinality"],
    answer: "Relationships",
    explanation: "Relationships in an ERD illustrate the connections or associations between entities, such as one-to-one, one-to-many, or many-to-many."
  },
  {
    id: "csc204_060",
    chapter: 3,
    type: "truefalse",
    difficulty: "hard",
    question: "ERDs can automatically detect and fix data anomalies in a database.",
    options: ["True", "False"],
    answer: "False",
    explanation: "ERDs help identify potential design flaws and normalization opportunities, but they cannot automatically fix data anomalies. They are a visual design tool."
  },

  // ─── CHAPTER 4: Modeling Techniques Part 2 ───────────────────────────────
  {
    id: "csc204_061",
    chapter: 4,
    type: "mcq",
    difficulty: "easy",
    question: "What do Use Case Diagrams capture?",
    options: [
      "The database structure",
      "The functional requirements of a system from the user's perspective",
      "The flow of data between processes",
      "The physical architecture of a system"
    ],
    answer: "The functional requirements of a system from the user's perspective",
    explanation: "Use Case Diagrams capture the functional requirements of the system from the perspective of its users, showing interactions between actors and the system."
  },
  {
    id: "csc204_062",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "In a Use Case Diagram, what does an 'actor' represent?",
    options: [
      "A use case the system performs",
      "A user, external system, or entity that interacts with the system",
      "A database table",
      "A system process"
    ],
    answer: "A user, external system, or entity that interacts with the system",
    explanation: "Actors in a Use Case Diagram represent users, external systems, or other entities that interact with the system."
  },
  {
    id: "csc204_063",
    chapter: 4,
    type: "truefalse",
    difficulty: "easy",
    question: "In the ATM Use Case Diagram example, 'Customer' and 'Bank Administrator' are both actors.",
    options: ["True", "False"],
    answer: "True",
    explanation: "In the ATM system example, both the Customer and the Bank Administrator are identified as actors who interact with the system."
  },
  {
    id: "csc204_064",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "The system boundary in a Use Case Diagram:",
    options: [
      "Represents data flows",
      "Distinguishes the system from external entities",
      "Shows the relationship between use cases",
      "Defines user permissions"
    ],
    answer: "Distinguishes the system from external entities",
    explanation: "The System Boundary in a Use Case Diagram represents the boundary of the system under consideration, distinguishing it from external entities."
  },
  {
    id: "csc204_065",
    chapter: 4,
    type: "mcq",
    difficulty: "hard",
    question: "What is a key demerit of Use Case Diagrams?",
    options: [
      "They cannot show actors",
      "They may not capture detailed business rules or system behavior",
      "They cannot identify system scope",
      "They require programming knowledge to create"
    ],
    answer: "They may not capture detailed business rules or system behavior",
    explanation: "Use Case Diagrams provide a high-level overview and may not capture detailed business rules or system behavior due to their abstract nature."
  },
  {
    id: "csc204_066",
    chapter: 4,
    type: "mcq",
    difficulty: "easy",
    question: "What does an Activity Diagram model?",
    options: [
      "The relationships between database tables",
      "The flow of activities within a system",
      "The interaction between actors and use cases",
      "The structure of classes in a program"
    ],
    answer: "The flow of activities within a system",
    explanation: "Activity Diagrams model the flow of activities within a system, depicting the sequence of actions, decisions, and control flows."
  },
  {
    id: "csc204_067",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "In Activity Diagrams, 'forks and joins' represent:",
    options: [
      "Decision points in the workflow",
      "The start and end of the diagram",
      "Parallel or concurrent execution paths",
      "External entities interacting with the system"
    ],
    answer: "Parallel or concurrent execution paths",
    explanation: "Forks and joins in Activity Diagrams depict parallel or concurrent execution paths where multiple activities can occur simultaneously or converge back into a single path."
  },
  {
    id: "csc204_068",
    chapter: 4,
    type: "truefalse",
    difficulty: "medium",
    question: "Activity Diagrams are a good tool for validation and verification of system requirements.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Activity Diagrams support validation and verification of system requirements, ensuring that the system behaves as intended and meets user needs."
  },
  {
    id: "csc204_069",
    chapter: 4,
    type: "shortanswer",
    difficulty: "medium",
    question: "What are the Include and Extend relationships in Use Case Diagrams used for?",
    answer: "They indicate dependencies between use cases — Include means one use case always includes the functionality of another, while Extend means one use case conditionally extends another.",
    explanation: "Include and Extend relationships show how use cases depend on each other, with Include representing mandatory inclusion and Extend representing conditional addition."
  },
  {
    id: "csc204_070",
    chapter: 4,
    type: "mcq",
    difficulty: "hard",
    question: "In the online shopping Activity Diagram, which activity comes after 'Add items to the shopping cart'?",
    options: ["Login to the website", "Browse products", "Proceed to checkout", "Receive order confirmation"],
    answer: "Proceed to checkout",
    explanation: "In the online shopping process activity diagram, after adding items to the cart, the user proceeds to checkout."
  },
  {
    id: "csc204_071",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "Which feature of Activity Diagrams shows the starting point of the process?",
    options: ["Fork", "Decision", "Start Node", "Transition"],
    answer: "Start Node",
    explanation: "Start and End Nodes in Activity Diagrams define the starting and ending points, indicating the initiation and completion of the process."
  },
  {
    id: "csc204_072",
    chapter: 4,
    type: "truefalse",
    difficulty: "easy",
    question: "Use Case Diagrams help define the scope of a system by identifying its boundaries.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A merit of Use Case Diagrams is scope definition — they define the scope of the system by identifying the boundary between system components and external actors."
  },
  {
    id: "csc204_073",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "Transitions in Activity Diagrams show:",
    options: [
      "The actors interacting with the system",
      "The flow of control between activities",
      "Data stores within the system",
      "The entities in the database"
    ],
    answer: "The flow of control between activities",
    explanation: "Transitions in Activity Diagrams show the flow of control between activities, indicating the sequence in which activities are executed."
  },
  {
    id: "csc204_074",
    chapter: 4,
    type: "shortanswer",
    difficulty: "easy",
    question: "Name two actors in the ATM system Use Case Diagram example.",
    answer: "Customer and Bank Administrator",
    explanation: "The ATM system Use Case Diagram includes two main actors: the Customer and the Bank Administrator."
  },
  {
    id: "csc204_075",
    chapter: 4,
    type: "mcq",
    difficulty: "hard",
    question: "A major complexity issue with Activity Diagrams occurs when:",
    options: [
      "The diagram has only a few activities",
      "There are multiple decision points and parallel flows",
      "There are no external entities",
      "All activities are sequential"
    ],
    answer: "There are multiple decision points and parallel flows",
    explanation: "Activity Diagrams can become complex and difficult to interpret, especially for processes with multiple decision points and parallel flows."
  },
  {
    id: "csc204_076",
    chapter: 4,
    type: "truefalse",
    difficulty: "medium",
    question: "A Use Case Diagram shows detailed implementations of each use case.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Use Case Diagrams provide a high-level overview of system functionality and do not capture detailed business rules or system behavior — that's a demerit."
  },
  {
    id: "csc204_077",
    chapter: 4,
    type: "mcq",
    difficulty: "easy",
    question: "In Activity Diagrams, 'decisions (branches)' represent:",
    options: [
      "The start of the activity",
      "Points where control flow may diverge based on conditions",
      "Parallel execution paths",
      "The system's external entities"
    ],
    answer: "Points where control flow may diverge based on conditions",
    explanation: "Decisions (branches) in Activity Diagrams represent decision points where the flow of control may diverge based on certain conditions or criteria."
  },
  {
    id: "csc204_078",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "Which modeling technique is best suited for showing user-system interactions?",
    options: ["Data Flow Diagrams", "Entity-Relationship Diagrams", "Use Case Diagrams", "Activity Diagrams"],
    answer: "Use Case Diagrams",
    explanation: "Use Case Diagrams are specifically designed to show interactions between users (actors) and a system, illustrating the functional requirements from the user's perspective."
  },
  {
    id: "csc204_079",
    chapter: 4,
    type: "truefalse",
    difficulty: "easy",
    question: "Activity Diagrams are well-suited for identifying bottlenecks in a workflow.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Activity Diagrams help identify dependencies, bottlenecks, and inefficiencies within the workflow, making them useful for process improvement."
  },
  {
    id: "csc204_080",
    chapter: 4,
    type: "shortanswer",
    difficulty: "hard",
    question: "How do Use Case Diagrams aid in requirements analysis?",
    answer: "They help identify user needs, goals, and tasks, guiding the development of user-centric system features and clearly defining the system scope.",
    explanation: "Use Case Diagrams aid requirements analysis by identifying user needs and tasks, and defining system scope through actor-system interactions."
  },

  // ─── CHAPTER 5: Introduction to Database Design ───────────────────────────
  {
    id: "csc204_081",
    chapter: 5,
    type: "mcq",
    difficulty: "easy",
    question: "What is normalization in database design?",
    options: [
      "The process of adding more tables to a database",
      "Organizing data to reduce redundancy and dependency",
      "Converting data to a binary format",
      "Encrypting database records"
    ],
    answer: "Organizing data to reduce redundancy and dependency",
    explanation: "Normalization is the process of organizing data in a relational database to reduce redundancy and dependency, ensuring each piece of data is stored in only one place."
  },
  {
    id: "csc204_082",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "Which normal form ensures that each column contains atomic values and each row is unique?",
    options: ["Second Normal Form (2NF)", "First Normal Form (1NF)", "Third Normal Form (3NF)", "Boyce-Codd Normal Form (BCNF)"],
    answer: "First Normal Form (1NF)",
    explanation: "First Normal Form (1NF) ensures that each column in a table contains atomic (single) values and each row is unique."
  },
  {
    id: "csc204_083",
    chapter: 5,
    type: "truefalse",
    difficulty: "medium",
    question: "Second Normal Form (2NF) eliminates partial dependencies by ensuring all non-key attributes depend on the entire primary key.",
    options: ["True", "False"],
    answer: "True",
    explanation: "2NF eliminates partial dependencies — all non-key attributes must depend on the entire primary key, not just part of it."
  },
  {
    id: "csc204_084",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "Third Normal Form (3NF) removes:",
    options: [
      "Partial dependencies",
      "Atomic values violations",
      "Transitive dependencies",
      "Redundant primary keys"
    ],
    answer: "Transitive dependencies",
    explanation: "3NF removes transitive dependencies by ensuring all non-key attributes depend only on the primary key and not on other non-key attributes."
  },
  {
    id: "csc204_085",
    chapter: 5,
    type: "mcq",
    difficulty: "easy",
    question: "What does SQL stand for?",
    options: ["System Query Language", "Structured Query Language", "Simple Question Logic", "Standard Queue Language"],
    answer: "Structured Query Language",
    explanation: "SQL stands for Structured Query Language, a powerful language used to communicate with and manipulate databases."
  },
  {
    id: "csc204_086",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "Which SQL command is used to retrieve data from a database?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: "SELECT",
    explanation: "The SELECT command is a Data Manipulation Language (DML) command used to retrieve/query data from a database."
  },
  {
    id: "csc204_087",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "Which SQL category includes the CREATE, ALTER, and DROP commands?",
    options: [
      "Data Manipulation Language (DML)",
      "Data Control Language (DCL)",
      "Data Definition Language (DDL)",
      "Transaction Control Language (TCL)"
    ],
    answer: "Data Definition Language (DDL)",
    explanation: "DDL (Data Definition Language) includes commands like CREATE, ALTER, and DROP that are used to define and modify database structure."
  },
  {
    id: "csc204_088",
    chapter: 5,
    type: "truefalse",
    difficulty: "easy",
    question: "The GRANT and REVOKE commands belong to the Data Control Language (DCL).",
    options: ["True", "False"],
    answer: "True",
    explanation: "DCL (Data Control Language) includes GRANT and REVOKE commands, which are used to control access to data in the database."
  },
  {
    id: "csc204_089",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "What does the ROLLBACK command do in SQL?",
    options: [
      "Permanently saves transaction changes",
      "Undoes changes made in the current transaction",
      "Deletes all records from a table",
      "Creates a new transaction checkpoint"
    ],
    answer: "Undoes changes made in the current transaction",
    explanation: "ROLLBACK is a TCL command that undoes changes made during a transaction, reverting the database to its state before the transaction began."
  },
  {
    id: "csc204_090",
    chapter: 5,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is Boyce-Codd Normal Form (BCNF)?",
    answer: "BCNF further refines 3NF by eliminating all non-trivial functional dependencies, ensuring every determinant is a candidate key.",
    explanation: "BCNF is a stricter version of 3NF that eliminates all non-trivial functional dependencies to further reduce redundancy."
  },
  {
    id: "csc204_091",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "Which SQL command adds a new column to an existing table?",
    options: ["CREATE TABLE", "INSERT INTO", "ALTER TABLE", "UPDATE TABLE"],
    answer: "ALTER TABLE",
    explanation: "ALTER TABLE is a DDL command used to modify existing tables, such as adding new columns (e.g., ALTER TABLE Employees ADD Email VARCHAR(100))."
  },
  {
    id: "csc204_092",
    chapter: 5,
    type: "truefalse",
    difficulty: "medium",
    question: "Normalization is only applicable to small databases with few tables.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Normalization is applied in various types of databases including relational databases, data warehouses, e-commerce systems, healthcare systems, and financial systems — regardless of size."
  },
  {
    id: "csc204_093",
    chapter: 5,
    type: "mcq",
    difficulty: "easy",
    question: "In the library database normalization example, what does 1NF require?",
    options: [
      "Removing all foreign keys",
      "Ensuring each cell has a single atomic value",
      "Adding a primary key to every table",
      "Combining all tables into one"
    ],
    answer: "Ensuring each cell has a single atomic value",
    explanation: "1NF requires each cell to have a single (atomic) value. In the library example, this means breaking down borrower information into separate columns."
  },
  {
    id: "csc204_094",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "After splitting a student-course table into 1NF, what would be the primary key of the Courses table?",
    options: ["Student ID", "Student Name", "Course ID", "Instructor Name"],
    answer: "Course ID",
    explanation: "After normalization to 1NF and creating a separate Courses table, Course ID serves as the primary key that uniquely identifies each course."
  },
  {
    id: "csc204_095",
    chapter: 5,
    type: "shortanswer",
    difficulty: "easy",
    question: "Name the four categories of SQL commands.",
    answer: "DDL (Data Definition Language), DML (Data Manipulation Language), DCL (Data Control Language), TCL (Transaction Control Language)",
    explanation: "SQL is organized into four categories: DDL for structure, DML for data manipulation, DCL for access control, and TCL for transaction management."
  },
  {
    id: "csc204_096",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "The COMMIT command in SQL is used to:",
    options: [
      "Undo all changes in a transaction",
      "Make transaction changes permanent",
      "Begin a new transaction",
      "Delete transaction logs"
    ],
    answer: "Make transaction changes permanent",
    explanation: "COMMIT is a TCL command that permanently saves the changes made in a transaction to the database."
  },
  {
    id: "csc204_097",
    chapter: 5,
    type: "truefalse",
    difficulty: "easy",
    question: "The DELETE command removes records from a table while DROP removes the entire table.",
    options: ["True", "False"],
    answer: "True",
    explanation: "DELETE (DML) removes specific records from a table, while DROP (DDL) deletes the entire table and all its data."
  },
  {
    id: "csc204_098",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "What type of normalization issue would be solved if 'Instructor' depends on 'Course ID' rather than 'Course Name' in a table?",
    options: ["1NF violation", "Partial dependency (2NF issue)", "Transitive dependency (3NF issue)", "BCNF violation"],
    answer: "Transitive dependency (3NF issue)",
    explanation: "If a non-key attribute depends on another non-key attribute (rather than the primary key), this is a transitive dependency, which is a 3NF violation."
  },
  {
    id: "csc204_099",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "Which SQL command is used to give a user permission to perform operations?",
    options: ["ALLOW", "GRANT", "PERMIT", "AUTHORIZE"],
    answer: "GRANT",
    explanation: "GRANT is a DCL command used to give users permissions to perform specific operations on database objects."
  },
  {
    id: "csc204_100",
    chapter: 5,
    type: "truefalse",
    difficulty: "hard",
    question: "Fourth Normal Form (4NF) addresses more complex types of data redundancy than 3NF.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Higher normal forms like 4NF and 5NF address increasingly complex types of data redundancy and dependency beyond what 3NF covers."
  },

  // ─── CHAPTER 6: System Design Principles ─────────────────────────────────
  {
    id: "csc204_101",
    chapter: 6,
    type: "mcq",
    difficulty: "easy",
    question: "Which interface design principle states that users should be able to understand how to interact with an element based on its appearance?",
    options: ["Simplicity", "Consistency", "Affordance", "Feedback"],
    answer: "Affordance",
    explanation: "Affordance is the design principle where elements should suggest their function — users should understand how to interact based on the element's appearance."
  },
  {
    id: "csc204_102",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "Which interface design principle does the Google Search homepage best exemplify?",
    options: ["Consistency", "Simplicity", "Feedback", "Accessibility"],
    answer: "Simplicity",
    explanation: "The Google Search homepage exemplifies Simplicity — it has a clean interface with only a logo, search bar, and a few buttons, avoiding unnecessary elements."
  },
  {
    id: "csc204_103",
    chapter: 6,
    type: "truefalse",
    difficulty: "easy",
    question: "Microsoft Office Suite is an example of the Consistency principle in interface design.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Microsoft Office Suite exemplifies Consistency because all applications (Word, Excel, PowerPoint) have a consistent ribbon interface, allowing knowledge transfer."
  },
  {
    id: "csc204_104",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "Which usability principle states that users should be able to return to a system after a period of not using it without having to relearn?",
    options: ["Learnability", "Efficiency", "Memorability", "Satisfaction"],
    answer: "Memorability",
    explanation: "Memorability means the system should be easy to remember so users can return after a period of non-use without relearning the interface."
  },
  {
    id: "csc204_105",
    chapter: 6,
    type: "mcq",
    difficulty: "hard",
    question: "Which accessibility principle is implemented by adding alt text to images?",
    options: ["Visibility", "Affordance", "Accessibility (Screen Reader Support)", "Feedback"],
    answer: "Accessibility (Screen Reader Support)",
    explanation: "Adding alt text to images supports screen readers, which is an implementation of the Accessibility principle ensuring visually impaired users can understand content."
  },
  {
    id: "csc204_106",
    chapter: 6,
    type: "mcq",
    difficulty: "easy",
    question: "Which usability principle focuses on how quickly new users can learn to accomplish basic tasks?",
    options: ["Efficiency", "Memorability", "Learnability", "Satisfaction"],
    answer: "Learnability",
    explanation: "Learnability means the system should be easy for new users to learn — users should be able to accomplish basic tasks quickly when they first encounter the design."
  },
  {
    id: "csc204_107",
    chapter: 6,
    type: "truefalse",
    difficulty: "medium",
    question: "The 'Error Prevention and Handling' principle suggests that interfaces should prevent errors and provide helpful recovery messages.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Error Prevention and Handling involves designing interfaces to prevent errors and, when they occur, providing helpful error messages to guide users on how to correct them."
  },
  {
    id: "csc204_108",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "In the Visibility principle of interface design, the goal is to:",
    options: [
      "Make the system look attractive",
      "Make important information and options visible and easily findable",
      "Hide advanced features from beginners",
      "Ensure all text is in a large font"
    ],
    answer: "Make important information and options visible and easily findable",
    explanation: "The Visibility principle requires that important information and options are visible to users and critical features are not hidden."
  },
  {
    id: "csc204_109",
    chapter: 6,
    type: "shortanswer",
    difficulty: "medium",
    question: "Name the seven key principles of interface design.",
    answer: "Simplicity, Consistency, Feedback, Error Prevention and Handling, Visibility, Affordance, Accessibility",
    explanation: "The seven key interface design principles are: Simplicity, Consistency, Feedback, Error Prevention and Handling, Visibility, Affordance, and Accessibility."
  },
  {
    id: "csc204_110",
    chapter: 6,
    type: "mcq",
    difficulty: "hard",
    question: "Keyboard shortcuts in software like Adobe Photoshop primarily demonstrate which usability principle?",
    options: ["Learnability", "Efficiency", "Memorability", "Satisfaction"],
    answer: "Efficiency",
    explanation: "Keyboard shortcuts demonstrate the Efficiency principle — once users learn the system, shortcuts allow them to perform tasks quickly and efficiently."
  },
  {
    id: "csc204_111",
    chapter: 6,
    type: "truefalse",
    difficulty: "easy",
    question: "In interface design, feedback provides users with information about what the system is doing in response to their actions.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The Feedback principle means providing immediate and clear feedback to users about the results of their actions, such as success messages or loading indicators."
  },
  {
    id: "csc204_112",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "ARIA (Accessible Rich Internet Applications) attributes are used to support which interface design principle?",
    options: ["Simplicity", "Consistency", "Accessibility", "Visibility"],
    answer: "Accessibility",
    explanation: "ARIA attributes are used to support screen readers and improve accessibility for users with disabilities, implementing the Accessibility principle."
  },
  {
    id: "csc204_113",
    chapter: 6,
    type: "shortanswer",
    difficulty: "easy",
    question: "Give an example of the 'Satisfaction' usability principle.",
    answer: "Video games with engaging graphics, intuitive controls, and satisfying feedback (sound effects and animations) that make the experience enjoyable.",
    explanation: "Satisfaction refers to systems being pleasant to use, with visually appealing designs and rewarding interactions — gaming interfaces are a prime example."
  },
  {
    id: "csc204_114",
    chapter: 6,
    type: "mcq",
    difficulty: "hard",
    question: "In the e-commerce checkout page example, applying the 'Error Prevention and Handling' principle involves:",
    options: [
      "Using the same button styles as the rest of the site",
      "Auto-filling known information and providing clear error messages",
      "Showing a progress bar",
      "Using clearly defined buttons with distinct appearances"
    ],
    answer: "Auto-filling known information and providing clear error messages",
    explanation: "Error Prevention and Handling in the checkout example means auto-filling known information to prevent errors and providing clear messages if inputs are incorrect."
  },
  {
    id: "csc204_115",
    chapter: 6,
    type: "truefalse",
    difficulty: "medium",
    question: "Learnability and Efficiency are the same usability principle.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Learnability focuses on how easy it is for NEW users to learn the system, while Efficiency focuses on how quickly EXPERIENCED users can perform tasks — they are distinct principles."
  },
  {
    id: "csc204_116",
    chapter: 6,
    type: "mcq",
    difficulty: "easy",
    question: "Real-time validation checking email format or password strength in a form demonstrates which usability principle?",
    options: ["Learnability", "Memorability", "Error Handling", "Satisfaction"],
    answer: "Error Handling",
    explanation: "Real-time validation for email format or password strength demonstrates Error Handling — preventing and guiding users to correct errors before submission."
  },
  {
    id: "csc204_117",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "An online banking application providing a quick tutorial for new users demonstrates which usability principle?",
    options: ["Efficiency", "Learnability", "Satisfaction", "Memorability"],
    answer: "Learnability",
    explanation: "An onboarding tutorial that helps new users learn key features demonstrates Learnability, making it easy for beginners to understand the application."
  },
  {
    id: "csc204_118",
    chapter: 6,
    type: "truefalse",
    difficulty: "hard",
    question: "The Affordance principle means that ALL users will always understand how to use a design element regardless of prior experience.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Affordance means the design suggests its use, but this is not absolute — cultural and experiential differences may affect how users perceive affordances."
  },
  {
    id: "csc204_119",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "Navigation menus placed at the top of a webpage demonstrate which interface design principle?",
    options: ["Simplicity", "Visibility", "Consistency", "Feedback"],
    answer: "Visibility",
    explanation: "Navigation menus at the top of a page demonstrate Visibility — making important options visible and easily accessible to users without them having to search."
  },
  {
    id: "csc204_120",
    chapter: 6,
    type: "shortanswer",
    difficulty: "hard",
    question: "How does Consistency in interface design benefit users?",
    answer: "Consistency ensures similar operations behave the same way across the system, reducing confusion and allowing users to transfer knowledge between different parts of the application without relearning.",
    explanation: "Consistent design reduces cognitive load by enabling users to apply what they know from one part of the system to other parts."
  },

  // ─── CHAPTER 7: System Implementation ────────────────────────────────────
  {
    id: "csc204_121",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "The Waterfall methodology follows which type of approach?",
    options: ["Iterative and incremental", "Linear and sequential", "Risk-based and adaptive", "Collaborative and flexible"],
    answer: "Linear and sequential",
    explanation: "The Waterfall methodology is a linear and sequential approach where each phase must be completed before the next one begins."
  },
  {
    id: "csc204_122",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "In Agile methodology, short iterative cycles of development are called:",
    options: ["Phases", "Sprints", "Modules", "Iterations"],
    answer: "Sprints",
    explanation: "Agile projects are organized into short cycles called sprints, typically lasting 2-4 weeks, where teams develop increments of the system."
  },
  {
    id: "csc204_123",
    chapter: 7,
    type: "truefalse",
    difficulty: "easy",
    question: "A disadvantage of Waterfall methodology is that testing happens late in the process, after implementation.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A disadvantage of Waterfall is late discovery of issues since testing happens after implementation, which can be costly to fix."
  },
  {
    id: "csc204_124",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "Which Agile principle is described as 'Working software over comprehensive documentation'?",
    options: [
      "Individuals and interactions over processes and tools",
      "Working software over comprehensive documentation",
      "Customer collaboration over contract negotiation",
      "Responding to change over following a plan"
    ],
    answer: "Working software over comprehensive documentation",
    explanation: "This is one of the four key Agile principles — it emphasizes that working software is more valuable than extensive documentation."
  },
  {
    id: "csc204_125",
    chapter: 7,
    type: "mcq",
    difficulty: "hard",
    question: "Which is an advantage of the Agile methodology over Waterfall?",
    options: [
      "Clear structure and well-defined stages",
      "Easy to manage due to rigidity",
      "Flexibility to accommodate changes at any stage",
      "Well-suited for unchanging requirements"
    ],
    answer: "Flexibility to accommodate changes at any stage",
    explanation: "Agile's key advantage over Waterfall is its flexibility — it can accommodate changes at any stage through continuous iteration and feedback."
  },
  {
    id: "csc204_126",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "In the Agile process, what happens during a Sprint Retrospective?",
    options: [
      "Requirements are gathered from stakeholders",
      "The team discusses what went well and what can be improved",
      "Code is deployed to production",
      "User acceptance testing is conducted"
    ],
    answer: "The team discusses what went well and what can be improved",
    explanation: "In a Sprint Retrospective, the team reflects on what went well and what can be improved to enhance the next sprint."
  },
  {
    id: "csc204_127",
    chapter: 7,
    type: "truefalse",
    difficulty: "medium",
    question: "Scope creep is a potential disadvantage of the Agile methodology.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Scope creep due to constant changes is a disadvantage of Agile, as the flexible nature can sometimes lead to uncontrolled expansion of project scope."
  },
  {
    id: "csc204_128",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "Which coding technique involves breaking code into modular components each responsible for a specific task?",
    options: ["Code Refactoring", "Modularization", "Version Control", "Optimization"],
    answer: "Modularization",
    explanation: "Modularization is the technique of breaking code into modular components or functions, each responsible for a specific task, improving organization."
  },
  {
    id: "csc204_129",
    chapter: 7,
    type: "mcq",
    difficulty: "hard",
    question: "Test-Driven Development (TDD) involves:",
    options: [
      "Testing after all code is written",
      "Writing tests before writing the actual code",
      "Using automated tools to generate tests",
      "Outsourcing testing to a QA team"
    ],
    answer: "Writing tests before writing the actual code",
    explanation: "TDD is a coding technique where tests are written before the actual code, ensuring that code meets requirements and behaves as expected from the start."
  },
  {
    id: "csc204_130",
    chapter: 7,
    type: "truefalse",
    difficulty: "easy",
    question: "Agile methodology requires high user involvement through continuous feedback and collaboration.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Agile requires active user involvement and frequent communication, with continuous feedback and collaboration throughout development."
  },
  {
    id: "csc204_131",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "Which coding technique is most relevant to protecting against SQL injection and XSS attacks?",
    options: ["Modularization", "Optimization", "Security Measures", "Code Refactoring"],
    answer: "Security Measures",
    explanation: "Security Measures involve implementing best practices to protect against vulnerabilities like SQL injection, XSS, and CSRF through sanitizing inputs and secure encryption."
  },
  {
    id: "csc204_132",
    chapter: 7,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is Code Refactoring?",
    answer: "Restructuring and optimizing existing code without changing its external behavior to improve readability, maintainability, and performance.",
    explanation: "Code refactoring involves improving internal code structure without altering its functionality, making it cleaner and more maintainable."
  },
  {
    id: "csc204_133",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "What is the Waterfall model best suited for?",
    options: [
      "Dynamic projects with frequently changing requirements",
      "Projects with well-defined, clear requirements and low uncertainty",
      "Large high-risk projects needing risk management",
      "Projects requiring continuous user involvement"
    ],
    answer: "Projects with well-defined, clear requirements and low uncertainty",
    explanation: "The Waterfall model is well-suited for projects with well-defined requirements and low uncertainty, where changes are unlikely."
  },
  {
    id: "csc204_134",
    chapter: 7,
    type: "mcq",
    difficulty: "hard",
    question: "Version control using Git primarily supports which coding technique?",
    options: ["Modularization", "Code Reusability", "Version Control", "Naming Conventions"],
    answer: "Version Control",
    explanation: "Git is the most common example of a version control system (VCS), used to track code changes, collaborate with developers, and manage project history."
  },
  {
    id: "csc204_135",
    chapter: 7,
    type: "truefalse",
    difficulty: "medium",
    question: "In Waterfall methodology, user involvement is high throughout all phases of development.",
    options: ["True", "False"],
    answer: "False",
    explanation: "In Waterfall, user involvement is LOW — mainly during requirements and final testing, unlike Agile which has continuous user involvement."
  },
  {
    id: "csc204_136",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "Using binary search instead of linear search for large datasets is an example of which coding technique?",
    options: ["Modularization", "Code Reusability", "Commenting", "Optimization"],
    answer: "Optimization",
    explanation: "Using algorithms with lower time complexity (like binary search) to minimize processing time is an example of code optimization."
  },
  {
    id: "csc204_137",
    chapter: 7,
    type: "shortanswer",
    difficulty: "easy",
    question: "List three phases of the Waterfall methodology in order.",
    answer: "Requirement Analysis, System Design, Implementation (followed by Integration and Testing, Deployment, Maintenance)",
    explanation: "The Waterfall phases in order are: Requirement Analysis, System Design, Implementation, Integration and Testing, Deployment, and Maintenance."
  },
  {
    id: "csc204_138",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "What is coding in the context of software development?",
    options: [
      "Designing the database structure",
      "Writing instructions in a programming language to create software",
      "Testing and debugging a system",
      "Documenting system requirements"
    ],
    answer: "Writing instructions in a programming language to create software",
    explanation: "Coding refers to the process of writing instructions in a programming language to create software applications, translating logical steps into computer-executable instructions."
  },
  {
    id: "csc204_139",
    chapter: 7,
    type: "truefalse",
    difficulty: "hard",
    question: "Agile methodology is better suited than Waterfall for projects in fixed-budget environments.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Agile can be challenging in fixed-budget projects because its flexibility and continuous changes can make cost estimation difficult. Waterfall's structured approach is often better for fixed budgets."
  },
  {
    id: "csc204_140",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "Conducting peer reviews of code before merging to the main branch is an example of:",
    options: ["TDD", "Version Control", "Code Reviews", "Modularization"],
    answer: "Code Reviews",
    explanation: "Code Reviews involve conducting peer reviews to identify issues, provide feedback, and ensure adherence to coding standards before merging code."
  },

  // ─── CHAPTER 8: Testing and Quality Assurance ─────────────────────────────
  {
    id: "csc204_141",
    chapter: 8,
    type: "mcq",
    difficulty: "easy",
    question: "What is testing in software development?",
    options: [
      "Writing code for the application",
      "Evaluating a system to find whether it satisfies specified requirements",
      "Deploying the system to production",
      "Gathering requirements from stakeholders"
    ],
    answer: "Evaluating a system to find whether it satisfies specified requirements",
    explanation: "Testing is the process of evaluating a system or its components with the intent to find whether it satisfies the specified requirements."
  },
  {
    id: "csc204_142",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "Which type of testing tests individual units or components independently?",
    options: ["Integration Testing", "System Testing", "Unit Testing", "Acceptance Testing"],
    answer: "Unit Testing",
    explanation: "Unit Testing involves testing individual units or components of the software independently to verify each works correctly in isolation."
  },
  {
    id: "csc204_143",
    chapter: 8,
    type: "truefalse",
    difficulty: "easy",
    question: "Integration testing checks how individual components work together.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Integration Testing checks how well the components work together when combined, identifying interface issues and data flow problems between modules."
  },
  {
    id: "csc204_144",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "What is the purpose of Regression Testing?",
    options: [
      "Testing the system for the first time",
      "Re-testing software after changes to ensure existing functionalities are not affected",
      "Testing the system's security",
      "Evaluating the system's performance under load"
    ],
    answer: "Re-testing software after changes to ensure existing functionalities are not affected",
    explanation: "Regression Testing re-tests software after changes or updates to ensure that existing functionalities have not been broken by the new changes."
  },
  {
    id: "csc204_145",
    chapter: 8,
    type: "mcq",
    difficulty: "hard",
    question: "In the Big Bang integration testing approach:",
    options: [
      "Testing starts from top-level modules",
      "All components are integrated simultaneously and the system is tested as a whole",
      "Modules are integrated incrementally",
      "Testing starts from lower-level modules"
    ],
    answer: "All components are integrated simultaneously and the system is tested as a whole",
    explanation: "In Big Bang Integration, all components are integrated simultaneously and the entire system is tested at once, making it harder to isolate defects."
  },
  {
    id: "csc204_146",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "Quality Assurance (QA) focuses on:",
    options: [
      "Only finding bugs in the software",
      "Preventing defects and identifying gaps in development processes",
      "Only performance testing",
      "Replacing the need for testing"
    ],
    answer: "Preventing defects and identifying gaps in development processes",
    explanation: "QA is a set of activities designed to prevent defects and identify gaps in the process, ensuring that development and maintenance processes are adequate."
  },
  {
    id: "csc204_147",
    chapter: 8,
    type: "truefalse",
    difficulty: "medium",
    question: "Early issue identification through testing helps reduce the cost of fixing defects.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Testing and QA help catch defects early in the development lifecycle, reducing the cost and effort required to fix them — defects are much cheaper to fix early."
  },
  {
    id: "csc204_148",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "In Bottom-Up integration testing, what are used to simulate higher-level modules?",
    options: ["Stubs", "Drivers", "Mock objects", "Test cases"],
    answer: "Drivers",
    explanation: "In Bottom-Up Integration, testing starts from lower-level modules, with higher-level modules simulated using drivers."
  },
  {
    id: "csc204_149",
    chapter: 8,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is User Acceptance Testing (UAT)?",
    answer: "Testing conducted by end users to verify that the system meets their requirements and is acceptable for use in production.",
    explanation: "UAT is performed by actual users to ensure the system meets their needs and business requirements before final deployment."
  },
  {
    id: "csc204_150",
    chapter: 8,
    type: "mcq",
    difficulty: "hard",
    question: "Which benefit of integration testing specifically helps verify that different modules work together seamlessly?",
    options: [
      "Detects Interface Issues",
      "Ensures Interoperability",
      "Early Detection of Defects",
      "Performance Optimization"
    ],
    answer: "Ensures Interoperability",
    explanation: "Integration testing ensures interoperability by verifying that different components work together seamlessly, ensuring the system's overall functionality."
  },
  {
    id: "csc204_151",
    chapter: 8,
    type: "mcq",
    difficulty: "easy",
    question: "Performance Testing evaluates:",
    options: [
      "Individual code units",
      "Security vulnerabilities",
      "Responsiveness and stability under different conditions",
      "User acceptance of the system"
    ],
    answer: "Responsiveness and stability under different conditions",
    explanation: "Performance Testing evaluates the performance characteristics of a system, including responsiveness and stability under different load conditions."
  },
  {
    id: "csc204_152",
    chapter: 8,
    type: "truefalse",
    difficulty: "easy",
    question: "Security Testing assesses a system's resistance to unauthorized access or attacks.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Security Testing involves assessing the system's resistance to unauthorized access or attacks, identifying vulnerabilities before deployment."
  },
  {
    id: "csc204_153",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "Which QA activity involves evaluating deliverables against predefined quality criteria?",
    options: ["Process Definition", "Quality Control", "Continuous Improvement", "Risk Management"],
    answer: "Quality Control",
    explanation: "Quality Control involves evaluating deliverables against predefined quality criteria to ensure they meet established standards."
  },
  {
    id: "csc204_154",
    chapter: 8,
    type: "shortanswer",
    difficulty: "hard",
    question: "Describe the Top-Down integration testing approach.",
    answer: "Testing starts from the top-level modules, with lower-level modules simulated using stubs or mock objects until all modules are integrated.",
    explanation: "Top-Down integration tests high-level components first, using stubs to simulate lower-level components that haven't been integrated yet."
  },
  {
    id: "csc204_155",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "Which challenge in testing relates to having limited time, budget, and skilled personnel?",
    options: ["Complexity", "Resource Constraints", "Changing Requirements", "Communication"],
    answer: "Resource Constraints",
    explanation: "Resource Constraints is a testing challenge — limited time, budget, and skilled personnel can impact the effectiveness of testing and QA efforts."
  },
  {
    id: "csc204_156",
    chapter: 8,
    type: "truefalse",
    difficulty: "medium",
    question: "QA and Testing are the same thing.",
    options: ["True", "False"],
    answer: "False",
    explanation: "QA focuses on preventing defects through process improvement, while Testing focuses on finding defects in the product. They are complementary but distinct activities."
  },
  {
    id: "csc204_157",
    chapter: 8,
    type: "mcq",
    difficulty: "easy",
    question: "In the e-commerce integration testing example, which test verifies that a registered user can add items to the shopping cart?",
    options: ["Unit Testing", "Integration Testing", "Performance Testing", "Security Testing"],
    answer: "Integration Testing",
    explanation: "Testing whether a registered user can add items to the shopping cart and have them correctly displayed in the checkout is an integration test verifying module interaction."
  },
  {
    id: "csc204_158",
    chapter: 8,
    type: "mcq",
    difficulty: "hard",
    question: "High-quality software enhancing brand reputation is an importance of:",
    options: ["Code Reviews", "Testing and QA", "Modularization", "Version Control"],
    answer: "Testing and QA",
    explanation: "Brand Reputation is one of the importances of testing and QA — high-quality software enhances the reputation of the organization and builds customer trust."
  },
  {
    id: "csc204_159",
    chapter: 8,
    type: "truefalse",
    difficulty: "hard",
    question: "In Incremental Integration testing, modules are integrated and tested one at a time until the entire system is integrated.",
    options: ["True", "False"],
    answer: "True",
    explanation: "In Incremental Integration, modules are integrated and tested incrementally, building up the system step by step until all components are integrated."
  },
  {
    id: "csc204_160",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "Which type of testing would confirm that a mobile app's button clicks correctly trigger the expected backend processes?",
    options: ["Unit Testing", "Integration Testing", "Regression Testing", "Acceptance Testing"],
    answer: "Integration Testing",
    explanation: "Testing whether user interactions on a mobile app trigger expected backend processes checks the integration between the UI layer and the backend services."
  },

  // ─── CHAPTER 9: System Deployment ────────────────────────────────────────
  {
    id: "csc204_161",
    chapter: 9,
    type: "mcq",
    difficulty: "easy",
    question: "What is system deployment?",
    options: [
      "The process of designing a new software system",
      "Delivering a software application to its operational environment for end users",
      "Testing a software application for bugs",
      "Gathering requirements from stakeholders"
    ],
    answer: "Delivering a software application to its operational environment for end users",
    explanation: "System deployment is the process of delivering a software application or system to its operational environment so that it can be used by end users."
  },
  {
    id: "csc204_162",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Which deployment strategy involves running two identical production environments and switching traffic after verification?",
    options: ["Canary Deployment", "Rolling Deployment", "Blue-Green Deployment", "Shadow Deployment"],
    answer: "Blue-Green Deployment",
    explanation: "Blue-Green Deployment maintains two identical environments (blue and green). The new version is deployed to one while the other serves users, then traffic is switched."
  },
  {
    id: "csc204_163",
    chapter: 9,
    type: "truefalse",
    difficulty: "easy",
    question: "Canary deployment releases the new version to a small subset of users before a full rollout.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Canary Deployment releases the new version to a small percentage of users first, allowing developers to monitor performance before rolling out to all users."
  },
  {
    id: "csc204_164",
    chapter: 9,
    type: "mcq",
    difficulty: "hard",
    question: "In Shadow Deployment, the new version:",
    options: [
      "Replaces the old version immediately",
      "Is deployed alongside the old version but only receives a copy of real user traffic",
      "Is deployed to all users at once",
      "Is tested in a staging environment only"
    ],
    answer: "Is deployed alongside the old version but only receives a copy of real user traffic",
    explanation: "In Shadow Deployment, the new version processes a copy of real user traffic without affecting actual users, allowing thorough testing under real-world conditions."
  },
  {
    id: "csc204_165",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Feature Toggles (Feature Flags) allow:",
    options: [
      "All users to immediately access new features",
      "New features to be hidden and enabled selectively for testing",
      "The system to be deployed without testing",
      "Automatic rollback of failed deployments"
    ],
    answer: "New features to be hidden and enabled selectively for testing",
    explanation: "Feature Toggles involve deploying new features in the codebase but keeping them hidden by default, enabling them for specific users or groups for testing."
  },
  {
    id: "csc204_166",
    chapter: 9,
    type: "truefalse",
    difficulty: "medium",
    question: "Rolling Deployment updates all servers simultaneously, causing downtime.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Rolling Deployment gradually updates servers one at a time, reducing downtime since not all servers are taken offline simultaneously."
  },
  {
    id: "csc204_167",
    chapter: 9,
    type: "mcq",
    difficulty: "easy",
    question: "What is Smoke Testing in system deployment?",
    options: [
      "A comprehensive test of all features",
      "A preliminary test to check if basic functionalities work",
      "A security vulnerability test",
      "A performance test under load"
    ],
    answer: "A preliminary test to check if basic functionalities work",
    explanation: "Smoke Testing is a preliminary test conducted before full deployment to check if the basic functionalities of the system work correctly."
  },
  {
    id: "csc204_168",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Which documentation type provides step-by-step guides for getting started quickly?",
    options: ["User Manuals", "Quick Start Guides", "FAQs and Knowledge Bases", "Video Tutorials"],
    answer: "Quick Start Guides",
    explanation: "Quick Start Guides are concise documents that help users get started quickly with basic setup instructions, key features, and initial configuration steps."
  },
  {
    id: "csc204_169",
    chapter: 9,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is A/B Testing Deployment?",
    answer: "Running two different versions (A and B) of the application simultaneously to different user groups to compare performance and user acceptance.",
    explanation: "A/B Testing involves comparing two versions of a system deployed to different user groups to determine which performs better or is more accepted."
  },
  {
    id: "csc204_170",
    chapter: 9,
    type: "mcq",
    difficulty: "hard",
    question: "The Recreate Deployment strategy is best for:",
    options: [
      "Applications requiring zero downtime",
      "Small or non-critical applications where brief downtime is acceptable",
      "Applications with millions of users",
      "Microservices architectures"
    ],
    answer: "Small or non-critical applications where brief downtime is acceptable",
    explanation: "The Recreate strategy shuts down the old version before deploying the new one, causing downtime. It's suitable for small applications or non-critical systems."
  },
  {
    id: "csc204_171",
    chapter: 9,
    type: "truefalse",
    difficulty: "easy",
    question: "User training is a critical component of system deployment and adoption.",
    options: ["True", "False"],
    answer: "True",
    explanation: "User training is a crucial component of software deployment — it ensures users can effectively use the new system, minimizing frustration and errors."
  },
  {
    id: "csc204_172",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Jenkins is an example of which type of deployment tool?",
    options: ["Manual Deployment Tool", "Automated Deployment Tool", "Canary Deployment Tool", "Feature Toggle Tool"],
    answer: "Automated Deployment Tool",
    explanation: "Jenkins is an automated deployment tool that uses scripts to automate the deployment process, reducing errors and speeding up releases."
  },
  {
    id: "csc204_173",
    chapter: 9,
    type: "mcq",
    difficulty: "easy",
    question: "Which type of user training involves online courses users can take at their own pace?",
    options: ["Instructor-Led Training (ILT)", "E-Learning", "Webinars", "One-on-One Training"],
    answer: "E-Learning",
    explanation: "E-Learning refers to online courses that users can take at their own pace, offering flexibility and accessibility from anywhere."
  },
  {
    id: "csc204_174",
    chapter: 9,
    type: "shortanswer",
    difficulty: "hard",
    question: "Why is Blue-Green Deployment particularly useful for financial or banking applications?",
    answer: "It ensures zero downtime during updates and provides quick rollback capabilities — if issues are detected in the new version, traffic can immediately revert to the old stable version.",
    explanation: "Blue-Green deployment eliminates downtime and allows instant rollback, which is critical for financial systems where availability and reliability are essential."
  },
  {
    id: "csc204_175",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Data Migration during deployment refers to:",
    options: [
      "Backing up the database",
      "Transferring data from the old system to the new system",
      "Encrypting all system data",
      "Deleting old database records"
    ],
    answer: "Transferring data from the old system to the new system",
    explanation: "Data Migration is the process of transferring data from the old system to the new system during deployment and configuration."
  },
  {
    id: "csc204_176",
    chapter: 9,
    type: "truefalse",
    difficulty: "medium",
    question: "Video Tutorials are an example of user documentation.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Video Tutorials are a type of documentation — visual and audio guides that demonstrate how to use software through step-by-step demonstrations."
  },
  {
    id: "csc204_177",
    chapter: 9,
    type: "mcq",
    difficulty: "hard",
    question: "The use of New Relic during post-deployment is an example of:",
    options: [
      "User Training",
      "System Monitoring and Support",
      "Data Migration",
      "Feature Toggle"
    ],
    answer: "System Monitoring and Support",
    explanation: "New Relic is a monitoring tool used to track system performance and error rates post-deployment, which is part of Monitoring and Support activities."
  },
  {
    id: "csc204_178",
    chapter: 9,
    type: "mcq",
    difficulty: "easy",
    question: "What is the purpose of a Rollback Mechanism in software updates?",
    options: [
      "To delete old software versions",
      "To revert to a previous version if an update causes issues",
      "To test new features before deployment",
      "To encrypt software updates"
    ],
    answer: "To revert to a previous version if an update causes issues",
    explanation: "A Rollback Mechanism allows reverting to a previous version if an update causes significant issues, providing a safety net for deployments."
  },
  {
    id: "csc204_179",
    chapter: 9,
    type: "truefalse",
    difficulty: "hard",
    question: "FAQs and Knowledge Bases provide comprehensive guides covering ALL aspects of using software.",
    options: ["True", "False"],
    answer: "False",
    explanation: "FAQs and Knowledge Bases provide collections of frequently asked questions and answers. User Manuals provide comprehensive guides covering all aspects."
  },
  {
    id: "csc204_180",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Online Help Systems within software that offer tooltips and context-sensitive assistance represent which documentation type?",
    options: ["User Manuals", "Quick Start Guides", "Online Help Systems", "Video Tutorials"],
    answer: "Online Help Systems",
    explanation: "Online Help Systems are integrated help systems within the software that provide context-sensitive assistance through tooltips, help buttons, and searchable topics."
  },

  // ─── CHAPTER 10: System Maintenance ──────────────────────────────────────
  {
    id: "csc204_181",
    chapter: 10,
    type: "mcq",
    difficulty: "easy",
    question: "What does Corrective Maintenance involve?",
    options: [
      "Adding new features based on user feedback",
      "Fixing errors and bugs identified after deployment",
      "Updating software for compatibility with new environments",
      "Preventing potential issues proactively"
    ],
    answer: "Fixing errors and bugs identified after deployment",
    explanation: "Corrective Maintenance involves fixing errors and bugs that are identified after the software is in use."
  },
  {
    id: "csc204_182",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Regularly updating software libraries to avoid security vulnerabilities is an example of:",
    options: ["Corrective Maintenance", "Perfective Maintenance", "Preventive Maintenance", "Adaptive Maintenance"],
    answer: "Preventive Maintenance",
    explanation: "Preventive Maintenance involves making proactive updates to prevent potential issues — updating libraries to avoid security vulnerabilities is a preventive measure."
  },
  {
    id: "csc204_183",
    chapter: 10,
    type: "truefalse",
    difficulty: "easy",
    question: "Adaptive Maintenance modifies software to keep it compatible with changing environments.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Adaptive Maintenance involves modifying software to keep it compatible with changing environments and requirements, such as updating for a new OS version."
  },
  {
    id: "csc204_184",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Adding new features based on user feedback is an example of:",
    options: ["Corrective Maintenance", "Preventive Maintenance", "Adaptive Maintenance", "Perfective Maintenance"],
    answer: "Perfective Maintenance",
    explanation: "Perfective Maintenance involves enhancing and improving the software based on user feedback and new requirements, such as adding new features."
  },
  {
    id: "csc204_185",
    chapter: 10,
    type: "mcq",
    difficulty: "hard",
    question: "Using Jira or GitHub Issues to log and track bugs is an example of which maintenance process?",
    options: ["Diagnosis and Analysis", "Issue Tracking and Management", "Release Management", "Testing and Validation"],
    answer: "Issue Tracking and Management",
    explanation: "Issue Tracking and Management involves using tools like Jira or GitHub Issues to log, track, and manage issues reported by users or identified during monitoring."
  },
  {
    id: "csc204_186",
    chapter: 10,
    type: "truefalse",
    difficulty: "medium",
    question: "Patch updates fix specific bugs without introducing new features.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Patch Updates are designed to fix specific bugs or vulnerabilities without introducing new features, maintaining system stability."
  },
  {
    id: "csc204_187",
    chapter: 10,
    type: "mcq",
    difficulty: "easy",
    question: "What is a Distributed Version Control System (DVCS)?",
    options: [
      "A system where all developers share one central repository",
      "A system where each developer has a local copy of the entire repository history",
      "A system that automatically deploys code changes",
      "A system for tracking user feedback"
    ],
    answer: "A system where each developer has a local copy of the entire repository history",
    explanation: "In a DVCS, each team member has a local copy of the entire repository history, allowing for more flexibility and offline work. Git is an example."
  },
  {
    id: "csc204_188",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "In version control, a 'Branch' is:",
    options: [
      "A saved checkpoint in the repository",
      "A request to merge changes from one branch to another",
      "A parallel version of the codebase for independent development",
      "A snapshot of changes at a specific point in time"
    ],
    answer: "A parallel version of the codebase for independent development",
    explanation: "A Branch is a parallel version of the codebase, allowing development of features, fixes, or experiments independently from the main codebase."
  },
  {
    id: "csc204_189",
    chapter: 10,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is a Pull Request (PR) in version control?",
    answer: "A request to merge changes from one branch into another, often accompanied by a code review process before the merge is accepted.",
    explanation: "A Pull Request allows developers to review proposed changes before merging them into the main codebase, ensuring quality control."
  },
  {
    id: "csc204_190",
    chapter: 10,
    type: "truefalse",
    difficulty: "easy",
    question: "Git is an example of a Centralized Version Control System (CVCS).",
    options: ["True", "False"],
    answer: "False",
    explanation: "Git is a Distributed Version Control System (DVCS). SVN (Subversion) is an example of a Centralized Version Control System."
  },
  {
    id: "csc204_191",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Which version control best practice involves committing changes frequently with meaningful messages?",
    options: ["Branching Strategy", "Code Reviews", "Frequent Commits", "Continuous Integration"],
    answer: "Frequent Commits",
    explanation: "Frequent Commits is a best practice — committing changes frequently with meaningful messages keeps the revision history detailed and manageable."
  },
  {
    id: "csc204_192",
    chapter: 10,
    type: "mcq",
    difficulty: "hard",
    question: "Continuous Integration (CI) in version control means:",
    options: [
      "Deploying code directly to production",
      "Automatically testing and building the codebase with each commit",
      "Merging all branches at once",
      "Creating a new branch for each feature"
    ],
    answer: "Automatically testing and building the codebase with each commit",
    explanation: "CI uses tools like Jenkins or GitHub Actions to automatically test and build the codebase with each commit, ensuring changes don't break the application."
  },
  {
    id: "csc204_193",
    chapter: 10,
    type: "shortanswer",
    difficulty: "easy",
    question: "What are the four types of system maintenance?",
    answer: "Corrective, Preventive, Adaptive, and Perfective Maintenance",
    explanation: "The four types of system maintenance are Corrective (fixing bugs), Preventive (proactive updates), Adaptive (environment changes), and Perfective (enhancements)."
  },
  {
    id: "csc204_194",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Using Datadog to track system performance metrics post-deployment is an example of which maintenance process?",
    options: ["Issue Tracking", "Diagnosis and Analysis", "Monitoring and Feedback", "Release Management"],
    answer: "Monitoring and Feedback",
    explanation: "Monitoring and Feedback involves continuously monitoring the system for performance and user feedback — Datadog is a monitoring tool used for this purpose."
  },
  {
    id: "csc204_195",
    chapter: 10,
    type: "truefalse",
    difficulty: "medium",
    question: "Major software updates introduce significant new features, redesigns, and improvements.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Major Updates introduce significant new features, redesigns, and improvements, such as a new OS user interface or enhanced security features."
  },
  {
    id: "csc204_196",
    chapter: 10,
    type: "mcq",
    difficulty: "hard",
    question: "Tagging commits with version numbers like 'v1.0.0' in Git is an example of which best practice?",
    options: ["Frequent Commits", "Branching Strategy", "Tagging and Versioning", "Code Reviews"],
    answer: "Tagging and Versioning",
    explanation: "Tagging and Versioning involves using tags to mark specific points in history as important releases or milestones, making it easy to track versions."
  },
  {
    id: "csc204_197",
    chapter: 10,
    type: "mcq",
    difficulty: "easy",
    question: "What is the purpose of Conflict Resolution in version control?",
    options: [
      "To delete conflicting branches",
      "To address conflicts when different changes to the same code are made in parallel",
      "To prevent multiple developers from working simultaneously",
      "To merge all branches automatically"
    ],
    answer: "To address conflicts when different changes to the same code are made in parallel",
    explanation: "Conflict Resolution addresses conflicts that arise when different changes to the same part of the codebase are made in parallel branches."
  },
  {
    id: "csc204_198",
    chapter: 10,
    type: "truefalse",
    difficulty: "hard",
    question: "Proactive Monitoring in maintenance means waiting for users to report issues before investigating.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Proactive Monitoring means continuously observing system performance to detect potential issues BEFORE they impact users — not waiting for reports."
  },
  {
    id: "csc204_199",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Which type of software update adds small feature enhancements and performance improvements?",
    options: ["Patch Updates", "Minor Updates", "Major Updates", "Security Updates"],
    answer: "Minor Updates",
    explanation: "Minor Updates include bug fixes, small feature enhancements, and performance improvements, such as improving battery efficiency in a mobile app."
  },
  {
    id: "csc204_200",
    chapter: 10,
    type: "shortanswer",
    difficulty: "hard",
    question: "Why is user feedback integration important in system maintenance?",
    answer: "Actively collecting and analyzing user feedback helps prioritize maintenance tasks and improvements that have the most significant impact on user satisfaction and productivity.",
    explanation: "User feedback reveals real-world issues and priorities that automated monitoring may miss, ensuring maintenance efforts focus on what matters most to users."
  }
];
