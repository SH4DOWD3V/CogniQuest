var CSC206_QUESTIONS = [

  // ─── CHAPTER 1: Introduction to Theory of Computation ────────────────────────
  {
    id: "csc206_001", chapter: 1, type: "mcq", difficulty: "easy",
    question: "What is computation?",
    options: [
      "The design of computer hardware",
      "The processing of information by the unlimited application of a finite set of operations or rules",
      "The study of programming languages",
      "The analysis of network protocols"
    ],
    answer: "The processing of information by the unlimited application of a finite set of operations or rules",
    explanation: "Computation is defined as the processing of information by the unlimited application of a finite set of operations or rules."
  },
  {
    id: "csc206_002", chapter: 1, type: "mcq", difficulty: "easy",
    question: "What is the Theory of Computation?",
    options: [
      "A branch of mathematics concerned with number theory",
      "A branch of theoretical computer science dealing with whether and how efficiently problems can be solved on a model of computation",
      "The study of computer networks",
      "A theory of programming language design"
    ],
    answer: "A branch of theoretical computer science dealing with whether and how efficiently problems can be solved on a model of computation",
    explanation: "The theory of computation deals with whether and how efficiently problems can be solved on a model of computation, using an algorithm."
  },
  {
    id: "csc206_003", chapter: 1, type: "mcq", difficulty: "easy",
    question: "Which of the following is NOT a desired property of a theory of computation?",
    options: ["Generality", "Abstraction", "Precision", "Complexity"],
    answer: "Complexity",
    explanation: "A good theory of computation should have generality, abstraction, and precision. Complexity is not listed as a desired property of the theory itself."
  },
  {
    id: "csc206_004", chapter: 1, type: "truefalse", difficulty: "easy",
    question: "The Theory of Computation provides independence from technology and applies to both the present and future.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Generality means independence from technology — the theory applies to the future as well as the present."
  },
  {
    id: "csc206_005", chapter: 1, type: "mcq", difficulty: "easy",
    question: "What does 'abstraction' mean in the context of the Theory of Computation?",
    options: [
      "Making the theory as complex as possible",
      "Suppressing inessential details",
      "Adding more details to a theory",
      "Proving formal mathematical theorems"
    ],
    answer: "Suppressing inessential details",
    explanation: "Abstraction means suppressing inessential details, allowing theories to focus on what is truly important."
  },
  {
    id: "csc206_006", chapter: 1, type: "mcq", difficulty: "medium",
    question: "Which of the following represents a 'negative result' in the Theory of Computation?",
    options: [
      "Proving that an algorithm is correct",
      "Verifying the design of a system",
      "Proving that there is no algorithm to solve some problem in a given setting",
      "Proving that a computation terminates"
    ],
    answer: "Proving that there is no algorithm to solve some problem in a given setting",
    explanation: "Negative results in the Theory of Computation are proofs that there is no algorithm to solve some problem in some setting with certain cost."
  },
  {
    id: "csc206_007", chapter: 1, type: "truefalse", difficulty: "easy",
    question: "Precision in the Theory of Computation means the ability to prove formal mathematical theorems.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Precision in the theory of computation allows researchers to prove formal mathematical theorems."
  },
  {
    id: "csc206_008", chapter: 1, type: "mcq", difficulty: "medium",
    question: "What are 'positive results' in the Theory of Computation?",
    options: [
      "Results showing that certain problems cannot be computed",
      "Results about the correctness of algorithms and system designs",
      "Results that disprove existing algorithms",
      "Results showing that computation is impossible"
    ],
    answer: "Results about the correctness of algorithms and system designs",
    explanation: "Positive results in the Theory of Computation deal with what can be computed — correctness of algorithms and system designs."
  },
  {
    id: "csc206_009", chapter: 1, type: "mcq", difficulty: "medium",
    question: "Which property of a theory allows it to apply to many different systems and be expressed simply, abstractly, and precisely?",
    options: ["Specificity", "Generality", "Complexity", "Formality"],
    answer: "Generality",
    explanation: "Generality refers to ideas that apply to many different systems and are expressed simply, abstractly, and precisely."
  },
  {
    id: "csc206_010", chapter: 1, type: "mcq", difficulty: "hard",
    question: "What is the relationship between algorithms and the Theory of Computation?",
    options: [
      "Algorithms are unrelated to the theory of computation",
      "The theory studies whether and how efficiently problems can be solved using an algorithm on a model of computation",
      "Algorithms are only relevant to software engineering",
      "The theory only studies algorithms that run in polynomial time"
    ],
    answer: "The theory studies whether and how efficiently problems can be solved using an algorithm on a model of computation",
    explanation: "The theory of computation specifically deals with whether and how efficiently problems can be solved on a model of computation using an algorithm."
  },

  // ─── CHAPTER 2: Regular Expressions ─────────────────────────────────────────
  {
    id: "csc206_011", chapter: 2, type: "mcq", difficulty: "easy",
    question: "What is a regular expression?",
    options: [
      "A programming language construct for loops",
      "A sequence of characters that defines a search pattern",
      "A type of finite automaton",
      "A formal grammar rule"
    ],
    answer: "A sequence of characters that defines a search pattern",
    explanation: "A regular expression (regex or regexp) is a sequence of characters that defines a search pattern, widely used for searching, matching, or manipulating strings."
  },
  {
    id: "csc206_012", chapter: 2, type: "mcq", difficulty: "easy",
    question: "What does the metacharacter '*' mean in a regular expression?",
    options: [
      "Matches exactly one occurrence",
      "Matches one or more occurrences",
      "Matches zero or more occurrences of the preceding character or group",
      "Matches any single character"
    ],
    answer: "Matches zero or more occurrences of the preceding character or group",
    explanation: "The * metacharacter matches zero or more occurrences of the preceding character or group."
  },
  {
    id: "csc206_013", chapter: 2, type: "mcq", difficulty: "easy",
    question: "Which metacharacter in regular expressions acts as 'OR'?",
    options: ["^", "$", "|", "."],
    answer: "|",
    explanation: "The | metacharacter acts as 'OR'. For example, cat|dog matches either 'cat' or 'dog'."
  },
  {
    id: "csc206_014", chapter: 2, type: "mcq", difficulty: "easy",
    question: "What does the escape sequence '\\d' match in a regular expression?",
    options: ["Any word character", "Any digit (0-9)", "Any whitespace", "Any non-digit"],
    answer: "Any digit (0-9)",
    explanation: "\\d is an escape sequence that matches any digit from 0 to 9."
  },
  {
    id: "csc206_015", chapter: 2, type: "mcq", difficulty: "easy",
    question: "What does the metacharacter '^' match in a regular expression?",
    options: ["The end of a string", "The start of a string", "Any single character", "Zero or more characters"],
    answer: "The start of a string",
    explanation: "The ^ metacharacter matches the start of a string."
  },
  {
    id: "csc206_016", chapter: 2, type: "truefalse", difficulty: "easy",
    question: "In a regular expression, [a-z] matches any lowercase letter.",
    options: ["True", "False"],
    answer: "True",
    explanation: "[a-z] is a character class that matches any lowercase letter from a to z."
  },
  {
    id: "csc206_017", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What language does the regular expression (0 ∪ 1)01* describe?",
    options: [
      "All binary strings starting with 0",
      "All binary strings starting with 0 or 1, having second symbol 0, and ending with zero or more 1s",
      "All binary strings containing 01",
      "All binary strings of even length"
    ],
    answer: "All binary strings starting with 0 or 1, having second symbol 0, and ending with zero or more 1s",
    explanation: "The expression (0∪1)01* describes binary strings that start with 0 or 1, have second symbol 0, and end with zero or more 1s."
  },
  {
    id: "csc206_018", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What does the quantifier {n,m} mean in a regular expression?",
    options: [
      "Exactly n times",
      "At least n times",
      "Between n and m times",
      "At most m times"
    ],
    answer: "Between n and m times",
    explanation: "The quantifier {n,m} specifies that the character or group must occur between n and m times."
  },
  {
    id: "csc206_019", chapter: 2, type: "mcq", difficulty: "medium",
    question: "Which regular expression identity states that R1∅ = ∅?",
    options: [
      "Concatenation with empty string gives identity",
      "Concatenation with empty language gives empty language",
      "Union with empty language gives the language itself",
      "Kleene closure of empty language gives epsilon"
    ],
    answer: "Concatenation with empty language gives empty language",
    explanation: "The identity R1∅ = ∅R1 = ∅ states that concatenating any language with the empty language gives the empty language."
  },
  {
    id: "csc206_020", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What is the language described by 1*01*01*?",
    options: [
      "Strings containing at least two 0s",
      "Strings containing exactly two 0s",
      "Strings starting with 1",
      "Strings ending with 0"
    ],
    answer: "Strings containing exactly two 0s",
    explanation: "1*01*01* describes the language {w : w contains exactly two 0s}."
  },
  {
    id: "csc206_021", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What does the regular expression ((0∪1)(0∪1))* describe?",
    options: [
      "All binary strings of odd length",
      "All binary strings of even length",
      "All binary strings",
      "Binary strings starting with 0"
    ],
    answer: "All binary strings of even length",
    explanation: "((0∪1)(0∪1))* describes the language {w : the length of w is even}."
  },
  {
    id: "csc206_022", chapter: 2, type: "mcq", difficulty: "hard",
    question: "Which regular expression identity states that ∅* = ε?",
    options: [
      "Identity 9",
      "Identity 10",
      "Identity 11",
      "Identity 16"
    ],
    answer: "Identity 9",
    explanation: "Identity 9 states that ∅* = ε. The Kleene closure of the empty set is the language containing only the empty string."
  },
  {
    id: "csc206_023", chapter: 2, type: "mcq", difficulty: "hard",
    question: "What does the regular expression 0(0∪1)*0 ∪ 1(0∪1)*1 ∪ 0 ∪ 1 describe?",
    options: [
      "Strings where the first and last symbols are equal",
      "All binary strings",
      "Strings of even length",
      "Strings containing 0 and 1"
    ],
    answer: "Strings where the first and last symbols are equal",
    explanation: "The expression 0(0∪1)*0 ∪ 1(0∪1)*1 ∪ 0 ∪ 1 describes {w : the first and last symbols of w are equal}."
  },
  {
    id: "csc206_024", chapter: 2, type: "truefalse", difficulty: "medium",
    question: "The regular expression 1*∅ describes the empty language ∅.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The regular expression 1*∅ describes the empty language because concatenating anything with ∅ gives ∅."
  },
  {
    id: "csc206_025", chapter: 2, type: "mcq", difficulty: "medium",
    question: "In the precedence rules of regular expressions, which operator has the highest precedence?",
    options: ["Union (|)", "Concatenation", "Kleene Star (*)", "Grouping with parentheses"],
    answer: "Kleene Star (*)",
    explanation: "Kleene Star (*) and Plus (+) have the highest precedence, followed by concatenation, then union (|) which has the lowest precedence."
  },
  {
    id: "csc206_026", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What does \\w match in a regular expression?",
    options: [
      "Any whitespace character",
      "Any word character (letters, digits, or underscore)",
      "Any non-word character",
      "Any digit"
    ],
    answer: "Any word character (letters, digits, or underscore)",
    explanation: "\\w matches any word character, which includes letters, digits, or underscore."
  },
  {
    id: "csc206_027", chapter: 2, type: "mcq", difficulty: "easy",
    question: "Which of the following is a valid application of regular expressions?",
    options: [
      "Database management",
      "Memory allocation",
      "Data validation such as email format checking",
      "Process scheduling"
    ],
    answer: "Data validation such as email format checking",
    explanation: "Regular expressions are widely used for data validation, such as checking if an email address or phone number is in the correct format."
  },
  {
    id: "csc206_028", chapter: 2, type: "mcq", difficulty: "hard",
    question: "According to the formal definition, which of the following is a base case for regular expressions over alphabet Σ?",
    options: [
      "R1 ∪ R2 where R1 and R2 are regular expressions",
      "ε is a regular expression",
      "R* where R is a regular expression",
      "R1R2 where R1 and R2 are regular expressions"
    ],
    answer: "ε is a regular expression",
    explanation: "In the formal inductive definition, ε and ∅ are base cases, and for each a ∈ Σ, a is a regular expression. The union, concatenation, and Kleene star are inductive cases."
  },
  {
    id: "csc206_029", chapter: 2, type: "mcq", difficulty: "hard",
    question: "What does the regular expression identity (R1 ∪ R2)* = (R1*R2)*R1* state?",
    options: [
      "Union distributes over concatenation",
      "The Kleene closure of a union equals the Kleene closure built from individual closures",
      "Concatenation is commutative",
      "Union and intersection are equivalent"
    ],
    answer: "The Kleene closure of a union equals the Kleene closure built from individual closures",
    explanation: "Identity 16 states (R1 ∪ R2)* = (R1*R2)*R1* = (R2*R1)*R2*, showing how the closure of a union can be decomposed."
  },
  {
    id: "csc206_030", chapter: 2, type: "truefalse", difficulty: "medium",
    question: "Regular expressions are equivalent to regular languages — RE = RL.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Regular expressions (RE) are exactly equivalent to regular languages (RL). Every regular expression describes a regular language and vice versa."
  },

  // ─── CHAPTER 3: Language Operations ─────────────────────────────────────────
  {
    id: "csc206_031", chapter: 3, type: "mcq", difficulty: "easy",
    question: "What are the three main operations performed on languages?",
    options: [
      "Union, intersection, and complement",
      "Union, concatenation, and Kleene closure",
      "Concatenation, difference, and intersection",
      "Kleene closure, complement, and union"
    ],
    answer: "Union, concatenation, and Kleene closure",
    explanation: "The three main operations on languages are union, concatenation, and Kleene closure."
  },
  {
    id: "csc206_032", chapter: 3, type: "mcq", difficulty: "easy",
    question: "How is the union of languages A and B defined?",
    options: [
      "A ∪ B = {w : w ∈ A and w ∈ B}",
      "A ∪ B = {w : w ∈ A or w ∈ B}",
      "A ∪ B = {ww' : w ∈ A and w' ∈ B}",
      "A ∪ B = {w : w ∈ A and w ∉ B}"
    ],
    answer: "A ∪ B = {w : w ∈ A or w ∈ B}",
    explanation: "The union of A and B is defined as A ∪ B = {w : w ∈ A or w ∈ B}."
  },
  {
    id: "csc206_033", chapter: 3, type: "mcq", difficulty: "easy",
    question: "How is the concatenation of languages A and B defined?",
    options: [
      "AB = {w : w ∈ A or w ∈ B}",
      "AB = {ww' : w ∈ A and w' ∈ B}",
      "AB = {w : w ∈ A and w ∈ B}",
      "AB = {w : w ∈ A and length(w) > 0}"
    ],
    answer: "AB = {ww' : w ∈ A and w' ∈ B}",
    explanation: "Concatenation AB is the set of all strings obtained by taking a string w in A and a string w' in B and putting them together: AB = {ww' : w ∈ A and w' ∈ B}."
  },
  {
    id: "csc206_034", chapter: 3, type: "mcq", difficulty: "easy",
    question: "What is always included in the Kleene closure A* of any language A?",
    options: ["The alphabet Σ", "The empty string ε", "All strings of length 1", "The complement of A"],
    answer: "The empty string ε",
    explanation: "When k = 0 in the definition of A*, it corresponds to the empty string ε, so ε ∈ A* always."
  },
  {
    id: "csc206_035", chapter: 3, type: "mcq", difficulty: "medium",
    question: "Given A = {0, 01} and B = {1, 10}, what is A ∪ B?",
    options: [
      "{0, 1, 01, 10}",
      "{01, 010, 011, 0110}",
      "{0, 01}",
      "{1, 10}"
    ],
    answer: "{0, 1, 01, 10}",
    explanation: "A ∪ B = {0, 01, 1, 10} — all strings that belong to either A or B."
  },
  {
    id: "csc206_036", chapter: 3, type: "mcq", difficulty: "medium",
    question: "Given A = {0, 01} and B = {1, 10}, what is AB (concatenation)?",
    options: [
      "{0, 01, 1, 10}",
      "{01, 010, 011, 0110}",
      "{ε, 0, 01, 00}",
      "{1, 10, 011}"
    ],
    answer: "{01, 010, 011, 0110}",
    explanation: "AB = {01, 010, 011, 0110} — all strings formed by concatenating a string from A with a string from B."
  },
  {
    id: "csc206_037", chapter: 3, type: "mcq", difficulty: "medium",
    question: "If Σ = {0, 1}, what does Σ* represent?",
    options: [
      "All binary strings of length 1",
      "The set of all binary strings including the empty string",
      "All binary strings of even length",
      "All strings over the alphabet excluding the empty string"
    ],
    answer: "The set of all binary strings including the empty string",
    explanation: "If Σ = {0, 1}, Σ* is the set of all binary strings including the empty string."
  },
  {
    id: "csc206_038", chapter: 3, type: "truefalse", difficulty: "medium",
    question: "Σ² over the binary alphabet {0,1} contains exactly 4 strings: {00, 01, 10, 11}.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Σ² = {w | w is a string over Σ and |w| = 2}. For {0,1}, Σ² = {00, 01, 10, 11}."
  },
  {
    id: "csc206_039", chapter: 3, type: "mcq", difficulty: "hard",
    question: "What is A⁰ for any language A?",
    options: [
      "The empty language ∅",
      "The language A itself",
      "The set containing only the empty string {ε}",
      "The complement of A"
    ],
    answer: "The set containing only the empty string {ε}",
    explanation: "By definition, A⁰ = {ε} for any language A — the zero-fold concatenation of a language is the set containing only the empty string."
  },
  {
    id: "csc206_040", chapter: 3, type: "mcq", difficulty: "medium",
    question: "What does Σ³ contain for the binary alphabet {0,1}?",
    options: [
      "{0, 1}",
      "{00, 01, 10, 11}",
      "{000, 001, 010, 011, 100, 101, 110, 111}",
      "{ε, 0, 1}"
    ],
    answer: "{000, 001, 010, 011, 100, 101, 110, 111}",
    explanation: "Σ³ contains all strings of length 3 over {0,1}: {000, 001, 010, 011, 100, 101, 110, 111}."
  },

  // ─── CHAPTER 4: Formal Grammars and Chomsky Hierarchy ────────────────────────
  {
    id: "csc206_041", chapter: 4, type: "mcq", difficulty: "easy",
    question: "What is formal grammar?",
    options: [
      "A set of rules that defines the syntax of formal languages",
      "A programming paradigm for functional languages",
      "A method for compiling programs",
      "A type of database schema"
    ],
    answer: "A set of rules that defines the syntax of formal languages",
    explanation: "Formal grammar refers to a set of rules that defines the syntax of formal languages — mathematical constructs used in computer science to model and analyze computation."
  },
  {
    id: "csc206_042", chapter: 4, type: "mcq", difficulty: "easy",
    question: "Who is the Chomsky Hierarchy named after?",
    options: ["Alan Turing", "Noam Chomsky", "John von Neumann", "Claude Shannon"],
    answer: "Noam Chomsky",
    explanation: "The Chomsky Hierarchy is named after linguist Noam Chomsky and classifies formal grammars into four types."
  },
  {
    id: "csc206_043", chapter: 4, type: "mcq", difficulty: "easy",
    question: "How many types of grammar are defined in the Chomsky Hierarchy?",
    options: ["2", "3", "4", "5"],
    answer: "4",
    explanation: "The Chomsky Hierarchy defines four types of grammar: Type-0 (Unrestricted), Type-1 (Context-Sensitive), Type-2 (Context-Free), and Type-3 (Regular)."
  },
  {
    id: "csc206_044", chapter: 4, type: "mcq", difficulty: "easy",
    question: "What type of grammar is recognized by finite automata?",
    options: ["Type-0", "Type-1", "Type-2", "Type-3"],
    answer: "Type-3",
    explanation: "Type-3 Grammar (Regular Grammar) is the simplest type and is recognized by finite automata."
  },
  {
    id: "csc206_045", chapter: 4, type: "mcq", difficulty: "easy",
    question: "Which type of grammar generates context-free languages and is recognized by pushdown automata?",
    options: ["Type-0", "Type-1", "Type-2", "Type-3"],
    answer: "Type-2",
    explanation: "Type-2 Grammar (Context-Free Grammar) generates context-free languages that can be parsed by a pushdown automaton (PDA)."
  },
  {
    id: "csc206_046", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What is a Type-0 Grammar also known as?",
    options: ["Context-Sensitive Grammar", "Regular Grammar", "Unrestricted Grammar", "Context-Free Grammar"],
    answer: "Unrestricted Grammar",
    explanation: "Type-0 Grammar is also known as Unrestricted Grammar — it imposes no restrictions on production rules and can generate recursively enumerable languages."
  },
  {
    id: "csc206_047", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What computational model is equivalent to Type-0 Grammar?",
    options: ["Finite Automaton", "Pushdown Automaton", "Linear Bounded Automaton", "Turing Machine"],
    answer: "Turing Machine",
    explanation: "Type-0 (Unrestricted) Grammar aligns with Turing machines — the most powerful computational model."
  },
  {
    id: "csc206_048", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What is the production rule format for Type-1 (Context-Sensitive) Grammar?",
    options: [
      "A → γ",
      "αAβ → αγβ",
      "A → aB or A → a",
      "α → β with no restrictions"
    ],
    answer: "αAβ → αγβ",
    explanation: "Type-1 Grammar rules follow the format αAβ → αγβ, where A is a non-terminal and its replacement depends on its surrounding context (α and β)."
  },
  {
    id: "csc206_049", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What computational model is equivalent to Type-1 (Context-Sensitive) Grammar?",
    options: ["Finite Automaton", "Pushdown Automaton", "Linear Bounded Automaton", "Turing Machine"],
    answer: "Linear Bounded Automaton",
    explanation: "Context-Sensitive Grammars are equivalent in computational power to a Linear Bounded Automaton (LBA)."
  },
  {
    id: "csc206_050", chapter: 4, type: "truefalse", difficulty: "medium",
    question: "In Type-1 Grammar, the length of the right-hand side of a production rule must always be greater than or equal to the length of the left-hand side.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Type-1 Grammar has the non-contracting (non-shrinking) property: |left-hand side| ≤ |right-hand side|."
  },
  {
    id: "csc206_051", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What language does the CFG with rules S → aSb | ab generate?",
    options: [
      "{aⁿbⁿ | n ≥ 0}",
      "{aⁿbⁿ | n ≥ 1}",
      "{aⁿbⁿcⁿ | n ≥ 1}",
      "{anb | n ≥ 1}"
    ],
    answer: "{aⁿbⁿ | n ≥ 1}",
    explanation: "The CFG with S → aSb | ab generates the language {aⁿbⁿ | n ≥ 1} — strings with equal numbers of a's followed by b's."
  },
  {
    id: "csc206_052", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What production rule format does a right-linear Regular Grammar follow?",
    options: [
      "A → Ba or A → a",
      "A → aB or A → a",
      "αAβ → αγβ",
      "A → γ (no restrictions)"
    ],
    answer: "A → aB or A → a",
    explanation: "A right-linear grammar follows the format A → aB or A → a, where A and B are non-terminals and a is a terminal."
  },
  {
    id: "csc206_053", chapter: 4, type: "mcq", difficulty: "hard",
    question: "What is a Type-0 Grammar defined as?",
    options: [
      "G = (N, Σ, P, S) with rules A → γ only",
      "G = (N, Σ, P, S) with rules of form αAβ → αγβ",
      "G = (N, Σ, P, S) with no restrictions on production rules α → β where |α| > 0",
      "G = (N, Σ, P, S) with rules A → aB only"
    ],
    answer: "G = (N, Σ, P, S) with no restrictions on production rules α → β where |α| > 0",
    explanation: "A Type-0 grammar G = (N, Σ, P, S) has production rules α → β where α must not be empty (|α| > 0), but there are no other restrictions."
  },
  {
    id: "csc206_054", chapter: 4, type: "mcq", difficulty: "hard",
    question: "What language is generated by the Type-0 grammar with S → aSb | c?",
    options: [
      "{aⁿbⁿ | n ≥ 1}",
      "{aⁿcbⁿ | n ≥ 1}",
      "{aⁿbⁿcⁿ | n ≥ 1}",
      "{anb | n ≥ 0}"
    ],
    answer: "{aⁿcbⁿ | n ≥ 1}",
    explanation: "The grammar with S → aSb | c generates L = {aⁿcbⁿ | n ≥ 1}. Starting from S, applying S → aSb n times and then S → c gives aⁿcbⁿ."
  },
  {
    id: "csc206_055", chapter: 4, type: "truefalse", difficulty: "easy",
    question: "Type-3 (Regular) Grammar is the most restrictive type in the Chomsky Hierarchy.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Type-3 Grammar (Regular Grammar) is the most restrictive type in the Chomsky Hierarchy, generating the simplest class of languages."
  },
  {
    id: "csc206_056", chapter: 4, type: "mcq", difficulty: "hard",
    question: "In a Type-1 Grammar derivation of aabbcc, which step replaces CB with BC?",
    options: [
      "The first step",
      "After applying S → aSBC twice",
      "After applying S → aBC",
      "The rearrangement step to ensure proper ordering"
    ],
    answer: "The rearrangement step to ensure proper ordering",
    explanation: "After generating aaBCBC from the grammar, the rule CB → BC is applied to rearrange the symbols into the correct order aaBBCC, which is a context-sensitive operation."
  },
  {
    id: "csc206_057", chapter: 4, type: "mcq", difficulty: "hard",
    question: "Which language can be generated by a Type-1 Grammar but NOT by a Type-2 (CFG)?",
    options: [
      "{aⁿbⁿ | n ≥ 1}",
      "{aⁿbⁿcⁿ | n ≥ 1}",
      "{anb | n ≥ 1}",
      "{w | w is a palindrome}"
    ],
    answer: "{aⁿbⁿcⁿ | n ≥ 1}",
    explanation: "{aⁿbⁿcⁿ | n ≥ 1} is a context-sensitive language that cannot be generated by a CFG. It requires equal numbers of a, b, and c."
  },
  {
    id: "csc206_058", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What is parsing in the context of formal grammar?",
    options: [
      "The process of generating new grammar rules",
      "The process of analyzing a string to determine if it conforms to the rules of a formal grammar",
      "The process of compiling code into machine language",
      "The process of minimizing a finite automaton"
    ],
    answer: "The process of analyzing a string to determine if it conforms to the rules of a formal grammar",
    explanation: "Parsing is the process of analyzing a string to determine if it conforms to the rules of a formal grammar, constructing a parse tree to represent the syntactic structure."
  },
  {
    id: "csc206_059", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What type of parsing begins with the root (start symbol) and tries to derive the input string?",
    options: ["Bottom-Up Parsing", "Top-Down Parsing", "Context-Free Parsing", "Regular Parsing"],
    answer: "Top-Down Parsing",
    explanation: "Top-Down Parsing begins with the root (start symbol) and tries to derive the input string by applying grammar rules, such as Recursive Descent Parsing."
  },
  {
    id: "csc206_060", chapter: 4, type: "mcq", difficulty: "medium",
    question: "Which parsing algorithm is used for context-free grammars?",
    options: ["Shift-Reduce Parsing", "CYK Algorithm", "Regular Parsing", "All of the above"],
    answer: "CYK Algorithm",
    explanation: "The CYK algorithm (Cocke-Younger-Kasami) and Earley parser can efficiently parse context-free grammars using pushdown automata."
  },

  // ─── CHAPTER 5: Deterministic Finite Automata (DFA) ──────────────────────────
  {
    id: "csc206_061", chapter: 5, type: "mcq", difficulty: "easy",
    question: "What is a Deterministic Finite Automaton (DFA)?",
    options: [
      "An automaton that can be in multiple states simultaneously",
      "A fundamental model of computation used to recognize regular languages with uniquely determined transitions",
      "An automaton with unlimited memory",
      "A model that uses a stack for memory"
    ],
    answer: "A fundamental model of computation used to recognize regular languages with uniquely determined transitions",
    explanation: "A DFA is a fundamental model of computation used to recognize regular languages. Its transitions are uniquely determined by the current state and input symbol."
  },
  {
    id: "csc206_062", chapter: 5, type: "mcq", difficulty: "easy",
    question: "A DFA is formally defined as a 5-tuple. Which of the following correctly represents it?",
    options: [
      "(Q, Σ, δ, q0, F)",
      "(Q, Σ, Γ, δ, q0, Z, F)",
      "(Q, Σ, δ, q0, F, Z)",
      "(N, Σ, P, S)"
    ],
    answer: "(Q, Σ, δ, q0, F)",
    explanation: "A DFA is formally defined as a 5-tuple (Q, Σ, δ, q0, F): states, alphabet, transition function, initial state, and accept states."
  },
  {
    id: "csc206_063", chapter: 5, type: "mcq", difficulty: "easy",
    question: "In a DFA, what does the transition function δ map?",
    options: [
      "Q × Σ → P(Q)",
      "Q × Σ → Q",
      "Q × Γ → Q × Γ × {L, R}",
      "Q × Σ → Q × Γ*"
    ],
    answer: "Q × Σ → Q",
    explanation: "In a DFA, the transition function δ: Q × Σ → Q maps a state and input symbol to exactly one next state (deterministic)."
  },
  {
    id: "csc206_064", chapter: 5, type: "truefalse", difficulty: "easy",
    question: "In a DFA, a state may have multiple transitions for the same input symbol.",
    options: ["True", "False"],
    answer: "False",
    explanation: "In a DFA, each state has exactly one transition for each input symbol — this is what makes it deterministic."
  },
  {
    id: "csc206_065", chapter: 5, type: "mcq", difficulty: "easy",
    question: "How is the initial state represented in a DFA state diagram?",
    options: [
      "Double circles",
      "An empty single incoming arc",
      "A dashed circle",
      "A square"
    ],
    answer: "An empty single incoming arc",
    explanation: "The initial state in a DFA state diagram is denoted by an empty single incoming arc (an arrow pointing to it from nowhere)."
  },
  {
    id: "csc206_066", chapter: 5, type: "mcq", difficulty: "easy",
    question: "How are accepting (final) states represented in a DFA state diagram?",
    options: ["Single circles", "Double circles", "Dashed circles", "Squares"],
    answer: "Double circles",
    explanation: "In a DFA state diagram, accepting/final states are indicated by double circles."
  },
  {
    id: "csc206_067", chapter: 5, type: "mcq", difficulty: "medium",
    question: "Which of the following is a key application of DFAs?",
    options: [
      "Simulating neural networks",
      "Lexical analysis in compilers to tokenize programming languages",
      "Performing arithmetic operations",
      "Memory allocation in operating systems"
    ],
    answer: "Lexical analysis in compilers to tokenize programming languages",
    explanation: "DFAs are used in compilers for lexical analysis — tokenizing programming languages during the compilation process."
  },
  {
    id: "csc206_068", chapter: 5, type: "truefalse", difficulty: "medium",
    question: "DFAs do not store additional information beyond their current state (memoryless).",
    options: ["True", "False"],
    answer: "True",
    explanation: "DFAs are memoryless — they do not store additional information beyond their current state, unlike automata with auxiliary memory."
  },
  {
    id: "csc206_069", chapter: 5, type: "mcq", difficulty: "medium",
    question: "In a DFA, when is an input string accepted?",
    options: [
      "When the machine reads at least one symbol",
      "When the machine ends in an accepting state after processing the entire input",
      "When the machine has visited all states",
      "When the input contains only valid alphabet symbols"
    ],
    answer: "When the machine ends in an accepting state after processing the entire input",
    explanation: "A DFA accepts an input string if it ends in an accepting state after processing the entire input; otherwise, it is rejected."
  },
  {
    id: "csc206_070", chapter: 5, type: "mcq", difficulty: "medium",
    question: "What is the graphical representation of a DFA called?",
    options: ["Syntax tree", "State diagram (digraph)", "Parse tree", "Transition table"],
    answer: "State diagram (digraph)",
    explanation: "A DFA is represented by digraphs called state diagrams, where vertices represent states and arcs labeled with input symbols show the transitions."
  },
  {
    id: "csc206_071", chapter: 5, type: "mcq", difficulty: "hard",
    question: "In a DFA with Σ = {a, b}, if q0 is the start state and only q0 is an accept state with δ(q0,a) = q1, δ(q1,a) = q0, δ(q0,b) = q0, δ(q1,b) = q1, which strings are accepted?",
    options: [
      "All strings containing 'a'",
      "All strings with an even number of 'a's",
      "All strings ending in 'a'",
      "All strings of even length"
    ],
    answer: "All strings with an even number of 'a's",
    explanation: "Since q0 is the only accept state and each 'a' toggles between q0 and q1, the DFA accepts strings with an even number of 'a's (including zero)."
  },
  {
    id: "csc206_072", chapter: 5, type: "mcq", difficulty: "hard",
    question: "Which component of the DFA 5-tuple represents the set of states where the machine accepts an input?",
    options: ["Q", "Σ", "q0", "F"],
    answer: "F",
    explanation: "F is the set of final/accepting states of Q (F ⊆ Q). The DFA accepts an input if it ends processing in a state in F."
  },
  {
    id: "csc206_073", chapter: 5, type: "truefalse", difficulty: "medium",
    question: "DFAs can be used for pattern matching in search engines.",
    options: ["True", "False"],
    answer: "True",
    explanation: "DFAs are employed in searching and matching strings, such as in text editors or search engines — one of their key applications."
  },
  {
    id: "csc206_074", chapter: 5, type: "mcq", difficulty: "medium",
    question: "The term 'Deterministic' in DFA means:",
    options: [
      "The automaton can be in multiple states at once",
      "Every state has exactly one transition for each symbol in the input alphabet",
      "The automaton uses a stack for memory",
      "The automaton has an infinite number of states"
    ],
    answer: "Every state has exactly one transition for each symbol in the input alphabet",
    explanation: "Deterministic means every state has exactly one transition for each symbol in the input alphabet, ensuring no ambiguity in processing."
  },
  {
    id: "csc206_075", chapter: 5, type: "mcq", difficulty: "easy",
    question: "What does q0 represent in a DFA?",
    options: [
      "The final accepting state",
      "The initial state from where any input is processed",
      "The dead state",
      "Any state in Q"
    ],
    answer: "The initial state from where any input is processed",
    explanation: "q0 is the initial state from where any input is processed (q0 ∈ Q)."
  },

  // ─── CHAPTER 6: Non-Deterministic Finite Automata (NFA) ──────────────────────
  {
    id: "csc206_076", chapter: 6, type: "mcq", difficulty: "easy",
    question: "What is an NFA?",
    options: [
      "An automaton with exactly one transition per state per input",
      "A finite state machine that allows multiple possible transitions for a given input from a state",
      "An automaton that uses a stack",
      "An automaton with infinite states"
    ],
    answer: "A finite state machine that allows multiple possible transitions for a given input from a state",
    explanation: "An NFA (Non-deterministic Finite Automaton) allows multiple possible transitions for a given input from a state — it can 'guess' its way through inputs."
  },
  {
    id: "csc206_077", chapter: 6, type: "mcq", difficulty: "easy",
    question: "What does the transition function of an NFA map to?",
    options: [
      "Q × Σ → Q",
      "Q × Σ → P(Q) (power set of Q)",
      "Q × Γ → Q × Γ*",
      "Q × Σ → {accept, reject}"
    ],
    answer: "Q × Σ → P(Q) (power set of Q)",
    explanation: "In an NFA, δ: Q × Σ → P(Q), meaning an input symbol can lead to multiple possible states (a subset of Q)."
  },
  {
    id: "csc206_078", chapter: 6, type: "truefalse", difficulty: "easy",
    question: "An NFA accepts an input string if ANY path through the states ends in an accepting state.",
    options: ["True", "False"],
    answer: "True",
    explanation: "An NFA accepts an input string if at least one path through the states ends in an accepting state."
  },
  {
    id: "csc206_079", chapter: 6, type: "mcq", difficulty: "easy",
    question: "What is a special feature of NFAs not present in DFAs?",
    options: [
      "Multiple accepting states",
      "Epsilon (ε) transitions — transitions without consuming input",
      "A start state",
      "A finite set of states"
    ],
    answer: "Epsilon (ε) transitions — transitions without consuming input",
    explanation: "NFAs can have epsilon (ε or λ) transitions, allowing the automaton to change states without consuming any input symbol."
  },
  {
    id: "csc206_080", chapter: 6, type: "truefalse", difficulty: "medium",
    question: "Every NFA can be converted into an equivalent DFA.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Any NFA can be converted into an equivalent DFA using the subset construction method. They recognize the same class of languages."
  },
  {
    id: "csc206_081", chapter: 6, type: "mcq", difficulty: "medium",
    question: "What method is used to convert an NFA to a DFA?",
    options: [
      "CYK algorithm",
      "Subset construction method",
      "Pumping lemma",
      "Turing reduction"
    ],
    answer: "Subset construction method",
    explanation: "Any NFA can be converted into an equivalent DFA using the subset construction method."
  },
  {
    id: "csc206_082", chapter: 6, type: "mcq", difficulty: "medium",
    question: "Which of the following is TRUE about the relationship between NFAs and DFAs?",
    options: [
      "NFAs are more powerful than DFAs — they recognize more languages",
      "DFAs are more powerful — they recognize more languages",
      "Every DFA is an NFA but not every NFA is a DFA",
      "NFAs and DFAs recognize completely different classes of languages"
    ],
    answer: "Every DFA is an NFA but not every NFA is a DFA",
    explanation: "Every DFA is an NFA (a special case with exactly one transition per state per symbol) but not vice versa. However, they recognize the same languages."
  },
  {
    id: "csc206_083", chapter: 6, type: "mcq", difficulty: "medium",
    question: "Why do we convert NFAs to DFAs in practice?",
    options: [
      "DFAs recognize more languages than NFAs",
      "DFAs are simpler to implement and process inputs deterministically in a single pass",
      "NFAs cannot handle epsilon transitions",
      "DFAs use less memory than NFAs"
    ],
    answer: "DFAs are simpler to implement and process inputs deterministically in a single pass",
    explanation: "DFAs are converted from NFAs for efficiency — DFAs have exactly one transition per state per symbol, making them simpler and faster to execute in a single pass."
  },
  {
    id: "csc206_084", chapter: 6, type: "mcq", difficulty: "medium",
    question: "Which application uses NFAs for pattern matching with regular expressions?",
    options: [
      "Operating system scheduling",
      "Regular expression engines",
      "Database management",
      "Memory management"
    ],
    answer: "Regular expression engines",
    explanation: "NFAs are used to implement regular expression engines — patterns defined by regular expressions are represented as NFAs."
  },
  {
    id: "csc206_085", chapter: 6, type: "mcq", difficulty: "hard",
    question: "In an NFA, if a state has no transition for a given input, what happens?",
    options: [
      "The NFA crashes",
      "That particular computation path dies (fails to accept)",
      "The NFA stays in the same state",
      "The NFA moves to the start state"
    ],
    answer: "That particular computation path dies (fails to accept)",
    explanation: "In an NFA, if a state has no transition for a given input, that particular computation path dies — but other paths may still lead to acceptance."
  },
  {
    id: "csc206_086", chapter: 6, type: "mcq", difficulty: "hard",
    question: "What does the subset construction for NFA to DFA conversion do?",
    options: [
      "Creates one DFA state for each subset of NFA states",
      "Removes all epsilon transitions only",
      "Adds more states to the NFA",
      "Converts grammar rules to automata"
    ],
    answer: "Creates one DFA state for each subset of NFA states",
    explanation: "The subset construction method creates one DFA state for each subset of NFA states, tracking all possible NFA states the machine could be in."
  },
  {
    id: "csc206_087", chapter: 6, type: "mcq", difficulty: "medium",
    question: "Which field uses NFAs in Intrusion Detection Systems to match patterns of malicious traffic?",
    options: ["Game Design", "Network Security", "Artificial Intelligence", "Lexical Analysis"],
    answer: "Network Security",
    explanation: "NFAs are used in Intrusion Detection Systems (IDS) to match patterns of malicious traffic or attack signatures efficiently."
  },
  {
    id: "csc206_088", chapter: 6, type: "truefalse", difficulty: "medium",
    question: "NFAs and DFAs recognize exactly the same class of languages — regular languages.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Despite the non-deterministic nature of NFAs, they are equivalent to DFAs in computational capability — both recognize the set of regular languages."
  },
  {
    id: "csc206_089", chapter: 6, type: "mcq", difficulty: "easy",
    question: "What is a key difference between DFA and NFA transition functions?",
    options: [
      "DFA uses stack memory; NFA does not",
      "DFA maps to a single next state; NFA maps to a set of possible next states",
      "DFA has epsilon transitions; NFA does not",
      "DFA has no accepting states; NFA does"
    ],
    answer: "DFA maps to a single next state; NFA maps to a set of possible next states",
    explanation: "DFA: δ: Q × Σ → Q (single state). NFA: δ: Q × Σ → P(Q) (set of states). This is the fundamental difference."
  },
  {
    id: "csc206_090", chapter: 6, type: "mcq", difficulty: "medium",
    question: "During lexical analysis using NFAs, what typically happens after an NFA is built?",
    options: [
      "The NFA is used directly for matching",
      "The NFA is converted to a DFA for efficient matching",
      "The NFA is discarded and regular expressions are used instead",
      "The NFA is converted to a pushdown automaton"
    ],
    answer: "The NFA is converted to a DFA for efficient matching",
    explanation: "In lexical analysis, an NFA is created for token patterns and then converted to a DFA for efficient matching of token patterns in source code."
  },

  // ─── CHAPTER 7: Pushdown Automata (PDA) ──────────────────────────────────────
  {
    id: "csc206_091", chapter: 7, type: "mcq", difficulty: "easy",
    question: "What additional memory component does a Pushdown Automaton (PDA) have compared to a finite automaton?",
    options: ["An infinite tape", "A queue", "A stack", "An additional set of states"],
    answer: "A stack",
    explanation: "A PDA extends a finite state machine by adding a stack as auxiliary memory, enabling it to handle context-free languages."
  },
  {
    id: "csc206_092", chapter: 7, type: "mcq", difficulty: "easy",
    question: "What is the stack operation order in a PDA?",
    options: ["First-In, First-Out (FIFO)", "Last-In, First-Out (LIFO)", "Random access", "Priority-based"],
    answer: "Last-In, First-Out (LIFO)",
    explanation: "The stack in a PDA operates on a Last-In, First-Out (LIFO) basis — only the top element can be accessed, pushed, or popped."
  },
  {
    id: "csc206_093", chapter: 7, type: "mcq", difficulty: "easy",
    question: "A PDA is formally defined as a 7-tuple. Which is correct?",
    options: [
      "(Q, Σ, δ, q0, F)",
      "(Q, Σ, Γ, δ, q0, Z, F)",
      "(Q, Σ, P, S)",
      "(Q, T, E, q0, ML, MR, S, F)"
    ],
    answer: "(Q, Σ, Γ, δ, q0, Z, F)",
    explanation: "A PDA is formally defined as a 7-tuple (Q, Σ, Γ, δ, q0, Z, F): states, input alphabet, stack alphabet, transition function, initial state, initial stack symbol, and accepting states."
  },
  {
    id: "csc206_094", chapter: 7, type: "mcq", difficulty: "easy",
    question: "What class of languages does a PDA recognize?",
    options: ["Regular languages", "Context-free languages", "Context-sensitive languages", "Recursively enumerable languages"],
    answer: "Context-free languages",
    explanation: "A PDA recognizes all context-free languages (CFLs), such as balanced parentheses and arithmetic expressions."
  },
  {
    id: "csc206_095", chapter: 7, type: "mcq", difficulty: "medium",
    question: "In a PDA, what three things does each transition depend on?",
    options: [
      "The current state, the input string, and the stack size",
      "The current state, the current input symbol, and the symbol at the top of the stack",
      "The current state, the entire stack, and the next state",
      "The input symbol, the stack bottom, and the accepting state"
    ],
    answer: "The current state, the current input symbol, and the symbol at the top of the stack",
    explanation: "Each transition in a PDA depends on: (1) the current state, (2) the current input symbol (or ε), and (3) the symbol at the top of the stack."
  },
  {
    id: "csc206_096", chapter: 7, type: "mcq", difficulty: "medium",
    question: "What does the transition function of a PDA produce?",
    options: [
      "A single next state",
      "A set of pairs (new state, string of stack symbols) replacing the top of the stack",
      "A new input string",
      "A Boolean accept/reject decision"
    ],
    answer: "A set of pairs (new state, string of stack symbols) replacing the top of the stack",
    explanation: "The PDA transition function δ produces finite subsets of Q × Γ* — pairs of (new state, stack string) that replace the top stack symbol."
  },
  {
    id: "csc206_097", chapter: 7, type: "mcq", difficulty: "medium",
    question: "What is 'acceptance by empty stack' in a PDA?",
    options: [
      "The PDA accepts when it reaches a final state only",
      "The PDA accepts when the input is exhausted and the stack is empty",
      "The PDA accepts when it cannot make any more transitions",
      "The PDA accepts when it pushes a special symbol onto the stack"
    ],
    answer: "The PDA accepts when the input is exhausted and the stack is empty",
    explanation: "Acceptance by empty stack occurs when, after processing the entire input, the stack is empty — as seen in the aaabbb example where the stack becomes empty at the end."
  },
  {
    id: "csc206_098", chapter: 7, type: "mcq", difficulty: "medium",
    question: "In the PDA example for {aⁿbⁿ | n > 0}, what happens when reading 'a'?",
    options: [
      "The PDA pops a symbol from the stack",
      "The PDA pushes symbol A onto the stack",
      "The PDA transitions to the accepting state",
      "The PDA reads the next 'b'"
    ],
    answer: "The PDA pushes symbol A onto the stack",
    explanation: "When reading 'a', the PDA pushes symbol A onto the stack (δ(q0, a, Z) = {(q0, AZ)} and δ(q0, a, A) = {(q0, AA)})."
  },
  {
    id: "csc206_099", chapter: 7, type: "mcq", difficulty: "medium",
    question: "What is an Instantaneous Description (ID) in a PDA?",
    options: [
      "A complete description of the PDA's transition function",
      "A triple (q, w, α) representing current state, remaining input, and stack contents",
      "A description of the input alphabet",
      "A list of all accepting states"
    ],
    answer: "A triple (q, w, α) representing current state, remaining input, and stack contents",
    explanation: "An ID is a triple (q, w, α) where q is the current state, w is the remaining input, and α is the stack contents (top at the left)."
  },
  {
    id: "csc206_100", chapter: 7, type: "mcq", difficulty: "medium",
    question: "What does the turnstile notation ⊢* represent in PDA computation?",
    options: [
      "A single move in the PDA",
      "A sequence of moves in the PDA",
      "The accepting state",
      "The initial stack symbol"
    ],
    answer: "A sequence of moves in the PDA",
    explanation: "⊢* represents a sequence of moves in the PDA, while ⊢ (single turnstile) represents one move."
  },
  {
    id: "csc206_101", chapter: 7, type: "truefalse", difficulty: "easy",
    question: "A PDA is more powerful than a finite automaton because of its stack memory.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A PDA extends a finite state machine with a stack, making it more powerful — it can recognize context-free languages that finite automata cannot."
  },
  {
    id: "csc206_102", chapter: 7, type: "mcq", difficulty: "hard",
    question: "What does the PUSH operation do in a PDA stack?",
    options: [
      "Reads and removes the top element",
      "Adds a new element on the top of the stack",
      "Reads but keeps the top element",
      "Empties the entire stack"
    ],
    answer: "Adds a new element on the top of the stack",
    explanation: "PUSH adds a new element on the top of the stack, while POP reads and removes the top element."
  },
  {
    id: "csc206_103", chapter: 7, type: "mcq", difficulty: "hard",
    question: "In PDA transition notation δ(q, a, X) = (P, Y), if Y = ε, what happens to the stack?",
    options: [
      "The stack is unchanged",
      "X is replaced by Z and Y is pushed",
      "The stack is popped (X is removed)",
      "A new symbol is pushed"
    ],
    answer: "The stack is popped (X is removed)",
    explanation: "If Y = ε in δ(q, a, X) = (P, Y), the stack is popped — the top symbol X is removed without replacement."
  },
  {
    id: "csc206_104", chapter: 7, type: "mcq", difficulty: "medium",
    question: "How many components does a PDA have?",
    options: ["2 (input tape and finite control)", "3 (input tape, finite control unit, and stack)", "4 (input tape, control, stack, and output)", "5"],
    answer: "3 (input tape, finite control unit, and stack)",
    explanation: "A PDA has 3 components: (1) an input tape, (2) a finite control unit, and (3) a stack with infinite size."
  },
  {
    id: "csc206_105", chapter: 7, type: "mcq", difficulty: "hard",
    question: "What is the difference between a Deterministic PDA (DPDA) and a Non-deterministic PDA (NPDA)?",
    options: [
      "DPDA has at most one action per configuration; NPDA allows multiple actions",
      "DPDA uses a queue; NPDA uses a stack",
      "DPDA recognizes all CFLs; NPDA recognizes only regular languages",
      "DPDA has infinite states; NPDA has finite states"
    ],
    answer: "DPDA has at most one action per configuration; NPDA allows multiple actions",
    explanation: "A DPDA has at most one possible action per configuration (recognizes deterministic CFLs), while an NPDA allows multiple possible actions (recognizes all CFLs)."
  },

  // ─── CHAPTER 8: Linear Bounded Automata and Turing Machines ──────────────────
  {
    id: "csc206_106", chapter: 8, type: "mcq", difficulty: "easy",
    question: "What is a Linear Bounded Automaton (LBA)?",
    options: [
      "A finite state machine with no memory",
      "A type of Turing machine that operates within limited memory space proportional to the input length",
      "A pushdown automaton with two stacks",
      "A non-deterministic finite automaton"
    ],
    answer: "A type of Turing machine that operates within limited memory space proportional to the input length",
    explanation: "A Linear Bounded Automaton (LBA) is a type of Turing machine that operates within limited memory space, restricted to a tape size proportional to the input length."
  },
  {
    id: "csc206_107", chapter: 8, type: "mcq", difficulty: "easy",
    question: "What class of languages does an LBA recognize?",
    options: ["Regular languages", "Context-free languages", "Context-sensitive languages", "Recursively enumerable languages"],
    answer: "Context-sensitive languages",
    explanation: "LBAs accept exactly the class of context-sensitive languages — languages generated by Type-1 (Context-Sensitive) grammars."
  },
  {
    id: "csc206_108", chapter: 8, type: "mcq", difficulty: "medium",
    question: "How is an LBA defined as a tuple?",
    options: [
      "5-tuple (Q, Σ, δ, q0, F)",
      "7-tuple (Q, Σ, Γ, δ, q0, Z, F)",
      "8-tuple (Q, T, E, q0, ML, MR, S, F)",
      "4-tuple (N, Σ, P, S)"
    ],
    answer: "8-tuple (Q, T, E, q0, ML, MR, S, F)",
    explanation: "An LBA is defined with eight tuples: Q (states), T (tape alphabet), E (input alphabet), q0 (initial state), ML (left bound), MR (right bound), S (transition function), F (final states)."
  },
  {
    id: "csc206_109", chapter: 8, type: "mcq", difficulty: "medium",
    question: "What do ML and MR represent in the LBA 8-tuple?",
    options: [
      "Multiple left and right states",
      "Left and right bounds of the tape",
      "Memory levels left and right",
      "Minimum and maximum language size"
    ],
    answer: "Left and right bounds of the tape",
    explanation: "ML and MR represent the left bound and right bound of the tape respectively, marking the boundaries within which the LBA operates."
  },
  {
    id: "csc206_110", chapter: 8, type: "truefalse", difficulty: "medium",
    question: "An LBA is more powerful than a PDA but less powerful than a full Turing machine.",
    options: ["True", "False"],
    answer: "True",
    explanation: "LBAs are more powerful than PDAs (which recognize CFLs) but less powerful than unrestricted Turing machines (which recognize recursively enumerable languages)."
  },
  {
    id: "csc206_111", chapter: 8, type: "mcq", difficulty: "medium",
    question: "What is the key restriction of an LBA compared to a standard Turing machine?",
    options: [
      "LBAs cannot write to the tape",
      "LBAs are restricted to tape size proportional to the input length",
      "LBAs have only one state",
      "LBAs cannot accept strings"
    ],
    answer: "LBAs are restricted to tape size proportional to the input length",
    explanation: "Unlike a standard Turing machine with an unlimited tape, an LBA's tape is bounded — its size is proportional to the input length (Memory ≤ c × Input length)."
  },
  {
    id: "csc206_112", chapter: 8, type: "mcq", difficulty: "medium",
    question: "What are the end markers in an LBA used for?",
    options: [
      "To mark accepting states",
      "To ensure transitions do not move beyond the tape boundaries",
      "To store the initial stack symbol",
      "To indicate the start of computation"
    ],
    answer: "To ensure transitions do not move beyond the tape boundaries",
    explanation: "End markers (left and right boundaries) in an LBA ensure that the read/write head transitions do not move beyond these markers, keeping computation within bounds."
  },
  {
    id: "csc206_113", chapter: 8, type: "mcq", difficulty: "easy",
    question: "What computational model is a Turing Machine equivalent to in terms of grammar?",
    options: ["Type-3 Grammar", "Type-2 Grammar", "Type-1 Grammar", "Type-0 Grammar"],
    answer: "Type-0 Grammar",
    explanation: "A Turing Machine is equivalent to Type-0 (Unrestricted) Grammar — both can recognize/generate recursively enumerable languages."
  },
  {
    id: "csc206_114", chapter: 8, type: "mcq", difficulty: "hard",
    question: "According to the comparison table, which memory model does a Turing machine use?",
    options: ["None", "Stack (LIFO)", "Bounded tape", "Infinite tape"],
    answer: "Infinite tape",
    explanation: "A Turing machine uses an infinite tape as memory, distinguishing it from finite automata (no memory) and PDAs (stack/LIFO)."
  },
  {
    id: "csc206_115", chapter: 8, type: "truefalse", difficulty: "medium",
    question: "It remains an open question whether deterministic LBAs (DLBAs) can accept all context-sensitive languages.",
    options: ["True", "False"],
    answer: "True",
    explanation: "It remains unknown whether deterministic LBAs (DLBAs) can accept all context-sensitive languages — this is an open problem in the theory of computation."
  },
  {
    id: "csc206_116", chapter: 8, type: "mcq", difficulty: "hard",
    question: "In the hierarchy of automata from least to most powerful, what is the correct order?",
    options: [
      "PDA → FA → LBA → Turing Machine",
      "FA → PDA → LBA → Turing Machine",
      "FA → LBA → PDA → Turing Machine",
      "LBA → FA → PDA → Turing Machine"
    ],
    answer: "FA → PDA → LBA → Turing Machine",
    explanation: "From least to most powerful: Finite Automaton (regular languages) → PDA (context-free languages) → LBA (context-sensitive languages) → Turing Machine (recursively enumerable languages)."
  },
  {
    id: "csc206_117", chapter: 8, type: "mcq", difficulty: "medium",
    question: "An LBA can be either deterministic or non-deterministic. What is the key difference in their power?",
    options: [
      "DLBA recognizes regular languages; NLBA recognizes CFLs",
      "DLBA recognizes deterministic CSLs; NLBA recognizes all CSLs",
      "DLBA is less powerful than NFA; NLBA is equivalent to DFA",
      "DLBA and NLBA are equivalent in power"
    ],
    answer: "DLBA recognizes deterministic CSLs; NLBA recognizes all CSLs",
    explanation: "A DLBA recognizes deterministic context-sensitive languages, while an NLBA recognizes all context-sensitive languages. Whether they are equivalent is an open question."
  },
  {
    id: "csc206_118", chapter: 8, type: "mcq", difficulty: "hard",
    question: "Which of the following correctly maps automaton models to their corresponding grammar types?",
    options: [
      "FA → Type-2, PDA → Type-3, LBA → Type-1, TM → Type-0",
      "FA → Type-3, PDA → Type-2, LBA → Type-1, TM → Type-0",
      "FA → Type-0, PDA → Type-1, LBA → Type-2, TM → Type-3",
      "FA → Type-1, PDA → Type-2, LBA → Type-3, TM → Type-0"
    ],
    answer: "FA → Type-3, PDA → Type-2, LBA → Type-1, TM → Type-0",
    explanation: "The correct mapping is: Finite Automaton ↔ Type-3 (Regular), PDA ↔ Type-2 (CFG), LBA ↔ Type-1 (CSG), Turing Machine ↔ Type-0 (Unrestricted)."
  },
  {
    id: "csc206_119", chapter: 8, type: "mcq", difficulty: "medium",
    question: "What is the LBA's workspace property?",
    options: [
      "The workspace is unlimited",
      "The usable tape area is proportional to the input length: Memory ≤ c × Input length",
      "The workspace equals the number of states squared",
      "The workspace is fixed at 1024 bytes"
    ],
    answer: "The usable tape area is proportional to the input length: Memory ≤ c × Input length",
    explanation: "The LBA's workspace (usable tape area) is proportional to the input length, expressed as Memory ≤ c × Input length for some constant c."
  },
  {
    id: "csc206_120", chapter: 8, type: "mcq", difficulty: "hard",
    question: "What problem does an LBA help bridge between simpler and more complex computational models?",
    options: [
      "The gap between regular languages and context-free languages",
      "The gap between context-free languages and recursively enumerable languages",
      "The gap between finite state machines and full Turing machines",
      "The gap between deterministic and non-deterministic computation"
    ],
    answer: "The gap between finite state machines and full Turing machines",
    explanation: "LBAs help bridge the gap between simpler automata like finite-state machines and more complex models like full Turing machines, recognizing context-sensitive languages in between."
  },

  // ─── MIXED REVIEW QUESTIONS (Chapters 1–8) ───────────────────────────────────
  {
    id: "csc206_121", chapter: 1, type: "mcq", difficulty: "hard",
    question: "Which of the following is NOT a concern of the Theory of Computation?",
    options: [
      "Whether a problem can be solved algorithmically",
      "How efficiently a problem can be solved",
      "The physical implementation of circuit components",
      "Proving that certain problems have no algorithmic solution"
    ],
    answer: "The physical implementation of circuit components",
    explanation: "The Theory of Computation is concerned with computability and efficiency, not physical implementation — which falls under computer architecture and engineering."
  },
  {
    id: "csc206_122", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What does the metacharacter '+' match in a regular expression?",
    options: [
      "Zero or more occurrences",
      "One or more occurrences of the preceding character or group",
      "Exactly one occurrence",
      "Zero or one occurrence"
    ],
    answer: "One or more occurrences of the preceding character or group",
    explanation: "+ matches one or more occurrences of the preceding character or group (unlike * which allows zero occurrences)."
  },
  {
    id: "csc206_123", chapter: 3, type: "mcq", difficulty: "hard",
    question: "Which of the following strings is NOT in A* where A = {ab}?",
    options: ["ε", "ab", "abab", "ba"],
    answer: "ba",
    explanation: "A* = {ε, ab, abab, ababab, ...}. The string 'ba' cannot be formed by concatenating strings from A = {ab}."
  },
  {
    id: "csc206_124", chapter: 4, type: "mcq", difficulty: "medium",
    question: "In the production rule format A → γ of a CFG, what must A be?",
    options: [
      "A string of terminals and non-terminals",
      "A single non-terminal symbol",
      "A single terminal symbol",
      "Any string of length ≥ 1"
    ],
    answer: "A single non-terminal symbol",
    explanation: "In a CFG, the left-hand side A must always be a single non-terminal symbol — this is what distinguishes CFG from context-sensitive grammar."
  },
  {
    id: "csc206_125", chapter: 5, type: "mcq", difficulty: "medium",
    question: "A DFA has 3 states {q0, q1, q2} and alphabet {a, b}. How many total transitions must be defined?",
    options: ["3", "4", "6", "9"],
    answer: "6",
    explanation: "Each state must have exactly one transition for each symbol. With 3 states and 2 symbols: 3 × 2 = 6 transitions."
  },
  {
    id: "csc206_126", chapter: 6, type: "truefalse", difficulty: "hard",
    question: "An NFA with n states may require a DFA with up to 2ⁿ states after subset construction.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The subset construction can create one DFA state for each subset of NFA states, resulting in up to 2ⁿ states for an NFA with n states."
  },
  {
    id: "csc206_127", chapter: 7, type: "mcq", difficulty: "hard",
    question: "Which language CANNOT be recognized by a PDA?",
    options: [
      "{aⁿbⁿ | n ≥ 0}",
      "Balanced parentheses",
      "{aⁿbⁿcⁿ | n ≥ 1}",
      "Palindromes over {a,b}"
    ],
    answer: "{aⁿbⁿcⁿ | n ≥ 1}",
    explanation: "{aⁿbⁿcⁿ | n ≥ 1} is a context-sensitive language that cannot be recognized by a PDA (which recognizes only context-free languages). It requires an LBA."
  },
  {
    id: "csc206_128", chapter: 8, type: "mcq", difficulty: "hard",
    question: "Which of the following languages requires a Turing Machine but not an LBA?",
    options: [
      "{aⁿbⁿ | n ≥ 0}",
      "{aⁿbⁿcⁿ | n ≥ 1}",
      "Recursively enumerable languages that are not context-sensitive",
      "All regular languages"
    ],
    answer: "Recursively enumerable languages that are not context-sensitive",
    explanation: "Languages that are recursively enumerable but not context-sensitive require a full Turing machine — they exceed the power of LBAs."
  },
  {
    id: "csc206_129", chapter: 4, type: "mcq", difficulty: "hard",
    question: "In the derivation of the Type-1 grammar for {aⁿbⁿcⁿ | n ≥ 1}, which rule is applied when n = 2 to produce aaBCBC?",
    options: ["S → aSBC", "S → aBC", "CB → BC", "bC → bc"],
    answer: "S → aBC",
    explanation: "Starting from aSBC (after applying S → aSBC once), applying S → aBC replaces S with aBC, giving aaBCBC."
  },
  {
    id: "csc206_130", chapter: 2, type: "mcq", difficulty: "hard",
    question: "Verify: (0 ∪ ε)1* = 01* ∪ 1*. Which two identities are used?",
    options: [
      "Identities 4 and 5",
      "Identities 7 and 2",
      "Identities 6 and 3",
      "Identities 1 and 11"
    ],
    answer: "Identities 7 and 2",
    explanation: "By identity 7 (distributivity): (0 ∪ ε)1* = 01* ∪ ε1*. By identity 2 (ε is identity for concatenation): ε1* = 1*. Therefore (0 ∪ ε)1* = 01* ∪ 1*."
  },
  {
    id: "csc206_131", chapter: 5, type: "mcq", difficulty: "easy",
    question: "Which of these is NOT a component of a DFA?",
    options: ["A finite set of states", "A transition function", "A stack for memory", "A set of accept states"],
    answer: "A stack for memory",
    explanation: "A DFA does not have a stack — it is memoryless beyond its current state. A stack is a feature of Pushdown Automata."
  },
  {
    id: "csc206_132", chapter: 6, type: "mcq", difficulty: "easy",
    question: "What does 'non-deterministic' mean in the context of an NFA?",
    options: [
      "The automaton has random behavior",
      "The automaton can have multiple possible transitions for a given input from a state",
      "The automaton cannot accept any string",
      "The automaton requires more than one run to decide"
    ],
    answer: "The automaton can have multiple possible transitions for a given input from a state",
    explanation: "Non-deterministic means the NFA can have multiple possible next states for a given input symbol from a current state — it explores all paths simultaneously."
  },
  {
    id: "csc206_133", chapter: 3, type: "mcq", difficulty: "easy",
    question: "What is Σ⁰ for any alphabet Σ?",
    options: [
      "The empty set ∅",
      "The set containing only the empty string {ε}",
      "The set Σ itself",
      "All strings of length 0 and 1"
    ],
    answer: "The set containing only the empty string {ε}",
    explanation: "Σ⁰ = {ε} — the set of all strings of length zero, which contains only the empty string."
  },
  {
    id: "csc206_134", chapter: 7, type: "truefalse", difficulty: "easy",
    question: "A PDA is a Finite State Machine enhanced with a stack.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A PDA is exactly a Finite State Machine + stack. The stack allows it to handle context-free languages and nested structures."
  },
  {
    id: "csc206_135", chapter: 4, type: "mcq", difficulty: "easy",
    question: "What does the start symbol S in a formal grammar represent?",
    options: [
      "The set of terminal symbols",
      "The beginning of derivations",
      "The set of production rules",
      "The accepting condition"
    ],
    answer: "The beginning of derivations",
    explanation: "S is the start symbol — it represents the beginning of derivations from which all strings in the language are generated."
  },
  {
    id: "csc206_136", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What does the character class [^abc] match?",
    options: [
      "The characters a, b, or c",
      "Any character except a, b, or c",
      "The start of a string followed by abc",
      "Any lowercase letter"
    ],
    answer: "Any character except a, b, or c",
    explanation: "[^abc] matches any character except 'a', 'b', or 'c'. The ^ inside brackets negates the character class."
  },
  {
    id: "csc206_137", chapter: 5, type: "mcq", difficulty: "medium",
    question: "In a DFA, what does F ⊆ Q mean?",
    options: [
      "F is disjoint from Q",
      "F is a subset of Q — the final states are part of the set of all states",
      "F equals Q — all states are accepting",
      "F is the complement of Q"
    ],
    answer: "F is a subset of Q — the final states are part of the set of all states",
    explanation: "F ⊆ Q means the set of final/accepting states F is a subset of the set of all states Q."
  },
  {
    id: "csc206_138", chapter: 6, type: "mcq", difficulty: "medium",
    question: "In what way are NFAs useful for designing text search algorithms?",
    options: [
      "NFAs execute faster than any other model",
      "NFAs can handle multiple patterns concurrently when searching strings",
      "NFAs require no memory and are thus efficient",
      "NFAs can process natural language directly"
    ],
    answer: "NFAs can handle multiple patterns concurrently when searching strings",
    explanation: "NFAs are leveraged in text-processing applications for searching and matching strings, especially when multiple patterns need to be handled concurrently."
  },
  {
    id: "csc206_139", chapter: 7, type: "mcq", difficulty: "medium",
    question: "What is the transition function format of a PDA?",
    options: [
      "δ: Q × Σ → Q",
      "δ: Q × (Σ ∪ {ε}) × Γ → finite subsets of Q × Γ*",
      "δ: Q × Σ → P(Q)",
      "δ: Q × Γ → Q × Γ × {L, R}"
    ],
    answer: "δ: Q × (Σ ∪ {ε}) × Γ → finite subsets of Q × Γ*",
    explanation: "The PDA transition function is δ: Q × (Σ ∪ {ε}) × Γ → finite subsets of Q × Γ*, taking a state, input symbol (or ε), and stack symbol to produce a set of (new state, stack string) pairs."
  },
  {
    id: "csc206_140", chapter: 8, type: "mcq", difficulty: "medium",
    question: "LBAs bridge the gap between which two computational models?",
    options: [
      "Finite automata and PDAs",
      "PDAs and Turing machines",
      "NFAs and DFAs",
      "Regular grammars and CFGs"
    ],
    answer: "PDAs and Turing machines",
    explanation: "LBAs bridge the gap between simpler automata like PDAs (context-free) and more complex models like Turing machines (recursively enumerable)."
  },
  {
    id: "csc206_141", chapter: 1, type: "mcq", difficulty: "easy",
    question: "Which of the following best describes the goal of the Theory of Computation?",
    options: [
      "To design faster processors",
      "To build a general theory of what can and cannot be computed",
      "To optimize database queries",
      "To develop programming languages"
    ],
    answer: "To build a general theory of what can and cannot be computed",
    explanation: "The goal is to build a theory out of the idea of computation — exploring what can be computed and the limits and efficiency of computation."
  },
  {
    id: "csc206_142", chapter: 2, type: "truefalse", difficulty: "easy",
    question: "Regular expressions are supported in programming languages such as Python, JavaScript, and Java.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Regular expressions are supported in many programming languages including Python, JavaScript, Java, C#, and others, making them versatile and essential for developers."
  },
  {
    id: "csc206_143", chapter: 3, type: "truefalse", difficulty: "medium",
    question: "The concatenation operation on languages is commutative (AB = BA for all A, B).",
    options: ["True", "False"],
    answer: "False",
    explanation: "Concatenation is NOT commutative in general. AB ≠ BA — the order matters. For example if A = {a} and B = {b}, AB = {ab} but BA = {ba}."
  },
  {
    id: "csc206_144", chapter: 4, type: "truefalse", difficulty: "medium",
    question: "Context-Free Grammars can describe the syntax of most programming languages.",
    options: ["True", "False"],
    answer: "True",
    explanation: "CFGs are used to describe programming language syntax (loops, conditions, expressions) and are widely used in compiler design and parsers."
  },
  {
    id: "csc206_145", chapter: 5, type: "truefalse", difficulty: "easy",
    question: "A DFA can reject an input string by ending in a non-accepting state.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A DFA rejects an input string if, after processing the entire input, it ends in a state that is NOT in the set of accepting states F."
  },
  {
    id: "csc206_146", chapter: 6, type: "mcq", difficulty: "hard",
    question: "If an NFA has epsilon transitions, what does this allow?",
    options: [
      "The NFA to consume multiple inputs at once",
      "The NFA to change states without consuming any input symbol",
      "The NFA to accept empty languages",
      "The NFA to use a stack"
    ],
    answer: "The NFA to change states without consuming any input symbol",
    explanation: "Epsilon (ε) transitions allow an NFA to transition between states without consuming any input symbol, giving it additional flexibility."
  },
  {
    id: "csc206_147", chapter: 7, type: "mcq", difficulty: "easy",
    question: "What key application uses PDAs for checking syntax in programming?",
    options: [
      "Network packet routing",
      "Compiler design — specifically parsing tasks",
      "Image processing",
      "Machine learning"
    ],
    answer: "Compiler design — specifically parsing tasks",
    explanation: "PDAs are used in compiler design, especially for parsing tasks, since many programming languages are defined by context-free grammars."
  },
  {
    id: "csc206_148", chapter: 8, type: "truefalse", difficulty: "easy",
    question: "A Turing Machine has unlimited tape memory unlike an LBA which is bounded.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A standard Turing Machine has an infinite tape (unlimited memory), while an LBA's tape is bounded to a size proportional to the input length."
  },
  {
    id: "csc206_149", chapter: 2, type: "mcq", difficulty: "hard",
    question: "What does the formal definition mean when it says ∅* = ε?",
    options: [
      "The closure of the empty language contains no strings",
      "The closure of the empty language contains only the empty string",
      "The closure of the empty language equals the empty language",
      "The empty language has no closure"
    ],
    answer: "The closure of the empty language contains only the empty string",
    explanation: "∅* = {ε} because A⁰ = {ε} for any language A, and concatenating the empty set zero times gives {ε}. All other powers of ∅ are ∅."
  },
  {
    id: "csc206_150", chapter: 4, type: "mcq", difficulty: "hard",
    question: "What is the key property that distinguishes Type-1 from Type-2 grammar?",
    options: [
      "Type-1 allows the left-hand side to have multiple non-terminals in context",
      "Type-2 requires equal-length substitutions",
      "Type-1 uses only terminal symbols on the right-hand side",
      "Type-2 allows rules of the form α → β with no restrictions"
    ],
    answer: "Type-1 allows the left-hand side to have multiple non-terminals in context",
    explanation: "Type-1 grammar uses rules αAβ → αγβ where the replacement depends on the context (surrounding α and β). Type-2 only requires A → γ with a single non-terminal on the left."
  },
  {
    id: "csc206_151", chapter: 5, type: "mcq", difficulty: "hard",
    question: "Which component of a DFA determines the language it accepts?",
    options: [
      "The number of states only",
      "The start state only",
      "The combination of states, transitions, and the set of accepting states",
      "The size of the alphabet only"
    ],
    answer: "The combination of states, transitions, and the set of accepting states",
    explanation: "The language a DFA accepts is determined by the complete 5-tuple — states, alphabet, transition function, start state, and accepting states all together."
  },
  {
    id: "csc206_152", chapter: 6, type: "mcq", difficulty: "hard",
    question: "In the context of compiler construction, why is NFA-to-DFA conversion important?",
    options: [
      "It reduces the number of states in the automaton",
      "It allows tools like flex to build NFAs from patterns and convert to DFAs for efficient token matching",
      "It allows context-free languages to be recognized",
      "It eliminates the need for regular expressions"
    ],
    answer: "It allows tools like flex to build NFAs from patterns and convert to DFAs for efficient token matching",
    explanation: "Compiler tools like flex build NFAs based on user-defined patterns and convert them into DFAs to produce highly efficient token-matching code."
  },
  {
    id: "csc206_153", chapter: 7, type: "mcq", difficulty: "hard",
    question: "In the PDA for {aⁿbⁿ | n > 0}, after reading all 3 a's in 'aaabbb', what is the stack content (top at left)?",
    options: ["Z", "AZ", "AAZ", "AAAZ"],
    answer: "AAAZ",
    explanation: "Each 'a' pushes one A onto the stack. After reading 3 a's, the stack is AAAZ (three A's on top of the initial Z symbol)."
  },
  {
    id: "csc206_154", chapter: 8, type: "mcq", difficulty: "hard",
    question: "What are the T and E components in the LBA 8-tuple?",
    options: [
      "T is the set of states; E is the transition function",
      "T is the tape alphabet; E is the input alphabet",
      "T is the tape size; E is the end markers",
      "T is the total states; E is the epsilon transitions"
    ],
    answer: "T is the tape alphabet; E is the input alphabet",
    explanation: "In the LBA 8-tuple M = (Q, T, E, q0, ML, MR, S, F): T is the tape alphabet and E is the input alphabet."
  },
  {
    id: "csc206_155", chapter: 3, type: "mcq", difficulty: "hard",
    question: "What is the relationship between language concatenation AB and the strings in the result?",
    options: [
      "AB contains all strings that are in both A and B",
      "AB contains strings formed by placing a string from A to the left of a string from B",
      "AB contains strings formed by interleaving strings from A and B",
      "AB contains all strings that are in A but not in B"
    ],
    answer: "AB contains strings formed by placing a string from A to the left of a string from B",
    explanation: "AB = {ww' : w ∈ A and w' ∈ B} — strings formed by taking w from A and w' from B and concatenating them with w to the left."
  },
  {
    id: "csc206_156", chapter: 1, type: "mcq", difficulty: "medium",
    question: "Why is independence from technology important in the Theory of Computation?",
    options: [
      "So that results only apply to current hardware",
      "So that the theory remains valid for future technologies and not just present ones",
      "So that programming languages don't need to change",
      "So that results are faster to compute"
    ],
    answer: "So that the theory remains valid for future technologies and not just present ones",
    explanation: "Independence from technology (generality) ensures the theory applies to the future as well as the present, making its results universally applicable."
  },
  {
    id: "csc206_157", chapter: 2, type: "mcq", difficulty: "medium",
    question: "Which regular expression would match strings containing exactly two 0s over {0,1}?",
    options: [
      "(0∪1)*0(0∪1)*",
      "1*01*01*",
      "(0∪1)*00(0∪1)*",
      "0*10*"
    ],
    answer: "1*01*01*",
    explanation: "1*01*01* matches strings with exactly two 0s: zero or more 1s, then a 0, then zero or more 1s, then a 0, then zero or more 1s."
  },
  {
    id: "csc206_158", chapter: 4, type: "mcq", difficulty: "medium",
    question: "Left-linear Regular Grammar uses which production rule format?",
    options: [
      "A → aB or A → a",
      "A → Ba or A → a",
      "αAβ → αγβ",
      "A → γ with no restrictions"
    ],
    answer: "A → Ba or A → a",
    explanation: "A left-linear grammar uses rules A → Ba or A → a, where the non-terminal appears on the left in the right-hand side."
  },
  {
    id: "csc206_159", chapter: 5, type: "mcq", difficulty: "medium",
    question: "Which of the following is an application of DFAs in real-world systems?",
    options: [
      "Video game character behavior",
      "Sorting algorithms",
      "Relational database queries",
      "Gradient descent optimization"
    ],
    answer: "Video game character behavior",
    explanation: "DFAs are used in video game character behavior modeling — one of the listed applications alongside lexical analysis, pattern matching, and network protocols."
  },
  {
    id: "csc206_160", chapter: 6, type: "mcq", difficulty: "medium",
    question: "Which of the following operations is easier to perform on DFAs compared to NFAs?",
    options: [
      "Adding epsilon transitions",
      "Minimization and intersection",
      "Converting to regular expressions",
      "Adding more states"
    ],
    answer: "Minimization and intersection",
    explanation: "Operations like minimization and intersection are easier to perform on DFAs. Converting NFAs to DFAs allows these operations to be handled more effectively."
  },
  {
    id: "csc206_161", chapter: 7, type: "mcq", difficulty: "medium",
    question: "What does Γ represent in the PDA 7-tuple?",
    options: [
      "The input alphabet",
      "The stack alphabet",
      "The set of accepting states",
      "The transition function"
    ],
    answer: "The stack alphabet",
    explanation: "In the PDA 7-tuple (Q, Σ, Γ, δ, q0, Z, F): Γ is the stack alphabet — the symbols that can be pushed onto or popped from the stack."
  },
  {
    id: "csc206_162", chapter: 8, type: "mcq", difficulty: "medium",
    question: "What does the read/write head do in an LBA?",
    options: [
      "Only reads symbols from the input",
      "Moves left or right within tape boundaries and reads/writes symbols based on transition function",
      "Only writes symbols to the stack",
      "Moves only to the right, never left"
    ],
    answer: "Moves left or right within tape boundaries and reads/writes symbols based on transition function",
    explanation: "The LBA's read/write head moves left or right within the boundaries (ML to MR) and processes symbols by reading and writing based on the transition function."
  },
  {
    id: "csc206_163", chapter: 2, type: "mcq", difficulty: "easy",
    question: "Which application uses regular expressions to identify keywords and comments in code editors?",
    options: ["Log Analysis", "Syntax Highlighting", "Web Scraping", "Data Validation"],
    answer: "Syntax Highlighting",
    explanation: "Syntax highlighting in code editors uses regular expressions to identify and highlight programming syntax — keywords, comments, and functions."
  },
  {
    id: "csc206_164", chapter: 4, type: "truefalse", difficulty: "hard",
    question: "In the Chomsky Hierarchy, every regular language is also a context-free language.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The Chomsky Hierarchy is nested: Type-3 ⊂ Type-2 ⊂ Type-1 ⊂ Type-0. Every regular language is context-free, every CFL is context-sensitive, and every CSL is recursively enumerable."
  },
  {
    id: "csc206_165", chapter: 5, type: "mcq", difficulty: "hard",
    question: "What happens to a DFA when it reads an input string that contains a symbol not in the alphabet Σ?",
    options: [
      "The DFA accepts the string",
      "The DFA ignores the symbol and continues",
      "The DFA rejects — no transition is defined for that symbol",
      "The DFA loops forever"
    ],
    answer: "The DFA rejects — no transition is defined for that symbol",
    explanation: "A DFA's transition function is only defined for symbols in Σ. If an input symbol is not in Σ, there is no defined transition and the string is rejected."
  },
  {
    id: "csc206_166", chapter: 6, type: "truefalse", difficulty: "easy",
    question: "An NFA can transition to no state at all for a given input (the transition set can be empty).",
    options: ["True", "False"],
    answer: "True",
    explanation: "In an NFA, δ: Q × Σ → P(Q) can map to the empty set ∅ — meaning there are no transitions for that state-symbol pair, and that computation path dies."
  },
  {
    id: "csc206_167", chapter: 7, type: "truefalse", difficulty: "medium",
    question: "A PDA cannot recognize languages that require more than a single stack.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A PDA can only recognize context-free languages. Languages that require more than a single stack (such as some context-sensitive languages) exceed a PDA's capabilities."
  },
  {
    id: "csc206_168", chapter: 8, type: "truefalse", difficulty: "medium",
    question: "An LBA can have multiple tracks on its tape to store more information.",
    options: ["True", "False"],
    answer: "True",
    explanation: "An LBA can be multi-track — having multiple tracks on its tape — allowing it to store more information while still remaining within the bounded tape constraint."
  },
  {
    id: "csc206_169", chapter: 1, type: "mcq", difficulty: "medium",
    question: "The Theory of Computation can prove that some problems are IMPOSSIBLE to solve algorithmically. These are called:",
    options: [
      "Positive results",
      "Negative results",
      "Complexity results",
      "Approximation results"
    ],
    answer: "Negative results",
    explanation: "Negative results in the Theory of Computation are proofs that there is no algorithm to solve some problem in some setting — showing the limits of computation."
  },
  {
    id: "csc206_170", chapter: 3, type: "mcq", difficulty: "medium",
    question: "Which of the following strings is in the Kleene closure A* where A = {a, b}?",
    options: ["c", "abc", "aaabbb", "ε"],
    answer: "ε",
    explanation: "A* always contains ε (empty string). It also contains all strings over {a, b} like a, b, aa, ab, ba, bb etc. 'c' and 'abc' contain symbols not in A."
  },
  {
    id: "csc206_171", chapter: 2, type: "mcq", difficulty: "hard",
    question: "Which regular expression identity shows that the union operation is idempotent?",
    options: ["R1 ∪ R2 = R2 ∪ R1", "R1 ∪ R1 = R1", "R1 ∪ ∅ = R1", "(ε ∪ R1)* = R1*"],
    answer: "R1 ∪ R1 = R1",
    explanation: "Identity 4: R1 ∪ R1 = R1 shows that union is idempotent — taking the union of a language with itself gives the same language."
  },
  {
    id: "csc206_172", chapter: 4, type: "mcq", difficulty: "medium",
    question: "What is the start symbol in a formal grammar G = (N, Σ, P, S)?",
    options: ["N", "Σ", "P", "S"],
    answer: "S",
    explanation: "S is the start symbol in the grammar definition G = (N, Σ, P, S), representing the beginning of all derivations."
  },
  {
    id: "csc206_173", chapter: 5, type: "mcq", difficulty: "easy",
    question: "What does 'finite' mean in Deterministic Finite Automaton?",
    options: [
      "The input is finite",
      "The DFA has a limited number of states",
      "The computation always terminates",
      "The alphabet is finite only"
    ],
    answer: "The DFA has a limited number of states",
    explanation: "Finite refers to the DFA having a finite (limited) number of states, making it simpler to analyze and implement."
  },
  {
    id: "csc206_174", chapter: 6, type: "mcq", difficulty: "hard",
    question: "In AI, NFAs are used to simulate:",
    options: [
      "Gradient descent in neural networks",
      "Decision-making processes involving multiple potential paths or outcomes",
      "Linear regression models",
      "Database query optimization"
    ],
    answer: "Decision-making processes involving multiple potential paths or outcomes",
    explanation: "In AI, NFAs are used to simulate decision-making processes that involve multiple potential paths or outcomes — matching the non-deterministic nature of some AI decisions."
  },
  {
    id: "csc206_175", chapter: 7, type: "mcq", difficulty: "easy",
    question: "What is Z in the PDA 7-tuple (Q, Σ, Γ, δ, q0, Z, F)?",
    options: [
      "The set of final states",
      "The initial stack symbol",
      "The input alphabet",
      "The transition function"
    ],
    answer: "The initial stack symbol",
    explanation: "Z is the initial stack symbol in the PDA 7-tuple — the symbol that is on the stack when computation begins."
  },
  {
    id: "csc206_176", chapter: 8, type: "mcq", difficulty: "easy",
    question: "The LBA's tape is bounded by what?",
    options: [
      "The number of states",
      "The size of the alphabet",
      "The length of the input (with left and right end markers)",
      "A fixed constant determined at design time"
    ],
    answer: "The length of the input (with left and right end markers)",
    explanation: "An LBA's tape is bounded by the length of the input, with special left (ML) and right (MR) end markers ensuring the head doesn't move beyond these boundaries."
  },
  {
    id: "csc206_177", chapter: 3, type: "truefalse", difficulty: "easy",
    question: "The union operation on languages is commutative: A ∪ B = B ∪ A.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Unlike concatenation, the union operation on languages is commutative: A ∪ B = B ∪ A — order doesn't matter for union."
  },
  {
    id: "csc206_178", chapter: 4, type: "mcq", difficulty: "easy",
    question: "Which grammar type is used to describe the syntax of programming languages in compilers?",
    options: ["Type-0", "Type-1", "Type-2 (CFG)", "Type-3"],
    answer: "Type-2 (CFG)",
    explanation: "Context-Free Grammars (Type-2) are used to describe programming language syntax in compilers. They generate context-free languages recognized by PDAs."
  },
  {
    id: "csc206_179", chapter: 5, type: "mcq", difficulty: "medium",
    question: "If a DFA has no accepting states (F = ∅), what language does it accept?",
    options: [
      "All strings over Σ",
      "Only the empty string",
      "The empty language ∅",
      "All strings of even length"
    ],
    answer: "The empty language ∅",
    explanation: "If F = ∅, the DFA has no accepting states — it can never end in an accepting state, so it rejects all strings. It accepts the empty language ∅."
  },
  {
    id: "csc206_180", chapter: 6, type: "mcq", difficulty: "easy",
    question: "What does NFA stand for?",
    options: [
      "Normal Finite Automaton",
      "Non-deterministic Finite Automaton",
      "Nested Formal Algorithm",
      "Null-Function Automaton"
    ],
    answer: "Non-deterministic Finite Automaton",
    explanation: "NFA stands for Non-deterministic Finite Automaton — a theoretical model that allows multiple possible transitions for a given input from a state."
  },
  {
    id: "csc206_181", chapter: 7, type: "mcq", difficulty: "hard",
    question: "In a PDA transition δ(q, a, X) = (P, YZ), what happens to the stack?",
    options: [
      "X is popped and nothing is pushed",
      "X is replaced by Z and Y is pushed on the stack (Y is new top)",
      "X is unchanged",
      "Both Y and Z are popped"
    ],
    answer: "X is replaced by Z and Y is pushed on the stack (Y is new top)",
    explanation: "If Y = YZ in δ(q, a, X) = (P, YZ), X is replaced by Z and Y is pushed on the stack — Y becomes the new top of the stack."
  },
  {
    id: "csc206_182", chapter: 8, type: "mcq", difficulty: "hard",
    question: "What is the computational power of a standard (unrestricted) Turing Machine?",
    options: [
      "Recognizes regular languages only",
      "Recognizes context-free languages only",
      "Recognizes context-sensitive languages only",
      "Recognizes all recursively enumerable languages"
    ],
    answer: "Recognizes all recursively enumerable languages",
    explanation: "A standard Turing Machine can recognize all recursively enumerable languages — the most powerful class in the Chomsky Hierarchy."
  },
  {
    id: "csc206_183", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What is the purpose of parentheses in regular expressions?",
    options: [
      "They match literal parenthesis characters",
      "They override precedence by grouping sub-expressions",
      "They indicate the end of the string",
      "They define character classes"
    ],
    answer: "They override precedence by grouping sub-expressions",
    explanation: "Parentheses override precedence by grouping sub-expressions. For example, (a|b)*c means zero or more repetitions of a or b, followed by c."
  },
  {
    id: "csc206_184", chapter: 3, type: "mcq", difficulty: "hard",
    question: "What does it mean for ε to be in A* for any language A (including when A = ∅)?",
    options: [
      "A must contain the empty string",
      "The 0-fold concatenation A⁰ = {ε} is always included in A*",
      "A* always equals {ε}",
      "ε is only in A* if ε ∈ A"
    ],
    answer: "The 0-fold concatenation A⁰ = {ε} is always included in A*",
    explanation: "Since A* includes A⁰ = {ε} by definition (k = 0 case), ε is always in A* regardless of what A contains — even if A = ∅."
  },
  {
    id: "csc206_185", chapter: 4, type: "mcq", difficulty: "hard",
    question: "Which term describes the languages generated by Type-0 (Unrestricted) Grammar?",
    options: [
      "Regular languages",
      "Context-free languages",
      "Context-sensitive languages",
      "Recursively enumerable languages"
    ],
    answer: "Recursively enumerable languages",
    explanation: "Type-0 Grammar generates recursively enumerable languages — the most general class, recognizable by a Turing machine."
  },
  {
    id: "csc206_186", chapter: 5, type: "truefalse", difficulty: "hard",
    question: "A DFA cannot accept any input string that is longer than its number of states.",
    options: ["True", "False"],
    answer: "False",
    explanation: "A DFA can accept strings much longer than its number of states. States can be revisited — the DFA loops through states as it reads each character of the input."
  },
  {
    id: "csc206_187", chapter: 6, type: "mcq", difficulty: "hard",
    question: "Which concept is fundamental to showing that NFAs and DFAs have equal computational power?",
    options: [
      "The pumping lemma",
      "The subset construction theorem",
      "The Rice's theorem",
      "The CYK algorithm"
    ],
    answer: "The subset construction theorem",
    explanation: "The subset construction theorem shows that for every NFA, there exists an equivalent DFA — proving they recognize the same class of languages (regular languages)."
  },
  {
    id: "csc206_188", chapter: 7, type: "mcq", difficulty: "hard",
    question: "What makes a PDA strictly more powerful than a DFA/NFA?",
    options: [
      "PDAs have more states",
      "PDAs have a stack that provides auxiliary memory for handling nested and recursive structures",
      "PDAs use a different input alphabet",
      "PDAs can process input in parallel"
    ],
    answer: "PDAs have a stack that provides auxiliary memory for handling nested and recursive structures",
    explanation: "The stack gives PDAs auxiliary memory, allowing them to handle context-free languages with nested and recursive structures that finite automata cannot process."
  },
  {
    id: "csc206_189", chapter: 8, type: "mcq", difficulty: "hard",
    question: "If an LBA is on state q reading symbol a, and the stack (tape) top is X, what defines its next action?",
    options: [
      "Only the current state q",
      "Only the input symbol a",
      "The transition function S based on current state, tape symbol, and position within bounds",
      "A random choice among all possible transitions"
    ],
    answer: "The transition function S based on current state, tape symbol, and position within bounds",
    explanation: "The LBA's transition function S determines the next action based on the current state and the tape symbol being read, while always staying within the bounds [ML, MR]."
  },
  {
    id: "csc206_190", chapter: 1, type: "mcq", difficulty: "hard",
    question: "Why is the concept of 'algorithms' central to the Theory of Computation?",
    options: [
      "Algorithms define the hardware architecture",
      "Algorithms are the precise procedures that determine whether and how a problem can be computed",
      "Algorithms determine programming language syntax",
      "Algorithms are only relevant to sorting and searching"
    ],
    answer: "Algorithms are the precise procedures that determine whether and how a problem can be computed",
    explanation: "The Theory of Computation fundamentally studies whether problems can be solved and how efficiently, using algorithms on models of computation."
  },
  {
    id: "csc206_191", chapter: 2, type: "mcq", difficulty: "easy",
    question: "What does the metacharacter '$' match in a regular expression?",
    options: ["The start of a string", "The end of a string", "Any digit", "Any whitespace"],
    answer: "The end of a string",
    explanation: "The $ metacharacter matches the end of a string in a regular expression."
  },
  {
    id: "csc206_192", chapter: 3, type: "mcq", difficulty: "easy",
    question: "What does the concatenation AB represent when A = {ε}?",
    options: [
      "The empty language",
      "The language B itself",
      "The Kleene closure of B",
      "The complement of B"
    ],
    answer: "The language B itself",
    explanation: "When A = {ε}, AB = {εw' : w' ∈ B} = B. Concatenating with the empty string gives the language unchanged."
  },
  {
    id: "csc206_193", chapter: 4, type: "mcq", difficulty: "medium",
    question: "In the Type-1 (CSG) non-contracting property, which of the following rules is NOT allowed?",
    options: [
      "AB → ABC",
      "A → BC",
      "ABC → AB",
      "A → a"
    ],
    answer: "ABC → AB",
    explanation: "ABC → AB violates the non-contracting property because the right-hand side (length 2) is shorter than the left-hand side (length 3). CSG requires |RHS| ≥ |LHS|."
  },
  {
    id: "csc206_194", chapter: 5, type: "mcq", difficulty: "medium",
    question: "What does Σ represent in the DFA 5-tuple?",
    options: [
      "The set of states",
      "The transition function",
      "The finite set of input symbols (alphabet)",
      "The set of accepting states"
    ],
    answer: "The finite set of input symbols (alphabet)",
    explanation: "In the DFA 5-tuple (Q, Σ, δ, q0, F): Σ is the finite set of symbols called the alphabet — the valid input symbols the DFA can process."
  },
  {
    id: "csc206_195", chapter: 6, type: "mcq", difficulty: "medium",
    question: "Which of the following is a direct benefit of NFAs over DFAs in terms of design?",
    options: [
      "NFAs execute faster",
      "NFAs are easier to construct for certain patterns due to non-determinism",
      "NFAs use less memory",
      "NFAs recognize more languages"
    ],
    answer: "NFAs are easier to construct for certain patterns due to non-determinism",
    explanation: "NFAs are conceptually valuable — they are often easier to construct for certain patterns (like regular expressions) due to their non-deterministic flexibility, even though DFAs execute more efficiently."
  },
  {
    id: "csc206_196", chapter: 7, type: "mcq", difficulty: "medium",
    question: "Which of the following is a valid application of PDAs?",
    options: [
      "Recognizing regular languages only",
      "Parentheses matching in arithmetic expressions",
      "Recognizing context-sensitive languages",
      "Processing infinite input strings"
    ],
    answer: "Parentheses matching in arithmetic expressions",
    explanation: "PDAs are used for parentheses matching in expressions — a classic context-free language problem that requires counting/matching nested structures via a stack."
  },
  {
    id: "csc206_197", chapter: 8, type: "mcq", difficulty: "medium",
    question: "What property of LBAs allows them to process context-sensitive languages?",
    options: [
      "Their infinite tape",
      "Their bounded tape proportional to input length, plus read/write capability",
      "Their multiple stacks",
      "Their non-deterministic states"
    ],
    answer: "Their bounded tape proportional to input length, plus read/write capability",
    explanation: "LBAs can read and write on a tape bounded by the input length, giving them enough memory to handle the context-dependent substitutions required for CSLs."
  },
  {
    id: "csc206_198", chapter: 2, type: "mcq", difficulty: "medium",
    question: "What does \\s match in a regular expression?",
    options: [
      "Any word character",
      "Any whitespace character (spaces, tabs, etc.)",
      "Any non-whitespace character",
      "Any special symbol"
    ],
    answer: "Any whitespace character (spaces, tabs, etc.)",
    explanation: "\\s matches any whitespace character including spaces, tabs, and newlines. \\S (uppercase) matches any non-whitespace character."
  },
  {
    id: "csc206_199", chapter: 4, type: "mcq", difficulty: "easy",
    question: "Non-terminal symbols in a formal grammar are used for:",
    options: [
      "Forming the final strings in the language",
      "Intermediate rules in derivations",
      "Defining the input alphabet",
      "Marking accepting states"
    ],
    answer: "Intermediate rules in derivations",
    explanation: "Non-terminal symbols (N) are used for intermediate rules in derivations — they are placeholders that get replaced by other symbols until only terminal symbols remain."
  },
  {
    id: "csc206_200", chapter: 5, type: "mcq", difficulty: "hard",
    question: "A DFA over alphabet {0,1} is in state q0 (start and only accept state). It transitions q0→q1 on 0 and q0→q0 on 1, and q1→q0 on 0 and q1→q1 on 1. What language does it accept?",
    options: [
      "Strings containing no 0s",
      "Strings with an even number of 0s",
      "Strings starting with 1",
      "All binary strings"
    ],
    answer: "Strings with an even number of 0s",
    explanation: "q0 is the accept state. Each 0 toggles between q0 and q1. Starting at q0, you return to q0 (accept) after reading an even number of 0s. 1s don't change the state. So the DFA accepts strings with an even number of 0s."
  }

];
