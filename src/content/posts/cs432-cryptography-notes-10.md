---
title: "[CS432] Cryptography - Chapter 11"
date: 2026-12-12
description: "Introduction to Post-Quantum Cryptography"
series: "Cryptography Course"
seriesOrder: 10
---

# INTRODUCTION TO POST-QUANTUM CRYPTOGRAPHY (PQC)

You can access to the course slides [here](https://cryptography101.ca/wp-content/uploads/Chapter11.pdf) so this is just my own notes

- 11.1 : Quantum computing (a very high-level introduction)
- 11.2 : Hash-based signatures
- 11.3 : Lattice-based cryptography

## 11.1 QUANTUM COMPUTING (a very high-level introduction)
### Classical bits
- A `bit` can take on of two values : 0 or 1
    - At any given time, a bit is always in a definite state
- Bits can be implemented in many ways
    - A voltage level in a circuit
    - A magnetic orientation on a hard disk
    - A charge stored in memory
- An **$n$-bit register** consists of a sequence of $n$ bits
    - At any given time, the register can be in exactly one of the $2 ^ n$ possible states

### Qubits
- A `qubit` can exists in a `superposition` of states 0 and 1 at the same time
    - Each qubit is associated with a `probability`; the probabilities add up to 1
- Qubits can be realied in many different physical systems, including:
    - The spins of electrons
    - The polarization of photons
    - The energy levels of trapped ions
    - Superconducting electrical circuits

### Qubit register
- An **$n$-qubit register** consists of a sequence of $n$ quibits, which can be `entangled` with each other
- The register can exist in a `superposition` of all $2 ^ n$ possible states simultaneously, each with a certain `probability`
- These probabilities add up to 1
- More precisely, each state has an `amplitude` $\alpha$, the probability is $| \alpha | ^ 2$, and amplitudes can cancel

### Applyiing a function to a qubit register
- In classical computing, applyinng a function $f$ to an inpupt produces a single output
- In quantum computing, applying a function to an $n$-qubit register effectively processes all $2 ^ n$ inputs at the same time
    - For example, if a function is applied to a 128-qubit register, then the function acts simultaneously on all $2 ^ {128}$ possible states
- This is `massive parallelization`, on a scale not possible with classical computers
- However, *it would be very misledaing to say that the quantum computers are massively parralel computers*

### Measurement
- A fundamental limitation of quantum computer arises from measurement
    - `Measurement` is the process of reading the contents of a qubit register
- When a qubit register is measured, its `superposition collapses`, and we obtain only a single classical outcome, chosen aaccording to the underlying probability distribution
    - After measurement, the qubit register settles to that one classical state, and all remaining quantum information is `lost`

### Inference
- Quantum states exhibit `inference`
    - The probabilities associated with the different states can increase or decrease as the computation proceeds
- Designing quantum algorithms largely involves selecting `appropriate fucntions` that control this interference so that the desired result appears with probability close to 1

### The threat of quantum computers : Shor
The public-key systems used in practice are :
- RSA : security is based on the hardness of integer factorization
- DL : security is based on the hardness of the discrete logarithm problem
- ECC : security is based on the hardness of the ECDLP

`Shor's algorithm` : In 1994, Peter Shor discovered a very effcient (polynomial) quantum algorithm for solving these problems. *So, all RSA, DL and ECC implementations can be totally borken by quantum computers*

### The threat of quantum computers : Grover

---

Let $F : \{0, 1\} ^ n \to \{0, 1\} $ be a function such that :
- $F$ is efficiently computable
- $F(x) = 1$ for exactly one input $x \in \{0, 1\} ^ n$

**Grover's algorithm** In 1996, Lov Grover discovered a quantum algorithm for finding $x \in \{0, 1\} ^ n$ with $F(x) = 1$ in $\sqrt{2 ^n}$ evaluations of $F$

---

`Exhaustive key search` : Consider AES with an $\ell$-bit key. Suppose that we have $t$ knwon plaintext-ciphertext pairs $(m_i, c_i)$, where t is such that the expected number of false eys is very close to 0

Define $F : \{0, 1\} ^ \ell \to \{0, 1\}$ by $F(k) = 1$ if $\operatorname{AES}_k(m_i) = c_i$ for all $1 \le 1 \le t$; and $F(k) = 0$ otherwise

Then Grover's algorithm can find the secret key in $2 ^ {\ell / 2}$ quantum operations

*Thus, 256-bit AES keys should be used in order to achieve a 128-bit security level against quantum attack*

### The thread of quantum computers : hash functions
Running times of fastest/most cost-effective generic quantum attacks for :
- finding `preimages` : $2 ^ {n / 2}$ [Grover's search]
- finding `second-preimages`: $2 ^ {n / 2}$ [Grover's search]
- find `collisions` : $2 ^ {n / 2}$ [VW parallel collision search]

So, quantum computers do not threaten the security of SHA-256, SHA-384 and SHA-512

### Physical and logical qubits
- Building large-scale quantum computers remains extremely challenging.
- One of the main obstacles is `decoherence`
- Today's qubits are noisy and error-prone
- To perform reliable computations, many `physical qubits` (perhaps a few thousand) must be combined to form a single `logical qubit` using `quantum error-correction techniques`
    - A `fault-tolerant quantum computer` capable of performing meaningful computations could require many thousands of physcial qubits to support a few thousands of physical qubits to support a few hundred logical qubits
- As of 2026, prototype quantum computers have been announced with a few thousand physical qubits
    - These qubits are *not* logical qubits
- The next big milestone is building a `single logical qubit` that can operate reliably

### Quantum computer technologies
- `Tradeoffs` : stability, scalability, control, 
- `Superconducting qubits` : 
    - Superconducting circuits cooled to very low temperatures
    - Quantum states are formed by oscillating electrical currents
    - Relatively fast, can be fabricated using established semiconductor manufacturing technique
- `Trapped ion qubits`
    - Use individual charged atoms confined using electromagnetic fields
    - Laser pulses are used to manipulate their quantum states
    - Long coherence times, and extremly high precision
- `Photonic qubits`
- `Neutral atom arrays`
- `Topological qubits`

### Quantum roadmaps
- The path to large-scale, fault-tolerant quantum computers is littered with many obstacles
- Most roadmaps to building a quantum computer are highly ambitious
- **It's difficult to say with a reasonable degree of certainty when cryptographyically-relevant quantum computers will be build**

| Milestone | Stage / Title | Physical Qubits | Logical Qubit Error Rate |
| --- | --- | --- | --- |
| **Milestone 1** | Beyond Classical | $54$ | — |
| **Milestone 2** | Quantum Error Correction | $10^2$ | $10^{-2}$ |
| **Milestone 3** | Building a Long-Lived Logical Qubit | $10^3$ | $10^{-6}$ |
| **Milestone 4** | Creating a Logical Gate | $10^4$ | $10^{-6}$ |
| **Milestone 5** | Engineering Scale Up | $10^5$ | $10^{-6}$ |
| **Milestone 6** | Large Error-Corrected Quantum Computer | $10^6$ | $10^{-13}$ |

### Why transition to PQC ?
- When will Q-day arrive ?
- Reasons to begin migration to quantum-sage cryptography today
    1.  Protect against **Harvest-Now Decrypt-Later** (HNDL) attacks
    2. Migration is a long proceess, better to start early
    3. Governments and regulators are beginning to madate PQC adoption
    4. Market forces will play a role

### NIST PQC standards
- SP 800-208 (Oct 2020) : Recommendation for Stateful Hash-based signature schemes
    - Leighton-Micali (LMS), Extended Merkle (XMSS)
- FIPS 203 (Aug 13, 2024) : Module-Lattice-Based Key-Encapsulation Mechanism Standard
    - Kyber (ML-KEM)
- FIPS 204 (Aug 13, 2024) : Module-Lattice-Based Digital Signature Standard
    - Dilithium (ML-DSA)
- FIPS 205 (Aug 13, 2024) : Stateless Hash-Based Digital Signature Standard
    - SPHINCS+ (SLH-DSA)

## 11.2 HASH-BASED SIGNATURES
### Hash-based signature schemes
- The `Lamport-Diffle (LD) hash-based signature scheme` was proposed in the 1970's
- It has many drawbacks, the principal one being that a key pair should only be used to sign one message
- The main advantage of the LD signature scheme is that its security does not rely on the hardness of any number-theoretic problem. In particular, there are short and convincing arguments that the signature scheme `withstands attacks even by quantum computers`
- Thus, the LD signature scheme is a good candidat for a quantum-safe signature scheme

### Lamport-Diffie key generation
- Let $H : \{0, 1\} ^ * \to \{0, 1\} ^ {256}$ be a collision-resistant hash function
- Let $G : \{0, 1\} ^ * \to \{0, 1\} ^ {256}$ be a preimage-resistant hash function
- Alice does the following :
    1. Randomly generate 512 binary strings, each of bitlength 256 : $x_{i, j} : 0 \le i \le 1, 1 \le j \le 256$
    2. Compute $y{i,j} = G(x_{i,j})$ for $0 \le i \le 1, 1 \le j \le 256$
    3. Alice's `private key` is $X = \{x_{i,j}\}$
    4. Alice's `public key` is $Y = \{y{i,j} \}$

### LD signature generation/verification

---
To `sign` a message $M \in \{0, 1\} ^ *$, Alice does the following :
1. Compute $H(M) = (h_1, \dots, h_{256})$, where each $h_i \in \{0, 1\}$.
2. Alice's signature on $M$ is $s = (s_1, \dots, s_{256})$, where
$$
s_j = \begin{cases}
x_{0,j}, & \text{if } h_j = 0 \\
x_{1,j}, & \text{if } h_j = 1.
\end{cases}
$$

To `verify` $(M, s)$, Bob does the following:
1. Obtain an authentic copy of Alice's public key $Y$
2. Obtain $H(M) = (h_1, \dots, h_{256})$, where each $h_i \in \{0, 1\}$
3. Verify that $G(s_j) = u_{h_j, j}$ for $1 \le j \le 256$

---

### One-time signature scheme
- A signed message $(M, s)$ exposes half the components of Alice's private key $X$
- A second signed message $(M', s')$ is expected to expose an additional one-quarter of Alice's private key components
- *Thus, to preserve security, Alice should sign only one message using the same private key*
- So, the LD signature scheme is classified as a **one-time signature scheme (OTS)**

### Security 

---
**Definition** : A one-time signature scheme is said to be *secure* if it is existentially unforgeable by a computationally bounded adversary who is permitted to obtain the signature for one message of the adversary's choosing

---
**Claim**: If $H$ is collision resistant and $G$ is preimage resistant, then the LD signature scheme is secure OTS

---

### Merkle trees
Check the slides

### Merkle trees : Authentication path
Check the slides
