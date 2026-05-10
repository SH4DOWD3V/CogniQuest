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
      { number: 1, title: "Introduction to System Analysis and Design" },
      { number: 2, title: "Requirements Gathering" },
      { number: 3, title: "Modeling Techniques Part 1" },
      { number: 4, title: "Modeling Techniques Part 2" },
      { number: 5, title: "Introduction to Database Design" },
      { number: 6, title: "System Design Principles" },
      { number: 7, title: "System Implementation" },
      { number: 8, title: "Testing and Quality Assurance" },
      { number: 9, title: "System Deployment" },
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
