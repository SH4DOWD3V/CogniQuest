var CSC212_QUESTIONS = [

  // ─── CHAPTER 1: Introduction to Computer Architecture ────────────────────────
  {
    id: "csc212_001", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What does Computer Architecture deal with?",
    options: [
      "Physical memory, ISA, number of bits for data types, I/O mechanism, and addressing techniques",
      "Only the physical components of a computer",
      "Only the software design of a computer system",
      "Network protocols and communication"
    ],
    answer: "Physical memory, ISA, number of bits for data types, I/O mechanism, and addressing techniques",
    explanation: "Computer Architecture deals with operational attributes like physical memory, ISA (Instruction Set Architecture), number of bits for data types, I/O mechanism, and memory addressing techniques."
  },
  {
    id: "csc212_002", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What does Computer Organization deal with?",
    options: [
      "Instruction Set Architecture design",
      "Realization of computer architecture — how operational attributes are linked to meet requirements",
      "Programming language design",
      "Network topology"
    ],
    answer: "Realization of computer architecture — how operational attributes are linked to meet requirements",
    explanation: "Computer Organization is the realization of what is specified by the computer architecture. It deals with how operational attributes are linked, including hardware details, control signals, and peripherals."
  },
  {
    id: "csc212_003", chapter: 1, difficulty: "easy", type: "mcq",
    question: "Which generation of computers used vacuum tubes?",
    options: ["Second generation", "First generation", "Third generation", "Fourth generation"],
    answer: "First generation",
    explanation: "The first generation (1946-1959) used vacuum tubes as the basic components for memory and circuitry for CPU."
  },
  {
    id: "csc212_004", chapter: 1, difficulty: "easy", type: "mcq",
    question: "Which generation of computers used transistors?",
    options: ["First generation", "Second generation", "Third generation", "Fourth generation"],
    answer: "Second generation",
    explanation: "The second generation (1959-1965) used transistors which were cheaper, consumed less power, and were more compact and reliable than vacuum tubes."
  },
  {
    id: "csc212_005", chapter: 1, difficulty: "easy", type: "mcq",
    question: "Which generation of computers used Integrated Circuits (ICs)?",
    options: ["First generation", "Second generation", "Third generation", "Fifth generation"],
    answer: "Third generation",
    explanation: "The third generation (1965-1971) used Integrated Circuits (ICs) in place of transistors. The IC was invented by Jack Kilby."
  },
  {
    id: "csc212_006", chapter: 1, difficulty: "easy", type: "mcq",
    question: "Which technology was used in the fourth generation of computers?",
    options: ["Vacuum tubes", "Transistors", "VLSI microprocessors", "ULSI microprocessors"],
    answer: "VLSI microprocessors",
    explanation: "The fourth generation (1971-1980) used Very Large Scale Integrated (VLSI) circuits, enabling microcomputers and the personal computer revolution."
  },
  {
    id: "csc212_007", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What technology characterizes the fifth generation of computers?",
    options: ["VLSI", "Transistors", "ULSI and AI", "Integrated Circuits"],
    answer: "ULSI and AI",
    explanation: "The fifth generation (1980-onwards) uses ULSI (Ultra Large Scale Integration) technology and is based on parallel processing hardware and AI (Artificial Intelligence) software."
  },
  {
    id: "csc212_008", chapter: 1, difficulty: "medium", type: "mcq",
    question: "Which is a correct analogy for Computer Architecture vs Computer Organization?",
    options: [
      "Architecture = implementation details; Organization = abstract design",
      "Architecture = abstract design (ISA); Organization = physical implementation (microarchitecture)",
      "Both are identical concepts",
      "Architecture deals with software; Organization deals with hardware only"
    ],
    answer: "Architecture = abstract design (ISA); Organization = physical implementation (microarchitecture)",
    explanation: "Computer Architecture is the programmer's view (ISA, addressing modes, data types), while Organization is the physical implementation (hardware details, control signals) — sometimes called microarchitecture."
  },
  {
    id: "csc212_009", chapter: 1, difficulty: "easy", type: "truefalse",
    question: "Computer Organization is often called microarchitecture and is transparent from the programmer.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Computer Organization (microarchitecture) deals with physical components and is transparent from the programmer — a programmer doesn't worry about how addition is implemented in hardware."
  },
  {
    id: "csc212_010", chapter: 1, difficulty: "medium", type: "mcq",
    question: "What computer was first proposed by Von Neumann in 1945 that introduced the stored-program concept?",
    options: ["ENIAC", "EDVAC", "IBM-701", "UNIVAC"],
    answer: "EDVAC",
    explanation: "The stored-program concept was first published in a 1945 proposal by Von Neumann for the EDVAC (Electronic Discrete Variable Computer)."
  },

  // ─── CHAPTER 2: Computer Types and Functional Units ──────────────────────────
  {
    id: "csc212_011", chapter: 2, difficulty: "easy", type: "mcq",
    question: "How many functionally independent main parts does a computer have?",
    options: ["Three", "Four", "Five", "Six"],
    answer: "Five",
    explanation: "A computer consists of five functionally independent main parts: input, memory, arithmetic logic unit (ALU), output, and control unit."
  },
  {
    id: "csc212_012", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is the function of the ALU?",
    options: [
      "Stores programs and data permanently",
      "Executes arithmetic and logic operations like addition, subtraction, multiplication",
      "Controls the transfer of data between units",
      "Accepts input from external devices"
    ],
    answer: "Executes arithmetic and logic operations like addition, subtraction, multiplication",
    explanation: "The ALU (Arithmetic Logic Unit) executes most computer operations like addition, subtraction, division, and multiplication. Operands are brought from memory and stored in high-speed registers."
  },
  {
    id: "csc212_013", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is the function of the Control Unit?",
    options: [
      "Performs arithmetic computations",
      "Stores large amounts of data permanently",
      "Sends signals to other units and senses their states; generates timing signals for data transfer",
      "Accepts input from the user"
    ],
    answer: "Sends signals to other units and senses their states; generates timing signals for data transfer",
    explanation: "The Control Unit is the nerve center that sends signals to other units, senses their states, and generates timing signals governing data transfer between input, processor, memory, and output units."
  },
  {
    id: "csc212_014", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What are the two types of memory in a computer?",
    options: [
      "ROM and RAM",
      "Primary memory and Secondary memory",
      "Cache and Virtual memory",
      "Static and Dynamic memory"
    ],
    answer: "Primary memory and Secondary memory",
    explanation: "Memory is basically of two types: Primary memory (exclusively associated with the processor, operates at electronic speeds) and Secondary memory (for large amounts of data stored infrequently)."
  },
  {
    id: "csc212_015", chapter: 2, difficulty: "medium", type: "mcq",
    question: "Which type of computer is the smallest general-purpose processing system?",
    options: ["Minicomputer", "Mainframe", "Microcomputer", "Supercomputer"],
    answer: "Microcomputer",
    explanation: "A microcomputer is the smallest general-purpose processing system. Examples include IBM PCs and APPLE computers."
  },
  {
    id: "csc212_016", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What are digital computers based on?",
    options: [
      "Continuously changeable physical phenomena",
      "Discrete numbers — all quantities expressed as numbers",
      "Hydraulic quantities",
      "Analog signals"
    ],
    answer: "Discrete numbers — all quantities expressed as numbers",
    explanation: "Digital computers operate essentially by counting. All quantities are expressed as discrete numbers and are useful for arithmetic expressions and data manipulations."
  },
  {
    id: "csc212_017", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is the primary application of supercomputers?",
    options: [
      "Home use",
      "Office productivity",
      "Large-scale numerical calculations like weather forecasting",
      "Small business data processing"
    ],
    answer: "Large-scale numerical calculations like weather forecasting",
    explanation: "Supercomputers are mainly used for large-scale numerical problems in scientific and engineering disciplines such as weather analysis. They are measured in tens of millions of instructions per second (MIPS)."
  },
  {
    id: "csc212_018", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is a 'word' in computer architecture?",
    options: [
      "A sequence of ASCII characters",
      "A unit of data of a defined bit length that can be addressed and moved between storage and CPU",
      "A high-level programming language instruction",
      "A unit of storage equal to 8 bits"
    ],
    answer: "A unit of data of a defined bit length that can be addressed and moved between storage and CPU",
    explanation: "In computer architecture, a word is a unit of data of a defined bit length that can be addressed and moved between storage and the computer processor."
  },
  {
    id: "csc212_019", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What are caches?",
    options: [
      "Large secondary storage devices",
      "Small, fast RAM units tightly coupled with the processor, often on the same IC chip",
      "Virtual memory segments",
      "Magnetic disk storage units"
    ],
    answer: "Small, fast RAM units tightly coupled with the processor, often on the same IC chip",
    explanation: "Caches are small, fast RAM units tightly coupled with the processor and often contained on the same IC chip to achieve high performance."
  },
  {
    id: "csc212_020", chapter: 2, difficulty: "easy", type: "truefalse",
    question: "Hybrid computers exhibit features of both analog and digital computers.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Hybrid computers exhibit features of both analog computers and digital computers. The digital component serves as the controller while the analog component serves as a solver of differential equations."
  },

  // ─── CHAPTER 3: Bus Structures and Von Neumann Architecture ──────────────────
  {
    id: "csc212_021", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is a bus in computer architecture?",
    options: [
      "A type of processor",
      "A group of lines serving as a connecting path for several devices (one bit per line)",
      "A memory storage unit",
      "A type of software"
    ],
    answer: "A group of lines serving as a connecting path for several devices (one bit per line)",
    explanation: "A bus is a subsystem that transfers data between computer components. It is a group of lines that serve as connecting path for several devices, with one bit per line."
  },
  {
    id: "csc212_022", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What are the three types of buses in a computer system?",
    options: [
      "Input bus, Output bus, Control bus",
      "Data bus, Address bus, Control bus",
      "Memory bus, CPU bus, I/O bus",
      "Primary bus, Secondary bus, Tertiary bus"
    ],
    answer: "Data bus, Address bus, Control bus",
    explanation: "The three types of buses are: Data bus (transfers data), Address bus (specifies addresses), and Control bus (transmits control signals and commands)."
  },
  {
    id: "csc212_023", chapter: 3, difficulty: "medium", type: "mcq",
    question: "Which type of bus is bidirectional?",
    options: ["Address bus", "Control bus", "Data bus", "All buses are bidirectional"],
    answer: "Data bus",
    explanation: "The data bus lines are bidirectional — the CPU can read data from memory and write data to memory locations using these lines."
  },
  {
    id: "csc212_024", chapter: 3, difficulty: "medium", type: "mcq",
    question: "Which type of bus is unidirectional?",
    options: ["Data bus", "Control bus", "Address bus", "None of the above"],
    answer: "Address bus",
    explanation: "The address bus is unidirectional — it carries address information only in one direction, from the microprocessor to the main memory."
  },
  {
    id: "csc212_025", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What are the four key components of the Von Neumann architecture?",
    options: [
      "CPU, GPU, RAM, ROM",
      "Main memory, ALU, Control unit, and Input/Output equipment",
      "Processor, Cache, Bus, and Storage",
      "Input, Output, Processing, and Networking"
    ],
    answer: "Main memory, ALU, Control unit, and Input/Output equipment",
    explanation: "The Von Neumann architecture consists of: a main memory (stores data and instructions), an ALU, a control unit, and Input/Output equipment operated by the control unit."
  },
  {
    id: "csc212_026", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is the stored-program concept?",
    options: [
      "Storing output results in secondary memory",
      "Representing programs in a form suitable for storing in memory alongside data, so a computer can get instructions by reading them from memory",
      "A method of storing data on magnetic tape",
      "Compiling programs before execution"
    ],
    answer: "Representing programs in a form suitable for storing in memory alongside data, so a computer can get instructions by reading them from memory",
    explanation: "The stored-program concept means programs are stored in memory alongside data, allowing the computer to get instructions by reading from memory and programs to be altered by setting memory values."
  },
  {
    id: "csc212_027", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is the advantage of multiple bus structure over single bus structure?",
    options: [
      "Multiple bus structure costs less",
      "Multiple bus structure has better performance",
      "Multiple bus structure is simpler",
      "Single bus is always faster"
    ],
    answer: "Multiple bus structure has better performance",
    explanation: "Multiple bus structure's performance is better than single bus structure because it has multiple interconnected buses. However, single bus structure's cost is cheaper."
  },
  {
    id: "csc212_028", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What does a 64-line data bus transfer?",
    options: ["8 bits at a time", "32 bits at a time", "64 bits at a time", "16 bits at a time"],
    answer: "64 bits at a time",
    explanation: "A 64-line data bus can transfer 64 bits of data at one time. The number of lines in the data bus affects the speed of data transfer."
  },
  {
    id: "csc212_029", chapter: 3, difficulty: "medium", type: "truefalse",
    question: "Buffer registers hold data temporarily during data transfer.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Buffer registers hold the data during data transfer temporarily. An example is the use of buffer registers during printing."
  },
  {
    id: "csc212_030", chapter: 3, difficulty: "hard", type: "mcq",
    question: "What is the IAS computer and who designed it?",
    options: [
      "The first commercial computer designed by IBM",
      "A stored-program computer designed by Von Neumann at Princeton Institute for Advanced Studies in 1946, completed in 1952",
      "The ENIAC successor built by the US Army",
      "The first transistor-based computer"
    ],
    answer: "A stored-program computer designed by Von Neumann at Princeton Institute for Advanced Studies in 1946, completed in 1952",
    explanation: "In 1946, Von Neumann and colleagues designed the IAS computer at the Princeton Institute for Advanced Studies. Although not completed until 1952, it is the prototype of all subsequent general-purpose computers."
  },

  // ─── CHAPTER 4: Data Representation ─────────────────────────────────────────
  {
    id: "csc212_031", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What is the binary equivalent of decimal 29?",
    options: ["10111", "11101", "11100", "11001"],
    answer: "11101",
    explanation: "Decimal 29 = Binary 11101. Using repeated division by 2: 29→14 r1, 14→7 r0, 7→3 r1, 3→1 r1, 1→0 r1. Reading remainders bottom to top: 11101."
  },
  {
    id: "csc212_032", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What does BCD stand for?",
    options: [
      "Binary Coded Digit",
      "Binary Coded Decimal",
      "Bit Count Decimal",
      "Binary Computation Data"
    ],
    answer: "Binary Coded Decimal",
    explanation: "BCD stands for Binary Coded Decimal. In BCD, each decimal digit is represented by a 4-bit binary number."
  },
  {
    id: "csc212_033", chapter: 4, difficulty: "medium", type: "mcq",
    question: "In BCD, which code combinations are invalid?",
    options: [
      "0000 to 0101",
      "1010 to 1111",
      "0000 to 1001",
      "1000 to 1111"
    ],
    answer: "1010 to 1111",
    explanation: "In BCD, with four bits we can represent 16 numbers (0000 to 1111), but only the first ten (0000 to 1001) are valid. The remaining six combinations (1010 to 1111) are invalid in BCD."
  },
  {
    id: "csc212_034", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What is the 1's complement of a binary number?",
    options: [
      "Adding 1 to the number",
      "Changing all 1's to 0's and all 0's to 1's",
      "Subtracting 1 from the number",
      "Reversing the bytes only"
    ],
    answer: "Changing all 1's to 0's and all 0's to 1's",
    explanation: "The 1's complement of a number is found by changing all 1's to 0's and all 0's to 1's. This is called taking complement or 1's complement."
  },
  {
    id: "csc212_035", chapter: 4, difficulty: "easy", type: "mcq",
    question: "How is 2's complement obtained?",
    options: [
      "By reversing all bits",
      "By adding 1 to the LSB of the 1's complement",
      "By subtracting 1 from the 1's complement",
      "By dividing the number by 2"
    ],
    answer: "By adding 1 to the LSB of the 1's complement",
    explanation: "2's complement = 1's complement + 1. The 2's complement is obtained by adding 1 to the Least Significant Bit (LSB) of the 1's complement."
  },
  {
    id: "csc212_036", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is ASCII?",
    options: [
      "A 8-bit code used by IBM",
      "A 7-bit code — American Standard Code for Information Interchange",
      "A binary number system",
      "A type of memory"
    ],
    answer: "A 7-bit code — American Standard Code for Information Interchange",
    explanation: "ASCII (American Standard Code for Information Interchange) is a 7-bit code more commonly used worldwide, while EBCDIC is an 8-bit code used primarily in large IBM computers."
  },
  {
    id: "csc212_037", chapter: 4, difficulty: "medium", type: "mcq",
    question: "To convert binary to octal using the shortcut method, binary digits are grouped in sets of:",
    options: ["2", "3", "4", "8"],
    answer: "3",
    explanation: "The shortcut method for Binary to Octal conversion divides binary digits into groups of three (starting from the right) and converts each group to one octal digit."
  },
  {
    id: "csc212_038", chapter: 4, difficulty: "medium", type: "mcq",
    question: "To convert binary to hexadecimal using the shortcut method, binary digits are grouped in sets of:",
    options: ["2", "3", "4", "8"],
    answer: "4",
    explanation: "The shortcut method for Binary to Hexadecimal conversion divides binary digits into groups of four (starting from the right) and converts each group to one hexadecimal symbol."
  },
  {
    id: "csc212_039", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is parity checking used for?",
    options: [
      "Increasing processing speed",
      "Error detection during data transmission",
      "Data compression",
      "Memory management"
    ],
    answer: "Error detection during data transmission",
    explanation: "Parity checking is the simplest technique for detecting and correcting errors. Parity bits are added to data bits to detect errors that occur during transmission."
  },
  {
    id: "csc212_040", chapter: 4, difficulty: "medium", type: "mcq",
    question: "In even parity, the parity bit is set such that the total number of 1's in the word is:",
    options: ["Odd", "Even", "Zero", "Any value"],
    answer: "Even",
    explanation: "For even parity, the parity bit is set to 1 or 0 such that the number of '1 bits' in the entire word is even (2, 4, 6, ...)."
  },

  // ─── CHAPTER 5: Instruction Set and CPU Organization ─────────────────────────
  {
    id: "csc212_041", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What is an opcode?",
    options: [
      "The memory address of an instruction",
      "The operation code that designates the overall purpose of the instruction",
      "The data to be processed",
      "A type of register"
    ],
    answer: "The operation code that designates the overall purpose of the instruction",
    explanation: "An opcode (operation code) designates the overall purpose of the instruction (e.g., add, subtract, move, input). The number of bits allocated for the opcode determines how many different instructions the architecture supports."
  },
  {
    id: "csc212_042", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What does the Program Counter (PC) contain?",
    options: [
      "The result of the last computation",
      "The memory address of the next instruction to be fetched and executed",
      "The current instruction being decoded",
      "The stack pointer address"
    ],
    answer: "The memory address of the next instruction to be fetched and executed",
    explanation: "The Program Counter (PC) is a specialized register that keeps track of program execution. It contains the memory address of the next instruction to be fetched and executed."
  },
  {
    id: "csc212_043", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What is the Instruction Register (IR) used for?",
    options: [
      "Holds the address of the next instruction",
      "Holds the instruction currently being executed; its output is available to control circuits",
      "Stores operands for the ALU",
      "Holds the memory data to be written"
    ],
    answer: "Holds the instruction currently being executed; its output is available to control circuits",
    explanation: "The Instruction Register (IR) holds the instruction currently being executed. Its output is available for control circuits which generate timing signals for various processing elements."
  },
  {
    id: "csc212_044", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What does MAR stand for and what does it hold?",
    options: [
      "Memory Access Register; holds the data being written",
      "Memory Address Register; holds the address of the location to be accessed",
      "Main Arithmetic Register; performs ALU operations",
      "Memory Accumulator Register; accumulates results"
    ],
    answer: "Memory Address Register; holds the address of the location to be accessed",
    explanation: "MAR (Memory Address Register) holds the address of the location to be accessed during memory read or write operations."
  },
  {
    id: "csc212_045", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What does MDR stand for?",
    options: [
      "Memory Data Register — contains data to be written into or read out of the addressed location",
      "Main Data Register — stores the final result",
      "Memory Decoding Register — decodes addresses",
      "Micro Data Register — stores microinstructions"
    ],
    answer: "Memory Data Register — contains data to be written into or read out of the addressed location",
    explanation: "MDR (Memory Data Register) contains the data to be written into or read out of the addressed location during memory operations."
  },
  {
    id: "csc212_046", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What are the four phases of the instruction cycle?",
    options: [
      "Input, Process, Output, Store",
      "Fetch instruction, Decode, Fetch operand, Execute",
      "Load, Compute, Store, Verify",
      "Read, Write, Increment, Jump"
    ],
    answer: "Fetch instruction, Decode, Fetch operand, Execute",
    explanation: "The CPU performs four phases for each instruction: (1) Fetch instruction, (2) Decode, (3) Fetch operand, and (4) Execute."
  },
  {
    id: "csc212_047", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is a register?",
    options: [
      "A type of secondary storage",
      "A special, high-speed storage area within the CPU where all data must be before processing",
      "A network interface component",
      "A type of cache memory"
    ],
    answer: "A special, high-speed storage area within the CPU where all data must be before processing",
    explanation: "A register is a special, high-speed storage area within the CPU. All data must be represented in a register before it can be processed."
  },
  {
    id: "csc212_048", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is an interrupt?",
    options: [
      "A type of memory access",
      "A request signal from an I/O device for service by the processor",
      "A programming error",
      "A cache miss event"
    ],
    answer: "A request signal from an I/O device for service by the processor",
    explanation: "An interrupt is a request signal from an I/O device for service by the processor. The processor provides the requested service by executing an appropriate interrupt service routine."
  },
  {
    id: "csc212_049", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What are the three types of interrupts?",
    options: [
      "Hardware, Software, Firmware",
      "Internal, External, Software interrupts",
      "Synchronous, Asynchronous, Periodic",
      "Memory, I/O, CPU interrupts"
    ],
    answer: "Internal, External, Software interrupts",
    explanation: "There are three types of interrupts: (1) Internal interrupt — hardware detects program error; (2) External interrupt — I/O devices requesting CPU service; (3) Software interrupt — occurs during instruction execution, used to switch from user to supervisor mode."
  },
  {
    id: "csc212_050", chapter: 5, difficulty: "hard", type: "mcq",
    question: "In the instruction fetch sequence, what happens at timing step T0?",
    options: [
      "IR ← M[AR], PC ← PC + 1",
      "AR ← PC",
      "D0-7 ← decoded IR(12-14), AR ← IR(0-11)",
      "Operand is fetched from memory"
    ],
    answer: "AR ← PC",
    explanation: "At timing step T0: AR ← PC. The program counter's contents are transferred to the Memory Address Register to initiate instruction fetch."
  },

  // ─── CHAPTER 6: Performance and RISC vs CISC ─────────────────────────────────
  {
    id: "csc212_051", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the basic performance equation for processor time T?",
    options: [
      "T = N + S + R",
      "T = N * S / R",
      "T = N / (S * R)",
      "T = N * R / S"
    ],
    answer: "T = N * S / R",
    explanation: "The basic performance equation is T = N * S / R, where N is the number of instruction executions, S is the average number of basic steps per instruction, and R is the clock rate in cycles per second."
  },
  {
    id: "csc212_052", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What is pipelining?",
    options: [
      "Executing instructions one at a time sequentially",
      "Overlapping the execution of successive instructions to improve performance",
      "Storing instructions in cache",
      "Dividing memory into segments"
    ],
    answer: "Overlapping the execution of successive instructions to improve performance",
    explanation: "Pipelining is a technique that overlaps the execution of successive instructions, achieving substantial improvement in performance. In the ideal case, execution proceeds at the rate of one instruction per clock cycle."
  },
  {
    id: "csc212_053", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is superscalar execution?",
    options: [
      "Running a single instruction very fast",
      "Implementing multiple functional units creating parallel paths to execute multiple instructions simultaneously",
      "A type of RISC architecture",
      "Cache-based instruction execution"
    ],
    answer: "Implementing multiple functional units creating parallel paths to execute multiple instructions simultaneously",
    explanation: "Superscalar execution implements multiple instruction pipelines in a processor, creating parallel paths where different instructions execute in parallel. It can start execution of several instructions every clock cycle."
  },
  {
    id: "csc212_054", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What does RISC stand for?",
    options: [
      "Rapid Instruction Set Computer",
      "Reduced Instruction Set Computer",
      "Robust Instruction Set Computer",
      "Register Instruction Set Computer"
    ],
    answer: "Reduced Instruction Set Computer",
    explanation: "RISC stands for Reduced Instruction Set Computer. It has a smaller set of instructions with few addressing modes and simple construction."
  },
  {
    id: "csc212_055", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What does CISC stand for?",
    options: [
      "Complex Instruction Set Computer",
      "Compiled Instruction Set Computer",
      "Consolidated Instruction Set Computer",
      "Comprehensive Instruction Set Computer"
    ],
    answer: "Complex Instruction Set Computer",
    explanation: "CISC stands for Complex Instruction Set Computer. It has a larger set of instructions with many addressing modes and is used in low-end applications."
  },
  {
    id: "csc212_056", chapter: 6, difficulty: "medium", type: "mcq",
    question: "Which of the following is a characteristic of RISC?",
    options: [
      "Variable-length instruction formats",
      "Memory access for most operations",
      "Fixed-length and easily-decoded instruction format with single-cycle execution",
      "Large number of addressing modes"
    ],
    answer: "Fixed-length and easily-decoded instruction format with single-cycle execution",
    explanation: "RISC characteristics include: fixed-length easily-decoded instruction format, single-cycle instruction execution, all operations in registers, memory access limited to load and store instructions."
  },
  {
    id: "csc212_057", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the SPEC rating formula?",
    options: [
      "SPEC rating = Running time on computer under test / Running time on reference computer",
      "SPEC rating = Running time on reference computer / Running time on computer under test",
      "SPEC rating = Clock rate of test / Clock rate of reference",
      "SPEC rating = Number of instructions / Clock cycles"
    ],
    answer: "SPEC rating = Running time on reference computer / Running time on computer under test",
    explanation: "SPEC rating = Running time on the reference computer / Running time on the computer under test. A higher SPEC rating means better performance."
  },
  {
    id: "csc212_058", chapter: 6, difficulty: "easy", type: "truefalse",
    question: "RISC does not require external memory for calculations.",
    options: ["True", "False"],
    answer: "True",
    explanation: "RISC does not require external memory for calculations, while CISC requires external memory for calculations. This is one of the key differences between the two architectures."
  },
  {
    id: "csc212_059", chapter: 6, difficulty: "medium", type: "mcq",
    question: "Which applications typically use RISC processors?",
    options: [
      "Home automation and security systems",
      "Video processing, telecommunications, and image processing",
      "Simple office applications",
      "Basic data entry systems"
    ],
    answer: "Video processing, telecommunications, and image processing",
    explanation: "RISC is used in high-end applications such as video processing, telecommunications, and image processing, while CISC is used in low-end applications such as security systems and home automation."
  },
  {
    id: "csc212_060", chapter: 6, difficulty: "hard", type: "mcq",
    question: "In the basic performance equation T = N*S/R, what does N represent?",
    options: [
      "The clock rate in cycles per second",
      "The average number of basic steps per instruction",
      "The actual number of instruction executions during program execution",
      "The number of memory accesses"
    ],
    answer: "The actual number of instruction executions during program execution",
    explanation: "N is the actual number of instruction executions (not necessarily equal to the number of machine instructions in the object program, since some may execute multiple times in loops)."
  },

  // ─── CHAPTER 7: Stack, Instruction Formats, Addressing Modes ─────────────────
  {
    id: "csc212_061", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What is a stack?",
    options: [
      "A first-in, first-out memory structure",
      "A storage method where the last item inserted is the first removed (LIFO)",
      "A type of cache memory",
      "A random-access memory structure"
    ],
    answer: "A storage method where the last item inserted is the first removed (LIFO)",
    explanation: "A stack is a storage method where the last item included is the first one to be removed (LIFO — Last In, First Out). Push inserts items and Pop removes them."
  },
  {
    id: "csc212_062", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What does the Stack Pointer (SP) hold?",
    options: [
      "The next instruction address",
      "The memory address of the top of the stack",
      "The last result computed",
      "The program's entry point"
    ],
    answer: "The memory address of the top of the stack",
    explanation: "The Stack Pointer (SP) is a register that holds the memory address of the top of the stack."
  },
  {
    id: "csc212_063", chapter: 7, difficulty: "medium", type: "mcq",
    question: "In a register stack PUSH operation, what is the sequence of micro-operations?",
    options: [
      "Read item, then decrement SP",
      "Increment SP, write item to M[SP], check overflow, mark not empty",
      "Write item to M[SP], then increment SP",
      "Decrement SP, then write item"
    ],
    answer: "Increment SP, write item to M[SP], check overflow, mark not empty",
    explanation: "PUSH: SP ← SP+1 (increment pointer), M[SP] ← DR (write item), if (SP=0) then (Full←1) (check overflow), EMTY ← 0 (mark not empty)."
  },
  {
    id: "csc212_064", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is Reverse Polish Notation (RPN) also known as?",
    options: ["Infix notation", "Prefix notation", "Postfix notation", "Algebraic notation"],
    answer: "Postfix notation",
    explanation: "Reverse Polish Notation is also known as postfix notation, where the operator is written after the operands. For example, AB+ means A + B."
  },
  {
    id: "csc212_065", chapter: 7, difficulty: "medium", type: "mcq",
    question: "In a three-address instruction format, what is the advantage?",
    options: [
      "Uses fewer bits per instruction",
      "Results in shorter programs when evaluating arithmetic expressions",
      "Requires only one memory reference",
      "No memory references required"
    ],
    answer: "Results in shorter programs when evaluating arithmetic expressions",
    explanation: "The advantage of three-address format is that it results in short programs when evaluating arithmetic expressions. The disadvantage is that binary-coded instructions require too many bits to specify three addresses."
  },
  {
    id: "csc212_066", chapter: 7, difficulty: "easy", type: "mcq",
    question: "Which instruction format is most common in commercial computers?",
    options: ["Zero-address", "One-address", "Two-address", "Three-address"],
    answer: "Two-address",
    explanation: "Two-address instruction format is most common in commercial computers. Each address field can specify either a processor register or a memory word."
  },
  {
    id: "csc212_067", chapter: 7, difficulty: "medium", type: "mcq",
    question: "In zero-address instructions, where are operands found?",
    options: [
      "In general purpose registers",
      "In memory locations",
      "On the stack (top of stack)",
      "In immediate fields"
    ],
    answer: "On the stack (top of stack)",
    explanation: "In zero-address instructions, operands are implicitly on the stack (top of stack — TOS). Stack-organized computers use this format, and ADD/MUL instructions don't need an address field."
  },
  {
    id: "csc212_068", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is immediate addressing?",
    options: [
      "The address field contains the effective address",
      "The operand is actually present in the instruction itself",
      "The address field refers to a register",
      "The address is computed by adding a displacement to a base register"
    ],
    answer: "The operand is actually present in the instruction itself",
    explanation: "In immediate addressing, the operand is actually present in the instruction: OPERAND = A. The advantage is no memory reference is needed to obtain the operand after instruction fetch."
  },
  {
    id: "csc212_069", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is indirect addressing?",
    options: [
      "EA = A (address field contains effective address)",
      "EA = (A) — address field refers to a memory word that contains the full-length address of the operand",
      "EA = R (address field refers to a register)",
      "EA = A + (R)"
    ],
    answer: "EA = (A) — address field refers to a memory word that contains the full-length address of the operand",
    explanation: "In indirect addressing, EA = (A). The address field refers to a word in memory which contains the full-length address of the operand. This overcomes the limited address range of direct addressing."
  },
  {
    id: "csc212_070", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is displacement addressing?",
    options: [
      "EA = A (direct)",
      "EA = R (register)",
      "EA = A + (R) — combines direct addressing with register indirect addressing",
      "EA = (A) (indirect)"
    ],
    answer: "EA = A + (R) — combines direct addressing with register indirect addressing",
    explanation: "Displacement addressing: EA = A + (R). It combines direct addressing (value A) with register indirect addressing (contents of register R). Three common uses: relative addressing, base-register addressing, and indexing."
  },

  // ─── CHAPTER 8: Data Manipulation and Program Control ────────────────────────
  {
    id: "csc212_071", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What are the three categories of computer instructions?",
    options: [
      "Arithmetic, Logic, and Shift",
      "Data transfer, Data manipulation, and Program control",
      "Input, Output, and Processing",
      "Register, Memory, and I/O instructions"
    ],
    answer: "Data transfer, Data manipulation, and Program control",
    explanation: "Most computer instructions are classified into three categories: (1) Data transfer instructions, (2) Data manipulation instructions (arithmetic, logic, shift), and (3) Program control instructions."
  },
  {
    id: "csc212_072", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What does the LOAD (LD) instruction do?",
    options: [
      "Stores data from register to memory",
      "Transfers data from memory to a register",
      "Performs addition",
      "Jumps to a memory address"
    ],
    answer: "Transfers data from memory to a register",
    explanation: "The LOAD (LD) instruction is a data transfer instruction that transfers data from memory to a processor register."
  },
  {
    id: "csc212_073", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What is the function of the Zero flag (Z) in a status register?",
    options: [
      "Indicates carry from the most significant bit",
      "Indicates the result of an arithmetic or logical operation was zero",
      "Indicates signed overflow",
      "Indicates a negative result"
    ],
    answer: "Indicates the result of an arithmetic or logical operation was zero",
    explanation: "The Zero flag (Z) indicates that the result of arithmetic or logical operation (or sometimes a load) was zero."
  },
  {
    id: "csc212_074", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What does the Carry flag (C) enable?",
    options: [
      "Detection of signed overflow",
      "Adding numbers larger than a single word by carrying a binary digit from a less significant word",
      "Indicating negative results",
      "Detecting zero results"
    ],
    answer: "Adding numbers larger than a single word by carrying a binary digit from a less significant word",
    explanation: "The Carry flag (C) enables numbers larger than a single word to be added/subtracted by carrying a binary digit from a less significant word to the least significant bit of a more significant word."
  },
  {
    id: "csc212_075", chapter: 8, difficulty: "medium", type: "mcq",
    question: "Which conditional branch instruction branches if the result is zero?",
    options: ["BC", "BNZ", "BZ", "BP"],
    answer: "BZ",
    explanation: "BZ (Branch if Zero) is the conditional branch instruction that branches when Z=1, meaning the result of the last operation was zero."
  },
  {
    id: "csc212_076", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What are shift instructions used for?",
    options: [
      "Moving data between registers and memory",
      "Moving bits of a word to the left or right",
      "Comparing two values",
      "Incrementing a counter"
    ],
    answer: "Moving bits of a word to the left or right",
    explanation: "Shift instructions shift the content of an operand. Shifts move the bits of a word to the left or right. Types include logical shifts, arithmetic shifts, and rotate shifts."
  },
  {
    id: "csc212_077", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the Overflow flag (V) used for?",
    options: [
      "Indicating zero results",
      "Indicating signed result is too large to fit in register width using two's complement",
      "Indicating unsigned carry",
      "Indicating negative results"
    ],
    answer: "Indicating signed result is too large to fit in register width using two's complement",
    explanation: "The Overflow flag (V/O/W) indicates that the signed result of an operation is too large to fit in the register width using two's complement representation."
  },
  {
    id: "csc212_078", chapter: 8, difficulty: "easy", type: "truefalse",
    question: "Data transfer instructions change the binary content of data during transfer.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Data transfer instructions cause data to be transferred from one location to another WITHOUT changing the binary instruction content. They simply move data without modifying it."
  },
  {
    id: "csc212_079", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the mnemonic for the Negate (2's Complement) instruction?",
    options: ["NOT", "NEG", "CLR", "COM"],
    answer: "NEG",
    explanation: "NEG is the mnemonic for the Negate (2's Complement) operation, which produces the 2's complement of the operand."
  },
  {
    id: "csc212_080", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the primary purpose of software interrupts?",
    options: [
      "To handle I/O device requests",
      "To detect hardware errors",
      "To switch from user mode to supervisor mode",
      "To handle arithmetic overflow"
    ],
    answer: "To switch from user mode to supervisor mode",
    explanation: "Software interrupts can be used by a programmer to cause interrupts if needed. Their primary purpose is to switch from user mode to supervisor mode."
  },

  // ─── CHAPTER 9: Microprogrammed Control ──────────────────────────────────────
  {
    id: "csc212_081", chapter: 9, difficulty: "easy", type: "mcq",
    question: "What is control memory?",
    options: [
      "RAM used for user data storage",
      "RAM consisting of addressable storage registers used primarily as temporary storage for data in mini and mainframe computers",
      "A type of cache memory",
      "Virtual memory space"
    ],
    answer: "RAM consisting of addressable storage registers used primarily as temporary storage for data in mini and mainframe computers",
    explanation: "Control memory is a RAM consisting of addressable storage registers used primarily in mini and mainframe computers as temporary storage, allowing faster CPU operation by reducing memory references."
  },
  {
    id: "csc212_082", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is a microprogrammed control unit?",
    options: [
      "A control unit built from digital logic circuits",
      "A control unit whose binary control variables are stored in memory (control memory)",
      "A control unit that uses only RISC instructions",
      "A control unit for microcontrollers only"
    ],
    answer: "A control unit whose binary control variables are stored in memory (control memory)",
    explanation: "A microprogrammed control unit is a control unit whose binary control variables are stored in memory. A sequence of microinstructions constitutes a microprogram."
  },
  {
    id: "csc212_083", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is a hardwired control unit?",
    options: [
      "A control unit stored in ROM",
      "A control unit designed from scratch using traditional digital logic to produce a minimal, optimized circuit (like an ASIC)",
      "A control unit that uses microprogramming",
      "A control unit that cannot be modified"
    ],
    answer: "A control unit designed from scratch using traditional digital logic to produce a minimal, optimized circuit (like an ASIC)",
    explanation: "A hardwired control unit is designed from scratch using traditional digital logic design techniques to produce a minimal, optimized circuit — in other words, the control unit is like an ASIC."
  },
  {
    id: "csc212_084", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is the Control Address Register (CAR) used for?",
    options: [
      "Stores the result of ALU operations",
      "Specifies the address of the microinstruction in control memory",
      "Holds the current machine instruction",
      "Stores data for memory access"
    ],
    answer: "Specifies the address of the microinstruction in control memory",
    explanation: "The Control Address Register (CAR) specifies the address of the microinstruction to be executed in the control memory."
  },
  {
    id: "csc212_085", chapter: 9, difficulty: "hard", type: "mcq",
    question: "What is a microprogram?",
    options: [
      "A small user application",
      "A sequence of microinstructions that specifies various internal control signals for register micro-operations",
      "A type of assembly language program",
      "A program stored in cache"
    ],
    answer: "A sequence of microinstructions that specifies various internal control signals for register micro-operations",
    explanation: "A microprogram consists of microinstructions that specify various internal control signals for execution of register micro-operations such as fetching instructions, evaluating effective addresses, and executing operations."
  },
  {
    id: "csc212_086", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What does dynamic microprogramming permit?",
    options: [
      "Faster clock speeds",
      "A microprogram to be loaded into a writable control memory",
      "Direct execution of high-level language programs",
      "Parallel execution of all microinstructions"
    ],
    answer: "A microprogram to be loaded into a writable control memory",
    explanation: "Dynamic microprogramming permits a microprogram to be loaded and uses a writable control memory, allowing the microprogram to be changed."
  },
  {
    id: "csc212_087", chapter: 9, difficulty: "hard", type: "mcq",
    question: "What is the main advantage of microprogrammed control over hardwired control?",
    options: [
      "Faster execution speed",
      "Once hardware is established, different control sequences can be implemented by specifying different microinstructions — no hardware changes needed",
      "Lower cost",
      "Simpler design"
    ],
    answer: "Once hardware is established, different control sequences can be implemented by specifying different microinstructions — no hardware changes needed",
    explanation: "The main advantage of microprogrammed control is that once the hardware configuration is established, there should be no need for hardware or wiring changes. To establish a different control sequence, specify a different set of microinstructions."
  },
  {
    id: "csc212_088", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is addressing sequencing in a microprogrammed control unit?",
    options: [
      "Generating addresses for main memory access",
      "The ability to execute microinstructions sequentially and branch to other microinstructions as required",
      "A method of sorting memory addresses",
      "The process of incrementing the program counter"
    ],
    answer: "The ability to execute microinstructions sequentially and branch to other microinstructions as required",
    explanation: "Addressing sequencing is the MCU's ability to execute microinstructions sequentially (within routines) and to 'branch' to other microinstructions as required — hence the need for a sequencer."
  },
  {
    id: "csc212_089", chapter: 9, difficulty: "hard", type: "mcq",
    question: "What does the SBR (Subroutine Branch Register) hold?",
    options: [
      "The current microinstruction",
      "The return address for subroutine-call branch operations",
      "The opcode being decoded",
      "The top of the stack"
    ],
    answer: "The return address for subroutine-call branch operations",
    explanation: "The SBR (Subroutine Branch Register) is used to hold the return address for subroutine-call branch operations in the microprogrammed control unit."
  },
  {
    id: "csc212_090", chapter: 9, difficulty: "medium", type: "truefalse",
    question: "A control word is a string of 1's and 0's that represents control variables in a microprogrammed system.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The control variables can be represented by a string of 1's and 0's called a control word. In a microprogrammed control unit, these control words are stored in memory."
  },

  // ─── CHAPTER 10: Computer Arithmetic ─────────────────────────────────────────
  {
    id: "csc212_091", chapter: 10, difficulty: "easy", type: "mcq",
    question: "What are the four basic computer arithmetic operations?",
    options: [
      "AND, OR, NOT, XOR",
      "Addition, subtraction, division, and multiplication",
      "Shift, rotate, compare, and branch",
      "Load, store, move, and exchange"
    ],
    answer: "Addition, subtraction, division, and multiplication",
    explanation: "The four basic computer arithmetic operations are addition, subtraction, division, and multiplication. These manipulate data to produce results."
  },
  {
    id: "csc212_092", chapter: 10, difficulty: "medium", type: "mcq",
    question: "In binary subtraction using 1's complement, what happens when there IS a carry?",
    options: [
      "The carry is added back to the result (end-around carry)",
      "The carry is discarded and the result is negative",
      "The carry indicates an error",
      "The result is complemented"
    ],
    answer: "The carry is added back to the result (end-around carry)",
    explanation: "In 1's complement subtraction, if there IS a carry (carry over), it is dropped and a 1 is added in the last bit (end-around carry). If no carry, the result is negative and equals the 1's complement of the addition result."
  },
  {
    id: "csc212_093", chapter: 10, difficulty: "medium", type: "mcq",
    question: "In binary subtraction using 2's complement, what does no carry indicate?",
    options: [
      "The result is positive",
      "The result is zero",
      "The result is negative — take 2's complement of the sum",
      "An overflow has occurred"
    ],
    answer: "The result is negative — take 2's complement of the sum",
    explanation: "In 2's complement subtraction: if the final carry is 1, drop it and result is positive. If there is no carry, the result is negative and obtained by writing the 2's complement of the sum."
  },
  {
    id: "csc212_094", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is the Booth algorithm used for?",
    options: [
      "Binary division",
      "Multiplying binary integers in signed 2's complement form",
      "Floating-point addition",
      "BCD arithmetic"
    ],
    answer: "Multiplying binary integers in signed 2's complement form",
    explanation: "Booth's algorithm is used to multiply binary integers in signed 2's complement form. It works on the principle that strings of 0's need only shifting, and strings of 1's can be treated as 2^(k+1) - 2^m."
  },
  {
    id: "csc212_095", chapter: 10, difficulty: "hard", type: "mcq",
    question: "In the Booth algorithm, when does subtraction of the multiplicand from the partial product occur?",
    options: [
      "When the current multiplier bit is 0",
      "When the current multiplier bit is 1 and represents the first 1 in a string of 1's (previous bit was 0)",
      "When the current and previous multiplier bits are both 1",
      "When the multiplier is negative"
    ],
    answer: "When the current multiplier bit is 1 and represents the first 1 in a string of 1's (previous bit was 0)",
    explanation: "In Booth's algorithm: the multiplicand is subtracted from the partial product when the first LSB is 1 in a string of 1's in the multiplier. Addition occurs when the first LSB is 0 (provided there was a previous 1). No change when the current bit equals the previous bit."
  },
  {
    id: "csc212_096", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is divide overflow (divide stop)?",
    options: [
      "When the dividend is zero",
      "When the quotient overflows the storage register capacity, causing a DVF flag to be set",
      "When the divisor is negative",
      "When division takes too long"
    ],
    answer: "When the quotient overflows the storage register capacity, causing a DVF flag to be set",
    explanation: "Divide overflow occurs when the number of bits in the quotient exceeds the storage capacity of the register. The overflow flip-flop DVF is set to 1. When overflow stops the operation, it is called divide stop."
  },
  {
    id: "csc212_097", chapter: 10, difficulty: "hard", type: "mcq",
    question: "In floating-point addition/subtraction, what must be done before adding mantissas if exponents differ?",
    options: [
      "The larger exponent must be incremented",
      "The mantissa of the number with the smaller exponent must be shifted right",
      "Both mantissas must be normalized",
      "The signs must be XOR'd"
    ],
    answer: "The mantissa of the number with the smaller exponent must be shifted right",
    explanation: "If exponents differ, the mantissas must be shifted with respect to each other before addition or subtraction. Specifically, the significand of the number with the smaller exponent is shifted right to align the numbers."
  },
  {
    id: "csc212_098", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is an Array Multiplier?",
    options: [
      "A sequential multiplier using add and shift operations",
      "A combinational circuit that provides the product of two binary numbers all at once using AND gates",
      "A multiplier based on the Booth algorithm",
      "A memory array for storing multiplication tables"
    ],
    answer: "A combinational circuit that provides the product of two binary numbers all at once using AND gates",
    explanation: "An Array Multiplier is a combinational circuit that provides the product all at once with one micro operation, avoiding the sequential add-and-shift process. Binary multiplication of bits is identical to AND operation."
  },
  {
    id: "csc212_099", chapter: 10, difficulty: "easy", type: "truefalse",
    question: "In binary multiplication, the multiplication of two bits is identical to the AND operation.",
    options: ["True", "False"],
    answer: "True",
    explanation: "The multiplication of two binary bits produces a 1 only if both bits are 1, otherwise it produces a 0. This is identical to the AND operation and can be implemented with AND gates."
  },
  {
    id: "csc212_100", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is the BCD adder?",
    options: [
      "An adder for hexadecimal numbers",
      "A 4-bit binary adder that adds two BCD-format words and produces a BCD-format result with a carry for decimal sums exceeding 9",
      "An adder that handles floating-point numbers",
      "An adder for binary numbers only"
    ],
    answer: "A 4-bit binary adder that adds two BCD-format words and produces a BCD-format result with a carry for decimal sums exceeding 9",
    explanation: "A BCD adder is a 4-bit binary adder capable of adding two 4-bit BCD words. It produces a BCD-format output and generates a carry if the decimal sum exceeds 9."
  },

  // ─── CHAPTER 11: Memory System ────────────────────────────────────────────────
  {
    id: "csc212_101", chapter: 11, difficulty: "easy", type: "mcq",
    question: "How many memory locations can a 32-bit address computer access?",
    options: ["64K", "1G", "4G", "16M"],
    answer: "4G",
    explanation: "A machine that generates 32-bit addresses can access up to 2^32 = 4G (approximately 4 billion) memory locations."
  },
  {
    id: "csc212_102", chapter: 11, difficulty: "easy", type: "mcq",
    question: "What is cache memory?",
    options: [
      "A large, slow secondary storage device",
      "A small, fast memory inserted between main memory and CPU to reduce access time",
      "Virtual memory on disk",
      "The main memory itself"
    ],
    answer: "A small, fast memory inserted between main memory and CPU to reduce access time",
    explanation: "Cache memory is a small, fast memory inserted between the larger, slower main memory and the CPU. It holds currently active segments of a program and data, reducing memory access bottlenecks."
  },
  {
    id: "csc212_103", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is a cache hit?",
    options: [
      "When data is not found in cache and must be fetched from main memory",
      "When the CPU finds the required information in cache memory",
      "When cache and main memory have the same data",
      "When cache is full"
    ],
    answer: "When the CPU finds the required information in cache memory",
    explanation: "A cache hit occurs when the CPU finds the relevant information in cache memory itself. Cache miss occurs when the CPU must access main memory. With suitable cache size, hit rates over 90% are possible."
  },
  {
    id: "csc212_104", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is virtual memory?",
    options: [
      "A type of RAM",
      "A system where the CPU generates logical/virtual addresses that are mapped to physical addresses by a memory management unit",
      "Cache memory that appears larger than it is",
      "Secondary storage used instead of RAM"
    ],
    answer: "A system where the CPU generates logical/virtual addresses that are mapped to physical addresses by a memory management unit",
    explanation: "In a virtual memory system, the address generated by the CPU is a virtual/logical address. A memory management unit (MMU) maps these to physical addresses. This creates the illusion of a large memory with a small physical memory."
  },
  {
    id: "csc212_105", chapter: 11, difficulty: "easy", type: "mcq",
    question: "What is RAM?",
    options: [
      "Read-only memory that can only be written once",
      "A memory unit where any location can be accessed for READ or WRITE in a fixed time independent of address",
      "Memory that loses data when power is off",
      "Memory stored on magnetic disk"
    ],
    answer: "A memory unit where any location can be accessed for READ or WRITE in a fixed time independent of address",
    explanation: "A RAM (Random Access Memory) is a memory unit where any location can be accessed for a READ or WRITE operation in some fixed amount of time that is independent of the location's address."
  },
  {
    id: "csc212_106", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is memory interleaving?",
    options: [
      "Storing the same data in multiple locations",
      "Dividing memory into modules with successive words in different modules to allow parallel access",
      "Combining cache and main memory",
      "Encrypting memory contents"
    ],
    answer: "Dividing memory into modules with successive words in different modules to allow parallel access",
    explanation: "Memory interleaving divides the memory system into modules and places successive words in different modules. Since parallel access to different modules is possible, the average rate of fetching words from main memory is increased."
  },
  {
    id: "csc212_107", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is the difference between static and dynamic memory?",
    options: [
      "Static is faster; dynamic is slower",
      "Static maintains information as long as power is supplied; dynamic requires periodic refresh to maintain data",
      "Static uses capacitors; dynamic uses flip-flops",
      "Static is cheaper; dynamic is more expensive"
    ],
    answer: "Static maintains information as long as power is supplied; dynamic requires periodic refresh to maintain data",
    explanation: "Static memories use flip-flop structures and maintain information as long as power is supplied. Dynamic memories store information as charge on a capacitor and require periodic refresh to prevent data loss due to capacitor discharge."
  },
  {
    id: "csc212_108", chapter: 11, difficulty: "hard", type: "mcq",
    question: "In a dynamic memory cell, information is stored as:",
    options: [
      "Voltage levels in a flip-flop",
      "Charge on a capacitor",
      "Magnetic field orientation",
      "Light intensity"
    ],
    answer: "Charge on a capacitor",
    explanation: "In dynamic memory, information is stored as a charge on a capacitor. After the transistor is turned off, the capacitor begins to discharge, requiring periodic refresh before the charge drops below the threshold value."
  },
  {
    id: "csc212_109", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is memory access time?",
    options: [
      "The time to transfer data between memory units",
      "The time that elapses between the initiation of an operation and its completion",
      "The clock frequency of memory",
      "The time to refresh dynamic memory"
    ],
    answer: "The time that elapses between the initiation of an operation and its completion",
    explanation: "Memory Access Time is a useful measure of memory unit speed. It is the time that elapses between the initiation of an operation and the completion of that operation (e.g., time between READ and MFC)."
  },
  {
    id: "csc212_110", chapter: 11, difficulty: "easy", type: "truefalse",
    question: "Memory Cycle Time is the minimum time delay required between initiations of two successive memory operations and is usually slightly longer than access time.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Memory Cycle Time is the minimum time delay required between initiations of two successive memory operations. It is usually slightly longer than the access time."
  },

  // ─── CHAPTER 12: RAID and DMA ─────────────────────────────────────────────────
  {
    id: "csc212_111", chapter: 12, difficulty: "easy", type: "mcq",
    question: "What does RAID stand for?",
    options: [
      "Rapid Array of Integrated Disks",
      "Redundant Array of Independent Disks",
      "Random Access Integrated Drive",
      "Reliable Array of Independent Data"
    ],
    answer: "Redundant Array of Independent Disks",
    explanation: "RAID stands for Redundant Array of Independent Disks (originally Redundant Array of Inexpensive Disks). It provides a way of storing data in different places on multiple hard disks."
  },
  {
    id: "csc212_112", chapter: 12, difficulty: "easy", type: "mcq",
    question: "What does RAID 0 offer?",
    options: [
      "Striping with parity",
      "Disk mirroring",
      "Striping without redundancy — best performance but no fault tolerance",
      "Dual parity protection"
    ],
    answer: "Striping without redundancy — best performance but no fault tolerance",
    explanation: "RAID 0 has striping but no redundancy of data. It offers the best performance but no fault-tolerance — data is lost if any disk fails."
  },
  {
    id: "csc212_113", chapter: 12, difficulty: "easy", type: "mcq",
    question: "What is RAID 1 also known as?",
    options: ["Disk striping", "Disk mirroring", "Disk parity", "Disk interleaving"],
    answer: "Disk mirroring",
    explanation: "RAID 1 is also known as disk mirroring. It consists of at least two drives that duplicate the storage of data. Read performance is improved since either disk can be read at the same time."
  },
  {
    id: "csc212_114", chapter: 12, difficulty: "medium", type: "mcq",
    question: "What is the key feature of RAID 5?",
    options: [
      "No striping, only mirroring",
      "Block-level striping with parity distributed across all drives, allowing function even if one drive fails",
      "ECC information on a dedicated drive",
      "Dual parity across two dedicated parity drives"
    ],
    answer: "Block-level striping with parity distributed across all drives, allowing function even if one drive fails",
    explanation: "RAID 5 uses block-level striping with parity distributed across each drive. The array can function even if one drive fails. It requires at least three disks and is generally better than a single drive for performance."
  },
  {
    id: "csc212_115", chapter: 12, difficulty: "medium", type: "mcq",
    question: "How many disks can fail simultaneously in RAID 6 while the array still functions?",
    options: ["None", "One", "Two", "Three"],
    answer: "Two",
    explanation: "RAID 6 is similar to RAID 5 but includes a second parity scheme distributed across drives. The use of additional parity allows the array to continue to function even if two disks fail simultaneously."
  },
  {
    id: "csc212_116", chapter: 12, difficulty: "easy", type: "mcq",
    question: "What does DMA stand for?",
    options: [
      "Data Memory Access",
      "Direct Memory Access",
      "Dynamic Memory Allocation",
      "Disk Memory Architecture"
    ],
    answer: "Direct Memory Access",
    explanation: "DMA stands for Direct Memory Access — a method of transferring data from RAM to another part of the computer without processing it through the CPU."
  },
  {
    id: "csc212_117", chapter: 12, difficulty: "medium", type: "mcq",
    question: "What is the main advantage of DMA?",
    options: [
      "It increases CPU processing speed",
      "It saves processing time by transferring data without CPU involvement, freeing the CPU for other tasks",
      "It increases the amount of RAM",
      "It improves disk read speed"
    ],
    answer: "It saves processing time by transferring data without CPU involvement, freeing the CPU for other tasks",
    explanation: "DMA saves processing time and is a more efficient way to move data from computer memory to other devices because the CPU doesn't need to process each byte of data transfer."
  },
  {
    id: "csc212_118", chapter: 12, difficulty: "medium", type: "mcq",
    question: "Which RAID level uses striping across disks with one drive dedicated to storing parity information?",
    options: ["RAID 0", "RAID 1", "RAID 3", "RAID 5"],
    answer: "RAID 3",
    explanation: "RAID 3 uses striping and dedicates one drive to storing parity information. Data recovery is accomplished by XOR of information on other drives. Since I/O addresses all drives simultaneously, RAID 3 best suits single-user systems with long records."
  },
  {
    id: "csc212_119", chapter: 12, difficulty: "medium", type: "truefalse",
    question: "RAID arrays appear to the operating system as a single logical hard disk.",
    options: ["True", "False"],
    answer: "True",
    explanation: "RAID arrays appear to the operating system (OS) as a single logical hard disk, despite being composed of multiple physical drives."
  },
  {
    id: "csc212_120", chapter: 12, difficulty: "hard", type: "mcq",
    question: "What technique does RAID use to store data across multiple disks?",
    options: [
      "Data compression",
      "Disk mirroring and disk striping",
      "Virtual memory paging",
      "Memory interleaving"
    ],
    answer: "Disk mirroring and disk striping",
    explanation: "RAID employs the technique of disk mirroring or disk striping, which involves partitioning each drive's storage space into units ranging from a sector (512 bytes) up to several megabytes."
  },

  // ─── MIXED AND ADVANCED QUESTIONS (Chapters 1–12) ────────────────────────────
  {
    id: "csc212_121", chapter: 1, difficulty: "medium", type: "mcq",
    question: "Which first-generation computers were examples of vacuum tube-based systems?",
    options: [
      "IBM-360, Honeywell-6000",
      "ENIAC, EDVAC, UNIVAC, IBM-701",
      "DEC 10, STAR 1000",
      "IBM 1620, IBM 7094"
    ],
    answer: "ENIAC, EDVAC, UNIVAC, IBM-701",
    explanation: "First generation computers include ENIAC, EDVAC, UNIVAC, IBM-701, and IBM-650. They used vacuum tubes and supported only machine code."
  },
  {
    id: "csc212_122", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is the difference between a compiler and an interpreter?",
    options: [
      "Both do the same job",
      "Compiler converts HLL to MLL by reading the entire source program at once; interpreter converts statement by statement",
      "Interpreter is faster than compiler",
      "Compiler translates assembly language; interpreter translates machine code"
    ],
    answer: "Compiler converts HLL to MLL by reading the entire source program at once; interpreter converts statement by statement",
    explanation: "Compiler converts High Level Language (HLL) to Machine Level Language (MLL) by reading the source program at once. Interpreter converts HLL to MLL statement by statement."
  },
  {
    id: "csc212_123", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is the difference between a multiprocessor and a multicomputer?",
    options: [
      "They are the same thing",
      "Multiprocessor = single computer with multiple CPUs sharing memory; Multicomputer = multiple computers each with its own memory",
      "Multiprocessor = multiple computers; Multicomputer = multiple processors",
      "Multiprocessor uses message passing; Multicomputer uses shared memory"
    ],
    answer: "Multiprocessor = single computer with multiple CPUs sharing memory; Multicomputer = multiple computers each with its own memory",
    explanation: "A multiprocessor is a single computer with more than one CPU sharing memory (shared memory multiprocessor). A multicomputer is made up of several computers each with its own memory (message passing multicomputer)."
  },
  {
    id: "csc212_124", chapter: 4, difficulty: "hard", type: "mcq",
    question: "What is EBCDIC and how does it differ from ASCII?",
    options: [
      "EBCDIC is a 7-bit code used universally; ASCII is an 8-bit IBM code",
      "EBCDIC is an 8-bit code used primarily in large IBM computers; ASCII is a 7-bit code used worldwide",
      "They are identical codes",
      "EBCDIC supports only numbers; ASCII supports alphanumeric characters"
    ],
    answer: "EBCDIC is an 8-bit code used primarily in large IBM computers; ASCII is a 7-bit code used worldwide",
    explanation: "ASCII is a 7-bit code more commonly used worldwide. EBCDIC (Extended Binary Coded Decimal Interchange Code) is an 8-bit code used primarily in large IBM computers."
  },
  {
    id: "csc212_125", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What happens to a processor's state when an interrupt occurs?",
    options: [
      "The state is lost permanently",
      "The state is saved in memory before interruption so the interrupted program can continue after service",
      "The processor restarts from the beginning",
      "All registers are cleared"
    ],
    answer: "The state is saved in memory before interruption so the interrupted program can continue after service",
    explanation: "The internal state of the processor must be saved in memory location before interruption. When the interrupt-routine service is completed, the state is restored so the interrupted program may continue."
  },
  {
    id: "csc212_126", chapter: 6, difficulty: "hard", type: "mcq",
    question: "Why is it important that N, S, and R in the performance equation T=N*S/R are not independent?",
    options: [
      "Because all three are clock-based",
      "Because changing one parameter affects the others — a new feature improves performance only if T overall decreases",
      "Because they all represent time",
      "Because they are defined by the operating system"
    ],
    answer: "Because changing one parameter affects the others — a new feature improves performance only if T overall decreases",
    explanation: "N, S, and R are not independent — changing one may affect another. Introducing a new feature improves performance only if the overall result reduces T. For example, reducing S (steps) may increase N (instruction count) if operations need more instructions."
  },
  {
    id: "csc212_127", chapter: 7, difficulty: "hard", type: "mcq",
    question: "What is relative addressing and which register is implicitly referenced?",
    options: [
      "EA = A; no implicit register",
      "EA = current instruction address + A; the Program Counter (PC) is implicitly referenced",
      "EA = A + (R); a general-purpose register is referenced",
      "EA = (R); a base register is referenced"
    ],
    answer: "EA = current instruction address + A; the Program Counter (PC) is implicitly referenced",
    explanation: "In relative addressing, the implicitly referenced register is the Program Counter (PC). The current instruction address is added to the address field to produce the EA — a displacement relative to the current instruction."
  },
  {
    id: "csc212_128", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the purpose of the timer tick interrupt?",
    options: [
      "To synchronize I/O devices",
      "To allow the OS to periodically regain control from the currently running user process for scheduling",
      "To detect arithmetic errors",
      "To manage memory allocation"
    ],
    answer: "To allow the OS to periodically regain control from the currently running user process for scheduling",
    explanation: "The timer tick interrupt allows the OS to periodically regain control from the currently running user process. The OS can then decide to schedule another process, return to the same process, or do housekeeping — providing the foundation for preemptive multitasking."
  },
  {
    id: "csc212_129", chapter: 9, difficulty: "hard", type: "mcq",
    question: "How does mapping of opcodes to microinstruction addresses work in a microprogrammed control unit?",
    options: [
      "Each opcode directly equals the microinstruction address",
      "The opcode is used as input to a ROM or logic that maps it to the starting address of the corresponding routine in control memory",
      "Microinstructions are always at fixed addresses 0, 1, 2...",
      "The opcode is decoded by the ALU"
    ],
    answer: "The opcode is used as input to a ROM or logic that maps it to the starting address of the corresponding routine in control memory",
    explanation: "Mapping logic maps the opcode to the microinstruction address. One approach: the n-bit opcode is used as address input of a 2^n × M ROM whose contents give the M-bit CAR address for the beginning of the implementing routine."
  },
  {
    id: "csc212_130", chapter: 10, difficulty: "hard", type: "mcq",
    question: "In the multiply algorithm, what does the register SC (Sequence Counter) represent?",
    options: [
      "The number of clock cycles used",
      "A number equal to the number of bits in the multiplier, decremented with each iteration",
      "The sign of the result",
      "The current partial product"
    ],
    answer: "A number equal to the number of bits in the multiplier, decremented with each iteration",
    explanation: "In the multiply algorithm, the sequence counter (SC) is set to a number equal to the number of bits in the multiplier. It counts down with each iteration until reaching zero, indicating completion of the multiplication."
  },
  {
    id: "csc212_131", chapter: 11, difficulty: "hard", type: "mcq",
    question: "In a dynamic memory chip, why must rows be periodically refreshed?",
    options: [
      "To prevent data corruption from heat",
      "Because charge on capacitors leaks away and data must be re-read/re-written before it falls below threshold",
      "To update the parity bits",
      "To reallocate memory addresses"
    ],
    answer: "Because charge on capacitors leaks away and data must be re-read/re-written before it falls below threshold",
    explanation: "Dynamic memory stores data as charge on capacitors. The capacitor begins to discharge after the transistor is turned off due to leakage. Each row must be addressed periodically (typically every 2ms) to refresh/restore the charge before it drops below the threshold."
  },
  {
    id: "csc212_132", chapter: 12, difficulty: "medium", type: "mcq",
    question: "Why is RAID 5 generally considered a poor choice for write-intensive systems?",
    options: [
      "It doesn't support multiple disks",
      "Because of the performance impact associated with writing parity information for every write operation",
      "It has no redundancy",
      "It requires too many disks"
    ],
    answer: "Because of the performance impact associated with writing parity information for every write operation",
    explanation: "RAID 5 arrays are generally considered a poor choice for write-intensive systems because every write operation must also update the parity information, creating a performance overhead."
  },
  {
    id: "csc212_133", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What does the four rules of binary addition include for 1+1?",
    options: [
      "Result is 1 with no carry",
      "Result is 0 with a carry of 1",
      "Result is 10 written as 2",
      "Result is 11"
    ],
    answer: "Result is 0 with a carry of 1",
    explanation: "In binary addition, 1+1 = 10 in binary — a 0 is written in the given column and a carry of 1 goes to the next column. This is the key rule that makes binary addition work."
  },
  {
    id: "csc212_134", chapter: 5, difficulty: "medium", type: "mcq",
    question: "In the basic computer instruction format, what does the I bit represent?",
    options: [
      "I=0 means indirect addressing; I=1 means direct addressing",
      "I=0 means direct addressing; I=1 means indirect addressing",
      "I=0 means register reference; I=1 means I/O instruction",
      "I indicates the instruction length"
    ],
    answer: "I=0 means direct addressing; I=1 means indirect addressing",
    explanation: "In the Basic Computer instruction format: I=0 means the instruction uses direct addressing, and I=1 means indirect addressing. The I bit is a 1-bit addressing mode indicator."
  },
  {
    id: "csc212_135", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is post-indexing?",
    options: [
      "Indexing performed before indirection: EA = (A + (R))",
      "Indexing performed after indirection: EA = (A) + (R)",
      "Auto-incrementing after each access",
      "Indexing using negative values"
    ],
    answer: "Indexing performed after indirection: EA = (A) + (R)",
    explanation: "Post-indexing is when indexing is performed after indirection: EA = (A) + (R). First the contents of the address field are used to access a memory location containing an address, then this address is indexed by the register value."
  },
  {
    id: "csc212_136", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is ROM used for?",
    options: [
      "Temporary data storage during execution",
      "Read-only memory whose contents cannot be altered — typically contains the operating system",
      "Virtual memory extension",
      "Cache storage"
    ],
    answer: "Read-only memory whose contents cannot be altered — typically contains the operating system",
    explanation: "ROM (Read Only Memory) is only readable by the user and its contents cannot be altered. It contains the operating system and is non-volatile."
  },
  {
    id: "csc212_137", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What does the control bus transmit?",
    options: [
      "Only data",
      "Only addresses",
      "Control signals and commands, including timing information and acknowledgement signals",
      "Only interrupt signals"
    ],
    answer: "Control signals and commands, including timing information and acknowledgement signals",
    explanation: "The Control bus transmits different commands or control signals from one component to another. It contains timing information (specifying when a device can use data/address bus) and command signals (specifying the type of operation to be performed)."
  },
  {
    id: "csc212_138", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the role of cache in improving performance?",
    options: [
      "It replaces main memory entirely",
      "It holds currently active program segments so the CPU can find relevant information without slow main memory accesses (cache hit)",
      "It increases the clock rate",
      "It reduces the number of instructions"
    ],
    answer: "It holds currently active program segments so the CPU can find relevant information without slow main memory accesses (cache hit)",
    explanation: "Cache holds currently active segments of a program. Because of locality of address references, the CPU most of the time finds information in cache (cache hit) without needing the slower main memory (cache miss)."
  },
  {
    id: "csc212_139", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the XOR (Exclusive-Or) instruction mnemonic?",
    options: ["OR", "AND", "XOR", "XNOR"],
    answer: "XOR",
    explanation: "XOR is the mnemonic for the Exclusive-Or logical bit manipulation instruction. It is part of the logical and bit manipulation instruction set."
  },
  {
    id: "csc212_140", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is a word-addressable computer?",
    options: [
      "A computer where bytes are assigned distinct addresses",
      "A computer where the smallest addressable unit of information is a memory word",
      "A computer with 64-bit words only",
      "A computer that can address only ROM"
    ],
    answer: "A computer where the smallest addressable unit of information is a memory word",
    explanation: "If the smallest addressable unit of information is a memory word, the machine is called word-addressable. If individual memory bytes are assigned distinct addresses, the computer is byte-addressable. Most commercial machines are byte-addressable."
  },
  {
    id: "csc212_141", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What was the programming language used in first-generation computers?",
    options: ["Assembly language", "FORTRAN", "Machine code only", "COBOL"],
    answer: "Machine code only",
    explanation: "First-generation computers used machine code as programming language. Second generation introduced assembly language and high-level languages like FORTRAN and COBOL."
  },
  {
    id: "csc212_142", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is a workstation used for?",
    options: [
      "Basic office tasks",
      "Large, high-resolution graphics, engineering applications (CAD/CAM), and software development",
      "Supercomputer-level processing",
      "Basic data entry"
    ],
    answer: "Large, high-resolution graphics, engineering applications (CAD/CAM), and software development",
    explanation: "Workstations are used for large, high-resolution graphics screens with built-in network support, engineering applications (CAD/CAM), software development, and desktop publishing."
  },
  {
    id: "csc212_143", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is the octal equivalent of binary 10101?",
    options: ["21", "25", "17", "13"],
    answer: "25",
    explanation: "Grouping 10101 into groups of 3 from right: 010 101. 010 = 2, 101 = 5. So binary 10101 = octal 25."
  },
  {
    id: "csc212_144", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is the hexadecimal equivalent of binary 10101?",
    options: ["1A", "15", "1F", "2A"],
    answer: "15",
    explanation: "Grouping 10101 into groups of 4 from right: 0001 0101. 0001 = 1, 0101 = 5. So binary 10101 = hexadecimal 15."
  },
  {
    id: "csc212_145", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What is register indirect addressing?",
    options: [
      "EA = A (address field contains effective address)",
      "EA = (A) (address field refers to memory location containing the address)",
      "EA = (R) (address field refers to register containing memory address of operand)",
      "EA = A + (R)"
    ],
    answer: "EA = (R) (address field refers to register containing memory address of operand)",
    explanation: "Register indirect addressing: EA = (R). The address field refers to a register (instead of a memory location) containing the memory address of the operand. It requires only one memory reference and no special calculation."
  },
  {
    id: "csc212_146", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is the difference between hardwired and microprogrammed control?",
    options: [
      "No difference in capability",
      "Hardwired uses optimized digital logic circuits; microprogrammed stores control signals in memory for flexibility",
      "Hardwired uses ROM; microprogrammed uses RAM only",
      "Hardwired is slower; microprogrammed is faster"
    ],
    answer: "Hardwired uses optimized digital logic circuits; microprogrammed stores control signals in memory for flexibility",
    explanation: "Hardwired control generates signals using finite state machines (optimized digital logic). Microprogrammed control stores control signals in memory (control storage) — easier to modify since no hardware changes are needed."
  },
  {
    id: "csc212_147", chapter: 10, difficulty: "medium", type: "mcq",
    question: "In multiplication using the hardware algorithm, what does the 'Shr EAQ' operation do?",
    options: [
      "Shifts EAQ left by one position",
      "Shifts the combined E, A, and Q registers right by one position",
      "Adds the multiplicand to the partial product",
      "Clears the carry flip-flop"
    ],
    answer: "Shifts the combined E, A, and Q registers right by one position",
    explanation: "'Shr EAQ' shifts the combined registers E, A, and Q right by one position. This is equivalent to dividing by 2 and is used to accumulate the partial product while positioning it correctly."
  },
  {
    id: "csc212_148", chapter: 11, difficulty: "hard", type: "mcq",
    question: "What are RAS and CAS in dynamic memory?",
    options: [
      "Read Access Signal and Column Access Signal",
      "Row Address Strobe and Column Address Strobe — used to multiplex row and column addresses on the same pins",
      "Random Access Sequence and Cache Access Sequence",
      "Read and Cache synchronization signals"
    ],
    answer: "Row Address Strobe and Column Address Strobe — used to multiplex row and column addresses on the same pins",
    explanation: "RAS (Row Address Strobe) and CAS (Column Address Strobe) are control signals used in dynamic memory to multiplex row and column addresses on the same set of address pins, reducing the number of pins needed."
  },
  {
    id: "csc212_149", chapter: 12, difficulty: "easy", type: "truefalse",
    question: "RAID 2 is commonly used today because it offers significant advantages over RAID 3.",
    options: ["True", "False"],
    answer: "False",
    explanation: "RAID 2 uses striping across disks with some disks storing ECC information. It has no advantage over RAID 3 and is no longer used."
  },
  {
    id: "csc212_150", chapter: 5, difficulty: "hard", type: "mcq",
    question: "In the instruction cycle, what happens at timing step T1?",
    options: [
      "AR ← PC",
      "IR ← M[AR], PC ← PC + 1",
      "D0-7 ← decoded IR(12-14), AR ← IR(0-11), I ← IR(15)",
      "Operand is fetched"
    ],
    answer: "IR ← M[AR], PC ← PC + 1",
    explanation: "At timing step T1: IR ← M[AR] (instruction is read from memory into the Instruction Register) and PC ← PC + 1 (Program Counter is incremented to point to the next instruction)."
  },
  {
    id: "csc212_151", chapter: 1, difficulty: "medium", type: "mcq",
    question: "Jack Kilby is credited with the invention of:",
    options: ["The transistor", "The vacuum tube", "The Integrated Circuit (IC)", "The microprocessor"],
    answer: "The Integrated Circuit (IC)",
    explanation: "The IC (Integrated Circuit) was invented by Jack Kilby. The third generation of computers (1965-1971) used ICs which made computers smaller, more reliable, and more efficient."
  },
  {
    id: "csc212_152", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is a mainframe computer used for?",
    options: [
      "Personal computing",
      "Large storage, very high processing speed, supporting large number of terminals for simultaneous use",
      "Weather forecasting",
      "Mobile computing"
    ],
    answer: "Large storage, very high processing speed, supporting large number of terminals for simultaneous use",
    explanation: "Mainframe (Enterprise) computers have large storage capacities and very high processing speeds. They support a large number of terminals for simultaneous use (like ATM transactions) and are used in distributed data processing."
  },
  {
    id: "csc212_153", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is the role of the FGI flip-flop in a computer's I/O system?",
    options: [
      "Indicates that the CPU is busy",
      "Set to 1 after a new character is shifted into INPR from keyboard, indicating input is ready",
      "Controls the output printer",
      "Stores the interrupt address"
    ],
    answer: "Set to 1 after a new character is shifted into INPR from keyboard, indicating input is ready",
    explanation: "The FGI flip-flop is set to 1 after a new character is shifted into INPR (Input Register). This is done by the I/O interface, not the control unit — an asynchronous input event. The CPU must then clear FGI after transferring INPR to AC."
  },
  {
    id: "csc212_154", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the SPEC organization?",
    options: [
      "A government agency regulating computers",
      "A nonprofit organization (System Performance Evaluation Corporation) that selects and publishes benchmark programs",
      "A software standards body",
      "An IEEE technical committee"
    ],
    answer: "A nonprofit organization (System Performance Evaluation Corporation) that selects and publishes benchmark programs",
    explanation: "SPEC (System Performance Evaluation Corporation) is a nonprofit organization that selects and publishes benchmark programs. Their programs range from game playing and compilers to astrophysics and quantum chemistry."
  },
  {
    id: "csc212_155", chapter: 7, difficulty: "hard", type: "mcq",
    question: "What is auto-indexing?",
    options: [
      "Automatic cache indexing",
      "Automatically incrementing or decrementing the index register as part of the same instruction cycle",
      "Automatic address translation",
      "Self-modifying code"
    ],
    answer: "Automatically incrementing or decrementing the index register as part of the same instruction cycle",
    explanation: "Auto-indexing automatically increments or decrements the index register after each memory reference as part of the same instruction cycle. Auto-indexing using increment: EA = A + (R), R = (R) + 1."
  },
  {
    id: "csc212_156", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What is the mnemonic for logical shift right?",
    options: ["SHRA", "SHR", "ROL", "SHLA"],
    answer: "SHR",
    explanation: "SHR is the mnemonic for Logical Shift Right. The arithmetic version is SHRA (Arithmetic Shift Right), while SHL is Logical Shift Left."
  },
  {
    id: "csc212_157", chapter: 9, difficulty: "easy", type: "mcq",
    question: "What is a microinstruction?",
    options: [
      "A machine language instruction",
      "A specification of control signals for one clock cycle of operation in a microprogrammed control unit",
      "An instruction in a high-level language",
      "An interrupt handler routine"
    ],
    answer: "A specification of control signals for one clock cycle of operation in a microprogrammed control unit",
    explanation: "A microinstruction contains a control word that specifies one or more micro-operations for the data processor in one clock cycle. A sequence of microinstructions constitutes a microprogram."
  },
  {
    id: "csc212_158", chapter: 10, difficulty: "hard", type: "mcq",
    question: "In the restoring division method, what happens when A < B?",
    options: [
      "A quotient bit of 1 is inserted",
      "The partial remainder is left as is",
      "The divisor B is added to restore A (A - B + B), quotient bit is 0",
      "The overflow flag is set"
    ],
    answer: "The divisor B is added to restore A (A - B + B), quotient bit is 0",
    explanation: "In the restoring method: if E=0 (A < B), quotient bit Qn remains zero and the value of B is added to restore the partial remainder in A to the previous value (A - B + B = A). The partial remainder is then shifted left."
  },
  {
    id: "csc212_159", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is a Pseudostatic memory chip?",
    options: [
      "A RAM chip with extra parity bits",
      "A dynamic memory chip with built-in refresh circuitry, appearing as static memory to the user",
      "A ROM that can be erased",
      "A type of cache memory"
    ],
    answer: "A dynamic memory chip with built-in refresh circuitry, appearing as static memory to the user",
    explanation: "Some dynamic memory chips incorporate refresh circuitry within the chips themselves, making them appear as static memories to the user. Such chips are often referred to as Pseudostatic."
  },
  {
    id: "csc212_160", chapter: 12, difficulty: "medium", type: "mcq",
    question: "For a multi-user system with RAID, what stripe size provides better performance?",
    options: [
      "Very small stripes (512 bytes)",
      "A stripe wide enough to hold the typical/maximum size record, allowing overlapped disk I/O",
      "The largest possible stripe",
      "No striping"
    ],
    answer: "A stripe wide enough to hold the typical/maximum size record, allowing overlapped disk I/O",
    explanation: "In a multi-user system, better performance requires establishing a stripe wide enough to hold the typical or maximum size record. This allows overlapped disk I/O across drives."
  },
  {
    id: "csc212_161", chapter: 1, difficulty: "easy", type: "mcq",
    question: "Which generation of computers introduced the concept of the internet?",
    options: ["Second generation", "Third generation", "Fourth generation", "Fifth generation"],
    answer: "Fourth generation",
    explanation: "The fourth generation of computers (1971-1980) introduced the concept of the internet and saw great developments in the fields of networks. VLSI technology made this generation very cheap and portable."
  },
  {
    id: "csc212_162", chapter: 4, difficulty: "hard", type: "mcq",
    question: "In 1's complement subtraction, evaluate 101011 – 111001. What is the result?",
    options: ["+110001", "–1110", "+001100", "–001010"],
    answer: "–1110",
    explanation: "1's complement of 111001 is 000110. Add: 101011 + 000110 = 110001. No carry, so result is negative: take 1's complement of 110001 = 001110. Answer is –1110."
  },
  {
    id: "csc212_163", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What are general-purpose registers used for in a CPU?",
    options: [
      "Only for memory addresses",
      "Multiple purposes — storing operands, results, memory addresses; they are R0 through Rn-1",
      "Only for storing the program counter",
      "Only for I/O operations"
    ],
    answer: "Multiple purposes — storing operands, results, memory addresses; they are R0 through Rn-1",
    explanation: "Besides IR and PC, there are n general-purpose registers R0 through Rn-1. They are used for multiple purposes including storing operands, results, and memory addresses."
  },
  {
    id: "csc212_164", chapter: 6, difficulty: "easy", type: "truefalse",
    question: "RISC processors perform pipelining correctly, while CISC processors often stall.",
    options: ["True", "False"],
    answer: "True",
    explanation: "RISC performs pipelining correctly and stalling is mostly reduced. CISC pipelining does not function correctly and processors often stall. This is one of the key performance advantages of RISC."
  },
  {
    id: "csc212_165", chapter: 7, difficulty: "medium", type: "mcq",
    question: "In a one-address instruction format, what register is implied for all data manipulation?",
    options: [
      "The stack pointer",
      "The program counter",
      "The accumulator (AC) register",
      "A general-purpose register"
    ],
    answer: "The accumulator (AC) register",
    explanation: "One-address instructions use an implied Accumulator (AC) register for all data manipulation. All operations are done between the AC register and a memory operand."
  },
  {
    id: "csc212_166", chapter: 8, difficulty: "hard", type: "mcq",
    question: "What branch instruction would you use to branch if A > B in a signed comparison?",
    options: ["BHI", "BGT", "BC", "BV"],
    answer: "BGT",
    explanation: "BGT (Branch if Greater Than) is used for signed comparison when A > B. For unsigned comparison, BHI (Branch if Higher) is used for A > B."
  },
  {
    id: "csc212_167", chapter: 9, difficulty: "medium", type: "truefalse",
    question: "A computer with a microprogrammed control unit has two separate memories: a main memory and a control memory.",
    options: ["True", "False"],
    answer: "True",
    explanation: "A computer with a microprogrammed control unit has two separate memories: a main memory (for programs and data) and a control memory (for microinstructions/control words)."
  },
  {
    id: "csc212_168", chapter: 10, difficulty: "medium", type: "mcq",
    question: "In the signed magnitude addition algorithm, when signs of A and B are identical, what is done?",
    options: [
      "Subtract the magnitudes and assign A's sign",
      "Add the two magnitudes and attach the sign of A to the result",
      "Compare magnitudes and subtract smaller from larger",
      "Set the result to zero"
    ],
    answer: "Add the two magnitudes and attach the sign of A to the result",
    explanation: "When the signs of A and B are identical: add the two magnitudes and attach the sign of A to the result. When signs differ, compare magnitudes and subtract the smaller from the larger."
  },
  {
    id: "csc212_169", chapter: 11, difficulty: "easy", type: "mcq",
    question: "Secondary memory is used for:",
    options: [
      "Temporarily storing data during execution",
      "Storing large amounts of data and programs that are accessed infrequently",
      "Caching frequently accessed data",
      "Virtual memory management"
    ],
    answer: "Storing large amounts of data and programs that are accessed infrequently",
    explanation: "Secondary memory is used where large amounts of data and programs have to be stored, particularly information that is accessed infrequently. Examples include magnetic disks, optical disks (CD-ROMs), and floppies."
  },
  {
    id: "csc212_170", chapter: 12, difficulty: "hard", type: "mcq",
    question: "In a single-user system with RAID storing large records like medical images, what stripe size is typically used?",
    options: [
      "As large as possible",
      "Small stripes (perhaps 512 bytes) so a single record spans all disks and can be read by reading all disks simultaneously",
      "Random stripe sizes",
      "No striping"
    ],
    answer: "Small stripes (perhaps 512 bytes) so a single record spans all disks and can be read by reading all disks simultaneously",
    explanation: "In a single-user system with large records (medical/scientific images), stripes are set up small (perhaps 512 bytes) so a single record spans all disks and can be accessed quickly by reading all disks at the same time."
  },
  {
    id: "csc212_171", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is output unit responsible for?",
    options: [
      "Fetching instructions",
      "Sending processed results to the outside world",
      "Storing programs permanently",
      "Controlling the ALU"
    ],
    answer: "Sending processed results to the outside world",
    explanation: "The output unit is the counterpart of the input unit. Its basic function is to send the processed results to the outside world. Examples include printers, speakers, and monitors."
  },
  {
    id: "csc212_172", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is a sequential computer?",
    options: [
      "A computer with multiple processors",
      "A computer that completes tasks with one microcomputer, executing instructions sequentially from beginning to end",
      "A computer organized in a network",
      "A computer using parallel processing"
    ],
    answer: "A computer that completes tasks with one microcomputer, executing instructions sequentially from beginning to end",
    explanation: "Sequential computers complete any task with one microcomputer only. Any task is completed sequentially, instruction after instruction, from beginning to end. Most computers we see today are sequential computers."
  },
  {
    id: "csc212_173", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What is the assembler?",
    options: [
      "A program that converts high-level language to machine code",
      "Software that converts Assembly Language Programs (ALP) to Machine Level Language (MLL)",
      "A hardware component",
      "An interpreter for machine code"
    ],
    answer: "Software that converts Assembly Language Programs (ALP) to Machine Level Language (MLL)",
    explanation: "An Assembler is software that converts ALP (Assembly Language Programs, written using mnemonics) to MLL (Machine Level Language)."
  },
  {
    id: "csc212_174", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What are two ways to increase the clock rate R?",
    options: [
      "Increase N and decrease S",
      "Improve IC technology to make circuits faster (reducing period P); or reduce processing per basic step",
      "Increase the instruction count and use pipelining",
      "Add more registers and cache"
    ],
    answer: "Improve IC technology to make circuits faster (reducing period P); or reduce processing per basic step",
    explanation: "Two possibilities for increasing clock rate R: (1) Improve IC technology making logical circuits faster, reducing clock period P; (2) Reduce the amount of processing done in one basic step, also reducing clock period P (though this may increase number of steps)."
  },
  {
    id: "csc212_175", chapter: 7, difficulty: "hard", type: "mcq",
    question: "In a memory stack (as opposed to register stack), how does the PUSH operation work?",
    options: [
      "SP ← SP+1, M[SP] ← DR",
      "SP ← SP-1, M[SP] ← DR (stack grows toward decreasing addresses)",
      "M[SP] ← DR, SP ← SP+1",
      "DR ← M[SP], SP ← SP-1"
    ],
    answer: "SP ← SP-1, M[SP] ← DR (stack grows toward decreasing addresses)",
    explanation: "In a memory stack, the PUSH operation is: SP ← SP-1 (decrement), M[SP] ← DR (write). The stack grows with decreasing addresses — the first item is stored at initial SP-1, and the stack grows downward."
  },
  {
    id: "csc212_176", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What is the XCH (Exchange) instruction used for?",
    options: [
      "Converts data between formats",
      "Exchanges data between two locations",
      "Clears a register",
      "Jumps to a subroutine"
    ],
    answer: "Exchanges data between two locations",
    explanation: "XCH (Exchange) is a data transfer instruction that exchanges data between two locations without changing the binary content of the data."
  },
  {
    id: "csc212_177", chapter: 9, difficulty: "hard", type: "mcq",
    question: "What is the role of the mapping logic in a microprogrammed control unit?",
    options: [
      "Maps virtual addresses to physical addresses",
      "Maps the machine instruction opcode to the address of the first microinstruction implementing that instruction in control memory",
      "Maps ALU operations to control signals",
      "Maps I/O addresses to device drivers"
    ],
    answer: "Maps the machine instruction opcode to the address of the first microinstruction implementing that instruction in control memory",
    explanation: "Mapping logic is hardware which maps the opcode field from a machine instruction into the microinstruction address in control memory where the implementing routine begins."
  },
  {
    id: "csc212_178", chapter: 10, difficulty: "hard", type: "mcq",
    question: "What are the four types of data that arithmetic procedures can be developed for?",
    options: [
      "Integer, Float, Complex, and Boolean",
      "Fixed-point signed magnitude, fixed-point 2's complement, floating-point, and BCD",
      "Binary, Octal, Decimal, and Hexadecimal",
      "RISC, CISC, VLIW, and EPIC"
    ],
    answer: "Fixed-point signed magnitude, fixed-point 2's complement, floating-point, and BCD",
    explanation: "Algorithms can be developed for: (1) Fixed-point binary in signed magnitude, (2) Fixed-point binary in signed 2's complement, (3) Floating-point representation, and (4) Binary Coded Decimal (BCD) data."
  },
  {
    id: "csc212_179", chapter: 11, difficulty: "hard", type: "mcq",
    question: "What is a memory word line?",
    options: [
      "A data line connecting sense circuits",
      "A row of cells in memory all connected to a common line driven by the address decoder on the chip",
      "The address bus line",
      "A parity check line"
    ],
    answer: "A row of cells in memory all connected to a common line driven by the address decoder on the chip",
    explanation: "A word line is the common line to which all cells in a row are connected. This line is driven by the address decoder on the chip. During a read or write, the appropriate word line is selected to access all cells in that row simultaneously."
  },
  {
    id: "csc212_180", chapter: 12, difficulty: "easy", type: "mcq",
    question: "What does RAID provide that single-disk storage does not?",
    options: [
      "Faster processor speeds",
      "Redundancy and fault tolerance by storing data across multiple disks",
      "Larger individual disk capacity",
      "Lower power consumption"
    ],
    answer: "Redundancy and fault tolerance by storing data across multiple disks",
    explanation: "RAID provides redundancy and fault tolerance by storing data across multiple disks. Since multiple disks increase mean time between failures (MTBF), storing data redundantly also increases fault tolerance."
  },
  {
    id: "csc212_181", chapter: 1, difficulty: "medium", type: "mcq",
    question: "What are some examples of fifth-generation AI components?",
    options: [
      "Vacuum tubes and punched cards",
      "Transistors and magnetic cores",
      "Robotics, Neural Networks, Game Playing, Expert systems, Natural language processing",
      "VLSI chips and magnetic disks"
    ],
    answer: "Robotics, Neural Networks, Game Playing, Expert systems, Natural language processing",
    explanation: "AI in the fifth generation includes: Robotics, Neural Networks, Game Playing, Development of expert systems to make decisions in real life situations, and Natural language understanding and generation."
  },
  {
    id: "csc212_182", chapter: 2, difficulty: "easy", type: "truefalse",
    question: "An assembler converts high-level language programs to machine level language.",
    options: ["True", "False"],
    answer: "False",
    explanation: "An assembler converts Assembly Language Programs (ALP, written using mnemonics) to Machine Level Language (MLL). It is a compiler that converts high-level language to machine language."
  },
  {
    id: "csc212_183", chapter: 4, difficulty: "easy", type: "mcq",
    question: "Why are complements used in digital computers?",
    options: [
      "To increase processing speed",
      "To simplify subtraction operations and for logical manipulations",
      "To reduce memory usage",
      "To enable floating-point arithmetic"
    ],
    answer: "To simplify subtraction operations and for logical manipulations",
    explanation: "Complements are used in digital computers to simplify the subtraction operation and for logical manipulations. For each radix-r system, there are two types: radix complement (r's complement) and diminished radix complement ((r-1)'s complement)."
  },
  {
    id: "csc212_184", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What are the two common methods for I/O device readiness detection?",
    options: [
      "Interrupts and DMA",
      "Software polling and interrupts",
      "Buffering and caching",
      "Direct and indirect addressing"
    ],
    answer: "Software polling and interrupts",
    explanation: "There are two common methods for detecting when I/O devices are ready: (1) Software polling — the CPU periodically checks device status, and (2) Interrupts — the device signals the CPU when ready."
  },
  {
    id: "csc212_185", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What are examples of RISC processor families?",
    options: [
      "PDP-11, VAX, Motorola 68k, Intel x86",
      "DEC Alpha, MIPS, Power/PowerPC, SPARC, ARM",
      "IBM 370, S/390",
      "ENIAC, EDVAC, UNIVAC"
    ],
    answer: "DEC Alpha, MIPS, Power/PowerPC, SPARC, ARM",
    explanation: "Examples of RISC families include DEC Alpha, AMD 29k, ARC, Atmel AVR, MIPS, Motorola 88000, PA-RISC, Power (including PowerPC), SPARC, and ARM."
  },
  {
    id: "csc212_186", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is the infix expression AB+CD-× equivalent to in postfix?",
    options: ["AB+CD-×", "AB×CD+−", "ABxCDx−", "None of these"],
    answer: "AB+CD-×",
    explanation: "AB+CD-× is already in postfix notation! The infix expression (A+B) × (C-D) converts to postfix as AB+CD-×. Operators follow their operands in postfix notation."
  },
  {
    id: "csc212_187", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What flag indicates a negative result in a status register?",
    options: ["Z (Zero flag)", "C (Carry flag)", "V (Overflow flag)", "S/N (Sign/Negative flag)"],
    answer: "S/N (Sign/Negative flag)",
    explanation: "The Sign flag (S) or Negative flag (N) indicates that the result of a mathematical operation is negative. It reflects whether the last result was negative."
  },
  {
    id: "csc212_188", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is a control word in microprogrammed control?",
    options: [
      "A machine instruction",
      "A string of 1's and 0's representing control variables that specifies micro-operations for one cycle",
      "The address of the next microinstruction",
      "An error detection code"
    ],
    answer: "A string of 1's and 0's representing control variables that specifies micro-operations for one cycle",
    explanation: "A control word is a string of 1's and 0's representing control variables. It specifies one or more micro-operations to be performed by the data processor in one clock cycle."
  },
  {
    id: "csc212_189", chapter: 10, difficulty: "easy", type: "truefalse",
    question: "Floating-point multiplication requires aligning the mantissas before multiplying.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Multiplication and division of floating-point numbers are somewhat easier than addition and subtraction, in that NO alignment of mantissas is needed. Only addition and subtraction require mantissa alignment."
  },
  {
    id: "csc212_190", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is byte-addressable memory?",
    options: [
      "Memory where only words can be addressed",
      "Memory where individual bytes are assigned distinct addresses",
      "Memory where only cache is addressable",
      "Memory that stores only one byte at a time"
    ],
    answer: "Memory where individual bytes are assigned distinct addresses",
    explanation: "In byte-addressable memory, individual memory bytes are assigned distinct addresses. Most commercial machines are byte-addressable, for example, a 32-bit byte-addressable computer has each memory word containing 4 bytes."
  },
  {
    id: "csc212_191", chapter: 3, difficulty: "medium", type: "mcq",
    question: "In the Add LOCA, R0 instruction, what three steps are required?",
    options: [
      "Fetch, Store, Output",
      "Fetch instruction from memory, fetch operand at LOCA and add to R0, store sum in R0",
      "Load, Compute, Branch",
      "Decode, Execute, Write-back"
    ],
    answer: "Fetch instruction from memory, fetch operand at LOCA and add to R0, store sum in R0",
    explanation: "The Add LOCA, R0 instruction requires: (1) Fetch the instruction from memory, (2) Fetch the operand at LOCA and add to R0's contents, (3) Store the resulting sum in R0."
  },
  {
    id: "csc212_192", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is the disadvantage of BCD compared to binary?",
    options: [
      "BCD is harder to understand",
      "BCD needs more bits than binary to represent the same decimal number, making it less efficient",
      "BCD cannot represent negative numbers",
      "BCD is slower for input processing"
    ],
    answer: "BCD needs more bits than binary to represent the same decimal number, making it less efficient",
    explanation: "A disadvantage of BCD: it needs more number of bits than binary to represent the same decimal number. So BCD is less efficient than binary. Also, BCD arithmetic rules are more complicated."
  },
  {
    id: "csc212_193", chapter: 5, difficulty: "medium", type: "mcq",
    question: "How many different operations can a 4-bit opcode support?",
    options: ["4", "8", "16", "32"],
    answer: "16",
    explanation: "A 4-bit opcode encoded as a binary number could represent up to 2^4 = 16 different operations. The number of bits allocated for the opcode determines how many different instructions the architecture supports."
  },
  {
    id: "csc212_194", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What is base-register addressing?",
    options: [
      "EA = A (direct)",
      "EA = (R) (register indirect)",
      "EA = displacement + contents of base register",
      "EA = A (relative to PC)"
    ],
    answer: "EA = displacement + contents of base register",
    explanation: "In base-register addressing, the reference register contains a memory address, and the address field contains a displacement from that address. EA = base + displacement. The register reference may be explicit or implicit."
  },
  {
    id: "csc212_195", chapter: 8, difficulty: "hard", type: "mcq",
    question: "What is a page fault interrupt?",
    options: [
      "A programming error interrupt",
      "An interrupt generated when required data is not in main memory and must be loaded from secondary storage",
      "A hardware malfunction interrupt",
      "An arithmetic error interrupt"
    ],
    answer: "An interrupt generated when required data is not in main memory and must be loaded from secondary storage",
    explanation: "A Page Fault interrupt is not the result of a programming error, but occurs when a required page is not in main memory. The OS must get control to load the required page from secondary storage."
  },
  {
    id: "csc212_196", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is the incrementer in a microprogrammed control unit used for?",
    options: [
      "Incrementing the Program Counter",
      "Generating CAR + 1 as a possible next address value for sequential microinstruction execution",
      "Adding to the ALU result",
      "Counting machine instructions"
    ],
    answer: "Generating CAR + 1 as a possible next address value for sequential microinstruction execution",
    explanation: "The incrementer generates CAR + 1 as a possible next CAR (Control Address Register) value for sequential retrieval of microinstructions — the most common next address when executing a routine in sequence."
  },
  {
    id: "csc212_197", chapter: 10, difficulty: "medium", type: "mcq",
    question: "In the non-restoring division method, when A < B, what happens instead of restoring?",
    options: [
      "The divisor is added back to restore A",
      "The negative difference is shifted left and then B is added (2A - B), equivalent to the restoring method",
      "The quotient bit is set to 1",
      "The operation stops"
    ],
    answer: "The negative difference is shifted left and then B is added (2A - B), equivalent to the restoring method",
    explanation: "Non-restoring: when A < B, instead of restoring (A-B+B), the negative difference A-B is left as is, shifted left, and B added: 2(A-B)+B = 2A-B. Restoring would give: 2(A-B+B)-B = 2A-B. Both produce the same result!"
  },
  {
    id: "csc212_198", chapter: 11, difficulty: "hard", type: "mcq",
    question: "What is a Chip Select (CS) input on a memory chip used for?",
    options: [
      "To select which byte within a word to read",
      "To select a given chip in a multichip memory system",
      "To specify read or write operation",
      "To enable the cache"
    ],
    answer: "To select a given chip in a multichip memory system",
    explanation: "The CS (Chip Select) input is used to select a given chip in a multichip memory system. The R/W input specifies the required operation (read or write)."
  },
  {
    id: "csc212_199", chapter: 12, difficulty: "medium", type: "mcq",
    question: "What is disk striping in RAID?",
    options: [
      "Creating exact copies of data on multiple disks",
      "Partitioning each drive's storage space into units that are interleaved and addressed in order across multiple disks",
      "Storing parity information on a separate disk",
      "Encrypting data across disks"
    ],
    answer: "Partitioning each drive's storage space into units that are interleaved and addressed in order across multiple disks",
    explanation: "Disk striping involves partitioning each drive's storage space into units ranging from a sector (512 bytes) up to several megabytes. The stripes of all disks are interleaved and addressed in order, distributing data across multiple disks."
  },
  {
    id: "csc212_200", chapter: 6, difficulty: "hard", type: "mcq",
    question: "What is the effective value of S (steps per instruction) in ideal pipelining?",
    options: [
      "Equal to the total number of pipeline stages",
      "1 — one instruction completed per clock cycle",
      "Greater than 1",
      "Equal to N (instruction count)"
    ],
    answer: "1 — one instruction completed per clock cycle",
    explanation: "In the ideal pipelining case where all instructions are overlapped to the maximum degree, execution proceeds at the rate of one instruction completed per clock cycle. For computing T, the effective value of S is 1. In superscalar, S can be less than 1."
  }

];
