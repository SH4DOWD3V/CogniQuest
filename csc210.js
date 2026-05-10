var CSC210_QUESTIONS = [
  // ─── CHAPTER 1: Foundations of HCI ───────────────────────────────────────
  {
    id: "csc210_001",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "What does HCI stand for?",
    options: ["Human Computer Integration", "Human Computer Interaction", "Human Communication Interface", "Hardware Computer Interface"],
    answer: "Human Computer Interaction",
    explanation: "HCI stands for Human-Computer Interaction, the field of study concerned with the design, evaluation, and implementation of interactive computing systems for human use."
  },
  {
    id: "csc210_002",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "What are the three main components of HCI?",
    options: [
      "Hardware, Software, and Networks",
      "The Human, the Computer, and the Interaction between them",
      "Input, Processing, and Output",
      "Design, Evaluation, and Implementation"
    ],
    answer: "The Human, the Computer, and the Interaction between them",
    explanation: "HCI is built on three main components: the human, the computer, and the interaction between them."
  },
  {
    id: "csc210_003",
    chapter: 1,
    type: "truefalse",
    difficulty: "easy",
    question: "Usability refers to how easy and effective a system is to use.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Usability is a central concept in HCI that refers to how easy and effective a system is to use, including learnability, efficiency, and user satisfaction."
  },
  {
    id: "csc210_004",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "Which HCI concept states that short-term memory has limited capacity and systems should use recognition-based designs?",
    options: ["Perception", "Cognitive Load", "Memory", "Attention"],
    answer: "Memory",
    explanation: "Memory plays a critical role in HCI — since short-term memory has limited capacity, systems should minimize recall requirements by using recognition-based designs like menus."
  },
  {
    id: "csc210_005",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "Norman's model highlights two challenges called the gulf of execution and the gulf of evaluation. What is the Gulf of Execution?",
    options: [
      "When users cannot understand system feedback",
      "When users struggle to perform actions due to unclear interface",
      "When the system is too slow to respond",
      "When the system crashes during use"
    ],
    answer: "When users struggle to perform actions due to unclear interface",
    explanation: "The Gulf of Execution occurs when users struggle to perform actions because they cannot figure out how to operate the system."
  },
  {
    id: "csc210_006",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "Which interaction style requires users to type specific commands and is powerful but difficult for beginners?",
    options: ["Menu-driven interfaces", "Graphical User Interfaces (GUIs)", "Command-line interfaces", "Touch-based interaction"],
    answer: "Command-line interfaces",
    explanation: "Command-line interfaces require users to type specific commands and are powerful but difficult for beginners due to the need to remember commands."
  },
  {
    id: "csc210_007",
    chapter: 1,
    type: "truefalse",
    difficulty: "medium",
    question: "User-Centered Design (UCD) is an iterative process that involves users throughout the development process.",
    options: ["True", "False"],
    answer: "True",
    explanation: "UCD is iterative, involving users in identifying needs, analyzing tasks, designing solutions, testing, and refining until usability goals are met."
  },
  {
    id: "csc210_008",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "What is cognitive load in HCI?",
    options: [
      "The weight of the computer hardware",
      "The amount of mental effort required to use a system",
      "The number of users using a system simultaneously",
      "The processing power of the computer"
    ],
    answer: "The amount of mental effort required to use a system",
    explanation: "Cognitive load refers to the amount of mental effort required to use a system. It should be kept low to avoid confusion and frustration."
  },
  {
    id: "csc210_009",
    chapter: 1,
    type: "mcq",
    difficulty: "hard",
    question: "Which HCI evaluation method involves experts reviewing a system based on established usability principles?",
    options: ["Usability Testing", "Heuristic Evaluation", "Surveys", "Observation"],
    answer: "Heuristic Evaluation",
    explanation: "Heuristic Evaluation involves experts reviewing a system based on established usability principles (heuristics) to identify usability problems."
  },
  {
    id: "csc210_010",
    chapter: 1,
    type: "truefalse",
    difficulty: "easy",
    question: "Accessibility in HCI focuses on designing systems that can be used by people with different abilities.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Accessibility is a critical aspect of HCI, focusing on designing systems usable by people with different abilities, ensuring inclusivity."
  },
  {
    id: "csc210_011",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "What does the design principle 'Feedback' mean in HCI?",
    options: [
      "Collecting user reviews after deployment",
      "Providing users with information about what the system is doing in response to their actions",
      "Testing the system before release",
      "Training users on how to use the system"
    ],
    answer: "Providing users with information about what the system is doing in response to their actions",
    explanation: "Feedback provides users with information about what the system is doing in response to their actions, such as showing a loading indicator."
  },
  {
    id: "csc210_012",
    chapter: 1,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is Fitts' Law and what does it imply for interface design?",
    answer: "Fitts' Law states that the time to move to a target depends on its size and distance. It implies that larger and closer buttons are easier and faster to use.",
    explanation: "Fitts' Law predicts movement time based on target size and distance, guiding designers to make interactive elements larger and position them closer to users."
  },
  {
    id: "csc210_013",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "The Constraints design principle in HCI is used to:",
    options: [
      "Add more features to the system",
      "Limit user actions to prevent errors",
      "Speed up system performance",
      "Increase the number of options available"
    ],
    answer: "Limit user actions to prevent errors",
    explanation: "Constraints limit user actions to prevent errors, helping users make correct decisions by restricting invalid interactions."
  },
  {
    id: "csc210_014",
    chapter: 1,
    type: "truefalse",
    difficulty: "hard",
    question: "The earliest interactive systems were menu-driven systems that reduced memory demands on users.",
    options: ["True", "False"],
    answer: "False",
    explanation: "The earliest interactive systems were command-line systems, not menu-driven. Menu-driven systems were the second generation, which eased memory demands."
  },
  {
    id: "csc210_015",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "Interactive software is defined as software that:",
    options: [
      "Operates without user intervention",
      "Requires user interaction and accepts user input as it runs",
      "Only runs in batch processing mode",
      "Is only used on touchscreen devices"
    ],
    answer: "Requires user interaction and accepts user input as it runs",
    explanation: "Interactive software requires user interaction to operate and accepts user input as it runs, unlike non-interactive batch-processing applications."
  },
  {
    id: "csc210_016",
    chapter: 1,
    type: "mcq",
    difficulty: "easy",
    question: "The Xerox Star, introduced in 1980, introduced which generation of interactive computing?",
    options: ["Command-line systems", "Menu-based systems", "WIMP/GUI interfaces", "Voice-based systems"],
    answer: "WIMP/GUI interfaces",
    explanation: "Xerox introduced the third generation of interactive computing in 1980 with the Xerox Star, which combined mouse, icons, desktop metaphor, windows, and bit-mapped displays (WIMP)."
  },
  {
    id: "csc210_017",
    chapter: 1,
    type: "shortanswer",
    difficulty: "easy",
    question: "What does WIMP stand for in the context of interface design?",
    answer: "Windows, Icons, Menus, and Pointer",
    explanation: "WIMP stands for Windows, Icons, Menus, and Pointer — the approach that defined graphical user interfaces popularized by Microsoft Windows."
  },
  {
    id: "csc210_018",
    chapter: 1,
    type: "mcq",
    difficulty: "hard",
    question: "In direct manipulation systems, interaction is characterized by:",
    options: [
      "User specifies an action, then selects an object",
      "User selects an object, then specifies an action",
      "User types commands with arguments",
      "User selects from predefined menus only"
    ],
    answer: "User selects an object, then specifies an action",
    explanation: "In direct manipulation systems, an object is selected first, then the user specifies the action to perform on it, unlike command-based systems."
  },
  {
    id: "csc210_019",
    chapter: 1,
    type: "truefalse",
    difficulty: "medium",
    question: "Non-interactive programs like compilers require user input while running.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Non-interactive programs like compilers and batch-processing applications operate without user intervention — they are pre-programmed to run independently."
  },
  {
    id: "csc210_020",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "What is the ultimate goal of HCI design?",
    options: [
      "To create the most feature-rich systems possible",
      "To design systems that align with human capabilities and limitations",
      "To maximize the use of computer processing power",
      "To ensure systems are as complex as possible"
    ],
    answer: "To design systems that align with human capabilities and limitations",
    explanation: "The ultimate goal of HCI is to design systems that align with human capabilities and limitations, rather than forcing users to adapt to technology."
  },

  // ─── CHAPTER 2: Human Factors and Ergonomics ──────────────────────────────
  {
    id: "csc210_021",
    chapter: 2,
    type: "mcq",
    difficulty: "easy",
    question: "What is ergonomics in the context of HCI?",
    options: [
      "The study of computer algorithms",
      "The scientific discipline concerned with understanding interactions to optimize human well-being and system performance",
      "The design of computer hardware",
      "The process of writing software code"
    ],
    answer: "The scientific discipline concerned with understanding interactions to optimize human well-being and system performance",
    explanation: "Ergonomics (human factors) is a scientific discipline concerned with optimizing human well-being and overall system performance through proper design."
  },
  {
    id: "csc210_022",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "Which area of ergonomics focuses on the human body's anatomy, biomechanical, and physiological characteristics?",
    options: ["Performance Ergonomics", "Cognitive Ergonomics", "Physical Ergonomics", "Behavioral Ergonomics"],
    answer: "Physical Ergonomics",
    explanation: "Physical Ergonomics studies the human anatomy — biomechanical, physiological, and anthropometric characteristics — and how product/software design affects our bodies."
  },
  {
    id: "csc210_023",
    chapter: 2,
    type: "truefalse",
    difficulty: "easy",
    question: "Efficiency metrics in performance ergonomics evaluate whether interactive systems are 'doing things right'.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Efficiency metrics evaluate if interactive systems are 'doing things right' by measuring resources (time, costs) used in relation to accuracy and task completion."
  },
  {
    id: "csc210_024",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "Which ergonomics metric measures whether users can actually complete their tasks and achieve their goals?",
    options: ["Efficiency", "Effectiveness", "Task Time", "Product-Time Ratio"],
    answer: "Effectiveness",
    explanation: "Effectiveness relates to whether users can actually complete their tasks and achieve their goals — it measures the ratio of obtained results to intended results."
  },
  {
    id: "csc210_025",
    chapter: 2,
    type: "mcq",
    difficulty: "hard",
    question: "Cognitive ergonomics focuses on creating systems that match users':",
    options: [
      "Physical strength and body dimensions",
      "Perceptual and psychological capabilities",
      "Financial capabilities",
      "Social preferences"
    ],
    answer: "Perceptual and psychological capabilities",
    explanation: "Cognitive ergonomics focuses on creating systems that match users' perceptual and psychological capabilities, enabling understanding of system state and reasoning."
  },
  {
    id: "csc210_026",
    chapter: 2,
    type: "truefalse",
    difficulty: "medium",
    question: "Repetitive strain injuries from repetition and vibration are concerns of physical ergonomics.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Physical ergonomics addresses repetitive strain injuries from repetition, vibration, force, and posture, which are common types of issues with design implications."
  },
  {
    id: "csc210_027",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "What are the two main objectives of ergonomics?",
    options: [
      "Increase productivity and reduce costs",
      "Optimize human well-being and optimize system performance",
      "Design hardware and software systems",
      "Train users and test systems"
    ],
    answer: "Optimize human well-being and optimize system performance",
    explanation: "Ergonomics has two main objectives: optimize human mental and physical well-being, and optimize the system's performance through improved usability and functionality."
  },
  {
    id: "csc210_028",
    chapter: 2,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is the difference between efficiency and effectiveness metrics in performance ergonomics?",
    answer: "Efficiency measures internal performance — resources (time, energy) used to accomplish goals. Effectiveness measures external performance — whether users successfully achieve their goals completely and accurately.",
    explanation: "Efficiency is about 'doing things right' (resource use), while effectiveness is about 'doing the right things' (achieving goals successfully)."
  },
  {
    id: "csc210_029",
    chapter: 2,
    type: "mcq",
    difficulty: "easy",
    question: "Which type of ergonomics examines human mental processes like memory, cognition, and perception?",
    options: ["Physical Ergonomics", "Performance Ergonomics", "Cognitive Ergonomics", "Social Ergonomics"],
    answer: "Cognitive Ergonomics",
    explanation: "Cognitive Ergonomics studies human mental processes including memory, cognition, reasoning, emotion, and perception, and how products affect our brain and thought processes."
  },
  {
    id: "csc210_030",
    chapter: 2,
    type: "truefalse",
    difficulty: "hard",
    question: "Task error intensity is an efficiency metric in performance ergonomics.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Task error intensity is an effectiveness metric, not an efficiency metric. Efficiency metrics include task time, time efficiency, and cost effectiveness."
  },

  // ─── CHAPTER 3: Cognitive Theories in HCI ─────────────────────────────────
  {
    id: "csc210_031",
    chapter: 3,
    type: "mcq",
    difficulty: "easy",
    question: "What does the Model Human Processor (MHP) view humans as?",
    options: [
      "Social beings who interact with others",
      "Information-processing systems similar to how computers operate",
      "Biological organisms",
      "Random decision makers"
    ],
    answer: "Information-processing systems similar to how computers operate",
    explanation: "The Model Human Processor views humans as information-processing systems, providing a framework for understanding how people perceive, interpret, and respond to information."
  },
  {
    id: "csc210_032",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "What are the three subsystems of the Model Human Processor?",
    options: [
      "Input, Processing, Output",
      "Perceptual System, Cognitive System, Motor System",
      "Vision, Hearing, Touch",
      "Memory, Attention, Learning"
    ],
    answer: "Perceptual System, Cognitive System, Motor System",
    explanation: "MHP divides human interaction into three subsystems: the Perceptual System (receives input), the Cognitive System (processes information), and the Motor System (executes actions)."
  },
  {
    id: "csc210_033",
    chapter: 3,
    type: "truefalse",
    difficulty: "medium",
    question: "The GOMS model stands for Goals, Operators, Methods, and Selection rules.",
    options: ["True", "False"],
    answer: "True",
    explanation: "GOMS stands for Goals, Operators, Methods, and Selection rules — a cognitive modeling technique for analyzing how users perform tasks with computer systems."
  },
  {
    id: "csc210_034",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "In the GOMS model, 'Operators' refer to:",
    options: [
      "The ultimate goals the user wants to achieve",
      "The basic actions or steps the user must perform",
      "The rules determining which method to use",
      "The procedures for accomplishing a goal"
    ],
    answer: "The basic actions or steps the user must perform",
    explanation: "Operators in GOMS are the basic actions or steps the user must perform to reach the goal, such as pressing a key, clicking a mouse, or selecting a menu option."
  },
  {
    id: "csc210_035",
    chapter: 3,
    type: "mcq",
    difficulty: "hard",
    question: "A key limitation of the GOMS model is that it:",
    options: [
      "Cannot predict task completion times",
      "Does not provide quantitative measures",
      "Does not account for novice users, learning curves, or emotional factors",
      "Cannot compare different interface designs"
    ],
    answer: "Does not account for novice users, learning curves, or emotional factors",
    explanation: "A limitation of GOMS is that it does not account for novice users, learning curves, or emotional and social aspects of interaction — it assumes users already know the methods."
  },
  {
    id: "csc210_036",
    chapter: 3,
    type: "truefalse",
    difficulty: "easy",
    question: "ACT-R divides knowledge into declarative knowledge and procedural knowledge.",
    options: ["True", "False"],
    answer: "True",
    explanation: "ACT-R divides knowledge into declarative knowledge (facts like 'Ctrl+C copies text') and procedural knowledge (rules guiding actions like 'to copy, press Ctrl+C')."
  },
  {
    id: "csc210_037",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "ACT-R emphasizes that learning occurs through:",
    options: [
      "Watching tutorials",
      "Practice and reinforcement, making procedures more automatic",
      "Reading manuals",
      "Observing expert users"
    ],
    answer: "Practice and reinforcement, making procedures more automatic",
    explanation: "ACT-R emphasizes that learning occurs through practice and reinforcement — when users repeat actions, procedural rules become stronger and more automatic."
  },
  {
    id: "csc210_038",
    chapter: 3,
    type: "mcq",
    difficulty: "hard",
    question: "The speed-accuracy trade-off in cognitive theory means:",
    options: [
      "Faster computers produce more accurate results",
      "Users balance how fast they move with how accurately they can hit a target",
      "Accurate systems are always slow",
      "Speed and accuracy always improve together"
    ],
    answer: "Users balance how fast they move with how accurately they can hit a target",
    explanation: "The speed-accuracy trade-off means users must balance moving quickly with hitting targets accurately — small targets cause users to slow down to avoid errors."
  },
  {
    id: "csc210_039",
    chapter: 3,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is the difference between declarative and procedural knowledge in ACT-R?",
    answer: "Declarative knowledge consists of facts stored in memory (e.g., 'Ctrl+C copies text'), while procedural knowledge consists of rules and skills that guide actions (e.g., 'to copy, press Ctrl+C').",
    explanation: "Declarative knowledge is the 'what' (facts), while procedural knowledge is the 'how' (action rules). They interact during problem-solving tasks."
  },
  {
    id: "csc210_040",
    chapter: 3,
    type: "mcq",
    difficulty: "easy",
    question: "MHP is particularly useful for:",
    options: [
      "Network design",
      "Predicting user response times and identifying workload bottlenecks",
      "Writing database queries",
      "Designing marketing campaigns"
    ],
    answer: "Predicting user response times and identifying workload bottlenecks",
    explanation: "MHP's key strength is its ability to predict user response times and identify potential workload bottlenecks in system interaction."
  },

  // ─── CHAPTER 4: Interaction Models ───────────────────────────────────────
  {
    id: "csc210_041",
    chapter: 4,
    type: "mcq",
    difficulty: "easy",
    question: "What are interaction models in HCI?",
    options: [
      "Physical models of computers",
      "Theoretical frameworks that describe how users engage with computer systems",
      "Templates for designing user interfaces",
      "Programming frameworks for building apps"
    ],
    answer: "Theoretical frameworks that describe how users engage with computer systems",
    explanation: "Interaction models are theoretical frameworks that describe how users engage with computer systems, explaining the processes, steps, and contexts involved."
  },
  {
    id: "csc210_042",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "In Norman's Seven Stages of Action, how many stages involve execution?",
    options: ["One", "Two", "Three", "Four"],
    answer: "Three",
    explanation: "Norman's model has 7 stages: 1 for goals, 3 for execution (Plan, Specify, Perform), and 3 for evaluation (Perceive, Interpret, Compare)."
  },
  {
    id: "csc210_043",
    chapter: 4,
    type: "truefalse",
    difficulty: "easy",
    question: "The Gulf of Evaluation refers to the gap between the system's response and the user's ability to understand it.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The Gulf of Evaluation reflects the effort a person must make to interpret the physical state of the device and determine how well their intentions were met."
  },
  {
    id: "csc210_044",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "What bridges the Gulf of Execution according to Norman?",
    options: [
      "Good documentation and user manuals",
      "Signifiers, constraints, mappings, and a conceptual model",
      "Faster computer hardware",
      "More complex menus"
    ],
    answer: "Signifiers, constraints, mappings, and a conceptual model",
    explanation: "According to Norman, the Gulf of Execution is bridged through signifiers, constraints, mappings, and a conceptual model."
  },
  {
    id: "csc210_045",
    chapter: 4,
    type: "mcq",
    difficulty: "hard",
    question: "What is 'opportunistic action' in Norman's action theory?",
    options: [
      "Carefully planned actions with clear goals",
      "Actions that take advantage of circumstances rather than following a pre-planned sequence",
      "Actions taken after reading the manual",
      "Actions that always follow the seven stages"
    ],
    answer: "Actions that take advantage of circumstances rather than following a pre-planned sequence",
    explanation: "Opportunistic actions take advantage of circumstances instead of engaging in extensive planning — for example, stopping at a cafe when passing by rather than planning the trip."
  },
  {
    id: "csc210_046",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "Activity Theory in HCI emphasizes the importance of:",
    options: [
      "Individual user behavior in isolation",
      "Social and cultural context in which technology is used",
      "Measuring task completion times only",
      "Hardware specifications for systems"
    ],
    answer: "Social and cultural context in which technology is used",
    explanation: "Activity Theory emphasizes the social and cultural context in which technology is used, arguing human activity is always mediated by tools and shaped by community and rules."
  },
  {
    id: "csc210_047",
    chapter: 4,
    type: "truefalse",
    difficulty: "medium",
    question: "In Activity Theory, 'operations' are conscious, deliberate actions at the highest level.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Operations are at the LOWEST level in Activity Theory — they are routine, unconscious behaviors shaped by conditions, like clicking a mouse or typing. Activities are at the highest level."
  },
  {
    id: "csc210_048",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "Distributed Cognition suggests that cognition is:",
    options: [
      "Entirely within the individual's mind",
      "Shared across people, artifacts, and environments",
      "Only relevant to expert users",
      "Limited to visual processing"
    ],
    answer: "Shared across people, artifacts, and environments",
    explanation: "Distributed Cognition argues that cognition is not confined to one person's brain but is distributed across people, artifacts, and the environments they operate in."
  },
  {
    id: "csc210_049",
    chapter: 4,
    type: "shortanswer",
    difficulty: "medium",
    question: "Give two real-world examples of Distributed Cognition.",
    answer: "Air traffic control (distributed among controllers, pilots, and radar systems); Google Docs (multiple users sharing knowledge through the document editor as a shared memory space).",
    explanation: "Distributed Cognition occurs when thinking is spread across multiple people and tools, such as in collaborative work environments and digital collaboration platforms."
  },
  {
    id: "csc210_050",
    chapter: 4,
    type: "mcq",
    difficulty: "hard",
    question: "In Activity Theory, what is the 'object' of an activity?",
    options: [
      "The tool or artifact used",
      "The individual performing the activity",
      "The goal or motive driving the activity",
      "The community involved in the activity"
    ],
    answer: "The goal or motive driving the activity",
    explanation: "In Activity Theory, the 'object' is the goal or motive driving the activity, such as completing a project or learning a skill."
  },
  {
    id: "csc210_051",
    chapter: 4,
    type: "mcq",
    difficulty: "easy",
    question: "What is the correct sequence in Norman's Seven Stages of Action?",
    options: [
      "Goal → Plan → Specify → Perform → Perceive → Interpret → Compare",
      "Goal → Perform → Plan → Specify → Perceive → Compare → Interpret",
      "Plan → Goal → Specify → Perform → Interpret → Perceive → Compare",
      "Goal → Specify → Plan → Perform → Compare → Perceive → Interpret"
    ],
    answer: "Goal → Plan → Specify → Perform → Perceive → Interpret → Compare",
    explanation: "The seven stages in order are: Goal (form the goal), Plan (the action), Specify (an action sequence), Perform (the action sequence), Perceive (the state), Interpret (the perception), Compare (outcome with goal)."
  },
  {
    id: "csc210_052",
    chapter: 4,
    type: "truefalse",
    difficulty: "medium",
    question: "Goal-driven behavior starts from an environmental event that triggers the interaction.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Goal-driven behavior starts from establishing a new goal (top of the action cycle). Event-driven (data-driven) behavior starts from the environment/world triggering the interaction."
  },
  {
    id: "csc210_053",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "What makes Distributed Cognition especially applicable to air traffic control systems?",
    options: [
      "It uses advanced algorithms",
      "Cognition is distributed among controllers, pilots, radar screens, and communication protocols",
      "It involves only one user at a time",
      "It relies entirely on automated systems"
    ],
    answer: "Cognition is distributed among controllers, pilots, radar screens, and communication protocols",
    explanation: "Air traffic control exemplifies distributed cognition because the thinking process is shared across multiple individuals and artifacts, ensuring safety and efficiency."
  },
  {
    id: "csc210_054",
    chapter: 4,
    type: "shortanswer",
    difficulty: "hard",
    question: "What is a root cause analysis in Norman's action theory?",
    answer: "Asking 'Why?' repeatedly until the ultimate, fundamental cause of an activity is reached — tracing from immediate goals up through a hierarchy to the primary motivation.",
    explanation: "Root cause analysis traces back through goal hierarchies (e.g., turning on light → reading → cooking → eating → satisfying hunger) to find the fundamental reason for an action."
  },
  {
    id: "csc210_055",
    chapter: 4,
    type: "mcq",
    difficulty: "easy",
    question: "Which theory explains interaction in terms of goals being broken down into actions and then operations?",
    options: ["Distributed Cognition", "Model Human Processor", "Activity Theory", "GOMS Model"],
    answer: "Activity Theory",
    explanation: "Activity Theory distinguishes three levels: Activities (driven by motives), Actions (goal-directed steps), and Operations (routine, unconscious behaviors)."
  },

  // ─── CHAPTER 5: Affordance Theory and Design Laws ─────────────────────────
  {
    id: "csc210_056",
    chapter: 5,
    type: "mcq",
    difficulty: "easy",
    question: "Who originally introduced the concept of affordances?",
    options: ["Donald Norman", "James Gibson", "Paul Fitts", "William Hick"],
    answer: "James Gibson",
    explanation: "James J. Gibson introduced Affordance Theory in the late 1970s as part of ecological psychology, defining affordances as action possibilities offered by the environment."
  },
  {
    id: "csc210_057",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "What are 'False Affordances' in interface design?",
    options: [
      "Hidden features known only to experts",
      "Design elements that suggest an action that cannot actually be performed",
      "Features that are too complex to use",
      "Design elements that are physically based"
    ],
    answer: "Design elements that suggest an action that cannot actually be performed",
    explanation: "False Affordances mislead users by suggesting an action that is not actually possible, such as a button that looks clickable but is disabled."
  },
  {
    id: "csc210_058",
    chapter: 5,
    type: "truefalse",
    difficulty: "easy",
    question: "According to Gibson, affordances exist objectively in the environment regardless of whether they are perceived.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Gibson argued that affordances exist objectively in the environment regardless of whether they are perceived or not — a chair affords sitting whether or not anyone notices."
  },
  {
    id: "csc210_059",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "Norman distinguished between real affordances and perceived affordances. Which are more important in design?",
    options: ["Real affordances", "Perceived affordances", "Physical affordances", "Sensory affordances"],
    answer: "Perceived affordances",
    explanation: "Norman argued that perceived affordances are more important in design because users act based on what they see and interpret, not on hidden technical possibilities."
  },
  {
    id: "csc210_060",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "Keyboard shortcuts like Ctrl+C are an example of which type of affordance?",
    options: ["Perceptible Affordances", "Hidden Affordances", "False Affordances", "Physical Affordances"],
    answer: "Hidden Affordances",
    explanation: "Hidden Affordances exist but are not immediately visible — keyboard shortcuts require prior knowledge or discovery to be used effectively."
  },
  {
    id: "csc210_061",
    chapter: 5,
    type: "truefalse",
    difficulty: "medium",
    question: "Fitts' Law states that movement time increases as target size increases.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Fitts' Law states that movement time DECREASES as target size increases (larger targets are easier to hit). Movement time increases when targets are SMALLER or FARTHER."
  },
  {
    id: "csc210_062",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "According to Fitts' Law, why are screen edges and corners effective positions for important controls?",
    options: [
      "They are more visible to users",
      "They act as 'infinitely large targets' because the cursor cannot move beyond them",
      "They are closer to the center of the screen",
      "They conform to reading direction"
    ],
    answer: "They act as 'infinitely large targets' because the cursor cannot move beyond them",
    explanation: "Screen edges and corners act as infinitely large targets because the cursor stops there — this is why OS taskbars and docks are placed at screen edges."
  },
  {
    id: "csc210_063",
    chapter: 5,
    type: "mcq",
    difficulty: "easy",
    question: "Hick's Law states that decision time increases with:",
    options: [
      "The size of the screen",
      "The number of choices available (logarithmically)",
      "The speed of the computer",
      "The distance to the target"
    ],
    answer: "The number of choices available (logarithmically)",
    explanation: "Hick's Law states that decision time increases logarithmically with the number of choices available — more choices = more decision time."
  },
  {
    id: "csc210_064",
    chapter: 5,
    type: "truefalse",
    difficulty: "medium",
    question: "According to Hick's Law, fewer choices are always better in interface design.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Hick's Law should NOT be interpreted as 'fewer choices are always better.' Users need sufficient options to feel in control. The key is balancing simplicity with functionality."
  },
  {
    id: "csc210_065",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "Which type of affordance supports thinking and understanding by helping users interpret information?",
    options: ["Physical Affordances", "Sensory Affordances", "Cognitive Affordances", "Hidden Affordances"],
    answer: "Cognitive Affordances",
    explanation: "Cognitive Affordances support thinking and understanding — labels on buttons like 'Save' or 'Cancel' afford comprehension, reducing cognitive load by clarifying meaning."
  },
  {
    id: "csc210_066",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "The Fitts' Law formula MT = a + b log₂(2D/W) shows that movement time is affected by:",
    options: [
      "Screen resolution and color depth",
      "Distance (D) to the target and Width (W) of the target",
      "User experience level and age",
      "Computer processing speed and memory"
    ],
    answer: "Distance (D) to the target and Width (W) of the target",
    explanation: "In Fitts' Law, MT (Movement Time) depends on D (Distance from start to target) and W (Width/size of the target)."
  },
  {
    id: "csc210_067",
    chapter: 5,
    type: "shortanswer",
    difficulty: "medium",
    question: "How does Hick's Law apply to dropdown menu design?",
    answer: "Hick's Law suggests organizing dropdown menus hierarchically, grouping related options into categories, and using progressive disclosure so users see a manageable set of choices rather than being overwhelmed.",
    explanation: "By limiting the number of visible choices through grouping and hierarchy, designers reduce cognitive load and decision time, improving usability."
  },
  {
    id: "csc210_068",
    chapter: 5,
    type: "mcq",
    difficulty: "easy",
    question: "Gibson's theory marked a shift from cognitive psychology to which approach?",
    options: [
      "Behavioral psychology",
      "Ecological approach to perception",
      "Social constructivism",
      "Computational theory of mind"
    ],
    answer: "Ecological approach to perception",
    explanation: "Gibson's theory shifted from cognitive psychology to an ecological approach to perception, proposing that meaning is directly perceivable in the environment, not constructed in the mind."
  },
  {
    id: "csc210_069",
    chapter: 5,
    type: "truefalse",
    difficulty: "hard",
    question: "Sensory affordances appeal to the senses — visual, auditory, or tactile — to suggest use.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Sensory Affordances appeal to the senses — a sound notification affords attention, a vibration affords awareness of an incoming call. They are especially important in mobile devices."
  },
  {
    id: "csc210_070",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "A limitation of Gibson's Affordance Theory in digital contexts is that:",
    options: [
      "It focuses too much on cognition",
      "Digital affordances often rely on learned conventions and cultural knowledge, not just physical properties",
      "It only applies to tangible objects",
      "It cannot explain direct manipulation"
    ],
    answer: "Digital affordances often rely on learned conventions and cultural knowledge, not just physical properties",
    explanation: "In digital environments, affordances are influenced not only by physical properties but also by user experience and cultural conventions, limiting direct perception."
  },

  // ─── CHAPTER 6: Social and Emotional Interaction ──────────────────────────
  {
    id: "csc210_071",
    chapter: 6,
    type: "mcq",
    difficulty: "easy",
    question: "Social Presence Theory was originally developed to explain:",
    options: [
      "How computers process data",
      "How different communication media vary in their ability to convey the sense that another person is real and present",
      "How systems handle multiple users",
      "How interfaces should be visually designed"
    ],
    answer: "How different communication media vary in their ability to convey the sense that another person is real and present",
    explanation: "Social Presence Theory explains how different communication media vary in their ability to convey the sense that another intelligent being is real, immediate, and psychologically present."
  },
  {
    id: "csc210_072",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "Which communication medium has the HIGHEST level of social presence?",
    options: ["Text messaging", "Email", "Face-to-face interaction", "Voicemail"],
    answer: "Face-to-face interaction",
    explanation: "Face-to-face interaction has the highest level of social presence as it allows for the full range of verbal and nonverbal signals including facial expressions, gestures, and tone."
  },
  {
    id: "csc210_073",
    chapter: 6,
    type: "truefalse",
    difficulty: "medium",
    question: "Media Richness Theory was developed by Daft and Lengel in the 1980s.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Media Richness Theory (MRT) was developed by Richard L. Daft and Robert H. Lengel in the 1980s to explain how communication media vary in handling uncertainty and ambiguity."
  },
  {
    id: "csc210_074",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "According to Media Richness Theory, richer media are better for handling:",
    options: [
      "Simple, routine communication",
      "Complex, ambiguous, or emotionally nuanced messages",
      "Storing large amounts of data",
      "Rapid automated communication"
    ],
    answer: "Complex, ambiguous, or emotionally nuanced messages",
    explanation: "Richer media are better at handling complex, ambiguous, or emotionally nuanced messages because they support immediate feedback, multiple cues, and natural language."
  },
  {
    id: "csc210_075",
    chapter: 6,
    type: "mcq",
    difficulty: "hard",
    question: "What is the difference between 'uncertainty' and 'equivocality' in Media Richness Theory?",
    options: [
      "They are the same concept",
      "Uncertainty is a lack of information; equivocality is ambiguity open to multiple interpretations",
      "Uncertainty relates to system performance; equivocality relates to user experience",
      "Uncertainty requires rich media; equivocality requires lean media"
    ],
    answer: "Uncertainty is a lack of information; equivocality is ambiguity open to multiple interpretations",
    explanation: "Uncertainty is when there is a lack of information (lean media can help), while equivocality is when information is ambiguous or has multiple interpretations (rich media needed)."
  },
  {
    id: "csc210_076",
    chapter: 6,
    type: "truefalse",
    difficulty: "easy",
    question: "Affective Computing was popularized by Rosalind Picard in the 1990s.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Affective Computing was popularized by Rosalind Picard in the 1990s, focusing on how computing systems can recognize, interpret, and respond to human emotions."
  },
  {
    id: "csc210_077",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "What is 'valence' in Affective Computing?",
    options: [
      "The energy level of an emotional state",
      "The positive-to-negative dimension of an emotional state",
      "The accuracy of emotion detection",
      "The speed of emotional response"
    ],
    answer: "The positive-to-negative dimension of an emotional state",
    explanation: "In Affective Computing, emotions can be categorized along dimensions including valence (positive to negative) and arousal (high to low)."
  },
  {
    id: "csc210_078",
    chapter: 6,
    type: "mcq",
    difficulty: "hard",
    question: "In Social Presence Theory, 'immediacy' refers to:",
    options: [
      "How quickly software loads",
      "How quickly and directly participants can respond to each other",
      "How visually appealing the interface is",
      "How many users are online simultaneously"
    ],
    answer: "How quickly and directly participants can respond to each other",
    explanation: "Immediacy refers to how quickly and directly participants can respond to each other — high immediacy (live video) creates stronger connection than low immediacy (async messaging)."
  },
  {
    id: "csc210_079",
    chapter: 6,
    type: "shortanswer",
    difficulty: "medium",
    question: "Name two practical applications of Affective Computing in different domains.",
    answer: "Education (emotionally responsive tutoring systems that provide timely support) and Healthcare (monitoring stress or depression and alerting caregivers).",
    explanation: "Affective Computing has applications in education, healthcare, entertainment/gaming, and customer service, adapting system behavior to users' emotional states."
  },
  {
    id: "csc210_080",
    chapter: 6,
    type: "truefalse",
    difficulty: "medium",
    question: "According to Media Richness Theory, richer media are always preferable regardless of the communication task.",
    options: ["True", "False"],
    answer: "False",
    explanation: "MRT should not be interpreted as richer being always better. Users may prefer lean media for sensitive topics, avoiding social pressure, or when it's less intrusive."
  },

  // ─── CHAPTER 7: Interaction Design ───────────────────────────────────────
  {
    id: "csc210_081",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "Interaction Design (IxD) focuses on:",
    options: [
      "Only the visual appearance of a product",
      "The way users will interact with a product, beyond just the item itself",
      "The technical implementation of software",
      "The hardware specifications of a system"
    ],
    answer: "The way users will interact with a product, beyond just the item itself",
    explanation: "IxD is the design of interactive products and services where the designer's focus goes beyond the item to include the way users will interact with it."
  },
  {
    id: "csc210_082",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "How many dimensions of interaction design are there?",
    options: ["Three", "Four", "Five", "Seven"],
    answer: "Five",
    explanation: "Interaction design involves five dimensions: words (1D), visual representations (2D), physical objects/space (3D), time (4D), and behavior (5D)."
  },
  {
    id: "csc210_083",
    chapter: 7,
    type: "truefalse",
    difficulty: "medium",
    question: "The '4D' dimension in interaction design refers to time-based media such as animations and videos.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The 4th dimension (4D) in interaction design relates to media that changes with time, such as animations, videos, and sounds."
  },
  {
    id: "csc210_084",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "What are the four types of human interaction described in HCI?",
    options: [
      "Input, Output, Storage, Processing",
      "Human-to-Human, Human-to-Machine, Machine-to-Machine, Human-to-Environment",
      "Visual, Auditory, Tactile, Kinesthetic",
      "Verbal, Non-verbal, Written, Gestural"
    ],
    answer: "Human-to-Human, Human-to-Machine, Machine-to-Machine, Human-to-Environment",
    explanation: "The four types of interaction are Human-to-Human, Human-to-Machine, Machine-to-Machine, and Human-to-Environment interaction."
  },
  {
    id: "csc210_085",
    chapter: 7,
    type: "mcq",
    difficulty: "hard",
    question: "Machine-to-machine interaction is increasingly important due to the rise of:",
    options: [
      "Social media platforms",
      "The Internet of Things (IoT), cloud computing, and intelligent automation",
      "Touchscreen devices",
      "Virtual reality systems"
    ],
    answer: "The Internet of Things (IoT), cloud computing, and intelligent automation",
    explanation: "Machine-to-machine interaction is increasingly important with IoT, cloud computing, and intelligent automation — smart home devices, distributed systems, and automated processes."
  },
  {
    id: "csc210_086",
    chapter: 7,
    type: "truefalse",
    difficulty: "easy",
    question: "Words (1D) in interaction design encompass text like button labels that help give users the right amount of information.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Words (1D) encompass text, such as button labels, which help give users the right amount of information to understand and interact with the system."
  },
  {
    id: "csc210_087",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "A conceptual model in interaction design is:",
    options: [
      "A prototype of the system",
      "A high-level description of how the system is organized from the user's perspective",
      "A database diagram",
      "A technical specification document"
    ],
    answer: "A high-level description of how the system is organized from the user's perspective",
    explanation: "A conceptual model is a high-level description of how a system is organized and operates from the user's perspective, helping users form a mental picture."
  },
  {
    id: "csc210_088",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "Mental models in HCI refer to:",
    options: [
      "The formal specification of how a system works",
      "Internal representations users form about how a system works based on prior experience",
      "The system architecture designed by developers",
      "Documentation created for users"
    ],
    answer: "Internal representations users form about how a system works based on prior experience",
    explanation: "Mental models are the internal representations users form about how a system works, based on prior experience, expectations, and interaction with the system."
  },
  {
    id: "csc210_089",
    chapter: 7,
    type: "shortanswer",
    difficulty: "hard",
    question: "What is the difference between a conceptual model and a mental model in HCI?",
    answer: "A conceptual model is what the designer creates — a high-level description of how the system is organized. A mental model is what the user constructs internally — their understanding of how the system works based on experience.",
    explanation: "Effective design aligns the designer's conceptual model with the user's mental model to avoid confusion and errors."
  },
  {
    id: "csc210_090",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "The 'desktop metaphor' in computer interfaces is an example of:",
    options: ["A mental model", "A conceptual model", "An affordance", "A constraint"],
    answer: "A conceptual model",
    explanation: "The desktop metaphor (files, folders, trash bins) is a conceptual model that makes it easier for users to understand and interact with the system using familiar concepts."
  },

  // ─── CHAPTER 8: User-Centered Design ──────────────────────────────────────
  {
    id: "csc210_091",
    chapter: 8,
    type: "mcq",
    difficulty: "easy",
    question: "User-Centered Design (UCD) emphasizes designing systems based on:",
    options: [
      "The latest technology available",
      "The needs, goals, and limitations of end users",
      "The preferences of developers",
      "Cost minimization"
    ],
    answer: "The needs, goals, and limitations of end users",
    explanation: "UCD prioritizes usability and user satisfaction by involving users throughout the design process, designing systems around their needs, goals, and limitations."
  },
  {
    id: "csc210_092",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "Which is NOT a principle of User-Centered Design?",
    options: [
      "Early focus on users and tasks",
      "Active user involvement",
      "Single design pass without iteration",
      "Iterative design and evaluation"
    ],
    answer: "Single design pass without iteration",
    explanation: "UCD is iterative — design is a continuous cycle of prototyping, testing, and refinement. A single-pass design is NOT a UCD principle."
  },
  {
    id: "csc210_093",
    chapter: 8,
    type: "truefalse",
    difficulty: "easy",
    question: "In UCD, users are passive recipients of the final product and are not involved in the design process.",
    options: ["True", "False"],
    answer: "False",
    explanation: "In UCD, users actively contribute insights during requirements gathering, prototype evaluation, and usability testing — they are not passive recipients."
  },
  {
    id: "csc210_094",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "What is the first stage in the UCD process?",
    options: [
      "Producing design solutions",
      "Evaluating designs against requirements",
      "Understanding and specifying the context of use",
      "Implementing and deploying the system"
    ],
    answer: "Understanding and specifying the context of use",
    explanation: "The UCD process begins with understanding and specifying the context of use — identifying who users are, what tasks they perform, and in which environments."
  },
  {
    id: "csc210_095",
    chapter: 8,
    type: "mcq",
    difficulty: "hard",
    question: "Why is UCD especially critical in healthcare technologies?",
    options: [
      "Healthcare systems require expensive hardware",
      "High-stakes decision-making, user stress, and error prevention make poor design potentially dangerous",
      "Healthcare users are always experts",
      "Healthcare systems don't need interfaces"
    ],
    answer: "High-stakes decision-making, user stress, and error prevention make poor design potentially dangerous",
    explanation: "In healthcare, poor design can have serious consequences — high-stakes decisions and the need for error prevention make user-centered approaches essential."
  },
  {
    id: "csc210_096",
    chapter: 8,
    type: "truefalse",
    difficulty: "medium",
    question: "UCD ends when the system is deployed to users.",
    options: ["True", "False"],
    answer: "False",
    explanation: "UCD does not end at deployment — post-deployment evaluation, user feedback, and usage data are used to refine and improve the system over time."
  },
  {
    id: "csc210_097",
    chapter: 8,
    type: "shortanswer",
    difficulty: "medium",
    question: "What are the five stages of the UCD process?",
    answer: "1. Understanding and specifying the context of use, 2. Specifying user requirements, 3. Producing design solutions, 4. Evaluating designs against requirements, 5. Implementing and deploying (with continued evaluation).",
    explanation: "The UCD process is iterative through these five stages, with evaluation driving continuous refinement."
  },
  {
    id: "csc210_098",
    chapter: 8,
    type: "mcq",
    difficulty: "easy",
    question: "What are low-fidelity prototypes in UCD?",
    options: [
      "Working software applications",
      "Simple sketches or wireframes that are quick and inexpensive to create",
      "Final versions of the system",
      "High-quality visual mockups"
    ],
    answer: "Simple sketches or wireframes that are quick and inexpensive to create",
    explanation: "Low-fidelity prototypes are simple sketches or wireframes — quick and inexpensive to create — used to communicate design ideas early in the process."
  },
  {
    id: "csc210_099",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "The multidisciplinary approach in UCD involves collaboration between:",
    options: [
      "Only developers and testers",
      "Designers, developers, psychologists, domain experts, and stakeholders",
      "Only designers and users",
      "Management and external consultants only"
    ],
    answer: "Designers, developers, psychologists, domain experts, and stakeholders",
    explanation: "UCD promotes a multidisciplinary approach involving designers, developers, psychologists, domain experts, and stakeholders to integrate different perspectives."
  },
  {
    id: "csc210_100",
    chapter: 8,
    type: "truefalse",
    difficulty: "hard",
    question: "UCD is only relevant for consumer applications and not for enterprise systems.",
    options: ["True", "False"],
    answer: "False",
    explanation: "UCD is applicable to all types of systems — consumer apps, enterprise software, healthcare, financial platforms, and more. It is considered the gold standard for interface design in HCI."
  },

  // ─── CHAPTER 9: Interface Design Guidelines ───────────────────────────────
  {
    id: "csc210_101",
    chapter: 9,
    type: "mcq",
    difficulty: "easy",
    question: "Which interface design guideline states that interfaces should avoid unnecessary complexity?",
    options: ["Visibility and Clarity", "Consistency and Standards", "Simplicity and Minimalism", "User Control and Flexibility"],
    answer: "Simplicity and Minimalism",
    explanation: "Simplicity and Minimalism means avoiding unnecessary complexity by presenting only relevant information and options, reducing cognitive overload."
  },
  {
    id: "csc210_102",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "What is the purpose of 'Affordances and Signifiers' in interface design guidelines?",
    options: [
      "To make interfaces visually attractive",
      "To ensure elements clearly indicate how they can be used",
      "To speed up system performance",
      "To organize database records"
    ],
    answer: "To ensure elements clearly indicate how they can be used",
    explanation: "Affordances and Signifiers ensure interface elements clearly indicate how they can be used — buttons should look clickable, links should appear distinct."
  },
  {
    id: "csc210_103",
    chapter: 9,
    type: "truefalse",
    difficulty: "easy",
    question: "Providing undo/redo options is an example of the 'Error Prevention and Recovery' design guideline.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Providing undo/redo actions is part of the Error Prevention and Recovery guideline, which minimizes errors and provides clear ways to recover when they occur."
  },
  {
    id: "csc210_104",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Which design guideline specifically addresses keyboard navigation and screen reader support?",
    options: ["Simplicity and Minimalism", "Feedback and Responsiveness", "Accessibility and Inclusivity", "User Control and Flexibility"],
    answer: "Accessibility and Inclusivity",
    explanation: "Accessibility and Inclusivity ensures interfaces are usable by people with diverse abilities, including support for screen readers, keyboard navigation, and color blindness considerations."
  },
  {
    id: "csc210_105",
    chapter: 9,
    type: "mcq",
    difficulty: "hard",
    question: "The 'Consistency and Standards' guideline improves usability because:",
    options: [
      "It makes interfaces look identical",
      "Similar actions produce similar results, reducing relearning and supporting faster task completion",
      "It limits users to one way of doing things",
      "It reduces the number of features available"
    ],
    answer: "Similar actions produce similar results, reducing relearning and supporting faster task completion",
    explanation: "Consistency reduces the need for users to relearn interactions as they move across the system, and adherence to platform conventions improves overall usability."
  },
  {
    id: "csc210_106",
    chapter: 9,
    type: "truefalse",
    difficulty: "medium",
    question: "User Control and Flexibility means the system makes decisions for the user automatically.",
    options: ["True", "False"],
    answer: "False",
    explanation: "User Control and Flexibility means users should feel in control — able to start, pause, cancel, or undo actions. The system should empower users, not control them."
  },
  {
    id: "csc210_107",
    chapter: 9,
    type: "mcq",
    difficulty: "easy",
    question: "What does the 'Feedback and Responsiveness' guideline require?",
    options: [
      "Systems should only provide feedback at the end of tasks",
      "Systems should provide immediate and informative feedback for every user action",
      "Systems should suppress error messages to avoid confusing users",
      "Systems should wait for user confirmation before providing feedback"
    ],
    answer: "Systems should provide immediate and informative feedback for every user action",
    explanation: "The Feedback and Responsiveness guideline requires immediate and informative feedback for every user action — delayed or absent feedback leads to frustration."
  },
  {
    id: "csc210_108",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "Which guideline addresses readable font sizes, contrast, and support for screen readers?",
    options: ["Simplicity and Minimalism", "Consistency and Standards", "Accessibility and Inclusivity", "Learnability and Memorability"],
    answer: "Accessibility and Inclusivity",
    explanation: "Accessibility and Inclusivity requires readable font sizes and contrast, screen reader support, keyboard navigation, and consideration for color blindness."
  },
  {
    id: "csc210_109",
    chapter: 9,
    type: "shortanswer",
    difficulty: "hard",
    question: "Why is poor visibility in an interface a problem from a cognitive psychology perspective?",
    answer: "Poor visibility increases cognitive load — users must guess or search for information, which consumes mental effort that should be focused on the task. This leads to confusion, errors, and frustration.",
    explanation: "Cognitive psychology shows that limited working memory is easily overloaded. Visible information reduces the need for internal memory storage during tasks."
  },
  {
    id: "csc210_110",
    chapter: 9,
    type: "mcq",
    difficulty: "easy",
    question: "Which guideline helps users understand where they are in a system at all times?",
    options: ["Simplicity and Minimalism", "Efficient Navigation and Structure", "Feedback and Responsiveness", "Affordances and Signifiers"],
    answer: "Efficient Navigation and Structure",
    explanation: "Efficient Navigation and Structure ensures users can move through the system easily and understand their location — clear menus and consistent navigation prevent disorientation."
  },

  // ─── CHAPTER 10: Interaction Styles and Their Effects ─────────────────────
  {
    id: "csc210_111",
    chapter: 10,
    type: "mcq",
    difficulty: "easy",
    question: "Which interaction style involves users typing textual commands to instruct a system?",
    options: ["Menu-based interaction", "Direct Manipulation", "Command-line interaction", "Natural Language Interaction"],
    answer: "Command-line interaction",
    explanation: "Command-line interaction (Instructing) involves users typing textual commands to instruct a system — it is powerful but requires users to remember specific syntax."
  },
  {
    id: "csc210_112",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "What is the key characteristic of Direct Manipulation interaction?",
    options: [
      "Users type commands to control the system",
      "Users interact with visual elements through dragging, dropping, and clicking with immediate feedback",
      "Users select from predefined lists",
      "Users speak to the system to issue commands"
    ],
    answer: "Users interact with visual elements through dragging, dropping, and clicking with immediate feedback",
    explanation: "Direct Manipulation enables users to interact directly with on-screen objects — dragging, dropping, resizing — with immediate feedback, making it highly intuitive."
  },
  {
    id: "csc210_113",
    chapter: 10,
    type: "truefalse",
    difficulty: "easy",
    question: "Natural language interaction allows users to communicate using everyday language through text or speech.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Natural Language Interaction allows users to communicate with systems using everyday language, either through text (chatbots) or speech (voice assistants)."
  },
  {
    id: "csc210_114",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Multimodal interaction combines:",
    options: [
      "Only voice and text",
      "Multiple input methods such as voice, touch, and visual interaction within a single system",
      "Only keyboard and mouse input",
      "Video and audio output only"
    ],
    answer: "Multiple input methods such as voice, touch, and visual interaction within a single system",
    explanation: "Multimodal interaction combines multiple input methods within a single system, allowing users to choose how they interact based on context and preference."
  },
  {
    id: "csc210_115",
    chapter: 10,
    type: "mcq",
    difficulty: "hard",
    question: "Which interaction style is described as 'Navigation-based' in HCI literature?",
    options: ["Instructing", "Conversing", "Manipulating", "Exploring and Navigating"],
    answer: "Exploring and Navigating",
    explanation: "Exploring and Navigating (Navigation-based interaction) occurs when users move through digital environments, browsing, searching, and discovering content rather than issuing explicit commands."
  },
  {
    id: "csc210_116",
    chapter: 10,
    type: "truefalse",
    difficulty: "medium",
    question: "Virtual and immersive interaction is the simplest and most widely used interaction style.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Virtual and immersive interaction (VR/AR) offers high engagement but introduces challenges related to motion tracking, spatial awareness, and user comfort — it is not the simplest style."
  },
  {
    id: "csc210_117",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "How do interfaces affect users behaviorally?",
    options: [
      "Interfaces have no effect on user behavior",
      "Interface design elements like affordances and constraints shape how actions are performed",
      "Interfaces only affect visual perception",
      "Only the color scheme affects user behavior"
    ],
    answer: "Interface design elements like affordances and constraints shape how actions are performed",
    explanation: "Interfaces shape user behavior by guiding actions — placement of buttons, prompts, affordances, and constraints encourage or discourage certain actions."
  },
  {
    id: "csc210_118",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Which interaction process stage involves the user observing the system's visual response?",
    options: ["Goal Formation", "Action Execution", "Perception of System State", "Evaluation of Outcome"],
    answer: "Perception of System State",
    explanation: "Perception of System State involves the user observing and perceiving the system's response — noticing changes on screen or interpreting feedback provided."
  },
  {
    id: "csc210_119",
    chapter: 10,
    type: "shortanswer",
    difficulty: "medium",
    question: "How does interface design affect user trust?",
    answer: "Clear feedback, predictable behavior, and professional design increase user confidence and trust. Inconsistent layouts, unexpected actions, or lack of feedback can make users doubt the system's reliability.",
    explanation: "Trust is especially important in sensitive applications (financial, healthcare) where users need assurance that systems are secure and dependable."
  },
  {
    id: "csc210_120",
    chapter: 10,
    type: "truefalse",
    difficulty: "easy",
    question: "Form Fill-In interaction is commonly used in registration pages and database entry systems.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Form Fill-In and Data Entry interaction involves entering information into structured fields, widely used in systems requiring organized data input like registration pages."
  },

  // ─── CHAPTER 11: Life Cycle Models in HCI ─────────────────────────────────
  {
    id: "csc210_121",
    chapter: 11,
    type: "mcq",
    difficulty: "easy",
    question: "What is a life cycle model in software development?",
    options: [
      "A model showing how software expires over time",
      "A structured process describing stages from initial conception to deployment and maintenance",
      "A model for managing team members",
      "A financial planning tool for software projects"
    ],
    answer: "A structured process describing stages from initial conception to deployment and maintenance",
    explanation: "A life cycle model represents the stages a system passes through from initial conception to final deployment and maintenance, providing structure and improving quality."
  },
  {
    id: "csc210_122",
    chapter: 11,
    type: "mcq",
    difficulty: "medium",
    question: "What distinguishes HCI life cycle models from traditional Software Engineering life cycles?",
    options: [
      "HCI models focus on technical correctness only",
      "HCI models prioritize user experience, usability, and are typically more iterative",
      "HCI models follow strict sequential phases",
      "HCI models do not include testing phases"
    ],
    answer: "HCI models prioritize user experience, usability, and are typically more iterative",
    explanation: "HCI life cycles prioritize user experience, usability, and interaction quality. They are typically more iterative and flexible than traditional SE life cycles."
  },
  {
    id: "csc210_123",
    chapter: 11,
    type: "truefalse",
    difficulty: "medium",
    question: "In the Star Life Cycle Model, evaluation is central and can occur at any stage.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The Star Life Cycle Model places evaluation at the center — it can occur at any stage, and activities like task analysis, design, and implementation are all connected to it."
  },
  {
    id: "csc210_124",
    chapter: 11,
    type: "mcq",
    difficulty: "medium",
    question: "The Usability Engineering Life Cycle emphasizes treating usability as:",
    options: [
      "An afterthought after development",
      "A measurable and testable attribute throughout development",
      "Only relevant for consumer products",
      "A subjective feeling that cannot be measured"
    ],
    answer: "A measurable and testable attribute throughout development",
    explanation: "The Usability Engineering Life Cycle emphasizes systematic usability evaluation — treating usability as a measurable and testable attribute throughout development, not an afterthought."
  },
  {
    id: "csc210_125",
    chapter: 11,
    type: "mcq",
    difficulty: "hard",
    question: "A key difference in evaluation between Software Engineering and HCI life cycles is:",
    options: [
      "SE tests more frequently than HCI",
      "In SE, testing often occurs after implementation; in HCI, evaluation is integrated throughout",
      "HCI only evaluates at the final stage",
      "SE and HCI evaluate in exactly the same way"
    ],
    answer: "In SE, testing often occurs after implementation; in HCI, evaluation is integrated throughout",
    explanation: "In traditional SE, testing happens after implementation. In HCI, evaluation is integrated throughout the process to ensure usability issues are identified and addressed early."
  },
  {
    id: "csc210_126",
    chapter: 11,
    type: "truefalse",
    difficulty: "easy",
    question: "Agile development often incorporates user-centered design practices.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Modern system development combines both approaches — Agile often incorporates UCD practices, ensuring user feedback is included in each iteration to bridge technical and UX goals."
  },
  {
    id: "csc210_127",
    chapter: 11,
    type: "shortanswer",
    difficulty: "medium",
    question: "Why is iteration especially important in HCI life cycle models?",
    answer: "User needs and behaviors are complex and difficult to predict in advance, so iteration allows continuous improvement and adaptation. It reduces the risk of creating systems that meet technical specs but fail user needs.",
    explanation: "Iterative HCI models incorporate user feedback loops to continuously refine both functionality and usability until the system genuinely meets user needs."
  },
  {
    id: "csc210_128",
    chapter: 11,
    type: "mcq",
    difficulty: "medium",
    question: "The V-Model extends the Waterfall Model by:",
    options: [
      "Adding sprint-based development",
      "Emphasizing testing and validation at each stage of development",
      "Removing the requirements phase",
      "Focusing only on user interface design"
    ],
    answer: "Emphasizing testing and validation at each stage of development",
    explanation: "The V-Model extends the Waterfall Model by pairing each development phase with a corresponding testing phase, improving reliability through early defect detection."
  },
  {
    id: "csc210_129",
    chapter: 11,
    type: "truefalse",
    difficulty: "hard",
    question: "Rigid life cycle models like Waterfall perform well in environments where requirements change frequently.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Rigid models like Waterfall may fail in dynamic environments where requirements change frequently — they are better suited for stable, well-defined requirements."
  },
  {
    id: "csc210_130",
    chapter: 11,
    type: "mcq",
    difficulty: "easy",
    question: "User-Centered Design life cycle typically involves which key activity that traditional software models emphasize less?",
    options: [
      "Coding",
      "Database design",
      "Usability testing with real users",
      "Network configuration"
    ],
    answer: "Usability testing with real users",
    explanation: "UCD life cycle specifically involves usability testing with real users — observing and measuring how well the system meets user needs, which traditional SE models do less of."
  },

  // ─── CHAPTER 12: Programming Tools and Evaluation Techniques ──────────────
  {
    id: "csc210_131",
    chapter: 12,
    type: "mcq",
    difficulty: "easy",
    question: "What is the purpose of UI toolkits in programming for interactive systems?",
    options: [
      "To provide network management tools",
      "To provide pre-built components like buttons and menus that developers can use to build interfaces",
      "To manage database connections",
      "To test system security"
    ],
    answer: "To provide pre-built components like buttons and menus that developers can use to build interfaces",
    explanation: "UI toolkits provide pre-built components such as buttons, menus, dialogs, and text fields, simplifying development through reusable elements and standard interaction behaviors."
  },
  {
    id: "csc210_132",
    chapter: 12,
    type: "mcq",
    difficulty: "medium",
    question: "React is an example of which category of programming tools for interactive systems?",
    options: ["UI Toolkits", "Programming Frameworks", "IDEs", "Prototyping Tools"],
    answer: "Programming Frameworks",
    explanation: "React is a programming framework widely used for building dynamic web interfaces, providing a structured environment combining UI components with application logic."
  },
  {
    id: "csc210_133",
    chapter: 12,
    type: "truefalse",
    difficulty: "easy",
    question: "Figma and Adobe XD are examples of prototyping tools used in HCI.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Figma and Adobe XD are widely used prototyping tools in HCI that support rapid prototyping, collaboration, and user testing."
  },
  {
    id: "csc210_134",
    chapter: 12,
    type: "mcq",
    difficulty: "medium",
    question: "Unity is primarily used for developing which type of interactive systems?",
    options: [
      "Mobile banking applications",
      "Virtual Reality and Augmented Reality applications",
      "Database management systems",
      "Web-based e-commerce platforms"
    ],
    answer: "Virtual Reality and Augmented Reality applications",
    explanation: "Unity is widely used for creating VR and AR applications — it is a specialized tool for immersive interactive experiences."
  },
  {
    id: "csc210_135",
    chapter: 12,
    type: "mcq",
    difficulty: "hard",
    question: "Event-driven programming is central to interactive systems because:",
    options: [
      "It runs without user input",
      "User actions such as clicks or gestures trigger system responses",
      "It processes all data in sequence",
      "It only works on desktop computers"
    ],
    answer: "User actions such as clicks or gestures trigger system responses",
    explanation: "Interactive systems rely heavily on event-driven programming — user actions trigger system responses, making the system reactive and interactive."
  },
  {
    id: "csc210_136",
    chapter: 12,
    type: "truefalse",
    difficulty: "medium",
    question: "Visual Studio Code and Android Studio are examples of Integrated Development Environments (IDEs).",
    options: ["True", "False"],
    answer: "True",
    explanation: "Visual Studio Code and Android Studio are popular IDEs that provide comprehensive tools for writing, testing, and debugging code for interactive systems."
  },
  {
    id: "csc210_137",
    chapter: 12,
    type: "mcq",
    difficulty: "medium",
    question: "For developing cross-platform mobile applications, which framework is mentioned?",
    options: ["React", "Angular", "Flutter", "jQuery"],
    answer: "Flutter",
    explanation: "Flutter is mentioned as a framework that enables cross-platform mobile app development with a single codebase, supporting efficient interactive system development."
  },
  {
    id: "csc210_138",
    chapter: 12,
    type: "shortanswer",
    difficulty: "medium",
    question: "What is usability testing and what does it involve?",
    answer: "Usability testing involves observing real users as they interact with a system to identify usability problems, measuring how effectively, efficiently, and satisfyingly users can complete tasks.",
    explanation: "Usability testing provides empirical data about user performance and satisfaction, revealing problems that designers may have overlooked."
  },
  {
    id: "csc210_139",
    chapter: 12,
    type: "mcq",
    difficulty: "easy",
    question: "Which evaluation technique involves gathering user opinions through written questions?",
    options: ["Heuristic Evaluation", "Usability Testing", "Observation", "Surveys and Questionnaires"],
    answer: "Surveys and Questionnaires",
    explanation: "Surveys and questionnaires are used to gather user opinions and satisfaction data about a system, providing quantitative and qualitative feedback."
  },
  {
    id: "csc210_140",
    chapter: 12,
    type: "truefalse",
    difficulty: "hard",
    question: "The choice of programming tools has no significant effect on the quality of an interactive system.",
    options: ["True", "False"],
    answer: "False",
    explanation: "The choice of programming tools significantly affects the quality of an interactive system — good tools support usability, scalability, and efficient development, while poor choices lead to performance issues."
  },

  // ─── Additional Mixed Questions ────────────────────────────────────────────
  {
    id: "csc210_141",
    chapter: 1,
    type: "mcq",
    difficulty: "hard",
    question: "Which of the following best describes the 'human factor' of perception in HCI?",
    options: [
      "The user's ability to remember commands",
      "How users interpret visual and auditory information, requiring clear layouts and appropriate colors",
      "The speed at which users can type",
      "The user's emotional response to the system"
    ],
    answer: "How users interpret visual and auditory information, requiring clear layouts and appropriate colors",
    explanation: "Human perception determines how users interpret visual and auditory information — interfaces must use clear layouts, readable text, and appropriate colors to support accurate perception."
  },
  {
    id: "csc210_142",
    chapter: 2,
    type: "mcq",
    difficulty: "hard",
    question: "Which ergonomic metric evaluates the number of tasks completed without errors?",
    options: ["Task Time", "Tasks Completed", "Cost Effectiveness", "Time Efficiency"],
    answer: "Tasks Completed",
    explanation: "Tasks Completed is an effectiveness metric that evaluates how many tasks are successfully finished, measuring whether users achieve their goals."
  },
  {
    id: "csc210_143",
    chapter: 3,
    type: "mcq",
    difficulty: "hard",
    question: "ACT-R is considered a 'cognitive architecture'. What does this mean?",
    options: [
      "It is a physical structure in the brain",
      "It provides a framework for simulating human cognition in a structured way",
      "It is a programming language for AI",
      "It is a type of computer hardware"
    ],
    answer: "It provides a framework for simulating human cognition in a structured way",
    explanation: "ACT-R is a cognitive architecture — a framework for simulating human cognition, representing knowledge in chunks and modeling thinking, learning, and adaptation."
  },
  {
    id: "csc210_144",
    chapter: 4,
    type: "mcq",
    difficulty: "medium",
    question: "The key difference between Activity Theory and Distributed Cognition is:",
    options: [
      "Activity Theory focuses on individual cognition; Distributed Cognition on social aspects",
      "Activity Theory emphasizes social/cultural context of activity; Distributed Cognition focuses on how cognition is shared across people and tools",
      "Activity Theory is only for design; Distributed Cognition is for psychology",
      "They are identical theories"
    ],
    answer: "Activity Theory emphasizes social/cultural context of activity; Distributed Cognition focuses on how cognition is shared across people and tools",
    explanation: "Activity Theory focuses on motives, tools, and cultural context of activities; Distributed Cognition specifically focuses on how cognition extends beyond individuals to tools and environments."
  },
  {
    id: "csc210_145",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "In Fitts' Law, what happens to movement time when a target is both small AND far away?",
    options: [
      "Movement time decreases",
      "Movement time stays the same",
      "Movement time increases (harder and slower to reach)",
      "Movement time becomes unpredictable"
    ],
    answer: "Movement time increases (harder and slower to reach)",
    explanation: "According to Fitts' Law, targets that are small AND far away are hardest to reach — both factors independently increase movement time, and together they make it even more difficult."
  },
  {
    id: "csc210_146",
    chapter: 6,
    type: "truefalse",
    difficulty: "medium",
    question: "Social Presence Theory argues that higher social presence is always better for all communication tasks.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Higher social presence is not always better — for sensitive topics or when users want to avoid social pressure, lower social presence may be preferred."
  },
  {
    id: "csc210_147",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "The 'Behavior (5D)' dimension in interaction design concerns:",
    options: [
      "The visual layout of the interface",
      "How the previous dimensions define the interactions a product affords and how the product reacts to inputs",
      "The time-based animations in the interface",
      "The physical device used to interact"
    ],
    answer: "How the previous dimensions define the interactions a product affords and how the product reacts to inputs",
    explanation: "Behavior (5D) is concerned with how the previous four dimensions define the interactions a product affords and how the product reacts to user inputs and provides feedback."
  },
  {
    id: "csc210_148",
    chapter: 8,
    type: "mcq",
    difficulty: "easy",
    question: "What does 'iterative evaluation' mean in UCD?",
    options: [
      "Evaluating the system only once before launch",
      "Continuously testing and refining the design based on feedback throughout the process",
      "Evaluating only technical performance",
      "Evaluating the system after it has been in use for a year"
    ],
    answer: "Continuously testing and refining the design based on feedback throughout the process",
    explanation: "Iterative evaluation in UCD means repeatedly testing with users and refining the design based on feedback, ensuring progressive alignment with user expectations."
  },
  {
    id: "csc210_149",
    chapter: 9,
    type: "mcq",
    difficulty: "medium",
    question: "The 'Learnability and Memorability' guideline helps users by:",
    options: [
      "Making all features immediately obvious",
      "Creating clear layouts, familiar patterns, and consistent interactions that support mental model building",
      "Removing advanced features",
      "Providing only one way to complete tasks"
    ],
    answer: "Creating clear layouts, familiar patterns, and consistent interactions that support mental model building",
    explanation: "Learnability and Memorability helps users build accurate mental models through clear layouts, familiar patterns, and consistent interactions."
  },
  {
    id: "csc210_150",
    chapter: 10,
    type: "mcq",
    difficulty: "hard",
    question: "In the interaction process, what is the role of mental models in the 'Interpretation of System State' stage?",
    options: [
      "Mental models are irrelevant to interpretation",
      "Users rely on mental models to understand whether an action was successful or what went wrong",
      "Mental models only apply during goal formation",
      "Mental models are used for physical actions only"
    ],
    answer: "Users rely on mental models to understand whether an action was successful or what went wrong",
    explanation: "During Interpretation of System State, users rely heavily on their mental models to make sense of system feedback and determine if their actions achieved the desired outcome."
  },
  {
    id: "csc210_151",
    chapter: 1,
    type: "shortanswer",
    difficulty: "medium",
    question: "What are the five attributes of a usable system according to HCI?",
    answer: "Easy to learn, efficient to use, easy to remember, minimizes errors with easy recovery, and satisfying to use.",
    explanation: "These five usability attributes ensure systems are effective (learn, perform, remember), safe (minimize/recover errors), and enjoyable (satisfying)."
  },
  {
    id: "csc210_152",
    chapter: 3,
    type: "truefalse",
    difficulty: "medium",
    question: "The perceptual system in MHP receives and processes visual and auditory input from the environment.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The perceptual system is responsible for receiving input from the environment, such as visual or auditory signals, as the first stage of human information processing."
  },
  {
    id: "csc210_153",
    chapter: 5,
    type: "shortanswer",
    difficulty: "hard",
    question: "Explain the concept of 'choice overload' as it relates to Hick's Law.",
    answer: "Choice overload occurs when too many options are presented, causing cognitive fatigue and decision paralysis — users may avoid making a choice altogether because the mental effort of evaluating all options becomes overwhelming.",
    explanation: "Hick's Law predicts increasing decision time with more choices; at extreme levels, this leads to choice overload where decision quality and speed both suffer significantly."
  },
  {
    id: "csc210_154",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "The four factors that determine media richness in MRT are:",
    options: [
      "Speed, Accuracy, Reliability, Security",
      "Feedback capability, Multiple cues, Language variety, Personal focus",
      "Input, Processing, Output, Storage",
      "Text, Audio, Video, Animation"
    ],
    answer: "Feedback capability, Multiple cues, Language variety, Personal focus",
    explanation: "Media richness is determined by: feedback capability (how quickly receivers can respond), multiple cues (various communication channels), language variety (natural expression), and personal focus (emotional conveyance)."
  },
  {
    id: "csc210_155",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "Interaction as 'Dialogue' conceptualizes interaction as:",
    options: [
      "Using technology as a tool to accomplish tasks efficiently",
      "Physical engagement with digital objects",
      "A two-way communication between user and system with feedback loop",
      "Actions shaped by cultural and social context"
    ],
    answer: "A two-way communication between user and system with feedback loop",
    explanation: "The Dialogue conceptualization views interaction as a two-way exchange: user provides input, system responds with output, creating a continuous feedback loop."
  },
  {
    id: "csc210_156",
    chapter: 8,
    type: "truefalse",
    difficulty: "medium",
    question: "In UCD, 'designing for the whole user experience' includes emotional and aesthetic aspects beyond just functionality.",
    options: ["True", "False"],
    answer: "True",
    explanation: "UCD's 'designing for the whole user experience' principle includes emotional, aesthetic, and experiential aspects — systems should not only work effectively but also be enjoyable and engaging."
  },
  {
    id: "csc210_157",
    chapter: 9,
    type: "truefalse",
    difficulty: "easy",
    question: "Interface design guidelines are more specific and actionable than high-level design principles.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Interface design guidelines are practical, specific, and actionable — they provide concrete guidance for layout, navigation, and feedback decisions, unlike broader principles."
  },
  {
    id: "csc210_158",
    chapter: 10,
    type: "shortanswer",
    difficulty: "medium",
    question: "How does a well-designed interface reduce cognitive effects on users?",
    answer: "Well-designed interfaces use clear visual hierarchy, consistent navigation, and meaningful icons that minimize cognitive load, allowing users to focus on their tasks rather than on understanding the interface.",
    explanation: "Aligning interfaces with cognitive psychology principles — especially working memory limitations and perception — reduces the mental effort required for interaction."
  },
  {
    id: "csc210_159",
    chapter: 11,
    type: "mcq",
    difficulty: "medium",
    question: "How does the Spiral Model address project risk in software development?",
    options: [
      "By ignoring risk and moving forward quickly",
      "By proceeding in cycles that include planning, risk assessment, engineering, and evaluation",
      "By testing only at the end of development",
      "By using only experienced developers"
    ],
    answer: "By proceeding in cycles that include planning, risk assessment, engineering, and evaluation",
    explanation: "The Spiral Model addresses risk through iterative cycles — each cycle involves planning, risk analysis, engineering, and evaluation, allowing continuous risk management."
  },
  {
    id: "csc210_160",
    chapter: 12,
    type: "mcq",
    difficulty: "medium",
    question: "Which HTML, CSS, and JavaScript are classified as in terms of interactive system development?",
    options: [
      "UI Toolkits",
      "Fundamental web development technologies",
      "Programming Frameworks",
      "Prototyping Tools"
    ],
    answer: "Fundamental web development technologies",
    explanation: "HTML, CSS, and JavaScript are fundamental technologies for web development, often enhanced by frameworks like Angular for building interactive web systems."
  },
  {
    id: "csc210_161",
    chapter: 1,
    type: "truefalse",
    difficulty: "medium",
    question: "The Affordance design principle helps users understand available options without explicit instructions.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Affordance refers to the design quality that suggests how an object should be used — a button appearing clickable suggests it can be pressed, without needing explicit instructions."
  },
  {
    id: "csc210_162",
    chapter: 2,
    type: "truefalse",
    difficulty: "medium",
    question: "Physical ergonomics is only concerned with furniture design, not digital product design.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Physical ergonomics can also apply to digital products because we use our hands and eyes to interact with them — considerations include workspace layout, repetitive movements, and postures."
  },
  {
    id: "csc210_163",
    chapter: 3,
    type: "shortanswer",
    difficulty: "hard",
    question: "How does GOMS help compare two different interface designs?",
    answer: "By decomposing tasks into goals, operators, methods, and selection rules, GOMS can predict and compare task completion times for different designs — the design with fewer operators or faster methods is predicted to be more efficient.",
    explanation: "GOMS provides objective, quantitative comparisons between interface designs by modeling the steps required to complete tasks in each design."
  },
  {
    id: "csc210_164",
    chapter: 4,
    type: "truefalse",
    difficulty: "hard",
    question: "In Norman's action cycle, all seven stages must always be followed consciously in sequence.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Not all activity requires going through all stages consciously. Much behavior is unconscious, and users may cycle through stages rapidly or skip stages for familiar tasks."
  },
  {
    id: "csc210_165",
    chapter: 5,
    type: "mcq",
    difficulty: "medium",
    question: "A hyperlink on a website that is underlined and colored differently is an example of which type of affordance?",
    options: ["Hidden Affordance", "False Affordance", "Perceptible (Explicit) Affordance", "Physical Affordance"],
    answer: "Perceptible (Explicit) Affordance",
    explanation: "A visually distinct hyperlink is a perceptible affordance — it is clearly visible and communicates directly that it can be clicked, making its function obvious to users."
  },
  {
    id: "csc210_166",
    chapter: 6,
    type: "mcq",
    difficulty: "hard",
    question: "How does Affective Computing relate to Social Presence Theory?",
    options: [
      "They are unrelated theories",
      "Affective computing systems that interpret emotional cues increase perceived social presence",
      "Social Presence Theory replaces Affective Computing",
      "Both focus exclusively on physical interface design"
    ],
    answer: "Affective computing systems that interpret emotional cues increase perceived social presence",
    explanation: "A virtual agent that can interpret and respond to emotional cues empathetically increases perceived social presence, creating a more human-like experience."
  },
  {
    id: "csc210_167",
    chapter: 7,
    type: "shortanswer",
    difficulty: "medium",
    question: "Describe 'Interaction as Embodied Action' and when it is most relevant.",
    answer: "Interaction as Embodied Action views interaction as tied to the physical body and movement, not just mental processes. It is most relevant for touch interfaces, gesture-based systems, and virtual/augmented reality.",
    explanation: "Embodied interaction acknowledges that cognition is not just mental — physical movement of hands, eyes, and body is integral to how users interact with technology."
  },
  {
    id: "csc210_168",
    chapter: 8,
    type: "mcq",
    difficulty: "medium",
    question: "In mobile app UCD, how does the design process adapt for small screens?",
    options: [
      "By using the same design as desktop systems",
      "By creating interfaces that are simple, responsive, and easy to navigate on small screens with touch gestures",
      "By reducing the number of features to zero",
      "By making fonts smaller to fit more content"
    ],
    answer: "By creating interfaces that are simple, responsive, and easy to navigate on small screens with touch gestures",
    explanation: "UCD for mobile adapts by studying small-screen constraints, touch gestures, and varying network conditions to create simple, responsive, and navigable interfaces."
  },
  {
    id: "csc210_169",
    chapter: 9,
    type: "truefalse",
    difficulty: "medium",
    question: "The User Control and Flexibility guideline should support both novice and experienced users.",
    options: ["True", "False"],
    answer: "True",
    explanation: "User Control and Flexibility includes supporting both novice and experienced users — providing shortcuts for advanced users while maintaining simple navigation for beginners."
  },
  {
    id: "csc210_170",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "How do interfaces create trust in sensitive applications like banking?",
    options: [
      "By using colorful animations",
      "Through clear feedback, predictable behavior, and professional design that assures reliability",
      "By making the interface as complex as possible",
      "By limiting user control"
    ],
    answer: "Through clear feedback, predictable behavior, and professional design that assures reliability",
    explanation: "Trust in sensitive systems is built through clear feedback, predictable behavior, and professional design — users need assurance that the system is secure and dependable."
  },
  {
    id: "csc210_171",
    chapter: 11,
    type: "truefalse",
    difficulty: "medium",
    question: "The Waterfall Model is ideal for HCI projects where user requirements are likely to evolve.",
    options: ["True", "False"],
    answer: "False",
    explanation: "The Waterfall Model is rigid and handles changing requirements poorly. HCI projects with evolving user requirements need iterative models like UCD or Agile."
  },
  {
    id: "csc210_172",
    chapter: 12,
    type: "shortanswer",
    difficulty: "easy",
    question: "What is the difference between prototyping tools and programming frameworks in interactive system development?",
    answer: "Prototyping tools (like Figma) are used to design and simulate interactions before implementation for usability testing. Programming frameworks (like React) are used to actually build the final interactive system.",
    explanation: "Prototyping tools support the design phase with mockups and simulations; programming frameworks support the implementation phase with production-ready code."
  },
  {
    id: "csc210_173",
    chapter: 1,
    type: "mcq",
    difficulty: "medium",
    question: "What type of HCI evaluation involves observing users in real contexts to understand actual behavior?",
    options: ["Heuristic Evaluation", "Surveys", "Usability Testing", "Observation"],
    answer: "Observation",
    explanation: "Observation helps understand actual user behavior by watching users in real contexts, revealing how they naturally interact with systems without artificial constraints."
  },
  {
    id: "csc210_174",
    chapter: 2,
    type: "mcq",
    difficulty: "medium",
    question: "Workspace layout is an example of which ergonomic consideration?",
    options: ["Cognitive Ergonomics", "Performance Ergonomics", "Physical Ergonomics", "Social Ergonomics"],
    answer: "Physical Ergonomics",
    explanation: "Workspace layout is a physical ergonomic consideration — physical ergonomics includes manual handling, movement and repetition, physical postures, and workspace layout."
  },
  {
    id: "csc210_175",
    chapter: 4,
    type: "shortanswer",
    difficulty: "medium",
    question: "How does Distributed Cognition explain the role of a GPS navigation system?",
    answer: "A GPS distributes cognition by handling route calculation and navigation decisions, offloading these cognitive tasks from the driver so they can focus on the physical driving task — the GPS acts as an extension of the driver's cognitive system.",
    explanation: "Distributed Cognition shows how tools like GPS extend human memory and reasoning, sharing the cognitive load of navigation across the person and the artifact."
  },
  {
    id: "csc210_176",
    chapter: 5,
    type: "truefalse",
    difficulty: "easy",
    question: "A button that looks clickable but is actually disabled is an example of a hidden affordance.",
    options: ["True", "False"],
    answer: "False",
    explanation: "A button that looks clickable but is disabled is a FALSE affordance — it misleads users by suggesting an action (clicking) that cannot actually be performed."
  },
  {
    id: "csc210_177",
    chapter: 6,
    type: "truefalse",
    difficulty: "hard",
    question: "Emotion detection in Affective Computing is perfectly accurate regardless of cultural differences.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Emotion detection is context-dependent — the same facial expression or tone might represent different emotions in different users or cultures, making 100% accuracy impossible."
  },
  {
    id: "csc210_178",
    chapter: 7,
    type: "truefalse",
    difficulty: "medium",
    question: "Interaction as 'Experience' focuses only on whether users can complete tasks efficiently.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Interaction as Experience goes beyond task completion to include emotions (frustration, satisfaction), aesthetics, engagement, and personal meaning — the full user experience."
  },
  {
    id: "csc210_179",
    chapter: 9,
    type: "mcq",
    difficulty: "hard",
    question: "Why might removing too many choices in an interface (extreme minimalism) be problematic?",
    options: [
      "It always improves usability",
      "Users may feel they lack control or cannot find essential options",
      "Fewer choices always confuse users",
      "Minimalism is never appropriate"
    ],
    answer: "Users may feel they lack control or cannot find essential options",
    explanation: "Extreme minimalism can frustrate users who need sufficient options to feel in control and accomplish their goals. Balance between simplicity and functionality is critical."
  },
  {
    id: "csc210_180",
    chapter: 10,
    type: "mcq",
    difficulty: "easy",
    question: "Which interaction process stage involves the user comparing the system's response with their original goal?",
    options: ["Perception of System State", "Interpretation of System State", "Evaluation of Outcome", "Action Specification"],
    answer: "Evaluation of Outcome",
    explanation: "In the Evaluation of Outcome stage, the user compares the system's response with their original goal to determine if the interaction was successful."
  },
  {
    id: "csc210_181",
    chapter: 12,
    type: "mcq",
    difficulty: "easy",
    question: "Amazon Alexa is mentioned as a platform for which type of interactive system development?",
    options: ["Mobile applications", "Web interfaces", "Voice-based interaction design", "Virtual reality systems"],
    answer: "Voice-based interaction design",
    explanation: "Amazon Alexa is a platform for developing voice-based interactive systems, representing a specialized tool for conversational/voice interaction design."
  },
  {
    id: "csc210_182",
    chapter: 1,
    type: "mcq",
    difficulty: "hard",
    question: "How does HCI contribute to making systems more accessible for people with disabilities?",
    options: [
      "By making interfaces more complex",
      "By providing features like screen readers, voice input, and high-contrast interfaces",
      "By requiring more user training",
      "By simplifying only the visual design"
    ],
    answer: "By providing features like screen readers, voice input, and high-contrast interfaces",
    explanation: "HCI accessibility includes screen readers for visually impaired users, voice input for users with mobility challenges, and high-contrast interfaces for better visibility."
  },
  {
    id: "csc210_183",
    chapter: 3,
    type: "mcq",
    difficulty: "medium",
    question: "In MHP, if a system requires rapid sequential inputs, which subsystem may become overloaded?",
    options: ["Perceptual System", "Cognitive System", "Motor System", "Visual System"],
    answer: "Motor System",
    explanation: "If a system requires too many rapid inputs, the motor system may become overloaded, leading to slower performance or errors — MHP helps designers avoid such bottlenecks."
  },
  {
    id: "csc210_184",
    chapter: 6,
    type: "shortanswer",
    difficulty: "hard",
    question: "What are the privacy and ethical concerns associated with Affective Computing?",
    answer: "Affective Computing often requires collecting sensitive personal data including emotional states from facial expressions, voice, and physiological signals. This raises concerns about privacy, user consent, data security, and the ethical use of emotional data without misinterpretation.",
    explanation: "Designers must combine affective computing with ethical guidelines, transparency, and user consent to address privacy risks and prevent inappropriate system responses."
  },
  {
    id: "csc210_185",
    chapter: 7,
    type: "mcq",
    difficulty: "medium",
    question: "The Interaction as 'Situated and Contextual' perspective argues that:",
    options: [
      "Interaction always follows the same patterns regardless of context",
      "Interaction is shaped by the physical environment, social context, and cultural expectations",
      "Interaction only depends on technical factors",
      "Context is irrelevant to interface design"
    ],
    answer: "Interaction is shaped by the physical environment, social context, and cultural expectations",
    explanation: "The Situated and Contextual perspective argues that interaction cannot be understood in isolation — it is shaped by physical environment, social context, and cultural norms."
  },
  {
    id: "csc210_186",
    chapter: 8,
    type: "shortanswer",
    difficulty: "medium",
    question: "Why is accessibility considered a principle of UCD rather than just a legal requirement?",
    answer: "Accessibility ensures systems are usable by diverse users including those with disabilities, broadening the user base and improving usability for everyone. UCD philosophy is that systems should be designed for all users, making accessibility integral to good design rather than a compliance checkbox.",
    explanation: "Accessible design features (like readable fonts, keyboard navigation) often improve usability for ALL users, making it a UCD principle rather than just a legal obligation."
  },
  {
    id: "csc210_187",
    chapter: 9,
    type: "truefalse",
    difficulty: "hard",
    question: "Interface design guidelines are strict laws that cannot be adapted based on context or platform.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Interface design guidelines are practical recommendations, not strict laws — unlike principles, guidelines are flexible and may vary depending on the system or platform."
  },
  {
    id: "csc210_188",
    chapter: 10,
    type: "mcq",
    difficulty: "hard",
    question: "Which interface effect is most critical in financial and healthcare applications where reliability is essential?",
    options: ["Aesthetic Appeal", "Trust and User Experience", "Animation and Visual Effects", "Speed of Loading"],
    answer: "Trust and User Experience",
    explanation: "Trust is especially critical in financial and healthcare applications where users need assurance of security and reliability — consistent, predictable, professional interfaces build this trust."
  },
  {
    id: "csc210_189",
    chapter: 11,
    type: "shortanswer",
    difficulty: "hard",
    question: "How does integrating UCD practices into Agile development improve outcomes?",
    answer: "Integrating UCD into Agile ensures user feedback is incorporated in each sprint, bridging the gap between technical functionality and user experience. Each iteration can address both technical requirements and usability issues, reducing costly redesigns later.",
    explanation: "Agile+UCD integration creates systems that are both technically functional and genuinely usable, as user testing informs each development iteration."
  },
  {
    id: "csc210_190",
    chapter: 12,
    type: "truefalse",
    difficulty: "medium",
    question: "Prototyping tools like Figma replace the need for actual programming frameworks like React.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Prototyping tools are for design and testing phases (creating mockups), while programming frameworks are for implementation (building actual systems). They serve different purposes and both are needed."
  },
  {
    id: "csc210_191",
    chapter: 1,
    type: "shortanswer",
    difficulty: "hard",
    question: "Explain why even a powerful system can fail if HCI principles are not applied.",
    answer: "Even powerful systems fail if users cannot understand or operate them effectively. HCI ensures systems align with human capabilities — if the interface is confusing, inefficient, or inaccessible, users will abandon it regardless of the underlying functionality.",
    explanation: "HCI recognizes that technology serves no purpose if users cannot effectively interact with it — usability and accessibility are as important as technical capability."
  },
  {
    id: "csc210_192",
    chapter: 2,
    type: "shortanswer",
    difficulty: "hard",
    question: "Explain why workspace layout is an important physical ergonomic consideration for software developers who use computers for long hours.",
    answer: "Poor workspace layout can cause repetitive strain injuries, poor posture, and fatigue. Proper monitor height, keyboard and mouse positioning, and chair support reduce physical strain, preventing injury and maintaining productivity over long work sessions.",
    explanation: "Physical ergonomics ensures the workspace is compatible with the user's size, strength, and physical capabilities, preventing health risks from prolonged computer use."
  },
  {
    id: "csc210_193",
    chapter: 3,
    type: "truefalse",
    difficulty: "easy",
    question: "GOMS is especially useful for predicting how expert users interact with systems they use repeatedly.",
    options: ["True", "False"],
    answer: "True",
    explanation: "GOMS is particularly useful for evaluating expert users who perform tasks repeatedly and efficiently, providing quantitative predictions of task completion times."
  },
  {
    id: "csc210_194",
    chapter: 5,
    type: "mcq",
    difficulty: "hard",
    question: "How does Hick's Law apply to a smartphone home screen design?",
    options: [
      "All apps should be displayed on one screen regardless of number",
      "Apps should be organized into folders and categories to reduce the number of choices visible at once",
      "The home screen should only have one app",
      "App icons should all be the same size"
    ],
    answer: "Apps should be organized into folders and categories to reduce the number of choices visible at once",
    explanation: "Hick's Law suggests organizing smartphone apps into folders and categories — reducing the number of visible choices at any time decreases cognitive load and decision time."
  },
  {
    id: "csc210_195",
    chapter: 6,
    type: "mcq",
    difficulty: "medium",
    question: "WhatsApp enhancing social presence through voice notes, emojis, and status indicators is an application of:",
    options: ["Media Richness Theory", "Social Presence Theory", "Affordance Theory", "Activity Theory"],
    answer: "Social Presence Theory",
    explanation: "WhatsApp's design with voice notes, emojis, and status indicators is designed to enhance social presence by compensating for lack of physical co-presence."
  },
  {
    id: "csc210_196",
    chapter: 7,
    type: "mcq",
    difficulty: "easy",
    question: "In interaction conceptualization, 'Interaction as Tool Use' views technology as:",
    options: [
      "A partner that converses with the user",
      "An instrument that helps users complete tasks efficiently",
      "A social environment for communication",
      "A physical object to be manipulated"
    ],
    answer: "An instrument that helps users complete tasks efficiently",
    explanation: "The Tool Use (Instrumental View) conceptualization sees interaction as using technology as a tool to achieve goals efficiently — the system 'gets out of the way' to enable task completion."
  },
  {
    id: "csc210_197",
    chapter: 8,
    type: "truefalse",
    difficulty: "medium",
    question: "Participatory design in UCD means users actively create solutions, not just provide feedback.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Participatory design is a UCD principle where users actively contribute to creating solutions — they are co-designers, not just passive feedback providers."
  },
  {
    id: "csc210_198",
    chapter: 9,
    type: "shortanswer",
    difficulty: "medium",
    question: "Why is 'form validation' an important interface design guideline?",
    answer: "Form validation prevents errors by checking user input in real-time before submission, providing clear error messages to guide correction. This implements Error Prevention and Recovery, reducing frustration and ensuring data quality.",
    explanation: "Good form validation catches errors early, guides users to correct them immediately, and prevents submission of invalid data — a critical usability feature."
  },
  {
    id: "csc210_199",
    chapter: 10,
    type: "mcq",
    difficulty: "medium",
    question: "Which stage of the interaction process is most affected by a confusing error message?",
    options: ["Goal Formation", "Action Execution", "Interpretation of System State", "Action Specification"],
    answer: "Interpretation of System State",
    explanation: "A confusing error message most affects the Interpretation of System State stage — users struggle to understand what went wrong and what to do next, widening the Gulf of Evaluation."
  },
  {
    id: "csc210_200",
    chapter: 12,
    type: "shortanswer",
    difficulty: "hard",
    question: "Why is choosing appropriate programming tools important for meeting both technical requirements and interaction design goals?",
    answer: "Appropriate tools ensure the system is performant, scalable, and maintainable while also enabling good UX — for example, React enables dynamic, responsive interfaces; Flutter supports cross-platform consistency; Figma enables design testing before costly implementation. Wrong tools lead to performance issues and poor user experience.",
    explanation: "Tool selection must align with platform requirements, user needs, system complexity, and team expertise to deliver systems that are both technically sound and user-friendly."
  }
];
