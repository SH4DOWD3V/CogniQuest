var CYB206_QUESTIONS = [

  // ─── CHAPTER 1: Introduction to Network Security ─────────────────────────────
  {
    id: "cyb206_001", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What is network security?",
    options: [
      "Only the physical protection of networking equipment",
      "All policies, practices, and technologies deployed to prevent, detect, and respond to unauthorised access, misuse, modification, or denial of service to a computer network",
      "Software-based protection only, such as antivirus",
      "Encryption of data at rest only"
    ],
    answer: "All policies, practices, and technologies deployed to prevent, detect, and respond to unauthorised access, misuse, modification, or denial of service to a computer network",
    explanation: "Network security encompasses all policies, practices, and technologies deployed to prevent, detect, and respond to unauthorised access, misuse, modification, or denial of service to a computer network and its resources."
  },
  {
    id: "cyb206_002", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What does the CIA Triad stand for in information security?",
    options: [
      "Cryptography, Integrity, Authentication",
      "Confidentiality, Integrity, Availability",
      "Control, Identification, Authorisation",
      "Confidentiality, Identification, Access"
    ],
    answer: "Confidentiality, Integrity, Availability",
    explanation: "The CIA Triad is the foundational model in information security representing three core principles: Confidentiality, Integrity, and Availability."
  },
  {
    id: "cyb206_003", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What does Confidentiality in the CIA Triad ensure?",
    options: [
      "Data is accurate and unaltered",
      "Systems are available when needed",
      "Information is accessible only to authorised users",
      "Actions can be traced to specific entities"
    ],
    answer: "Information is accessible only to authorised users",
    explanation: "Confidentiality ensures that information is accessible only to those who are authorised to access it. Unauthorised disclosure of information constitutes a breach of confidentiality."
  },
  {
    id: "cyb206_004", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What does Integrity in the CIA Triad ensure?",
    options: [
      "Information is accessible to authorised users when needed",
      "Information is accurate, complete, and unaltered by unauthorised parties",
      "User identities are verified before access",
      "Traffic is encrypted during transmission"
    ],
    answer: "Information is accurate, complete, and unaltered by unauthorised parties",
    explanation: "Integrity ensures that information is accurate, complete, and unaltered by unauthorised parties. Any modification — intentional or accidental — constitutes an integrity violation."
  },
  {
    id: "cyb206_005", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What type of attack primarily targets Availability in the CIA Triad?",
    options: [
      "Phishing",
      "SQL Injection",
      "Denial of Service (DoS) and DDoS attacks",
      "Man-in-the-Middle"
    ],
    answer: "Denial of Service (DoS) and DDoS attacks",
    explanation: "Availability ensures information and resources are accessible to authorised users when needed. DoS and DDoS attacks target availability by overwhelming systems to make them unavailable."
  },
  {
    id: "cyb206_006", chapter: 1, difficulty: "medium", type: "mcq",
    question: "What is the OSI layer at which ARP spoofing exploits vulnerabilities?",
    options: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)"],
    answer: "Layer 2 (Data Link)",
    explanation: "ARP operates at Layer 2 (Data Link) of the OSI model. ARP spoofing exploits the lack of authentication in ARP, which maps IP addresses to MAC addresses at this layer."
  },
  {
    id: "cyb206_007", chapter: 1, difficulty: "medium", type: "mcq",
    question: "Which threat actor is described as ideologically motivated, targeting organisations for political or social causes?",
    options: ["Script Kiddies", "Cybercriminals", "Hacktivists", "Nation-State Actors"],
    answer: "Hacktivists",
    explanation: "Hacktivists are ideologically motivated attackers who target organisations for political or social causes. They differ from cybercriminals (financially motivated) and nation-state actors (government-sponsored)."
  },
  {
    id: "cyb206_008", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What security principle prevents a party from denying they sent a message?",
    options: ["Confidentiality", "Integrity", "Non-repudiation", "Availability"],
    answer: "Non-repudiation",
    explanation: "Non-repudiation prevents a party from denying that they sent a message or performed an action. It is typically implemented using digital signatures."
  },
  {
    id: "cyb206_009", chapter: 1, difficulty: "medium", type: "mcq",
    question: "Which mechanism enforces confidentiality by converting plaintext into ciphertext?",
    options: ["Access Control Lists", "Encryption", "Audit Logs", "Load Balancing"],
    answer: "Encryption",
    explanation: "Encryption enforces confidentiality by converting plaintext into ciphertext using algorithms such as AES-256 or RSA, making data unreadable to unauthorised parties."
  },
  {
    id: "cyb206_010", chapter: 1, difficulty: "medium", type: "mcq",
    question: "What is the principle of defence-in-depth?",
    options: [
      "Relying on a single strong perimeter firewall",
      "Employing multiple independent layers of security controls so that failure of any single control does not lead to a compromise",
      "Encrypting all data at rest",
      "Using only network-based security tools"
    ],
    answer: "Employing multiple independent layers of security controls so that failure of any single control does not lead to a compromise",
    explanation: "Defence-in-depth employs multiple independent layers of security controls such that the failure of any single control does not lead to a system compromise — derived from military defensive strategy."
  },
  {
    id: "cyb206_011", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What is the NIST Cybersecurity Framework's five-function model?",
    options: [
      "Plan, Do, Check, Act, Improve",
      "Identify, Protect, Detect, Respond, Recover",
      "Prevent, Detect, Respond, Recover, Review",
      "Assess, Design, Implement, Monitor, Audit"
    ],
    answer: "Identify, Protect, Detect, Respond, Recover",
    explanation: "The NIST Cybersecurity Framework uses a five-function model: Identify, Protect, Detect, Respond, Recover."
  },
  {
    id: "cyb206_012", chapter: 1, difficulty: "medium", type: "mcq",
    question: "At which OSI layer does IP spoofing occur?",
    options: ["Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)", "Layer 7 (Application)"],
    answer: "Layer 3 (Network)",
    explanation: "IP spoofing occurs at Layer 3 (Network) of the OSI model, where attackers forge the source IP address in packets. IP, ICMP, and OSPF operate at this layer."
  },
  {
    id: "cyb206_013", chapter: 1, difficulty: "easy", type: "truefalse",
    question: "Cryptographic hash functions such as SHA-256 are used to ensure data integrity.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Cryptographic hash functions like SHA-256 generate a fixed-length fingerprint of data. Any modification changes the hash, making them effective for ensuring and verifying data integrity."
  },
  {
    id: "cyb206_014", chapter: 1, difficulty: "medium", type: "mcq",
    question: "What is the Acceptable Use Policy (AUP) in network security?",
    options: [
      "A policy that sets password requirements",
      "A policy that defines how employees may use organisational IT resources",
      "A policy governing data classification",
      "A policy for incident response procedures"
    ],
    answer: "A policy that defines how employees may use organisational IT resources",
    explanation: "An Acceptable Use Policy (AUP) defines how employees may use organisational IT resources — it is one of the key types of security policies in an organisation."
  },
  {
    id: "cyb206_015", chapter: 1, difficulty: "hard", type: "mcq",
    question: "Which security regulation governs personal data handling in Nigeria?",
    options: ["GDPR", "HIPAA", "PCI-DSS", "NDPR"],
    answer: "NDPR",
    explanation: "The NDPR (Nigeria Data Protection Regulation, 2019) governs data privacy in Nigeria, similar to how GDPR governs data handling in Europe."
  },

  // ─── CHAPTER 2: Network Protocols and Vulnerabilities ─────────────────────────
  {
    id: "cyb206_016", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What are the three steps in the TCP three-way handshake?",
    options: [
      "SYN, ACK, FIN",
      "SYN, SYN-ACK, ACK",
      "HELLO, CONNECT, ACK",
      "SYN, RST, ACK"
    ],
    answer: "SYN, SYN-ACK, ACK",
    explanation: "The TCP three-way handshake consists of: (1) SYN — client sends synchronise segment, (2) SYN-ACK — server acknowledges, (3) ACK — client completes the handshake."
  },
  {
    id: "cyb206_017", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is a SYN flood attack?",
    options: [
      "Sending forged RST packets to terminate connections",
      "An attacker sends many SYN packets without completing the handshake, consuming server resources",
      "Intercepting an established TCP session",
      "Injecting false DNS records into a resolver cache"
    ],
    answer: "An attacker sends many SYN packets without completing the handshake, consuming server resources",
    explanation: "A SYN flood attack exploits the TCP handshake — an attacker sends a large number of SYN packets without completing the handshake, consuming server resources and causing denial of service. Mitigation: SYN cookies."
  },
  {
    id: "cyb206_018", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is ARP spoofing?",
    options: [
      "Flooding a DHCP server with requests to exhaust IP addresses",
      "Sending unsolicited ARP replies to associate the attacker's MAC with a legitimate IP, enabling MitM attacks",
      "Modifying DNS records to redirect traffic",
      "Sending oversized ICMP packets to crash systems"
    ],
    answer: "Sending unsolicited ARP replies to associate the attacker's MAC with a legitimate IP, enabling MitM attacks",
    explanation: "ARP spoofing involves sending unsolicited ARP replies associating the attacker's MAC address with a legitimate host's IP. Other devices update their ARP caches with this false mapping, redirecting traffic to the attacker."
  },
  {
    id: "cyb206_019", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What does DNS stand for and what is its primary function?",
    options: [
      "Data Network System; routes packets",
      "Domain Name System; translates human-readable domain names into machine-readable IP addresses",
      "Dynamic Network Service; assigns IP addresses automatically",
      "Distributed Name Server; manages file sharing"
    ],
    answer: "Domain Name System; translates human-readable domain names into machine-readable IP addresses",
    explanation: "DNS (Domain Name System) translates human-readable domain names (e.g., www.fuoye.edu.ng) into machine-readable IP addresses using a hierarchical distributed database."
  },
  {
    id: "cyb206_020", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is DNS cache poisoning?",
    options: [
      "Encrypting DNS queries to prevent interception",
      "Injecting false DNS records into a resolver's cache to redirect users to malicious sites",
      "Flooding a DNS server with queries",
      "Modifying DNS settings on routers"
    ],
    answer: "Injecting false DNS records into a resolver's cache to redirect users to malicious sites",
    explanation: "DNS cache poisoning involves injecting false DNS records into a resolver's cache, redirecting users to malicious sites. The Kaminsky Attack of 2008 is a famous example."
  },
  {
    id: "cyb206_021", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is DHCP starvation?",
    options: [
      "An attacker sets up an unauthorised DHCP server",
      "An attacker floods a DHCP server with requests using spoofed MAC addresses, exhausting the IP address pool",
      "An attacker intercepts DHCP traffic",
      "An attacker modifies DNS server addresses in DHCP responses"
    ],
    answer: "An attacker floods a DHCP server with requests using spoofed MAC addresses, exhausting the IP address pool",
    explanation: "DHCP starvation floods a DHCP server with requests using spoofed MAC addresses, exhausting the pool of available IP addresses so legitimate clients cannot obtain an address."
  },
  {
    id: "cyb206_022", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is DHCP snooping?",
    options: [
      "A technique to intercept DHCP traffic",
      "A switch feature that allows only trusted ports to respond to DHCP requests, blocking rogue DHCP servers",
      "A method to encrypt DHCP packets",
      "A DNS security extension"
    ],
    answer: "A switch feature that allows only trusted ports to respond to DHCP requests, blocking rogue DHCP servers",
    explanation: "DHCP Snooping is a managed switch feature that allows only trusted ports to respond to DHCP requests, blocking rogue DHCP servers from poisoning client configurations."
  },
  {
    id: "cyb206_023", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is the purpose of an MX record in DNS?",
    options: [
      "Maps a domain name to an IPv4 address",
      "Specifies the mail server responsible for a domain",
      "Creates an alias pointing to another domain",
      "Used for reverse DNS lookups"
    ],
    answer: "Specifies the mail server responsible for a domain",
    explanation: "An MX (Mail Exchange) record specifies the mail server responsible for receiving email for a domain."
  },
  {
    id: "cyb206_024", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is passive sniffing?",
    options: [
      "Injecting ARP poison packets to redirect traffic",
      "Capturing packets on a shared network segment without interfering with traffic",
      "Using tools like Ettercap to perform MitM attacks",
      "Flooding a switch with MAC addresses"
    ],
    answer: "Capturing packets on a shared network segment without interfering with traffic",
    explanation: "Passive sniffing captures packets on a shared network segment (e.g., hub-based) without actively interfering with traffic. It is difficult to detect because no traffic is injected."
  },
  {
    id: "cyb206_025", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is Wireshark?",
    options: [
      "A firewall configuration tool",
      "An open-source graphical packet analyser used for security and network troubleshooting",
      "An intrusion prevention system",
      "A VPN client application"
    ],
    answer: "An open-source graphical packet analyser used for security and network troubleshooting",
    explanation: "Wireshark is an open-source graphical packet analyser widely used in security and network troubleshooting. It captures and analyses network traffic passing through a network interface."
  },
  {
    id: "cyb206_026", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is IP spoofing?",
    options: [
      "Sending oversized ICMP packets",
      "Attackers forge the source IP address in packets to impersonate trusted hosts or conceal their identity",
      "Flooding a switch with MAC addresses",
      "Intercepting DNS queries"
    ],
    answer: "Attackers forge the source IP address in packets to impersonate trusted hosts or conceal their identity",
    explanation: "IP spoofing involves forging the source IP address in packets to impersonate trusted hosts or conceal the attacker's identity. IP has no built-in authentication, making it vulnerable to this attack."
  },
  {
    id: "cyb206_027", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is a Smurf attack?",
    options: [
      "A brute-force password attack",
      "Sending ICMP echo requests with a spoofed source IP to a broadcast address, amplifying responses toward the victim",
      "Encoding data inside ICMP packets to bypass firewalls",
      "A Man-in-the-Middle attack on DNS"
    ],
    answer: "Sending ICMP echo requests with a spoofed source IP to a broadcast address, amplifying responses toward the victim",
    explanation: "A Smurf attack sends ICMP echo requests with a spoofed source IP (the victim's IP) to a broadcast address. All hosts on the network reply to the victim, amplifying the attack traffic and causing DoS."
  },
  {
    id: "cyb206_028", chapter: 2, difficulty: "easy", type: "truefalse",
    question: "UDP is a connection-oriented protocol that guarantees delivery and ordering of data.",
    options: ["True", "False"],
    answer: "False",
    explanation: "UDP is a connectionless protocol that provides fast but unreliable data transmission. It does NOT guarantee delivery, ordering, or error correction. TCP is the connection-oriented protocol."
  },
  {
    id: "cyb206_029", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What countermeasure prevents ARP spoofing on managed switches?",
    options: [
      "DHCP snooping",
      "Dynamic ARP Inspection (DAI)",
      "DNSSEC",
      "SYN cookies"
    ],
    answer: "Dynamic ARP Inspection (DAI)",
    explanation: "Dynamic ARP Inspection (DAI) on managed switches validates ARP packets against a DHCP snooping binding table, preventing ARP spoofing by dropping invalid ARP replies."
  },
  {
    id: "cyb206_030", chapter: 2, difficulty: "hard", type: "mcq",
    question: "What is DNS tunnelling?",
    options: [
      "Encrypting DNS queries using DNSSEC",
      "Encoding non-DNS data within DNS queries to bypass firewalls and exfiltrate data",
      "Flooding DNS servers to cause DoS",
      "Redirecting DNS traffic to attacker-controlled resolvers"
    ],
    answer: "Encoding non-DNS data within DNS queries to bypass firewalls and exfiltrate data",
    explanation: "DNS tunnelling encodes non-DNS data (like command-and-control traffic or exfiltrated data) within DNS queries and responses to bypass firewalls that allow DNS traffic."
  },

  // ─── CHAPTER 3: Firewalls and Access Control ─────────────────────────────────
  {
    id: "cyb206_031", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is a firewall?",
    options: [
      "A device that only monitors network traffic",
      "A network security device that monitors and controls incoming and outgoing network traffic according to predetermined security rules",
      "A device that only encrypts traffic",
      "An intrusion detection system"
    ],
    answer: "A network security device that monitors and controls incoming and outgoing network traffic according to predetermined security rules",
    explanation: "A firewall is a network security device — either hardware or software-based — that monitors and controls incoming and outgoing network traffic according to predetermined security rules."
  },
  {
    id: "cyb206_032", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is a stateless (packet filtering) firewall?",
    options: [
      "A firewall that tracks the state of all active connections",
      "A firewall that inspects individual packets in isolation without tracking connection state",
      "A firewall that inspects application-layer content",
      "A firewall that integrates with intrusion prevention"
    ],
    answer: "A firewall that inspects individual packets in isolation without tracking connection state",
    explanation: "Stateless (packet filtering) firewalls inspect individual packets in isolation based on static header fields (source/destination IP, ports, protocol) without tracking the state of connections."
  },
  {
    id: "cyb206_033", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is the key advantage of a stateful firewall over a stateless firewall?",
    options: [
      "Stateful firewalls are faster",
      "Stateful firewalls can detect and block unsolicited inbound packets that don't correspond to an outbound request by tracking connection state",
      "Stateful firewalls inspect application-layer content",
      "Stateful firewalls require less memory"
    ],
    answer: "Stateful firewalls can detect and block unsolicited inbound packets that don't correspond to an outbound request by tracking connection state",
    explanation: "Stateful firewalls maintain a connection state table that tracks all active connections. They can detect and block unsolicited inbound packets that don't correspond to an established legitimate connection."
  },
  {
    id: "cyb206_034", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is Deep Packet Inspection (DPI)?",
    options: [
      "Inspecting only the IP header of packets",
      "Analysing the payload of packets for malicious content, prohibited file types, or policy violations",
      "Tracking the state of TCP connections",
      "Blocking traffic based on source IP address only"
    ],
    answer: "Analysing the payload of packets for malicious content, prohibited file types, or policy violations",
    explanation: "Deep Packet Inspection (DPI) analyses the full payload of packets (not just headers) for malicious content, prohibited file types, or policy violations — a feature of application layer and next-generation firewalls."
  },
  {
    id: "cyb206_035", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is a DMZ (Demilitarised Zone) in network security?",
    options: [
      "A highly secured internal network segment",
      "A network segment between the trusted internal network and untrusted Internet, hosting public-facing services",
      "A type of VPN tunnel",
      "A wireless network segment"
    ],
    answer: "A network segment between the trusted internal network and untrusted Internet, hosting public-facing services",
    explanation: "A DMZ is a network segment that sits between a trusted internal network (LAN) and an untrusted external network (Internet), used to host publicly accessible services like web servers, email, and DNS."
  },
  {
    id: "cyb206_036", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is the difference between a Standard ACL and an Extended ACL?",
    options: [
      "Standard ACLs filter on destination IP; Extended ACLs filter on source IP",
      "Standard ACLs filter only on source IP; Extended ACLs filter on source IP, destination IP, protocol, and port numbers",
      "Extended ACLs are applied at the destination; Standard ACLs at the source",
      "There is no difference"
    ],
    answer: "Standard ACLs filter only on source IP; Extended ACLs filter on source IP, destination IP, protocol, and port numbers",
    explanation: "Standard ACLs filter traffic based only on source IP address. Extended ACLs filter based on source IP, destination IP, protocol, and port numbers, providing much more granular control."
  },
  {
    id: "cyb206_037", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is PAT (Port Address Translation) also called?",
    options: [
      "Static NAT",
      "Dynamic NAT",
      "NAT Overload",
      "Reverse NAT"
    ],
    answer: "NAT Overload",
    explanation: "PAT (Port Address Translation) is also called NAT Overload. It maps multiple private IP addresses to a single public IP address using different port numbers — the most common type of NAT."
  },
  {
    id: "cyb206_038", chapter: 3, difficulty: "hard", type: "mcq",
    question: "What is a Next-Generation Firewall (NGFW) and what features distinguish it from traditional firewalls?",
    options: [
      "A faster version of a stateless firewall",
      "A firewall with packet filtering only but higher throughput",
      "A firewall integrating stateful inspection, deep packet inspection, application awareness, SSL/TLS decryption, identity-based policies, and integrated IPS",
      "A software-only firewall deployed on endpoints"
    ],
    answer: "A firewall integrating stateful inspection, deep packet inspection, application awareness, SSL/TLS decryption, identity-based policies, and integrated IPS",
    explanation: "NGFWs integrate stateful inspection with deep packet inspection, intrusion prevention, application identification (regardless of port), SSL/TLS decryption, and identity-based policies — features absent from traditional firewalls."
  },
  {
    id: "cyb206_039", chapter: 3, difficulty: "easy", type: "truefalse",
    question: "NAT is a complete substitute for a firewall because it hides internal IP addresses.",
    options: ["True", "False"],
    answer: "False",
    explanation: "While NAT hides internal addressing, it is NOT a substitute for a firewall. NAT does not inspect traffic content, enforce security policies, or block attacks. Its security benefit is primarily preventing direct external connections to internal hosts."
  },
  {
    id: "cyb206_040", chapter: 3, difficulty: "medium", type: "mcq",
    question: "What is a 'shadow rule' in firewall management?",
    options: [
      "A rule that logs all traffic",
      "A rule that is never reached because a more general rule above it already matches all relevant traffic",
      "A rule applied at night only",
      "A temporary rule for emergency access"
    ],
    answer: "A rule that is never reached because a more general rule above it already matches all relevant traffic",
    explanation: "A shadow rule is a firewall rule that is never reached because a more general rule above it in the rule set already matches the traffic. Shadow rules indicate poor firewall rule management."
  },

  // ─── CHAPTER 4: Virtual Private Networks (VPNs) ───────────────────────────────
  {
    id: "cyb206_041", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What is a VPN?",
    options: [
      "A type of firewall",
      "A secure, encrypted tunnel extending a private network across a public network like the Internet",
      "A wireless security protocol",
      "A network monitoring tool"
    ],
    answer: "A secure, encrypted tunnel extending a private network across a public network like the Internet",
    explanation: "A VPN (Virtual Private Network) creates a secure, encrypted tunnel between two endpoints over an untrusted network like the Internet, allowing users to send and receive data as if connected directly to the private network."
  },
  {
    id: "cyb206_042", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What is the difference between IPSec Transport Mode and Tunnel Mode?",
    options: [
      "Transport Mode encrypts the entire IP packet; Tunnel Mode encrypts only the payload",
      "Transport Mode encrypts only the payload; Tunnel Mode encrypts the entire IP packet and encapsulates it in a new packet",
      "Both modes are identical",
      "Transport Mode is used for site-to-site VPNs; Tunnel Mode for remote access"
    ],
    answer: "Transport Mode encrypts only the payload; Tunnel Mode encrypts the entire IP packet and encapsulates it in a new packet",
    explanation: "IPSec Transport Mode encrypts only the payload (original IP header intact) — used for end-to-end host communication. Tunnel Mode encrypts the entire IP packet and adds a new header — used for VPN gateways."
  },
  {
    id: "cyb206_043", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What does the IPSec Authentication Header (AH) protocol provide?",
    options: [
      "Confidentiality (encryption) and integrity",
      "Data origin authentication, data integrity, and anti-replay protection — but NOT confidentiality",
      "Only encryption of packet payload",
      "Key exchange between VPN peers"
    ],
    answer: "Data origin authentication, data integrity, and anti-replay protection — but NOT confidentiality",
    explanation: "IPSec's Authentication Header (AH) provides data origin authentication, data integrity, and anti-replay protection, but does NOT provide confidentiality (no encryption). ESP provides encryption."
  },
  {
    id: "cyb206_044", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What does the IPSec Encapsulating Security Payload (ESP) protocol provide?",
    options: [
      "Authentication and integrity only — no encryption",
      "Confidentiality (encryption), data integrity, authentication, and anti-replay protection",
      "Key exchange only",
      "Only route selection for VPN traffic"
    ],
    answer: "Confidentiality (encryption), data integrity, authentication, and anti-replay protection",
    explanation: "ESP (Encapsulating Security Payload) provides confidentiality (encryption), data integrity, authentication, and anti-replay protection — it is the more comprehensive of the two IPSec protocols."
  },
  {
    id: "cyb206_045", chapter: 4, difficulty: "easy", type: "mcq",
    question: "Why is PPTP (Point-to-Point Tunnelling Protocol) no longer recommended?",
    options: [
      "It is too slow for modern networks",
      "It is deprecated due to fundamental security vulnerabilities and weak encryption",
      "It requires expensive hardware",
      "It is not compatible with modern operating systems"
    ],
    answer: "It is deprecated due to fundamental security vulnerabilities and weak encryption",
    explanation: "PPTP is deprecated because it uses outdated and weak cipher suites that have been shown to be vulnerable to decryption attacks. Modern alternatives like WireGuard, OpenVPN, or IPSec should be used instead."
  },
  {
    id: "cyb206_046", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is split tunnelling in VPN configuration?",
    options: [
      "Using two separate VPN connections simultaneously",
      "When enabled, Internet-bound traffic bypasses the VPN while corporate traffic goes through it",
      "Encrypting only part of the VPN tunnel",
      "A method for distributing VPN load across multiple servers"
    ],
    answer: "When enabled, Internet-bound traffic bypasses the VPN while corporate traffic goes through it",
    explanation: "Split tunnelling allows Internet-bound traffic to bypass the VPN while only corporate traffic goes through the encrypted tunnel. This creates risk if the user's device is compromised — it could expose the corporate network."
  },
  {
    id: "cyb206_047", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is a Security Association (SA) in IPSec?",
    options: [
      "A certificate used for VPN authentication",
      "A one-way logical connection defining security parameters (algorithms, keys, lifetimes) for protecting traffic between two peers",
      "An encryption algorithm",
      "A VPN user account"
    ],
    answer: "A one-way logical connection defining security parameters (algorithms, keys, lifetimes) for protecting traffic between two peers",
    explanation: "A Security Association (SA) is a one-way logical connection defining security parameters for protecting traffic. Two SAs are required for bidirectional communication."
  },
  {
    id: "cyb206_048", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What type of VPN connects individual users to a central corporate network, common for remote work?",
    options: ["Site-to-Site VPN", "Extranet VPN", "Remote Access VPN", "Clientless SSL VPN"],
    answer: "Remote Access VPN",
    explanation: "Remote Access VPN connects individual users to a central corporate network. It is commonly used for work-from-home scenarios where employees need secure access to corporate resources."
  },
  {
    id: "cyb206_049", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is Zero Trust Network Access (ZTNA)?",
    options: [
      "A VPN protocol",
      "A modern alternative to traditional VPNs that authenticates users and devices before granting per-application access",
      "A firewall type",
      "A wireless security standard"
    ],
    answer: "A modern alternative to traditional VPNs that authenticates users and devices before granting per-application access",
    explanation: "Zero Trust Network Access (ZTNA) is a modern alternative to traditional VPNs that authenticates users and devices before granting access to specific applications, rather than broad network-level access."
  },
  {
    id: "cyb206_050", chapter: 4, difficulty: "hard", type: "mcq",
    question: "What is WireGuard and what makes it different from older VPN protocols?",
    options: [
      "A legacy VPN protocol from the 1990s",
      "A modern, open-source VPN protocol known for its simplicity, speed, and strong cryptography using state-of-the-art algorithms",
      "A proprietary enterprise VPN solution",
      "An extension of the IPSec protocol suite"
    ],
    answer: "A modern, open-source VPN protocol known for its simplicity, speed, and strong cryptography using state-of-the-art algorithms",
    explanation: "WireGuard is a modern VPN protocol known for its simplicity (small codebase), high performance, and strong cryptography. It uses ChaCha20 for encryption and is significantly faster and more secure than older protocols like PPTP."
  },

  // ─── CHAPTER 5: Intrusion Detection and Prevention Systems ────────────────────
  {
    id: "cyb206_051", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What is the key difference between an IDS and an IPS?",
    options: [
      "IDS is hardware; IPS is software",
      "IDS passively detects and reports threats; IPS actively detects and blocks threats in real time",
      "IDS blocks threats; IPS only alerts",
      "IPS is deployed out-of-band; IDS is inline"
    ],
    answer: "IDS passively detects and reports threats; IPS actively detects and blocks threats in real time",
    explanation: "An IDS (Intrusion Detection System) passively monitors and generates alerts but does not block threats. An IPS (Intrusion Prevention System) is active — it detects AND blocks threats in real time inline in the traffic path."
  },
  {
    id: "cyb206_052", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is signature-based detection in IDS?",
    options: [
      "Establishing a baseline of normal behaviour and alerting on deviations",
      "Comparing network traffic against a database of known attack signatures",
      "Analysing protocol conformance against expected states",
      "Using machine learning to detect anomalies"
    ],
    answer: "Comparing network traffic against a database of known attack signatures",
    explanation: "Signature-based detection (misuse detection) compares network traffic against a database of known attack signatures — specific patterns that uniquely identify known attacks. It has low false positives but cannot detect zero-day attacks."
  },
  {
    id: "cyb206_053", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is the main advantage of anomaly-based detection over signature-based detection?",
    options: [
      "Lower false positive rate",
      "Faster processing speed",
      "Ability to detect zero-day and novel attacks unknown to signature databases",
      "Requires no baseline training period"
    ],
    answer: "Ability to detect zero-day and novel attacks unknown to signature databases",
    explanation: "Anomaly-based detection establishes a baseline of normal behaviour and alerts on deviations. Its key advantage is detecting zero-day and novel attacks that have no known signature — though it has a higher false positive rate."
  },
  {
    id: "cyb206_054", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What is Snort?",
    options: [
      "A commercial SIEM platform",
      "The world's most widely deployed open-source intrusion detection and prevention system",
      "A wireless security scanning tool",
      "A vulnerability scanner"
    ],
    answer: "The world's most widely deployed open-source intrusion detection and prevention system",
    explanation: "Snort is the world's most widely deployed open-source intrusion detection and prevention system, developed by Sourcefire (now Cisco). It can perform real-time traffic analysis and packet logging."
  },
  {
    id: "cyb206_055", chapter: 5, difficulty: "medium", type: "mcq",
    question: "In a Snort rule, what does the 'alert' action do?",
    options: [
      "Drops the matching packet",
      "Generates an alert and logs the packet",
      "Allows the packet through silently",
      "Sends a TCP reset to the source"
    ],
    answer: "Generates an alert and logs the packet",
    explanation: "In Snort rules, the 'alert' action generates an alert and logs the packet. Other actions include 'log' (log only), 'pass' (allow), 'drop' (IPS mode block), and 'reject' (block and notify sender)."
  },
  {
    id: "cyb206_056", chapter: 5, difficulty: "hard", type: "mcq",
    question: "What does this Snort rule detect: alert tcp any any -> 192.168.1.0/24 23 (msg:\"Telnet Access Detected\"; sid:1001; rev:1;)?",
    options: [
      "SSH connections to any host",
      "Any TCP traffic from 192.168.1.0/24 to port 23",
      "TCP traffic from any source to port 23 (Telnet) on the 192.168.1.0/24 network",
      "HTTP traffic on port 23"
    ],
    answer: "TCP traffic from any source to port 23 (Telnet) on the 192.168.1.0/24 network",
    explanation: "The rule alerts on TCP traffic from any source IP and any port directed to any host in 192.168.1.0/24 on port 23 (Telnet). This detects Telnet access attempts to the internal network."
  },
  {
    id: "cyb206_057", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is Suricata and how does it differ from Snort?",
    options: [
      "Suricata is a commercial product; Snort is open-source",
      "Suricata is a multi-threaded open-source IDS/IPS engine offering higher throughput than single-threaded Snort",
      "Suricata only works as an IDS; Snort works as both IDS and IPS",
      "Suricata uses different rule syntax incompatible with Snort"
    ],
    answer: "Suricata is a multi-threaded open-source IDS/IPS engine offering higher throughput than single-threaded Snort",
    explanation: "Suricata is a modern, multi-threaded open-source IDS/IPS engine (OISF). It offers higher throughput than Snort by leveraging multiple CPU cores, supports Snort-compatible rules, and includes file extraction and JSON logging."
  },
  {
    id: "cyb206_058", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is a false positive in the context of IDS/IPS?",
    options: [
      "An attack that was correctly detected",
      "Legitimate traffic incorrectly identified as malicious, generating an unnecessary alert",
      "A real attack that was missed",
      "A correctly blocked attack"
    ],
    answer: "Legitimate traffic incorrectly identified as malicious, generating an unnecessary alert",
    explanation: "A false positive occurs when legitimate traffic is incorrectly identified as malicious. In IPS deployments this is particularly problematic because legitimate traffic may be blocked, disrupting services."
  },
  {
    id: "cyb206_059", chapter: 5, difficulty: "hard", type: "mcq",
    question: "What is a 'low-and-slow' attack in the context of IDS evasion?",
    options: [
      "A brute-force attack with low CPU usage",
      "Spreading attack traffic over a long period to stay below anomaly detection thresholds",
      "A DoS attack with low bandwidth",
      "Using small packet sizes to evade detection"
    ],
    answer: "Spreading attack traffic over a long period to stay below anomaly detection thresholds",
    explanation: "A low-and-slow attack spreads malicious activity over a long period, generating traffic volumes that stay within normal baseline ranges. This evades anomaly-based detection systems that look for sudden spikes."
  },
  {
    id: "cyb206_060", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is a Network-based IDS (NIDS)?",
    options: [
      "IDS installed on individual hosts",
      "IDS that monitors wireless traffic only",
      "IDS that monitors traffic on network segments, analysing packets at strategic points",
      "IDS that analyses only application logs"
    ],
    answer: "IDS that monitors traffic on network segments, analysing packets at strategic points",
    explanation: "A Network-based IDS (NIDS) monitors traffic on the network segment, analysing packets as they traverse the network. It is placed at strategic points such as behind the perimeter firewall or at the DMZ boundary."
  },

  // ─── CHAPTER 6: Secure Network Design ────────────────────────────────────────
  {
    id: "cyb206_061", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What is network segmentation?",
    options: [
      "Combining all network devices into one segment for simplicity",
      "Dividing a computer network into smaller, isolated subnetworks controlled by security controls to limit lateral movement",
      "Encrypting traffic between network segments",
      "Assigning static IP addresses to all devices"
    ],
    answer: "Dividing a computer network into smaller, isolated subnetworks controlled by security controls to limit lateral movement",
    explanation: "Network segmentation divides a network into smaller, isolated subnetworks (segments/zones) controlled by firewalls, ACLs, or other controls. It limits the blast radius of a breach by containing attackers within segments."
  },
  {
    id: "cyb206_062", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What is Zero Trust Architecture?",
    options: [
      "A security model where all users inside the network are trusted",
      "A security model based on 'Never trust, always verify' — no user, device, or network is inherently trusted",
      "A firewall configuration that blocks all traffic by default",
      "A VPN protocol"
    ],
    answer: "A security model based on 'Never trust, always verify' — no user, device, or network is inherently trusted",
    explanation: "Zero Trust is a security model based on 'Never trust, always verify.' No user, device, or network is inherently trusted regardless of location. It was popularised by Forrester analyst John Kindervag in 2010."
  },
  {
    id: "cyb206_063", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is VLAN hopping?",
    options: [
      "Connecting to multiple VLANs simultaneously with one device",
      "An attack where an attacker bypasses VLAN segmentation using switch spoofing or double-tagging of 802.1Q frames",
      "Moving a device from one VLAN to another",
      "A network management technique"
    ],
    answer: "An attack where an attacker bypasses VLAN segmentation using switch spoofing or double-tagging of 802.1Q frames",
    explanation: "VLAN hopping allows an attacker to bypass VLAN segmentation by exploiting trunk port negotiation (DTP) or using double-tagging of 802.1Q frames. Mitigation: disable trunk negotiation on access ports."
  },
  {
    id: "cyb206_064", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the 'Assume Breach' principle in Zero Trust?",
    options: [
      "Assuming all external traffic is malicious",
      "Operating with the assumption that the network has already been compromised — minimise blast radius, segment access, encrypt, and monitor everything",
      "Blocking all traffic until verified",
      "Assuming employees are malicious"
    ],
    answer: "Operating with the assumption that the network has already been compromised — minimise blast radius, segment access, encrypt, and monitor everything",
    explanation: "The 'Assume Breach' Zero Trust principle means operating with the assumption your network has already been compromised. This drives minimising blast radius through segmentation, encrypting all communications, and continuous monitoring."
  },
  {
    id: "cyb206_065", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What is the Principle of Least Privilege?",
    options: [
      "All users should have administrator access for efficiency",
      "Grant the minimum access required for users, systems, and processes to perform their functions",
      "Users should have no access until specifically requested",
      "Access should be granted based on seniority"
    ],
    answer: "Grant the minimum access required for users, systems, and processes to perform their functions",
    explanation: "The Principle of Least Privilege grants the minimum access necessary for users, systems, and processes to perform their required functions — reducing the attack surface and limiting potential damage from compromised accounts."
  },
  {
    id: "cyb206_066", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is 'Fail Secure' (Fail Closed) in network security design?",
    options: [
      "When a system fails, it logs all traffic",
      "When a security device fails, it denies access by default rather than allowing all traffic",
      "When a system fails, it sends an alert",
      "When authentication fails, users are redirected to a secure page"
    ],
    answer: "When a security device fails, it denies access by default rather than allowing all traffic",
    explanation: "Fail Secure (Fail Closed) means when a security device fails, it should deny access by default rather than allowing all traffic through. This ensures security is not compromised by device failures."
  },
  {
    id: "cyb206_067", chapter: 6, difficulty: "hard", type: "mcq",
    question: "What is micro-segmentation in the context of Zero Trust?",
    options: [
      "Dividing the network into large segments",
      "Enforcing granular security policies between individual workloads, not just network segments",
      "Segmenting only external traffic",
      "Using VLANs for segmentation"
    ],
    answer: "Enforcing granular security policies between individual workloads, not just network segments",
    explanation: "Micro-segmentation enforces granular policies between individual workloads — not just between network segments. It is a Zero Trust component that limits lateral movement even between servers in the same network zone."
  },
  {
    id: "cyb206_068", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the 'castle-and-moat' model in traditional perimeter security, and why does it fail?",
    options: [
      "A model where all traffic is encrypted — it fails because encryption is expensive",
      "A model where once inside the perimeter users are implicitly trusted — it fails because of remote work, BYOD, cloud, and lateral movement by attackers who bypass the perimeter",
      "A model using only firewalls — it fails because firewalls can be bypassed",
      "A model relying on physical security — it fails because of insider threats"
    ],
    answer: "A model where once inside the perimeter users are implicitly trusted — it fails because of remote work, BYOD, cloud, and lateral movement by attackers who bypass the perimeter",
    explanation: "The castle-and-moat model implicitly trusts users inside the network perimeter. It fails in modern environments due to remote work, BYOD, cloud adoption, and attackers who have already bypassed the perimeter and can move laterally."
  },
  {
    id: "cyb206_069", chapter: 6, difficulty: "easy", type: "truefalse",
    question: "The Separation of Duties principle distributes tasks so no single person can complete a sensitive operation alone.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Separation of Duties distributes tasks so that no single person or system can complete a sensitive operation without involving others — reducing the risk of fraud, error, and insider threats."
  },
  {
    id: "cyb206_070", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the purpose of a Management Zone in a secure network architecture?",
    options: [
      "To host public-facing web servers",
      "To host network devices, monitoring tools, and jump servers used for administrative access",
      "To provide Internet access for guests",
      "To host IoT devices"
    ],
    answer: "To host network devices, monitoring tools, and jump servers used for administrative access",
    explanation: "The Management Zone hosts network devices, monitoring tools, and jump servers (bastion hosts) used for administrative access to other systems. It is strictly controlled and isolated from other zones."
  },

  // ─── CHAPTER 7: Wireless Network Security ────────────────────────────────────
  {
    id: "cyb206_071", chapter: 7, difficulty: "easy", type: "mcq",
    question: "Why is WEP (Wired Equivalent Privacy) considered insecure?",
    options: [
      "It uses too long an encryption key",
      "The short 24-bit IV causes key repetition; statistical analysis of captured packets can reveal the key in minutes",
      "It requires expensive hardware",
      "It is incompatible with modern devices"
    ],
    answer: "The short 24-bit IV causes key repetition; statistical analysis of captured packets can reveal the key in minutes",
    explanation: "WEP uses RC4 with a short 24-bit Initialisation Vector (IV). The short IV means keys repeat frequently, and statistical analysis of captured packets can reveal the encryption key in minutes using tools like Aircrack-ng."
  },
  {
    id: "cyb206_072", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What encryption algorithm does WPA2 use?",
    options: [
      "RC4 with TKIP",
      "DES with CBC",
      "AES-CCMP",
      "3DES with ECB"
    ],
    answer: "AES-CCMP",
    explanation: "WPA2 uses AES-CCMP (Advanced Encryption Standard in Counter Mode with CBC-MAC Protocol), replacing the weaker TKIP used in WPA. This is a significantly stronger encryption algorithm."
  },
  {
    id: "cyb206_073", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is SAE (Simultaneous Authentication of Equals) in WPA3?",
    options: [
      "A method of centrally managing wireless users",
      "A stronger Dragonfly handshake that replaces WPA2-PSK, providing forward secrecy and preventing offline dictionary attacks",
      "A certificate-based enterprise authentication method",
      "A wireless intrusion detection technique"
    ],
    answer: "A stronger Dragonfly handshake that replaces WPA2-PSK, providing forward secrecy and preventing offline dictionary attacks",
    explanation: "SAE (Simultaneous Authentication of Equals) in WPA3 replaces the PSK (Pre-Shared Key) with a stronger Dragonfly handshake that provides forward secrecy, preventing offline dictionary attacks even if the passphrase is later compromised."
  },
  {
    id: "cyb206_074", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is an evil twin attack?",
    options: [
      "Sending forged deauthentication frames to disconnect clients",
      "Setting up a rogue AP with the same SSID as a legitimate network to intercept user traffic and credentials",
      "Cracking the WPA2 passphrase by capturing the four-way handshake",
      "Installing a backdoor on a legitimate access point"
    ],
    answer: "Setting up a rogue AP with the same SSID as a legitimate network to intercept user traffic and credentials",
    explanation: "An evil twin attack involves setting up a rogue access point with the same SSID as a legitimate network. When users connect to the evil twin, the attacker captures credentials, intercepts communications, and may inject malicious content."
  },
  {
    id: "cyb206_075", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What is WPA2-Enterprise?",
    options: [
      "WPA2 with a simple shared passphrase for all users",
      "WPA2 using 802.1X authentication with a RADIUS server, giving each user individual credentials",
      "WPA2 with 192-bit encryption",
      "WPA2 with mandatory Protected Management Frames"
    ],
    answer: "WPA2 using 802.1X authentication with a RADIUS server, giving each user individual credentials",
    explanation: "WPA2-Enterprise uses 802.1X authentication with a RADIUS server. Each user has individual credentials, making it far more secure and scalable than WPA2-Personal (PSK) for organisational deployments."
  },
  {
    id: "cyb206_076", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is a deauthentication attack in wireless networks?",
    options: [
      "Cracking the WPA2 four-way handshake",
      "Sending forged deauthentication frames to disconnect clients from legitimate APs, forcing reconnection to an evil twin",
      "Flooding a wireless AP with connection requests",
      "Capturing and replaying wireless traffic"
    ],
    answer: "Sending forged deauthentication frames to disconnect clients from legitimate APs, forcing reconnection to an evil twin",
    explanation: "Deauthentication attacks send forged 802.11 deauthentication frames to disconnect clients from legitimate APs. Historically these frames were unauthenticated. WPA3's mandatory Protected Management Frames (PMF) mitigate this."
  },
  {
    id: "cyb206_077", chapter: 7, difficulty: "hard", type: "mcq",
    question: "What is the KRACK (Key Reinstallation Attack)?",
    options: [
      "A WEP cracking technique",
      "A 2017 attack that exploits a flaw in the WPA2 four-way handshake by replaying messages to reset nonces, enabling traffic decryption",
      "An evil twin attack variant",
      "A brute-force attack against WPA3"
    ],
    answer: "A 2017 attack that exploits a flaw in the WPA2 four-way handshake by replaying messages to reset nonces, enabling traffic decryption",
    explanation: "KRACK (Key Reinstallation AttaCKs), discovered in 2017, exploits a flaw in the WPA2 four-way handshake. By replaying handshake messages, attackers can reset nonces and replay counters, enabling traffic decryption. Patching clients and APs is the primary mitigation."
  },
  {
    id: "cyb206_078", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is OWE (Opportunistic Wireless Encryption) in WPA3?",
    options: [
      "Mandatory 192-bit enterprise encryption",
      "Encryption for open networks without requiring a password, protecting against passive eavesdropping",
      "Certificate-based wireless authentication",
      "A replacement for RADIUS"
    ],
    answer: "Encryption for open networks without requiring a password, protecting against passive eavesdropping",
    explanation: "OWE (Opportunistic Wireless Encryption) in WPA3 provides encryption for open (unauthenticated) networks — like café Wi-Fi — without requiring a password, protecting against passive eavesdropping."
  },
  {
    id: "cyb206_079", chapter: 7, difficulty: "easy", type: "truefalse",
    question: "Disabling SSID broadcast completely prevents attackers from detecting a wireless network.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Disabling SSID broadcast provides only security through obscurity — it is not a complete solution. Attackers can still detect the network using passive scanning tools that capture probe requests from connecting clients."
  },
  {
    id: "cyb206_080", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What IEEE standard is associated with 802.1X port-based authentication used in WPA2-Enterprise?",
    options: ["802.11ac", "802.1Q", "802.1X", "802.3"],
    answer: "802.1X",
    explanation: "IEEE 802.1X is the port-based Network Access Control (NAC) standard used in WPA2-Enterprise and WPA3-Enterprise. It uses RADIUS servers and individual credentials for authenticating each wireless user."
  },

  // ─── CHAPTER 8: Cryptography in Networking ────────────────────────────────────
  {
    id: "cyb206_081", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What is the key difference between symmetric and asymmetric encryption?",
    options: [
      "Symmetric uses two keys; asymmetric uses one key",
      "Symmetric uses the same key for encryption and decryption; asymmetric uses a mathematically linked key pair (public and private)",
      "Symmetric is slower; asymmetric is faster",
      "Symmetric is used for signatures; asymmetric for bulk data"
    ],
    answer: "Symmetric uses the same key for encryption and decryption; asymmetric uses a mathematically linked key pair (public and private)",
    explanation: "Symmetric encryption uses the same key for both encryption and decryption. Asymmetric (public-key) cryptography uses a mathematically linked key pair — data encrypted with the public key can only be decrypted with the private key."
  },
  {
    id: "cyb206_082", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What is AES and why is it considered the gold standard for symmetric encryption?",
    options: [
      "An asymmetric algorithm used for key exchange",
      "Advanced Encryption Standard — a symmetric block cipher with 128/192/256-bit keys, currently the gold standard for secure symmetric encryption",
      "A hash function for password storage",
      "A deprecated encryption standard replaced by DES"
    ],
    answer: "Advanced Encryption Standard — a symmetric block cipher with 128/192/256-bit keys, currently the gold standard for secure symmetric encryption",
    explanation: "AES (Advanced Encryption Standard) is a symmetric block cipher supporting 128, 192, or 256-bit keys. AES-256 is used in VPNs, WPA2/3, and TLS. It is the current gold standard for symmetric encryption."
  },
  {
    id: "cyb206_083", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the 'key distribution problem' in symmetric cryptography?",
    options: [
      "Symmetric keys are too short to be secure",
      "Both parties must securely share the same secret key before communication can begin, which is difficult over untrusted networks",
      "Symmetric encryption is too slow for modern use",
      "Symmetric keys expire too quickly"
    ],
    answer: "Both parties must securely share the same secret key before communication can begin, which is difficult over untrusted networks",
    explanation: "The key distribution problem is that both sender and receiver must possess the same secret key, which must be shared securely before communication. Asymmetric cryptography solves this by using public keys that can be openly distributed."
  },
  {
    id: "cyb206_084", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is AES-GCM and why is it preferred in modern protocols?",
    options: [
      "A mode that encrypts blocks independently — preferred for its simplicity",
      "Galois/Counter Mode — preferred because it provides both encryption and authentication (AEAD), used in TLS 1.3",
      "A mode that requires no initialisation vector",
      "A deprecated mode replaced by AES-CBC"
    ],
    answer: "Galois/Counter Mode — preferred because it provides both encryption and authentication (AEAD), used in TLS 1.3",
    explanation: "AES-GCM (Galois/Counter Mode) provides both encryption and authentication (Authenticated Encryption with Associated Data — AEAD) in a single operation. It is the preferred mode for modern applications and is used in TLS 1.3."
  },
  {
    id: "cyb206_085", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What is a cryptographic hash function?",
    options: [
      "A function that encrypts data with a secret key",
      "A one-way function that takes arbitrary-length input and produces a fixed-length output (digest); any change in input changes the output",
      "A function used for key exchange",
      "A function that compresses data for storage"
    ],
    answer: "A one-way function that takes arbitrary-length input and produces a fixed-length output (digest); any change in input changes the output",
    explanation: "A cryptographic hash function takes arbitrary-length input and produces a fixed-length digest. Good hash functions are one-way, collision-resistant, and deterministic. Any modification to the input changes the hash entirely."
  },
  {
    id: "cyb206_086", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is TLS and what security services does it provide?",
    options: [
      "Transport Layer Security — provides confidentiality, integrity, and authentication for network communications",
      "Trusted Link Security — a hardware-based encryption module",
      "Token Layer Service — manages authentication tokens",
      "Transmission Level Signing — used only for digital signatures"
    ],
    answer: "Transport Layer Security — provides confidentiality, integrity, and authentication for network communications",
    explanation: "TLS (Transport Layer Security) is the cryptographic protocol providing secure communication over the Internet. It provides confidentiality, integrity, and authentication. It is the successor to SSL and used in HTTPS, email, and VPNs."
  },
  {
    id: "cyb206_087", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is a Certificate Authority (CA) in PKI?",
    options: [
      "A server that stores encrypted files",
      "A trusted entity that issues and signs digital certificates, acting as the root of trust in the PKI hierarchy",
      "A RADIUS authentication server",
      "A hardware security module"
    ],
    answer: "A trusted entity that issues and signs digital certificates, acting as the root of trust in the PKI hierarchy",
    explanation: "A Certificate Authority (CA) issues and signs digital certificates and acts as the root of trust in the PKI hierarchy. Browsers and operating systems include lists of trusted CAs whose certificates are accepted automatically."
  },
  {
    id: "cyb206_088", chapter: 8, difficulty: "hard", type: "mcq",
    question: "What is forward secrecy and how does TLS 1.3 achieve it?",
    options: [
      "Ensuring old keys remain valid; achieved by using RSA key exchange",
      "Ensuring that compromise of long-term keys does not compromise past session keys; achieved in TLS 1.3 via ECDH key exchange generating unique per-session keys",
      "Preventing future attacks using pre-shared keys",
      "A method of storing keys securely in hardware"
    ],
    answer: "Ensuring that compromise of long-term keys does not compromise past session keys; achieved in TLS 1.3 via ECDH key exchange generating unique per-session keys",
    explanation: "Forward secrecy ensures that compromising a server's long-term private key does not expose past session traffic. TLS 1.3 mandates forward secrecy by requiring ECDH (Ephemeral Elliptic Curve Diffie-Hellman) key exchange, generating unique session keys."
  },
  {
    id: "cyb206_089", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the difference between a CRL and OCSP for certificate revocation?",
    options: [
      "CRL checks single certificates; OCSP checks all certificates",
      "CRL is a published list of revoked certificates checked periodically; OCSP provides real-time revocation status checking",
      "OCSP is outdated; CRL is modern",
      "There is no difference — they serve identical purposes"
    ],
    answer: "CRL is a published list of revoked certificates checked periodically; OCSP provides real-time revocation status checking",
    explanation: "A CRL (Certificate Revocation List) is a published list of revoked certificates that clients download and check. OCSP (Online Certificate Status Protocol) provides real-time revocation status checking for individual certificates — more efficient than downloading full CRLs."
  },
  {
    id: "cyb206_090", chapter: 8, difficulty: "easy", type: "truefalse",
    question: "MD5 and SHA-1 are still recommended for use in digital signature verification in modern systems.",
    options: ["True", "False"],
    answer: "False",
    explanation: "MD5 and SHA-1 should no longer be used for digital signature verification. Both have known collision vulnerabilities — it is computationally feasible to find two different inputs with the same hash, invalidating their security properties."
  },

  // ─── CHAPTER 9: Network Monitoring and Logging ────────────────────────────────
  {
    id: "cyb206_091", chapter: 9, difficulty: "easy", type: "mcq",
    question: "What is a SIEM system?",
    options: [
      "A firewall with logging capabilities",
      "A system that collects, aggregates, correlates, and analyses security event data from across an organisation's IT infrastructure in real time",
      "A network vulnerability scanner",
      "An intrusion prevention system"
    ],
    answer: "A system that collects, aggregates, correlates, and analyses security event data from across an organisation's IT infrastructure in real time",
    explanation: "A SIEM (Security Information and Event Management) system collects, aggregates, normalises, correlates, and analyses security event data from across an organisation's entire IT infrastructure in real time."
  },
  {
    id: "cyb206_092", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is log normalisation in a SIEM?",
    options: [
      "Compressing logs to save storage",
      "Converting logs from different sources into a common format for consistent analysis",
      "Deleting old logs to free space",
      "Encrypting logs for security"
    ],
    answer: "Converting logs from different sources into a common format for consistent analysis",
    explanation: "Log normalisation converts logs from different sources (firewalls, IDS, servers, etc.) into a common format for consistent analysis. Without normalisation, correlating events across different systems is extremely difficult."
  },
  {
    id: "cyb206_093", chapter: 9, difficulty: "easy", type: "mcq",
    question: "What is NetFlow?",
    options: [
      "A network routing protocol",
      "A Cisco protocol that collects IP traffic flow metadata (source/destination IPs, ports, protocols, bytes) as it enters or exits network devices",
      "A wireless monitoring tool",
      "A firewall rule format"
    ],
    answer: "A Cisco protocol that collects IP traffic flow metadata (source/destination IPs, ports, protocols, bytes) as it enters or exits network devices",
    explanation: "NetFlow is a Cisco protocol that collects IP traffic flow data as it enters or exits a network device interface. It captures metadata about traffic patterns without inspecting packet content, useful for anomaly detection."
  },
  {
    id: "cyb206_094", chapter: 9, difficulty: "medium", type: "mcq",
    question: "How can NetFlow analysis detect data exfiltration?",
    options: [
      "By checking for virus signatures in flows",
      "By detecting unusually large outbound data transfers to external IPs",
      "By monitoring authentication logs",
      "By inspecting packet payloads"
    ],
    answer: "By detecting unusually large outbound data transfers to external IPs",
    explanation: "NetFlow can detect data exfiltration by identifying unusually large outbound data transfers to external IP addresses — even without inspecting packet content, the volume and destination of flows reveal suspicious activity."
  },
  {
    id: "cyb206_095", chapter: 9, difficulty: "easy", type: "mcq",
    question: "What syslog severity level is assigned to Emergency (the highest severity)?",
    options: ["Level 7", "Level 1", "Level 0", "Level 3"],
    answer: "Level 0",
    explanation: "Syslog severity levels range from 0 (Emergency — highest) to 7 (Debug — lowest). Level 0 (Emergency) indicates the system is unusable. Level 1 is Alert, Level 2 is Critical, Level 3 is Error."
  },
  {
    id: "cyb206_096", chapter: 9, difficulty: "medium", type: "mcq",
    question: "Why is NTP (Network Time Protocol) important for security logging?",
    options: [
      "NTP encrypts log entries for security",
      "Synchronising all device clocks ensures accurate event correlation across systems — unsynchronised clocks make it impossible to reconstruct attack timelines",
      "NTP compresses logs to reduce storage",
      "NTP prevents log tampering"
    ],
    answer: "Synchronising all device clocks ensures accurate event correlation across systems — unsynchronised clocks make it impossible to reconstruct attack timelines",
    explanation: "NTP synchronises all device clocks. Without accurate timestamps, correlating events across multiple log sources to reconstruct an attack timeline is impossible. Unsynchronised logs are also inadmissible as forensic evidence."
  },
  {
    id: "cyb206_097", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is Splunk in the context of SIEM?",
    options: [
      "An open-source IDS tool",
      "A leading commercial SIEM platform with powerful search, correlation, and visualisation capabilities widely deployed in enterprises",
      "A network packet capture tool",
      "A firewall management system"
    ],
    answer: "A leading commercial SIEM platform with powerful search, correlation, and visualisation capabilities widely deployed in enterprises",
    explanation: "Splunk is a leading commercial SIEM platform known for its powerful search language (SPL), data visualisation, and dashboards. It is widely deployed in enterprises for security monitoring and log analysis."
  },
  {
    id: "cyb206_098", chapter: 9, difficulty: "hard", type: "mcq",
    question: "What is UEBA (User and Entity Behaviour Analytics)?",
    options: [
      "A network scanning tool",
      "An ML-based analytics approach that detects insider threats and compromised accounts by identifying deviations from established behaviour baselines",
      "A log compression algorithm",
      "A SIEM configuration framework"
    ],
    answer: "An ML-based analytics approach that detects insider threats and compromised accounts by identifying deviations from established behaviour baselines",
    explanation: "UEBA (User and Entity Behaviour Analytics) uses machine learning to establish behavioural baselines for users and entities, then detects subtle deviations that may indicate insider threats, compromised accounts, or advanced attacks."
  },
  {
    id: "cyb206_099", chapter: 9, difficulty: "easy", type: "truefalse",
    question: "Syslog over TLS on port 6514 should be used to prevent log tampering in transit.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Syslog should be transmitted using encrypted syslog (syslog over TLS on port 6514) to prevent log tampering in transit. Unencrypted syslog (port 514) can be intercepted and modified."
  },
  {
    id: "cyb206_100", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is the purpose of log correlation in a SIEM?",
    options: [
      "To compress logs from multiple sources",
      "To apply rules that identify relationships between events from different sources that together indicate an attack, even if each event appears benign alone",
      "To delete old logs automatically",
      "To encrypt log files"
    ],
    answer: "To apply rules that identify relationships between events from different sources that together indicate an attack, even if each event appears benign alone",
    explanation: "Log correlation in SIEM applies rules to identify relationships between events from different sources that individually appear benign but together indicate an attack — for example, a failed login followed by a successful login from a different location."
  },

  // ─── CHAPTER 10: Incident Response and Forensics ──────────────────────────────
  {
    id: "cyb206_101", chapter: 10, difficulty: "easy", type: "mcq",
    question: "What are the four phases of the NIST SP 800-61 incident response lifecycle?",
    options: [
      "Identify, Protect, Detect, Respond",
      "Preparation; Detection and Analysis; Containment, Eradication, and Recovery; Post-Incident Activity",
      "Plan, Do, Check, Act",
      "Assess, Design, Implement, Review"
    ],
    answer: "Preparation; Detection and Analysis; Containment, Eradication, and Recovery; Post-Incident Activity",
    explanation: "The NIST SP 800-61 Rev. 2 incident response lifecycle has four phases: (1) Preparation, (2) Detection and Analysis, (3) Containment, Eradication, and Recovery, and (4) Post-Incident Activity (Lessons Learned)."
  },
  {
    id: "cyb206_102", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is the difference between a security event and a security incident?",
    options: [
      "They are the same thing",
      "An event is any observable occurrence; an incident is an event assessed as having a significant adverse impact on information assets",
      "An incident is less severe than an event",
      "Events are external; incidents are internal"
    ],
    answer: "An event is any observable occurrence; an incident is an event assessed as having a significant adverse impact on information assets",
    explanation: "Not all security events are incidents. An event is any observable occurrence in a system or network. An incident is an event that has been assessed as actually or potentially having a significant adverse impact on the organisation's information assets."
  },
  {
    id: "cyb206_103", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What are Indicators of Compromise (IoCs)?",
    options: [
      "Security policies that prevent attacks",
      "Forensic artefacts indicating a system has been breached — including suspicious IPs, malware hashes, unusual processes, and behavioural anomalies",
      "Firewall rules for blocking attacks",
      "Security awareness training materials"
    ],
    answer: "Forensic artefacts indicating a system has been breached — including suspicious IPs, malware hashes, unusual processes, and behavioural anomalies",
    explanation: "Indicators of Compromise (IoCs) are forensic artefacts that indicate a system has been breached. Types include network IoCs (suspicious IPs/domains), host-based IoCs (unusual processes), file-based IoCs (malware hashes), and behavioural IoCs (lateral movement)."
  },
  {
    id: "cyb206_104", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is the Order of Volatility in digital forensics?",
    options: [
      "The order in which evidence should be deleted",
      "The sequence in which evidence should be collected, starting with the most volatile (disappears fastest) to least volatile",
      "The order in which systems should be shut down",
      "The priority of different types of attacks"
    ],
    answer: "The sequence in which evidence should be collected, starting with the most volatile (disappears fastest) to least volatile",
    explanation: "The Order of Volatility defines the sequence for evidence collection, starting with most volatile: registers/cache → RAM → network state → running processes → disk storage → backups. Volatile evidence is lost when systems are powered off."
  },
  {
    id: "cyb206_105", chapter: 10, difficulty: "easy", type: "mcq",
    question: "What is the Chain of Custody in digital forensics?",
    options: [
      "The sequence of commands executed during an attack",
      "A documented record of all individuals who handled evidence from collection through presentation in court",
      "The chain of command in an incident response team",
      "A log of network connections during an incident"
    ],
    answer: "A documented record of all individuals who handled evidence from collection through presentation in court",
    explanation: "The Chain of Custody is a documented record of all individuals who handled a piece of evidence from collection through presentation in court. Breaking the chain of custody can render evidence inadmissible in legal proceedings."
  },
  {
    id: "cyb206_106", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is short-term containment in incident response?",
    options: [
      "Restoring systems from backups",
      "Isolating affected systems by disconnecting from the network to stop the spread of the incident",
      "Applying security patches to fix vulnerabilities",
      "Conducting forensic analysis of affected systems"
    ],
    answer: "Isolating affected systems by disconnecting from the network to stop the spread of the incident",
    explanation: "Short-term containment immediately isolates affected systems (network isolation, VLAN quarantine) to stop the spread of the incident and prevent further damage, while the full response proceeds."
  },
  {
    id: "cyb206_107", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is Zeek (formerly Bro) used for in network forensics?",
    options: [
      "A commercial SIEM platform",
      "A network analysis framework that generates structured logs from network traffic, used for forensic analysis",
      "A packet capture tool",
      "A disk forensics tool"
    ],
    answer: "A network analysis framework that generates structured logs from network traffic, used for forensic analysis",
    explanation: "Zeek (formerly Bro) is a network analysis framework that generates structured, detailed logs from network traffic. These logs are used for forensic analysis to reconstruct attack chains and understand what happened during an incident."
  },
  {
    id: "cyb206_108", chapter: 10, difficulty: "hard", type: "mcq",
    question: "Under GDPR, within what timeframe must organisations notify authorities of a personal data breach?",
    options: [
      "24 hours",
      "72 hours",
      "7 days",
      "30 days"
    ],
    answer: "72 hours",
    explanation: "Under GDPR (General Data Protection Regulation), organisations must notify the relevant supervisory authority of a personal data breach within 72 hours of becoming aware of it, where feasible."
  },
  {
    id: "cyb206_109", chapter: 10, difficulty: "easy", type: "mcq",
    question: "What is the purpose of a Post-Incident Review (PIR)?",
    options: [
      "To assign blame for the incident",
      "To document what happened, identify gaps in controls, update the incident response plan, and share lessons learned",
      "To prepare legal action against attackers",
      "To restore systems from backup"
    ],
    answer: "To document what happened, identify gaps in controls, update the incident response plan, and share lessons learned",
    explanation: "A Post-Incident Review (PIR) documents what happened, how it was detected, how it was handled, what the impact was, and identifies gaps in controls that allowed the incident to occur. The IRP is updated based on these lessons."
  },
  {
    id: "cyb206_110", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is Volatility used for in digital forensics?",
    options: [
      "Capturing network packets",
      "Disk forensics for analysing deleted files",
      "Memory forensics — analysing RAM dumps for running processes, network connections, and malware",
      "Log analysis and correlation"
    ],
    answer: "Memory forensics — analysing RAM dumps for running processes, network connections, and malware",
    explanation: "Volatility is a memory forensics framework used to analyse RAM dumps. It can extract running processes, network connections, loaded modules, and malware artefacts from memory images — critical since memory is the most volatile evidence."
  },

  // ─── CHAPTER 11: Emerging Trends in Network Security ──────────────────────────
  {
    id: "cyb206_111", chapter: 11, difficulty: "easy", type: "mcq",
    question: "What is Software-Defined Networking (SDN)?",
    options: [
      "A wireless networking standard",
      "An approach that separates the control plane from the data plane, with a centralised software controller managing traffic flow decisions",
      "A VPN protocol for cloud environments",
      "A firewall management system"
    ],
    answer: "An approach that separates the control plane from the data plane, with a centralised software controller managing traffic flow decisions",
    explanation: "SDN separates the control plane (which determines how traffic should flow) from the data plane (which forwards traffic). A centralised software controller manages the control plane and communicates with data plane devices via southbound APIs like OpenFlow."
  },
  {
    id: "cyb206_112", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is the primary security risk of SDN's centralised controller?",
    options: [
      "The controller is too expensive to protect",
      "Compromising the SDN controller gives an attacker control of the entire network — it is a single point of failure",
      "The controller cannot enforce security policies",
      "SDN controllers are incompatible with firewalls"
    ],
    answer: "Compromising the SDN controller gives an attacker control of the entire network — it is a single point of failure",
    explanation: "The SDN controller's centralisation is its greatest security risk. If compromised, an attacker gains control of the entire network's traffic routing and security policies — making the controller a critical target."
  },
  {
    id: "cyb206_113", chapter: 11, difficulty: "easy", type: "mcq",
    question: "What was the Mirai Botnet and what made it significant?",
    options: [
      "A malware targeting financial systems",
      "A 2016 botnet that compromised 600,000+ IoT devices using default credentials to launch a 1.2 Tbps DDoS attack targeting Dyn DNS",
      "A nation-state attack on industrial control systems",
      "A phishing campaign targeting social media users"
    ],
    answer: "A 2016 botnet that compromised 600,000+ IoT devices using default credentials to launch a 1.2 Tbps DDoS attack targeting Dyn DNS",
    explanation: "The Mirai Botnet (2016) compromised 600,000+ IoT devices (cameras, DVRs) using default credentials to launch a 1.2 Tbps DDoS attack targeting Dyn DNS, taking down major websites. It demonstrated the massive DDoS potential of insecure IoT devices."
  },
  {
    id: "cyb206_114", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is the shared responsibility model in cloud security?",
    options: [
      "The cloud provider is responsible for all security",
      "The customer is responsible for all security",
      "The cloud provider secures the underlying infrastructure; the customer is responsible for securing what they deploy on top of it",
      "Both parties share equal and identical responsibilities"
    ],
    answer: "The cloud provider secures the underlying infrastructure; the customer is responsible for securing what they deploy on top of it",
    explanation: "The shared responsibility model defines that the cloud provider secures the underlying infrastructure while the customer is responsible for securing what they deploy (applications, data, identity, configurations)."
  },
  {
    id: "cyb206_115", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is a misconfigured S3 bucket and why is it a common cloud security threat?",
    options: [
      "An S3 bucket with encryption disabled",
      "An Amazon S3 storage bucket that has been accidentally made publicly accessible, exposing sensitive data",
      "An S3 bucket with weak access controls on internal users only",
      "An S3 bucket that has exceeded its storage quota"
    ],
    answer: "An Amazon S3 storage bucket that has been accidentally made publicly accessible, exposing sensitive data",
    explanation: "Misconfigured S3 buckets are publicly exposed Amazon S3 storage containers containing sensitive data. Misconfiguration is one of the most common cloud data breach causes — organisations accidentally set bucket permissions to 'public'."
  },
  {
    id: "cyb206_116", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is a Cloud Access Security Broker (CASB)?",
    options: [
      "A cloud-based firewall",
      "A security policy enforcement point between users and cloud services, providing visibility, data security, and threat protection",
      "A cloud VPN service",
      "A cloud SIEM platform"
    ],
    answer: "A security policy enforcement point between users and cloud services, providing visibility, data security, and threat protection",
    explanation: "A CASB (Cloud Access Security Broker) is a security policy enforcement point placed between users and cloud services. It provides visibility into cloud usage, enforces security policies, and protects against cloud-specific threats."
  },
  {
    id: "cyb206_117", chapter: 11, difficulty: "hard", type: "mcq",
    question: "What was Stuxnet and why is it historically significant?",
    options: [
      "A ransomware attack on healthcare systems",
      "A 2010 cyber weapon targeting Iranian nuclear PLCs — one of the first cyberattacks with significant physical consequences",
      "A large-scale phishing campaign",
      "A botnet used for cryptocurrency mining"
    ],
    answer: "A 2010 cyber weapon targeting Iranian nuclear PLCs — one of the first cyberattacks with significant physical consequences",
    explanation: "Stuxnet (2010) targeted industrial PLCs controlling Iranian nuclear centrifuges. It is historically significant as one of the first known cyber weapons with physical consequences — it caused centrifuges to malfunction while reporting normal operation."
  },
  {
    id: "cyb206_118", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is adversarial machine learning in the context of AI security threats?",
    options: [
      "Using AI to train security analysts",
      "Attackers crafting inputs specifically designed to fool ML-based detection systems",
      "AI systems fighting each other in simulations",
      "Using ML for penetration testing"
    ],
    answer: "Attackers crafting inputs specifically designed to fool ML-based detection systems",
    explanation: "Adversarial ML involves attackers crafting specially crafted inputs (adversarial examples) designed to fool machine learning-based detection systems into misclassifying malicious content as benign."
  },
  {
    id: "cyb206_119", chapter: 11, difficulty: "easy", type: "mcq",
    question: "What is SOAR in network security?",
    options: [
      "Security Operations and Response",
      "Security Orchestration, Automation, and Response — platforms that automate investigation and response playbooks",
      "Secure Online Authentication and Registration",
      "Software-Oriented Architecture for Risk"
    ],
    answer: "Security Orchestration, Automation, and Response — platforms that automate investigation and response playbooks",
    explanation: "SOAR (Security Orchestration, Automation, and Response) platforms use AI to automate investigation and response playbooks, reducing the time and human effort needed to respond to security incidents."
  },
  {
    id: "cyb206_120", chapter: 11, difficulty: "medium", type: "mcq",
    question: "Why are IoT devices inherently difficult to secure?",
    options: [
      "They are too expensive to protect",
      "Resource constraints, weak default credentials, infrequent patching, insecure communication, and long operational life prevent standard security controls",
      "They use proprietary protocols that cannot be encrypted",
      "They are always connected to the Internet"
    ],
    answer: "Resource constraints, weak default credentials, infrequent patching, insecure communication, and long operational life prevent standard security controls",
    explanation: "IoT devices are difficult to secure due to: limited CPU/memory preventing standard security controls, weak/hardcoded default credentials, infrequent manufacturer patches, plaintext communication, and operational lifetimes of 10-20 years."
  },

  // ─── MIXED REVIEW QUESTIONS ────────────────────────────────────────────────────
  {
    id: "cyb206_121", chapter: 1, difficulty: "medium", type: "mcq",
    question: "Which mechanism helps ensure data integrity during transmission using a secret key?",
    options: [
      "Digital certificate",
      "HMAC (Hash-based Message Authentication Code)",
      "Public key encryption",
      "VLAN tagging"
    ],
    answer: "HMAC (Hash-based Message Authentication Code)",
    explanation: "HMAC combines a hash function with a secret key for message authentication. It ensures both integrity (data has not been altered) and authenticity (the message came from someone with the secret key)."
  },
  {
    id: "cyb206_122", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What does an AAAA record in DNS do?",
    options: [
      "Creates an alias pointing to another domain",
      "Maps a domain name to an IPv6 address",
      "Identifies authoritative name servers",
      "Used for email server specification"
    ],
    answer: "Maps a domain name to an IPv6 address",
    explanation: "An AAAA record maps a domain name to an IPv6 address. The A record maps to an IPv4 address, while the AAAA (quad-A) record maps to an IPv6 address."
  },
  {
    id: "cyb206_123", chapter: 3, difficulty: "easy", type: "mcq",
    question: "Which firewall generation introduced application-layer inspection capabilities?",
    options: [
      "1st Generation (Packet Filter)",
      "2nd Generation (Stateful Firewall)",
      "3rd Generation (Application Gateway/Proxy)",
      "All generations have this capability"
    ],
    answer: "3rd Generation (Application Gateway/Proxy)",
    explanation: "The 3rd generation firewall — Application Gateway (Proxy Firewall) — introduced application-layer inspection capabilities, inspecting the full content of traffic including application-layer protocols like HTTP and DNS."
  },
  {
    id: "cyb206_124", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is IKE (Internet Key Exchange) in IPSec?",
    options: [
      "An encryption algorithm",
      "The protocol that negotiates and establishes security associations and manages key exchange between VPN peers",
      "A type of VPN tunnel",
      "A hash function"
    ],
    answer: "The protocol that negotiates and establishes security associations and manages key exchange between VPN peers",
    explanation: "IKE (Internet Key Exchange) negotiates and establishes Security Associations (SAs) and manages cryptographic key exchange between VPN peers. It is the mechanism by which IPSec peers agree on encryption parameters."
  },
  {
    id: "cyb206_125", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is stateful protocol analysis in IDS detection?",
    options: [
      "Tracking TCP connection states",
      "Understanding expected states and sequences of network protocols and alerting on deviations from normal protocol behaviour",
      "Matching traffic against known attack signatures",
      "Building a baseline of normal network traffic"
    ],
    answer: "Understanding expected states and sequences of network protocols and alerting on deviations from normal protocol behaviour",
    explanation: "Stateful protocol analysis understands expected states and sequences of network protocols (e.g., TCP handshake). Deviations — such as out-of-order packets or protocol violations — trigger alerts. Effective against protocol-based attacks."
  },
  {
    id: "cyb206_126", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is Just-In-Time (JIT) access in Zero Trust?",
    options: [
      "Granting permanent admin access to all users",
      "Providing elevated access rights only when needed for a specific task and revoking them immediately after",
      "Automatically provisioning new user accounts",
      "Caching user credentials for faster authentication"
    ],
    answer: "Providing elevated access rights only when needed for a specific task and revoking them immediately after",
    explanation: "Just-In-Time (JIT) access is a Zero Trust principle that provides elevated access rights only when needed for a specific task and revokes them immediately after — minimising the window of exposure for privileged access."
  },
  {
    id: "cyb206_127", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What IEEE 802.11 standard is Wi-Fi 6 based on?",
    options: ["802.11n", "802.11ac", "802.11ax", "802.11g"],
    answer: "802.11ax",
    explanation: "Wi-Fi 6 (and Wi-Fi 6E) is based on the IEEE 802.11ax standard. It operates on 2.4/5/6 GHz frequencies with speeds up to 9.6 Gbps and mandates WPA3 for improved security."
  },
  {
    id: "cyb206_128", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What does ECB (Electronic Codebook) mode do and why is it insecure?",
    options: [
      "It chains blocks together using XOR — considered secure",
      "It encrypts each block independently; identical plaintext produces identical ciphertext, making patterns visible",
      "It converts a block cipher to a stream cipher",
      "It provides both encryption and authentication"
    ],
    answer: "It encrypts each block independently; identical plaintext produces identical ciphertext, making patterns visible",
    explanation: "ECB mode encrypts each block independently. Identical plaintext produces identical ciphertext, making data patterns visible in the ciphertext (the 'ECB penguin' problem). ECB should never be used for sensitive data."
  },
  {
    id: "cyb206_129", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What does the Mandiant M-Trends report suggest about median breach detection times in organisations without mature monitoring?",
    options: [
      "Breaches are typically detected within 24 hours",
      "The median time to detect a breach has historically been over 200 days",
      "Breaches are always detected within 30 days",
      "Most breaches are detected immediately by automated systems"
    ],
    answer: "The median time to detect a breach has historically been over 200 days",
    explanation: "According to the Mandiant M-Trends report, the median time to detect a breach has historically been over 200 days in organisations without mature monitoring capabilities. Effective log analysis and SIEM dramatically reduce this dwell time."
  },
  {
    id: "cyb206_130", chapter: 10, difficulty: "hard", type: "mcq",
    question: "What is NetworkMiner used for in network forensics?",
    options: [
      "Active network scanning",
      "A passive forensics tool that reconstructs files, credentials, and communications from captured network traffic (PCAP files)",
      "A vulnerability scanner",
      "A SIEM correlation engine"
    ],
    answer: "A passive forensics tool that reconstructs files, credentials, and communications from captured network traffic (PCAP files)",
    explanation: "NetworkMiner is a passive network forensics tool that reconstructs files, credentials, and communications from PCAP files without actively injecting traffic. It is useful for analysing captured network traffic during incident response."
  },
  {
    id: "cyb206_131", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What is a Script Kiddie threat actor?",
    options: [
      "A highly skilled government-sponsored hacker",
      "A low-skill attacker who uses pre-built hacking tools with little understanding of how they work",
      "An insider threat",
      "A corporate spy"
    ],
    answer: "A low-skill attacker who uses pre-built hacking tools with little understanding of how they work",
    explanation: "Script Kiddies are low-skill attackers who use pre-built hacking tools with little or no understanding of how they work. Despite their limited skill, they can cause significant damage using publicly available exploit tools."
  },
  {
    id: "cyb206_132", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is a rogue DHCP server attack?",
    options: [
      "A DHCP server flood attack",
      "An attacker deploys an unauthorised DHCP server that assigns malicious configurations pointing clients to attacker-controlled DNS servers or gateways",
      "An attacker intercepts DHCP traffic in transit",
      "A DoS attack targeting DHCP infrastructure"
    ],
    answer: "An attacker deploys an unauthorised DHCP server that assigns malicious configurations pointing clients to attacker-controlled DNS servers or gateways",
    explanation: "A rogue DHCP server attack involves deploying an unauthorised DHCP server that provides malicious configurations — pointing clients to attacker-controlled DNS servers or default gateways — enabling traffic interception."
  },
  {
    id: "cyb206_133", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is a Web Application Firewall (WAF)?",
    options: [
      "A network-level firewall for protecting servers",
      "A specialised application firewall that protects web applications from attacks such as SQL injection, XSS, and CSRF",
      "A stateful inspection firewall for web traffic",
      "A content delivery network security feature"
    ],
    answer: "A specialised application firewall that protects web applications from attacks such as SQL injection, XSS, and CSRF",
    explanation: "A WAF (Web Application Firewall) is a specialised application layer firewall designed to protect web applications from attacks such as SQL injection, Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF)."
  },
  {
    id: "cyb206_134", chapter: 4, difficulty: "easy", type: "mcq",
    question: "What does a Site-to-Site VPN connect?",
    options: [
      "Individual remote users to a corporate network",
      "Two or more entire networks (e.g., branch office to headquarters) over the Internet",
      "An organisation's network to a trusted partner's network",
      "A user's device to a cloud service"
    ],
    answer: "Two or more entire networks (e.g., branch office to headquarters) over the Internet",
    explanation: "A Site-to-Site VPN connects two or more entire networks over the Internet, such as a branch office network to headquarters. It is transparent to users — they connect to local network resources that are transparently tunnelled."
  },
  {
    id: "cyb206_135", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What is a Host-based IDS (HIDS)?",
    options: [
      "IDS deployed at network boundaries",
      "IDS installed on individual hosts monitoring OS logs, file integrity, process activity, and application behaviour",
      "IDS monitoring wireless traffic",
      "IDS analysing network flow data"
    ],
    answer: "IDS installed on individual hosts monitoring OS logs, file integrity, process activity, and application behaviour",
    explanation: "A Host-based IDS (HIDS) is installed on individual hosts. It monitors operating system logs, file integrity, process activity, and application behaviour. Examples include OSSEC and Tripwire."
  },
  {
    id: "cyb206_136", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What is PCI-DSS?",
    options: [
      "A Nigerian data protection regulation",
      "Payment Card Industry Data Security Standard for organisations handling card payments",
      "A European privacy regulation",
      "A US government security framework"
    ],
    answer: "Payment Card Industry Data Security Standard for organisations handling card payments",
    explanation: "PCI-DSS (Payment Card Industry Data Security Standard) sets security requirements for organisations that handle payment card data. It mandates specific security controls for protecting cardholder information."
  },
  {
    id: "cyb206_137", chapter: 7, difficulty: "medium", type: "mcq",
    question: "What is WPA (Wi-Fi Protected Access) and why was it introduced?",
    options: [
      "WPA was introduced in 2004 to replace WPA2",
      "WPA was introduced in 2003 as a temporary replacement for the fundamentally broken WEP, using TKIP for per-packet key generation",
      "WPA was the original wireless security protocol from 1997",
      "WPA is the current gold standard for wireless security"
    ],
    answer: "WPA was introduced in 2003 as a temporary replacement for the fundamentally broken WEP, using TKIP for per-packet key generation",
    explanation: "WPA was introduced in 2003 as a temporary fix for WEP's flaws. It uses TKIP (Temporal Key Integrity Protocol) which dynamically generates per-packet keys, addressing WEP's static key reuse. WPA is now also deprecated."
  },
  {
    id: "cyb206_138", chapter: 8, difficulty: "medium", type: "mcq",
    question: "What is the output size of SHA-256?",
    options: ["128 bits", "160 bits", "256 bits", "512 bits"],
    answer: "256 bits",
    explanation: "SHA-256 (Secure Hash Algorithm 256) produces a fixed 256-bit (32-byte) output. It is widely used for integrity verification, digital signatures, and password hashing."
  },
  {
    id: "cyb206_139", chapter: 9, difficulty: "easy", type: "mcq",
    question: "What is IPFIX?",
    options: [
      "An IP security extension",
      "IP Flow Information Export — the IETF standard version of NetFlow for traffic flow data collection",
      "An IP address management system",
      "A VPN tunnelling protocol"
    ],
    answer: "IP Flow Information Export — the IETF standard version of NetFlow for traffic flow data collection",
    explanation: "IPFIX (IP Flow Information Export) is the IETF standardised version of NetFlow for exporting IP traffic flow information. Other variants include sFlow (sampled, vendor-neutral) and J-Flow (Juniper)."
  },
  {
    id: "cyb206_140", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What should happen during the Eradication phase of incident response?",
    options: [
      "Alert users about the breach",
      "Isolate affected systems from the network",
      "Remove malware, malicious accounts, backdoors; apply patches; reset compromised credentials",
      "Restore systems from backups"
    ],
    answer: "Remove malware, malicious accounts, backdoors; apply patches; reset compromised credentials",
    explanation: "During Eradication, the cause of the incident is removed: identify and remove malware, malicious user accounts, and backdoors; apply security patches that address exploited vulnerabilities; and reset compromised credentials."
  },
  {
    id: "cyb206_141", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is the Virtual Private Cloud (VPC) in cloud networking?",
    options: [
      "A VPN service offered by cloud providers",
      "A logically isolated network segment within a cloud provider's infrastructure that controls traffic using security groups and network ACLs",
      "A private cloud deployment model",
      "A cloud-based firewall service"
    ],
    answer: "A logically isolated network segment within a cloud provider's infrastructure that controls traffic using security groups and network ACLs",
    explanation: "A VPC (Virtual Private Cloud) is a logically isolated network segment within a cloud provider's infrastructure. It allows customers to control ingress/egress traffic using security groups and network ACLs, providing network isolation in shared cloud environments."
  },
  {
    id: "cyb206_142", chapter: 1, difficulty: "medium", type: "mcq",
    question: "What are APTs (Advanced Persistent Threats)?",
    options: [
      "Short-lived automated attacks",
      "Long-term, highly targeted attacks typically sponsored by governments to steal information or sabotage systems",
      "Ransomware attacks",
      "Social engineering attacks"
    ],
    answer: "Long-term, highly targeted attacks typically sponsored by governments to steal information or sabotage systems",
    explanation: "APTs (Advanced Persistent Threats) are long-term, highly targeted attacks typically sponsored by nation-states or sophisticated criminal groups. They are designed to gain persistent access to specific targets to steal data or cause sabotage."
  },
  {
    id: "cyb206_143", chapter: 2, difficulty: "hard", type: "mcq",
    question: "What is BGP hijacking?",
    options: [
      "An ARP cache poisoning attack",
      "Manipulating Border Gateway Protocol routing to redirect Internet traffic through attacker-controlled networks",
      "A DNS cache poisoning variant",
      "A TCP session hijacking technique"
    ],
    answer: "Manipulating Border Gateway Protocol routing to redirect Internet traffic through attacker-controlled networks",
    explanation: "BGP hijacking involves injecting false routing information into the Border Gateway Protocol (BGP) to redirect Internet traffic through attacker-controlled networks. BGP has no strong authentication, making it vulnerable to route injection."
  },
  {
    id: "cyb206_144", chapter: 3, difficulty: "hard", type: "mcq",
    question: "Why should Extended ACLs be applied as close to the source as possible?",
    options: [
      "To increase processing speed at the destination",
      "To reduce unnecessary traffic traversal through the network by blocking traffic near its origin",
      "Because Extended ACLs only work on source interfaces",
      "To reduce the number of rules needed"
    ],
    answer: "To reduce unnecessary traffic traversal through the network by blocking traffic near its origin",
    explanation: "Extended ACLs should be applied close to the source to prevent unnecessary traffic from traversing the network before being dropped. Standard ACLs, which can only filter by source IP, are applied close to the destination to avoid overly restrictive filtering."
  },
  {
    id: "cyb206_145", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is certificate-based authentication in VPNs and why is it more secure than passwords?",
    options: [
      "It is less secure than passwords because certificates can be stolen",
      "It uses digital certificates as credentials — more secure because certificates are cryptographically bound to the device, cannot be guessed, and are revocable",
      "It is identical to password authentication",
      "It is only used for site-to-site VPNs"
    ],
    answer: "It uses digital certificates as credentials — more secure because certificates are cryptographically bound to the device, cannot be guessed, and are revocable",
    explanation: "Certificate-based VPN authentication uses digital certificates as credentials. They are cryptographically strong (cannot be guessed or brute-forced), bound to a specific device, revocable via CRL/OCSP, and immune to credential stuffing attacks."
  },
  {
    id: "cyb206_146", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What does the Snort rule option 'sid' specify?",
    options: [
      "The source IP address",
      "The signature ID — a unique identifier for the rule",
      "The severity level",
      "The source port"
    ],
    answer: "The signature ID — a unique identifier for the rule",
    explanation: "The 'sid' option in a Snort rule specifies the Signature ID — a unique identifier for that specific rule. The 'rev' option specifies the revision number of the rule."
  },
  {
    id: "cyb206_147", chapter: 6, difficulty: "hard", type: "mcq",
    question: "What is Kerckhoffs's principle and how does it apply to security design?",
    options: [
      "Security through obscurity is the strongest approach",
      "A cryptosystem should be secure even if everything about it except the key is public knowledge — security should not rely on design secrecy",
      "Keys should be changed frequently to maintain security",
      "Security designs should be complex to be effective"
    ],
    answer: "A cryptosystem should be secure even if everything about it except the key is public knowledge — security should not rely on design secrecy",
    explanation: "Kerckhoffs's principle states that a cryptosystem should be secure even if everything about it, except the key, is public knowledge. This is captured in the 'Open Design' secure design principle — security should rely on key secrecy, not design secrecy."
  },
  {
    id: "cyb206_148", chapter: 7, difficulty: "hard", type: "mcq",
    question: "What security improvement does WPA3's mandatory Protected Management Frames (PMF) provide?",
    options: [
      "Stronger session key generation",
      "Protection against deauthentication and disassociation attacks by encrypting and authenticating 802.11 management frames",
      "Faster wireless speeds",
      "Better backward compatibility with WPA2 devices"
    ],
    answer: "Protection against deauthentication and disassociation attacks by encrypting and authenticating 802.11 management frames",
    explanation: "WPA3's mandatory Protected Management Frames (PMF) encrypts and authenticates 802.11 management frames (including deauthentication and disassociation frames), protecting against attacks that previously forged these frames to disconnect clients."
  },
  {
    id: "cyb206_149", chapter: 8, difficulty: "hard", type: "mcq",
    question: "In a TLS 1.3 handshake, what is the role of ECDH (Elliptic Curve Diffie-Hellman)?",
    options: [
      "It encrypts the certificate",
      "It provides the key exchange mechanism that derives the session key without transmitting it over the network, enabling forward secrecy",
      "It signs the TLS handshake messages",
      "It replaces the Certificate Authority"
    ],
    answer: "It provides the key exchange mechanism that derives the session key without transmitting it over the network, enabling forward secrecy",
    explanation: "ECDH in TLS 1.3 allows both parties to derive the same session key independently using each other's public key shares, without ever transmitting the session key. Each session uses ephemeral key pairs, enabling forward secrecy."
  },
  {
    id: "cyb206_150", chapter: 9, difficulty: "hard", type: "mcq",
    question: "What is alert fatigue in the context of SIEM and security monitoring?",
    options: [
      "When security analysts fall asleep during shifts",
      "When too many alerts are generated, causing analysts to miss important events or become desensitised to alerts",
      "When the SIEM runs out of processing capacity",
      "When alerts are sent too slowly to be actionable"
    ],
    answer: "When too many alerts are generated, causing analysts to miss important events or become desensitised to alerts",
    explanation: "Alert fatigue occurs when too many alerts are generated — often from poorly tuned detection rules — causing analysts to miss important events or dismiss genuine threats because they are overwhelmed. Careful threshold definition is essential."
  },
  {
    id: "cyb206_151", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is Autopsy/Sleuth Kit used for in digital forensics?",
    options: [
      "Network packet analysis",
      "Memory forensics",
      "Disk forensics — analysing disk images for deleted files, forensic artefacts, and event timelines",
      "Wireless traffic analysis"
    ],
    answer: "Disk forensics — analysing disk images for deleted files, forensic artefacts, and event timelines",
    explanation: "Autopsy and The Sleuth Kit are disk forensics tools used to analyse disk images. They can recover deleted files, analyse file system artefacts, build timelines, and identify evidence relevant to an incident investigation."
  },
  {
    id: "cyb206_152", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is a deepfake in the context of AI security threats?",
    options: [
      "A type of SQL injection attack",
      "AI-generated synthetic audio or video used for social engineering attacks such as CEO fraud via voice impersonation",
      "A deep learning-based malware variant",
      "A method of hiding malware in AI models"
    ],
    answer: "AI-generated synthetic audio or video used for social engineering attacks such as CEO fraud via voice impersonation",
    explanation: "Deepfakes are AI-generated synthetic audio and video used for social engineering attacks. For example, attackers can generate convincing voice deepfakes of executives to authorise fraudulent financial transfers."
  },
  {
    id: "cyb206_153", chapter: 1, difficulty: "easy", type: "mcq",
    question: "What is the ISO/IEC 27001 standard?",
    options: [
      "A wireless networking standard",
      "An international standard for Information Security Management Systems (ISMS)",
      "A payment card security standard",
      "A US government cybersecurity framework"
    ],
    answer: "An international standard for Information Security Management Systems (ISMS)",
    explanation: "ISO/IEC 27001 is the international standard for Information Security Management Systems (ISMS). It provides a framework for organisations to manage information security systematically."
  },
  {
    id: "cyb206_154", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is DNSSEC?",
    options: [
      "DNS over encrypted channels",
      "DNS Security Extensions — adds digital signatures to DNS records to prevent spoofing and cache poisoning",
      "A DNS load balancing protocol",
      "A DNS tunnelling detection mechanism"
    ],
    answer: "DNS Security Extensions — adds digital signatures to DNS records to prevent spoofing and cache poisoning",
    explanation: "DNSSEC (DNS Security Extensions) adds digital signatures to DNS records, allowing resolvers to verify the authenticity of DNS responses. It prevents cache poisoning and DNS spoofing by ensuring records are genuine and unmodified."
  },
  {
    id: "cyb206_155", chapter: 3, difficulty: "medium", type: "mcq",
    question: "In a DMZ architecture, what is the role of the inner firewall?",
    options: [
      "Controls traffic between the Internet and the DMZ",
      "Sits between the DMZ and the internal LAN, ensuring that compromise of a DMZ server does not give direct access to internal systems",
      "Filters only outbound traffic",
      "Manages VPN connections"
    ],
    answer: "Sits between the DMZ and the internal LAN, ensuring that compromise of a DMZ server does not give direct access to internal systems",
    explanation: "The inner firewall in a DMZ architecture sits between the DMZ and the internal LAN. It ensures that if a DMZ server is compromised, attackers cannot directly reach internal systems — they must breach a second firewall."
  },
  {
    id: "cyb206_156", chapter: 5, difficulty: "medium", type: "mcq",
    question: "What is polymorphic shellcode and why is it an IDS evasion technique?",
    options: [
      "Shellcode that runs on multiple operating systems",
      "Attack code that modifies itself on each use to avoid signature detection by changing its binary pattern",
      "Shellcode that uses polymorphism in programming",
      "A type of rootkit"
    ],
    answer: "Attack code that modifies itself on each use to avoid signature detection by changing its binary pattern",
    explanation: "Polymorphic shellcode modifies attack code on each use — changing its binary pattern while preserving its function. This evades signature-based IDS systems that look for specific byte sequences matching known attacks."
  },
  {
    id: "cyb206_157", chapter: 6, difficulty: "easy", type: "mcq",
    question: "What network zone typically hosts database servers, application servers, and ERP systems?",
    options: [
      "Internet Zone",
      "DMZ (Perimeter Zone)",
      "Server Zone",
      "Guest Zone"
    ],
    answer: "Server Zone",
    explanation: "The Server Zone in a secure network architecture typically hosts database servers, application servers, and ERP systems. It is more restricted than the general internal LAN and requires strict access controls."
  },
  {
    id: "cyb206_158", chapter: 8, difficulty: "medium", type: "mcq",
    question: "Why are passwords stored as salted hashes rather than plaintext?",
    options: [
      "Hashing makes passwords shorter and more efficient",
      "If the database is breached, the actual passwords are not exposed; salts prevent rainbow table attacks on identical passwords",
      "Hashing is required by law in all countries",
      "Plaintext passwords take too much storage"
    ],
    answer: "If the database is breached, the actual passwords are not exposed; salts prevent rainbow table attacks on identical passwords",
    explanation: "Passwords are stored as salted hashes so that if the database is breached, actual passwords are not exposed. Salts (random values added before hashing) prevent rainbow table attacks and ensure identical passwords produce different hashes."
  },
  {
    id: "cyb206_159", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What is the ELK stack used for in security monitoring?",
    options: [
      "Enterprise Linux Kernel stack — for server hardening",
      "Elasticsearch, Logstash, and Kibana — an open-source log analysis and SIEM platform",
      "Encrypted Log Keeper — for secure log storage",
      "Event Log Keeper — for Windows event log management"
    ],
    answer: "Elasticsearch, Logstash, and Kibana — an open-source log analysis and SIEM platform",
    explanation: "The ELK stack (Elasticsearch, Logstash, Kibana) is an open-source platform for log collection (Logstash), storage/search (Elasticsearch), and visualisation (Kibana). It forms the basis of Elastic SIEM."
  },
  {
    id: "cyb206_160", chapter: 10, difficulty: "easy", type: "mcq",
    question: "What is the most important phase of the NIST incident response lifecycle?",
    options: [
      "Detection and Analysis",
      "Containment, Eradication, and Recovery",
      "Preparation — organisations that invest in preparation respond faster and with less damage",
      "Post-Incident Activity"
    ],
    answer: "Preparation — organisations that invest in preparation respond faster and with less damage",
    explanation: "Preparation is the most important phase. Organisations that invest in preparation (incident response plans, trained teams, deployed monitoring tools, regular exercises) respond to incidents faster and with significantly less damage."
  },
  {
    id: "cyb206_161", chapter: 11, difficulty: "easy", type: "mcq",
    question: "In the cloud shared responsibility model, what is the customer responsible for in SaaS (e.g., Microsoft 365)?",
    options: [
      "Physical infrastructure and hardware",
      "Platform and runtime",
      "User data and access management",
      "Everything including the application"
    ],
    answer: "User data and access management",
    explanation: "In SaaS, the provider manages everything (infrastructure, platform, application). The customer is responsible for their user data and managing who has access to that data — including configuring access controls and monitoring usage."
  },
  {
    id: "cyb206_162", chapter: 1, difficulty: "hard", type: "mcq",
    question: "What is supply chain as an attack vector?",
    options: [
      "Attacking a company's logistics department",
      "Compromising third-party vendors, software updates, or hardware components to reach the final target",
      "A type of phishing targeting procurement staff",
      "Disrupting the physical delivery of network hardware"
    ],
    answer: "Compromising third-party vendors, software updates, or hardware components to reach the final target",
    explanation: "Supply chain attacks compromise third-party vendors, software update mechanisms, or hardware components to reach a well-defended final target. The SolarWinds attack (2020) is a prominent example — malicious code was injected into a legitimate software update."
  },
  {
    id: "cyb206_163", chapter: 2, difficulty: "easy", type: "mcq",
    question: "What is a PTR record in DNS?",
    options: [
      "Maps a domain to an IPv6 address",
      "Used for reverse DNS lookups — mapping an IP address back to a domain name",
      "Identifies authoritative name servers",
      "Specifies mail exchange servers"
    ],
    answer: "Used for reverse DNS lookups — mapping an IP address back to a domain name",
    explanation: "A PTR (Pointer) record is used for reverse DNS lookups — mapping an IP address back to its associated domain name. This is the opposite of an A record (domain to IP). Useful for email validation and network diagnostics."
  },
  {
    id: "cyb206_164", chapter: 3, difficulty: "easy", type: "mcq",
    question: "What is the 'implicit deny' rule in firewall configuration?",
    options: [
      "A rule that allows all traffic by default",
      "A default deny rule at the bottom of the rule set ensuring that any traffic not explicitly permitted is blocked",
      "A rule that logs all traffic",
      "A rule applied only to inbound traffic"
    ],
    answer: "A default deny rule at the bottom of the rule set ensuring that any traffic not explicitly permitted is blocked",
    explanation: "The implicit deny rule is a default deny rule at the bottom of a firewall rule set. Any traffic that doesn't match an earlier 'allow' rule is denied. This implements a 'deny all by default' security posture."
  },
  {
    id: "cyb206_165", chapter: 4, difficulty: "medium", type: "mcq",
    question: "What is a clientless SSL VPN?",
    options: [
      "A VPN that requires a dedicated software client",
      "A VPN where users access internal applications through an HTTPS-enabled web portal without installing a dedicated client",
      "A VPN using IPSec without a client",
      "A VPN for anonymous browsing"
    ],
    answer: "A VPN where users access internal applications through an HTTPS-enabled web portal without installing a dedicated client",
    explanation: "A Clientless SSL VPN allows users to access internal web-based applications through an HTTPS-enabled web portal using only a standard browser — no dedicated VPN client software is required for basic portal access."
  },
  {
    id: "cyb206_166", chapter: 5, difficulty: "easy", type: "mcq",
    question: "What is tcpdump?",
    options: [
      "A commercial network monitoring tool",
      "A command-line packet capture tool available on most Unix/Linux systems",
      "A log analysis platform",
      "A vulnerability scanner"
    ],
    answer: "A command-line packet capture tool available on most Unix/Linux systems",
    explanation: "tcpdump is a command-line packet capture tool available on most Unix/Linux systems. It is widely used for network troubleshooting and security analysis, capturing and displaying network packets in real time or saving them to files."
  },
  {
    id: "cyb206_167", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is the 'Economy of Mechanism' security design principle?",
    options: [
      "Using the cheapest security solutions available",
      "Keeping security designs as simple as possible to reduce the likelihood of errors",
      "Implementing security controls only where cost-effective",
      "Centralising all security functions"
    ],
    answer: "Keeping security designs as simple as possible to reduce the likelihood of errors",
    explanation: "Economy of Mechanism is a security design principle advocating for keeping security designs as simple as possible. Complex designs are more likely to contain errors or overlooked attack surfaces."
  },
  {
    id: "cyb206_168", chapter: 7, difficulty: "medium", type: "mcq",
    question: "How should guest Wi-Fi be secured in an enterprise environment?",
    options: [
      "Using the same SSID as corporate Wi-Fi",
      "Using a separate SSID and VLAN isolated from corporate networks, with Internet access only",
      "Using WEP for backward compatibility",
      "No password required for convenience"
    ],
    answer: "Using a separate SSID and VLAN isolated from corporate networks, with Internet access only",
    explanation: "Guest Wi-Fi should use a separate SSID and dedicated VLAN that is completely isolated from the corporate network. Guests should have Internet access only, with no ability to reach internal corporate resources."
  },
  {
    id: "cyb206_169", chapter: 8, difficulty: "easy", type: "mcq",
    question: "What is ChaCha20 and where is it used?",
    options: [
      "An asymmetric encryption algorithm",
      "A modern 256-bit stream cipher used in TLS 1.3 and WireGuard, particularly fast on mobile devices",
      "A hash function",
      "A key exchange protocol"
    ],
    answer: "A modern 256-bit stream cipher used in TLS 1.3 and WireGuard, particularly fast on mobile devices",
    explanation: "ChaCha20 is a modern 256-bit stream cipher used in TLS 1.3 and WireGuard. It is particularly fast on mobile devices that lack AES hardware acceleration, making it an excellent alternative to AES."
  },
  {
    id: "cyb206_170", chapter: 9, difficulty: "medium", type: "mcq",
    question: "What type of security events should always be logged?",
    options: [
      "Only failed login attempts",
      "Authentication events, network events, system events, application events, and security tool alerts",
      "Only firewall denies",
      "Only critical and emergency severity events"
    ],
    answer: "Authentication events, network events, system events, application events, and security tool alerts",
    explanation: "Comprehensive logging should include authentication events (logins, lockouts), network events (firewall decisions, DNS queries), system events (process creation, config changes), application events (web logs, DB queries), and security tool alerts."
  },
  {
    id: "cyb206_171", chapter: 10, difficulty: "easy", type: "truefalse",
    question: "During incident response, affected systems should always be immediately powered off to preserve evidence.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Immediately powering off systems destroys volatile evidence — RAM contents, running processes, network connections. Instead, live forensics should capture volatile data first. Isolation from the network (not power-off) is the appropriate short-term containment strategy."
  },
  {
    id: "cyb206_172", chapter: 11, difficulty: "medium", type: "mcq",
    question: "What is the southbound API in SDN?",
    options: [
      "The interface through which applications interact with the SDN controller",
      "The interface between the SDN controller and data plane devices (e.g., OpenFlow protocol)",
      "A geographic designation for southern server locations",
      "The API for cloud service integration"
    ],
    answer: "The interface between the SDN controller and data plane devices (e.g., OpenFlow protocol)",
    explanation: "The southbound API in SDN is the interface between the SDN controller (control plane) and the data plane devices (switches, routers). OpenFlow is the most common southbound protocol. It must be secured with mutual authentication and TLS."
  },
  {
    id: "cyb206_173", chapter: 1, difficulty: "medium", type: "truefalse",
    question: "Physical security of networking equipment is part of the scope of network security.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Network security scope includes physical security of networking equipment such as routers, switches, and servers — protecting them from physical access, theft, or destruction."
  },
  {
    id: "cyb206_174", chapter: 3, difficulty: "hard", type: "mcq",
    question: "What distinguishes a host-based firewall from a network-based firewall?",
    options: [
      "Host-based firewalls are more powerful",
      "Host-based firewalls are installed on individual devices (e.g., iptables, Windows Defender); network-based are dedicated hardware/virtual appliances at network boundaries",
      "Network-based firewalls can only filter by IP address",
      "Host-based firewalls inspect more traffic"
    ],
    answer: "Host-based firewalls are installed on individual devices (e.g., iptables, Windows Defender); network-based are dedicated hardware/virtual appliances at network boundaries",
    explanation: "Host-based firewalls (e.g., Windows Defender Firewall, iptables) are installed on individual devices and protect that specific host. Network-based firewalls are dedicated hardware or virtual appliances deployed at network boundaries protecting all devices on the network."
  },
  {
    id: "cyb206_175", chapter: 4, difficulty: "hard", type: "mcq",
    question: "What are the two databases central to IPSec's security framework?",
    options: [
      "Authentication Database (ADB) and Key Database (KDB)",
      "Security Association Database (SAD) and Security Policy Database (SPD)",
      "Firewall Rule Database (FRD) and Access Control Database (ACD)",
      "Certificate Database (CDB) and Key Exchange Database (KED)"
    ],
    answer: "Security Association Database (SAD) and Security Policy Database (SPD)",
    explanation: "IPSec uses two key databases: the Security Association Database (SAD) which stores all active Security Associations (parameters, keys, lifetimes), and the Security Policy Database (SPD) which determines which traffic should be protected by IPSec."
  },
  {
    id: "cyb206_176", chapter: 5, difficulty: "hard", type: "mcq",
    question: "What is fragmentation as an IDS/IPS evasion technique?",
    options: [
      "Compressing attack payloads to reduce packet size",
      "Splitting attack payloads across multiple small packets to prevent the IDS from assembling a complete signature for matching",
      "Using multiple source IPs to distribute attack traffic",
      "Encrypting individual packets"
    ],
    answer: "Splitting attack payloads across multiple small packets to prevent the IDS from assembling a complete signature for matching",
    explanation: "Fragmentation splits attack payloads across multiple small packets. If the IDS does not reassemble fragments before analysis, it cannot find the complete attack signature. Modern IDS/IPS systems reassemble fragments to counter this technique."
  },
  {
    id: "cyb206_177", chapter: 6, difficulty: "medium", type: "mcq",
    question: "What is a jump server (bastion host) in network security?",
    options: [
      "A server used for load balancing",
      "A hardened server that serves as a controlled access point for administrators to reach other internal systems, located in the Management Zone",
      "A backup server for failover",
      "A server hosting public web content"
    ],
    answer: "A hardened server that serves as a controlled access point for administrators to reach other internal systems, located in the Management Zone",
    explanation: "A jump server (bastion host) is a hardened server in the Management Zone that serves as a controlled access point for administrators. All administrative access to internal systems must route through it, providing audit trails and access control."
  },
  {
    id: "cyb206_178", chapter: 7, difficulty: "easy", type: "mcq",
    question: "What tool can be used to crack WPA2 passphrases from a captured four-way handshake?",
    options: [
      "Wireshark",
      "Nmap",
      "Hashcat or Aircrack-ng",
      "Nessus"
    ],
    answer: "Hashcat or Aircrack-ng",
    explanation: "Hashcat and Aircrack-ng are tools used to perform offline dictionary or brute-force attacks against WPA2 passphrases captured from the four-way handshake. Using long, random, complex passphrases (20+ characters) mitigates this risk."
  },
  {
    id: "cyb206_179", chapter: 8, difficulty: "medium", type: "mcq",
    question: "In asymmetric cryptography, how is a digital signature created and verified?",
    options: [
      "Created with the public key; verified with the public key",
      "Created by encrypting a hash with the sender's private key; verified by anyone using the sender's public key",
      "Created with a shared secret key; verified with the same key",
      "Created by the CA; verified by the recipient's private key"
    ],
    answer: "Created by encrypting a hash with the sender's private key; verified by anyone using the sender's public key",
    explanation: "A digital signature is created by hashing the message and encrypting the hash with the sender's private key. Anyone with the sender's public key can verify the signature — proving both authenticity (only the private key holder could create it) and integrity (the hash matches the content)."
  },
  {
    id: "cyb206_180", chapter: 9, difficulty: "easy", type: "mcq",
    question: "What is Microsoft Sentinel?",
    options: [
      "A Windows-based firewall",
      "A cloud-native SIEM on Azure that integrates with Microsoft 365 and Azure services",
      "A network vulnerability scanner",
      "An endpoint detection and response tool"
    ],
    answer: "A cloud-native SIEM on Azure that integrates with Microsoft 365 and Azure services",
    explanation: "Microsoft Sentinel is a cloud-native SIEM and SOAR solution hosted on Azure. It integrates natively with Microsoft 365, Azure services, and third-party data sources for comprehensive security monitoring."
  },
  {
    id: "cyb206_181", chapter: 10, difficulty: "medium", type: "mcq",
    question: "What is a tabletop exercise in incident response preparation?",
    options: [
      "A physical exercise for security staff",
      "A discussion-based exercise where team members walk through a simulated incident scenario to identify gaps in the response plan",
      "A technical penetration test",
      "A log review exercise"
    ],
    answer: "A discussion-based exercise where team members walk through a simulated incident scenario to identify gaps in the response plan",
    explanation: "A tabletop exercise is a discussion-based simulation where an incident response team walks through a hypothetical security scenario. It tests and validates the incident response plan without requiring actual system changes, identifying gaps and improving coordination."
  },
  {
    id: "cyb206_182", chapter: 11, difficulty: "easy", type: "mcq",
    question: "What IoT security measure helps prevent a compromised IoT device from affecting corporate systems?",
    options: [
      "Enabling all IoT features for maximum functionality",
      "Placing IoT devices in a dedicated, isolated VLAN with no access to corporate networks",
      "Connecting IoT devices directly to the corporate LAN",
      "Using default credentials for IoT devices"
    ],
    answer: "Placing IoT devices in a dedicated, isolated VLAN with no access to corporate networks",
    explanation: "Network isolation — placing IoT devices in a dedicated isolated VLAN with no access to sensitive corporate networks — is the most effective measure to prevent a compromised IoT device from being used as a pivot point into corporate systems."
  },
  {
    id: "cyb206_183", chapter: 1, difficulty: "hard", type: "mcq",
    question: "What is the difference between a DoS attack and a DDoS attack?",
    options: [
      "DoS uses multiple attacking systems; DDoS uses a single system",
      "DoS originates from a single system overwhelming a target; DDoS uses a distributed network of compromised systems (botnet) to overwhelm the target",
      "DDoS targets data integrity; DoS targets availability",
      "There is no difference"
    ],
    answer: "DoS originates from a single system overwhelming a target; DDoS uses a distributed network of compromised systems (botnet) to overwhelm the target",
    explanation: "A DoS (Denial of Service) attack originates from a single source system. A DDoS (Distributed DoS) attack uses a distributed network of compromised systems (botnet) from multiple sources simultaneously, making it harder to block and far more powerful."
  },
  {
    id: "cyb206_184", chapter: 2, difficulty: "medium", type: "mcq",
    question: "What is Ettercap?",
    options: [
      "A commercial firewall management tool",
      "A tool for man-in-the-middle attacks on LANs, including ARP poisoning capabilities",
      "An open-source IDS engine",
      "A VPN configuration tool"
    ],
    answer: "A tool for man-in-the-middle attacks on LANs, including ARP poisoning capabilities",
    explanation: "Ettercap is a tool designed for man-in-the-middle attacks on LANs. It supports ARP poisoning, packet sniffing, session hijacking, and traffic manipulation. It is used both for security testing and, maliciously, for network attacks."
  },
  {
    id: "cyb206_185", chapter: 3, difficulty: "medium", type: "truefalse",
    question: "In a properly designed DMZ, direct connections from the DMZ to the internal LAN should be permitted for efficiency.",
    options: ["True", "False"],
    answer: "False",
    explanation: "A key DMZ design principle is that NO direct connections should be allowed from the DMZ to the internal LAN. If a DMZ server is compromised, attackers should not be able to directly reach internal systems — they must breach the inner firewall."
  },
  {
    id: "cyb206_186", chapter: 4, difficulty: "easy", type: "truefalse",
    question: "Multi-factor authentication (MFA) is recommended for all VPN users to prevent credential attacks.",
    options: ["True", "False"],
    answer: "True",
    explanation: "MFA is a critical VPN best practice. Using only username/password without MFA makes VPN accounts highly vulnerable to credential stuffing, phishing, and brute-force attacks. MFA significantly reduces this risk."
  },
  {
    id: "cyb206_187", chapter: 5, difficulty: "medium", type: "truefalse",
    question: "An IDS deployed in out-of-band mode (passive tap/SPAN port) can block malicious traffic in real time.",
    options: ["True", "False"],
    answer: "False",
    explanation: "An IDS deployed out-of-band (passive tap or SPAN port) can only detect and alert — it cannot block traffic because it is not inline in the traffic path. Only an IPS deployed inline can block traffic in real time."
  },
  {
    id: "cyb206_188", chapter: 6, difficulty: "easy", type: "truefalse",
    question: "VLANs operate at Layer 2 and are the primary mechanism for implementing network segmentation in Ethernet networks.",
    options: ["True", "False"],
    answer: "True",
    explanation: "VLANs (Virtual Local Area Networks) operate at Layer 2 and are the primary mechanism for implementing segmentation in Ethernet networks. Each VLAN operates as a separate broadcast domain. Inter-VLAN routing requires a Layer 3 device."
  },
  {
    id: "cyb206_189", chapter: 7, difficulty: "easy", type: "truefalse",
    question: "WEP is still considered secure when used with 128-bit keys.",
    options: ["True", "False"],
    answer: "False",
    explanation: "WEP is fundamentally broken regardless of key length. The short 24-bit IV causes key repetition regardless of whether 40-bit or 104-bit keys are used. Statistical analysis can crack WEP in minutes. WEP has been officially deprecated."
  },
  {
    id: "cyb206_190", chapter: 8, difficulty: "medium", type: "truefalse",
    question: "In TLS, asymmetric encryption is used to encrypt bulk application data because it is faster than symmetric encryption.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Asymmetric encryption is much slower than symmetric encryption — it is used in TLS only to securely exchange a symmetric session key during the handshake. Bulk application data is encrypted using the faster symmetric session key (e.g., AES)."
  },
  {
    id: "cyb206_191", chapter: 9, difficulty: "easy", type: "truefalse",
    question: "Logs should be stored only on the source device to save network bandwidth.",
    options: ["True", "False"],
    answer: "False",
    explanation: "Logs should NOT be stored only on the source device. If that device is compromised, an attacker can modify or delete logs. Logs must be sent to a dedicated, hardened syslog server or SIEM to maintain their integrity as forensic evidence."
  },
  {
    id: "cyb206_192", chapter: 10, difficulty: "medium", type: "truefalse",
    question: "Evidence that has been bit-for-bit copied and hash-verified is considered forensically sound for legal proceedings.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Forensically sound evidence collection involves creating bit-for-bit (exact) copies of storage media and verifying the copy's hash matches the original. This demonstrates the copy is identical to the original and is admissible in court."
  },
  {
    id: "cyb206_193", chapter: 11, difficulty: "medium", type: "truefalse",
    question: "In a SaaS model, the cloud provider is responsible for the physical infrastructure, platform, and the SaaS application itself.",
    options: ["True", "False"],
    answer: "True",
    explanation: "In the SaaS model, the cloud provider manages everything: physical infrastructure, hypervisor, platform, runtime, and the application itself. The customer is only responsible for their user data and access management."
  },
  {
    id: "cyb206_194", chapter: 2, difficulty: "hard", type: "mcq",
    question: "What is a DNS amplification attack?",
    options: [
      "Injecting false records into a DNS cache",
      "Exploiting open DNS resolvers to send large DNS responses to a victim using the victim's spoofed IP, amplifying DDoS traffic",
      "Modifying DNS settings on a router",
      "Tunnelling data through DNS queries"
    ],
    answer: "Exploiting open DNS resolvers to send large DNS responses to a victim using the victim's spoofed IP, amplifying DDoS traffic",
    explanation: "A DNS amplification attack sends small DNS queries with the victim's spoofed source IP to open DNS resolvers. The resolvers return large responses to the victim, amplifying the attack traffic volume significantly — a common DDoS technique."
  },
  {
    id: "cyb206_195", chapter: 8, difficulty: "hard", type: "mcq",
    question: "What is an X.509 digital certificate and what does it contain?",
    options: [
      "An encrypted private key",
      "An electronic document binding a public key to an identity, signed by a CA, containing subject, issuer, validity period, serial number, and digital signature",
      "A one-time password token",
      "A symmetric encryption key"
    ],
    answer: "An electronic document binding a public key to an identity, signed by a CA, containing subject, issuer, validity period, serial number, and digital signature",
    explanation: "An X.509 digital certificate binds a public key to an identity. It contains: Subject (holder identity), Public Key, Issuer (CA), Validity Period, Serial Number, and the CA's Digital Signature validating the certificate's authenticity."
  },
  {
    id: "cyb206_196", chapter: 4, difficulty: "hard", type: "mcq",
    question: "What high-profile VPN vulnerabilities have been exploited in the wild, demonstrating the importance of patching VPN gateways?",
    options: [
      "WannaCry and NotPetya",
      "Pulse Secure CVE-2019-11510 and Fortinet CVE-2018-13379",
      "Heartbleed and Shellshock",
      "EternalBlue and DoublePulsar"
    ],
    answer: "Pulse Secure CVE-2019-11510 and Fortinet CVE-2018-13379",
    explanation: "Pulse Secure CVE-2019-11510 and Fortinet CVE-2018-13379 are high-profile VPN concentrator vulnerabilities that were actively exploited. They allowed unauthenticated attackers to read sensitive files including credentials, highlighting the importance of keeping VPN software patched."
  },
  {
    id: "cyb206_197", chapter: 6, difficulty: "hard", type: "mcq",
    question: "What is 'Complete Mediation' as a secure design principle?",
    options: [
      "Using mediators to resolve security disputes",
      "Every access to every resource must be checked against an access control policy — no caching of access decisions",
      "Mediating between user requests and server responses",
      "Centralising all security decisions in one system"
    ],
    answer: "Every access to every resource must be checked against an access control policy — no caching of access decisions",
    explanation: "Complete Mediation requires that every access to every resource must be checked against an access control policy. No shortcuts or cached access decisions should be allowed — ensuring that even if a user had access previously, current access must still be verified."
  },
  {
    id: "cyb206_198", chapter: 9, difficulty: "hard", type: "mcq",
    question: "What is lateral movement detection using NetFlow?",
    options: [
      "Detecting traffic moving from left to right in network diagrams",
      "Detecting unusual internal traffic between workstations that don't normally communicate, suggesting an attacker moving through the network",
      "Detecting traffic crossing VLAN boundaries",
      "Detecting east-west encryption failures"
    ],
    answer: "Detecting unusual internal traffic between workstations that don't normally communicate, suggesting an attacker moving through the network",
    explanation: "NetFlow can detect lateral movement by identifying unusual internal traffic patterns — workstations communicating with each other in ways that deviate from established baselines suggest an attacker is moving through the network after initial compromise."
  },
  {
    id: "cyb206_199", chapter: 10, difficulty: "hard", type: "mcq",
    question: "What is the significance of cross-border incidents in digital forensics?",
    options: [
      "Cross-border incidents are easier to investigate",
      "Incidents involving systems or data in multiple countries may involve multiple legal jurisdictions, regulatory frameworks, and evidence handling requirements",
      "Cross-border incidents always require law enforcement involvement",
      "Digital evidence is invalid across borders"
    ],
    answer: "Incidents involving systems or data in multiple countries may involve multiple legal jurisdictions, regulatory frameworks, and evidence handling requirements",
    explanation: "Cross-border incidents create significant complexity — different countries have different laws for evidence collection, data privacy (GDPR vs. NDPR vs. other laws), mandatory disclosure timelines, and law enforcement cooperation requirements."
  },
  {
    id: "cyb206_200", chapter: 11, difficulty: "hard", type: "mcq",
    question: "How does micro-segmentation in cloud and SDN environments support Zero Trust principles?",
    options: [
      "By encrypting all network traffic",
      "By enforcing per-workload security policies that prevent lateral movement — even between workloads in the same zone — assuming any workload may be compromised",
      "By blocking all external access to cloud resources",
      "By using AI to detect anomalous behaviour"
    ],
    answer: "By enforcing per-workload security policies that prevent lateral movement — even between workloads in the same zone — assuming any workload may be compromised",
    explanation: "Micro-segmentation applies Zero Trust's 'Assume Breach' principle at a granular level. By enforcing policies between individual workloads (not just network segments), it prevents lateral movement even within a zone — limiting blast radius when any single workload is compromised."
  }

];
