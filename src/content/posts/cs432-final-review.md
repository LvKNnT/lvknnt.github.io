---
title: "[CS432] Cryptography - Final Review"
date: 2026-12-17
description: "Final review extra notes"
---

# First Notes
The official exam information is in `exam_info.pdf` (posted by the lecturer). This is only the summary of what I need to review. For Chapter 1-6 stuff, the [midterm review](/posts/cs432-midterm-review/) is still valid, I won't repeat everything here.

- **When** : Saturday, December 26, 9:30 am - 12:00 pm
- **Aids** : closed book, `no calculators` (and none needed)
- **Syllabus** : *all* material covered in lectures (Chapter 1-11 + the lattice whiteboard lectures). Optional readings are **not** included
- **Prepare** : read the slides, understand the main *ideas* and *concepts* of each topic, redo the labs, try the extra practice problems
- **Office hours** : December 23, 24 or 25 (the lecturer will ask on Discord for the preferred time)

## Grade
$$
\text{Final} = \max(A, B), \quad A = 0.2L + 0.3T + 0.5E, \quad B = 0.2L + 0.8E
$$

where $L$ = lab, $T$ = test (midterm), $E$ = exam. So the midterm is dropped and replaced by the exam if the exam is higher. Basically : **the exam can only help me**.

## Format (same as the Midterm Test)
- `10` True/False (10 points) + `10` Multiple-choice (10 points) : only the answer is graded, no justification needed
- `5` written questions, `4` points each : similar in spirit to the lab questions, difficulty scaled down for the time limit. Might ask to define/explain basic concepts
- Written questions : **justify all statements and claims, state assumptions**. Neat, organized and focused solutions get more partial credit than untidy ones
- Language : Advanced program must write in English. Others can use Vietnamese or English (or both)

## What I do NOT need to memorize
If asked in detail, the background information will be provided :
- ChaCha20, AES, CBC encryption, CBC-MAC, HMAC, AES-GCM, AWS KMS, SHA-256
- QQ browser encryption, RSA-OAEP, RSA PKCS #1 v1.5 signature scheme
- elliptic curve addition formulas, ECDSA, the Bluetooth security protocol
- trivia : historical notes, dates, spelling out acronyms

## What I MUST know (the "remember" list)
1. **All the definitions** in the "miscellaneous-notes" posting on Discord. They are marked with a `lightbulb` on the slides (see [Definitions](#definitions-the-lightbulb-slides))
2. **Algorithms that follow from a (conceptually simple) main idea** :
    - meet-in-the-middle attack on double encryption
    - repeated square-and-multiply for modular exponentiation
    - Shanks's algorithm for the elliptic curve discrete logarithm
    - RSA key generation
    - basic RSA encryption and decryption
    - ECDH
    - the malicious intruder-in-the-middle attack on ECDH
3. **The security definitions** : for each one, say *exactly* what the adversary is **given** and what she must **find**

## General tips (from the exam info)
1. When analyzing a scheme, assume you know **everything about the scheme except the secret keying material**. E.g., if it uses a hash function $H : \{0,1\}^* \to \{0,1\}^n$, assume you have the full description of $H$ (even if the question doesn't include it). This is the "no security by obscurity" principle.
2. "Is it secure ?" with no qualification means *the standard security definition*. Know them, and for each one identify what the adversary is given and what she must find.
3. Need an assumption ? **State it.**

# Cryptography = algorithms (Discord notes, recap)
There are three kinds of algorithms in cryptography :

| Kind | What matters |
| --- | --- |
| Attacks | Must be *feasible* ($2^{64}$ ok, $2^{128}$ not). Does **not** need 100% success (0.1% is already a disaster), edge cases don't matter, heuristic analysis is fine |
| Implementations | Must be *fast* (clock cycles) and **always correct**, no edge cases that fail even with tiny probability |
| Security reductions | Conditional proofs "if Assumption A holds then B is secure", proved by the **contrapositive** : build an algorithm breaking A using a hypothetical oracle breaking B |

## How to attack a scheme : write down *Given* and *Find* first
| Goal | Given | Find |
| --- | --- | --- |
| Break symmetric encryption | encryption oracle + challenge ciphertext $c$ | some info about $m$ (other than its length) |
| Break preimage resistance | $y \in_R \{0,1\}^n$ | $x$ with $H(x) = y$ |
| Break a MAC | a MACing oracle | a valid pair $(m, t)$ with $m$ **not** queried |
| Break public-key encryption | public key, challenge $c$, decryption oracle (anything except $c$) | some info about $m$ |
| Forge a signature | public key, signing oracle | one valid $(m, s)$ with $m$ never sent to the oracle |

# Definitions (the lightbulb slides)
I extracted every slide with the lightbulb from the PDFs and matched it with the Discord list. The first group is the Discord list (slide numbers in parentheses), the extras are the lightbulb slides that were not in the list I have.

- Confidentiality, Data integrity, Data origin authentication (1.5)
- Secure symmetric-key encryption scheme (2.16, 2.17)
- Security level (2.22)
- Preimage / 2nd-preimage / collision resistance (3.10, 3.11, 3.12)
- Secure MAC (4.6)
- Secure authenticated encryption (5.7)
- Input size, running time, polynomial-time (6.33, 6.34)
- Exponential / subexponential time (7.20)
- Secure public-key encryption (7.35)
- Security of a signature scheme (7.45)
- Elliptic curve (8.8), point multiplication (8.18)
- **Extra bulb** : Generators of $E(\mathbb{Z}_p)$ (8.19)

> Heads up : the slides of Chapter 9, 10, 11 have **no** lightbulb. But the Discord posting may have been updated after 07-11, so check it again before the exam.

## Goals of cryptography (1.5)
- `Confidentiality` : keep data secret from all but those authorized to see it
- `Data authentication` :
    - `Data integrity` : prevent unauthorized modification of data
    - `Data origin authentication` : gain assurance of the source of data
- (`Entity authentication` and key establishment are also on the slide, but the lightbulb is on the first three)

## Secure symmetric-key encryption (2.16, 2.17)
**Definition 1 (SEM-CPA)** : *secure* if it is **semantically secure against chosen-plaintext attack** by a computationally bounded adversary.
- *Given* : a challenge ciphertext $c$ (made by Alice or Bob with key $k$), and the ability to choose plaintexts and get their ciphertexts
- *Find* : some information about the plaintext $m$ of $c$ (other than its length)

**Definition 2 (IND-CPA)** : *secure* if it is **indistinguishable against chosen-plaintext attack** by a computationally bounded adversary.
1. The adversary selects two *equal-length* messages $m_0, m_1$
2. She gets a challenge $c$ = encryption of $m_b$, $b \in_R \{0, 1\}$
3. She can encrypt any plaintext (including $m_0, m_1$) with the encryption oracle
4. She outputs a guess for $b$ with success probability *significantly greater than* $1/2$

**Fact** : Definition 1 $\iff$ Definition 2.

## Security level (2.22)
A scheme has **security level $\ell$ bits** if the fastest known attack takes about $2^\ell$ operations.
- As of 2026 : $128$ bits is *required*, $192$ bits is *preferred*
- Feasibility ranking : 40 bit very easy, 56 bit easy, 64 bit feasible, 80 bit barely feasible, 128 bit infeasible

## Hash functions (3.10 - 3.12)
Let $H : \{0,1\}^* \to \{0,1\}^n$.

| Property | Given | Find (infeasible) |
| --- | --- | --- |
| `Preimage resistant` | $y \in_R \{0,1\}^n$ | any $x$ with $H(x) = y$ |
| `2nd preimage resistant` | $x \in_R \{0,1\}^*$ | any $x' \neq x$ with $H(x') = H(x)$ |
| `Collision resistant` | nothing (just $H$) | any $x \neq x'$ with $H(x) = H(x')$. Such pair is a `collision` |

Applications on the slides (good for T/F) :
- password file $[\text{userid}, H(\text{password})]$ $\rightarrow$ needs **preimage** resistance
- modification detection code (store $H(m)$ safely) $\rightarrow$ needs **2nd preimage** resistance
- hash-then-sign $\rightarrow$ needs **all three**. If the signer Alice can find a collision $(x_1, x_2)$, she signs $x_1$ and later claims she signed $x_2$
- Generic attacks : preimage $\approx 2^n$, collision $\approx \sqrt{2^n} = 2^{n/2}$ (birthday / VW parallel collision search, negligible space). So if collision resistance is desired, use $n \ge 256$

## Secure MAC (4.6)
**Definition** : a MAC scheme is *secure* if, given tags $\text{MAC}_k(x_i)$ for messages $x_i$ of *one's own choosing*, it is computationally infeasible to compute (with non-negligible probability) a pair $(x, \text{MAC}_k(x))$ for a **new** message $x$.

More concisely : **existentially unforgeable against chosen-message attack**. A secure MAC gives data integrity and data origin authentication (but no confidentiality, no non-repudiation).

## Secure authenticated encryption (5.7)
$AE$ is `AE-secure` if :
1. $AE$ is semantically secure against chosen-**plaintext** attack, and
2. $AE$ has **ciphertext integrity** : an adversary who gets ciphertext-tag pairs $(c_1, t_1), \dots, (c_\ell, t_\ell)$ for plaintexts of her choosing cannot produce a valid pair $(c, t)$ with $c \notin \{c_1, \dots, c_\ell\}$

Note : AE-security implies semantic security against chosen-**ciphertext** attack.

## Complexity (6.33, 6.34, 7.20)
- `Input size` : number of bits to write the input with a reasonable encoding. For a positive integer $n$ : $\lfloor \log_2 n \rfloor + 1$ bits. Note $k = \log_2 n \iff n = 2^k$
- `Running time` : upper bound, *as a function of the input size*, of the **worst-case** number of basic operations over all inputs of that size
- `Polynomial-time (efficient)` : running time $O(k^c)$, $k$ = input size, $c$ fixed
- `Exponential-time` : **not** $O(n^c)$ for any $c$. `Fully exponential` : $2^{cn}$, e.g. $O(2^{n/2})$
- `Subexponential-time` : $2^{o(n)}$ and not $O(n^c)$, e.g. $O(2^{\sqrt{n}})$
- Roughly : polynomial = efficient, fully exponential = terribly inefficient, subexponential = inefficient but not terribly so

## Secure public-key encryption (7.35)
**Secure** = *semantically secure against chosen-**ciphertext** attack* by a computationally bounded adversary.
- *Given* : public key, challenge $c$, a **decryption oracle** for *any ciphertext except $c$ itself*
- *Find* : some information about $m$ (other than its length)

## Security of a signature scheme (7.45)
**Secure** = *existentially unforgeable* by a computationally bounded adversary who launches a *chosen-message attack*.
- *Given* : public key + a signing oracle
- *Find* : a single valid pair $(m, s)$ for **any** message $m$ never given to the signing oracle
- Basic RSA signature ? `No` if $H$ is SHA-256 (details omitted), `Yes` if $H$ is "full domain" (RSA-FDH, Bellare-Rogaway : if RSAP is intractable and $H$ is a random function)

## Elliptic curve (8.8), point multiplication (8.18), generators (8.19)
Let $F = \mathbb{R}$ or $F = \mathbb{Z}_p$ ($p \ge 5$ prime). An elliptic curve over $F$ :
$$
E/F : Y^2 = X^3 + aX + b, \qquad a, b \in F, \quad 4a^3 + 27b^2 \neq 0
$$
$E(F) = \{(x, y) \in F \times F : y^2 = x^3 + ax + b\} \cup \{\infty\}$, with $\infty$ = the `point at infinity`.

Hasse : $(\sqrt p - 1)^2 \le \#E(\mathbb{Z}_p) \le (\sqrt p + 1)^2$, so $\#E(\mathbb{Z}_p) \approx p$. $\#E(\mathbb{Z}_p)$ can be computed in polynomial time.

Let $n = \#E(\mathbb{Z}_p)$ **prime**, $P \in E(\mathbb{Z}_p)$, $k \in \mathbb{N}$ :
- `Point multiplication` : $kP = P + \dots + P$ ($k$ times), $0P = \infty$, $(-k)P = -(kP)$
- `Generators` : if $P \neq \infty$ then $nP = \infty$ and $E(\mathbb{Z}_p) = \{\infty, P, 2P, \dots, (n-1)P\}$ ($P$ is a generator). Also $kP = (k \bmod n)P$

# Algorithms I must be able to run

## 1. Meet-in-the-middle on double encryption (Chapter 2)
Double encryption : $c = E_{k_2}(E_{k_1}(m))$. **Main idea** :
$$
c = E_{k_2}(E_{k_1}(m)) \iff E_{k_2}^{-1}(c) = E_{k_1}(m)
$$
Meet in the middle ! Example with Double-DES ($\ell = 112$ key bits, $L = 64$ block bits), input : 3 pairs $(m_i, c_i)$.
1. For each $h_2 \in \{0,1\}^{56}$ : compute $E_{h_2}^{-1}(c_1)$ and store $[E_{h_2}^{-1}(c_1), h_2]$ in a table sorted by the first component
2. For each $h_1 \in \{0,1\}^{56}$ : compute $E_{h_1}(m_1)$ and search it in the table. For each match $[\cdot, h_2]$ : check $E_{h_2}(E_{h_1}(m_2)) = c_2$ and then $E_{h_2}(E_{h_1}(m_3)) = c_3$. If both hold, output $(h_1, h_2)$

**How many pairs $t$ are needed ?** Choose $t$ such that the expected number of *false keys* $FK \approx 0$. Heuristic : each $E_k$ is a random function, so a wrong key matches all $t$ pairs with probability $2^{-Lt}$ and
$$
FK = \frac{2^\ell - 1}{2^{Lt}}
$$
- $t = 1$ : $FK \approx 2^{48}$ (useless). $t = 2$ : $FK \approx 1/2^{16}$. $t = 3$ : $FK \approx 1/2^{80} \approx 0$

**Cost** : time $\approx 2^{56} + 2^{56} + \dots \approx 2^{57}$ DES operations (not counting sorting/searching). Space $2^{56}(64 + 56)$ bits $\approx$ 1,080,864 Tbytes. So the security level of Double-DES is only `57` bits, **not much more secure than DES** ($56$).

**Time-memory tradeoff** (the exercise) : instead of storing all rows, store only $2^{56 - s}$ rows and iterate more : time $2^{56+s}$, space $2^{56-s}$ rows, $1 \le s \le 55$. The idea is to *recompute* what we do not store.

**Triple-DES** : $c = E_{k_3}(E_{k_2}(E_{k_1}(m)))$, key length $168$ bits but meet-in-the-middle (guess $k_3$ in the table side, loop over $(k_1, k_2)$ on the other, or the reverse) takes $\approx 2^{112}$ operations. So the security level is `112` bits. (No proof that Triple-DES is more secure than DES, block length stays 64.)

## 2. Repeated square-and-multiply (Chapter 6)
Compute $a^m \bmod n$, $n$ is $k$ bits, $a, m \in [0, n-1]$.
- Naive #1 : compute $d = a^m$ then reduce. $\log_2 d = m \log_2 a = O(2^k k)$ bits. **Not polytime**
- Naive #2 : $m - 1$ multiplications mod $n$. $m$ can be $2^k$, **not polytime** either

Write $m = \sum_{i=0}^{k-1} m_i 2^i$, then $a^m = \prod_{m_i = 1} a^{2^i} \pmod n$.
```
B <- a if m_0 = 1 else 1
A <- a
for i = 1 .. k-1:
    A <- A^2 mod n              # A = a^(2^i)
    if m_i = 1: B <- B * A mod n
return B
```
**Analysis** : at most $k$ modular squarings and $k$ modular multiplications $\Rightarrow$ $O(k^3)$ bit operations, polytime.

**Example (slides)** : $99999^{1234} \bmod 211103$. $1234 = 10011010010_2$. Result `80424` (I checked it).

**Toy RSA** (slides) : $13^{631} \bmod 851 = 616$ and $616^{487} \bmod 851 = 13$. $631 = 2^9 + 2^6 + 2^5 + 2^4 + 2^2 + 2^1 + 2^0$.

## 3. RSA : key generation, encryption, decryption (Chapter 7)
**Key generation** (Alice) :
1. Pick two large, distinct primes $p, q$ of the **same bitlength**, randomly
2. $n = pq$, $\phi = (p-1)(q-1)$
3. Pick $e$, $1 < e < \phi$, $\gcd(e, \phi) = 1$
4. $d = e^{-1} \bmod \phi$ (extended Euclid), so $ed \equiv 1 \pmod \phi$
5. Public key $(n, e)$, private key $d$

**Encryption** : $c = m^e \bmod n$. **Decryption** : $m = c^d \bmod n$ (both with square-and-multiply).

**Toy example** (slides) : $p = 23$, $q = 37$, $n = 851$, $\phi = 792$, $e = 631$, $d = 487$ (since $631 \cdot 487 \equiv 1 \pmod{792}$). Encrypt $m = 13$ : $c = 616$. Decrypt : $616^{487} \bmod 851 = 13$.

**Why it works** : $ed = 1 + k\phi = 1 + k(p-1)(q-1)$. If $p \mid m$ then $m^{ed} \equiv 0 \equiv m \pmod p$. Otherwise Fermat gives $m^{p-1} \equiv 1 \pmod p$ so $m^{ed} = m \cdot (m^{p-1})^{k(q-1)} \equiv m \pmod p$. Same for $q$, then CRT gives $m^{ed} \equiv m \pmod n$.

**Things that go with it**
- Computing $d$ from $(n, e)$ is *equivalent to factoring $n$*. `RSAP` : given $(n, e)$ and $c = m^e \bmod n$, find $m$. We assume RSAP is intractable. The only known effective method is to factor $n$
- Choose $p, q$ **at random with the same bitlength** to resist special-purpose factoring (trial division, Pollard $p-1$, ECM... only work if $n$ has a small factor or $p - 1$ is smooth)
- General-purpose : QS $L_n[1/2, 1]$, NFS $L_n[1/3, 1.923]$ (subexponential). 1024-bit RSA is considered insecure, use 2048 or 3072. Shor factors in $O((\log n)^3)$ gates on a quantum computer
- **Dictionary attack** on basic RSA (small known message set $\mathcal{M}$) : encrypt every $m \in \mathcal{M}$ until $c$ is hit. Countermeasure : prepend a random 128-bit **salt**
- **Chosen-ciphertext attack** (malleability) : given the target $c$ and a decryption oracle for everything except $c$ :
    1. pick $x \in [2, n-1]$ with $\gcd(x, n) = 1$
    2. $\hat c = c \cdot x^e \bmod n$ (note $\hat c \neq c$)
    3. oracle returns $\hat m \equiv \hat c^d \equiv m x \pmod n$
    4. $m = \hat m x^{-1} \bmod n$

    Countermeasure : **formatting** (reject improperly formatted plaintexts, e.g., OAEP). So *RSA encryption should incorporate salting and formatting*
- **RSA-KEM** : Bob picks $r \in_R [0, n-1]$, sends $c = r^e \bmod n$, session key $k = \text{KDF}(r)$. Alice computes $r = c^d \bmod n$ and $k = \text{KDF}(r)$
- **RSA signature** : $s = H(m)^d \bmod n$; verify $s^e \bmod n = H(m)$. If RSAP were easy, anyone could pick $m$ and solve $s^e \equiv H(m)$
- **Bleichenbacher's attack** on PKCS #1 v1.5 (idea only) : $e = 3$, a verifier that does not check the bytes to the right of $h$ $\Rightarrow$ forge a signature by taking a cube root *over the integers*

## 4. Shanks's algorithm for ECDLP (Chapter 8)
`ECDLP` : given $E, p, n, P \ne \infty$ and $Q \in_R E(\mathbb{Z}_p)$, find $\ell \in [0, n-1]$ with $Q = \ell P$.

**Main idea** : let $m = \lceil \sqrt n \rceil$. Write $\ell = qm + r$ with $0 \le r < m$ and $0 \le q < m$. Then $\ell P - qmP = rP$, i.e.,
$$
Q - qM = rP, \qquad M = mP
$$
1. For each $r \in [0, m-1]$ compute $rP$ and store $(rP, r)$ in a sorted table
2. Compute $M = mP$
3. For each $q \in [0, m-1]$ compute $R = Q - qM$ and look it up in the table. If $R = rP$, output $\ell = qm + r$ and stop

**Cost** : $O(m) = O(\sqrt p)$ point additions and $O(\sqrt p)$ points of space (time-memory both $\sqrt p$).

> Careful : in my Chapter 8 notes I wrote $\ell = qm - r$, that is a typo. The slides use $\ell = qm + r$.

**Small worked example** (I computed it with code, then checked the group law by hand) : $E/\mathbb{Z}_{11} : Y^2 = X^3 + X + 6$ has $n = 13$ points (prime). Take $P = (2, 7)$, whose multiples are :

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $kP$ | (2,7) | (5,2) | (8,3) | (10,2) | (3,6) | (7,9) | (7,2) | (3,5) | (10,9) | (8,8) | (5,9) | (2,4) | $\infty$ |

Given $Q = (7, 9)$, find $\ell$. Here $m = \lceil \sqrt{13} \rceil = 4$.
- Table ($r = 0..3$) : $\infty \to 0$, $(2,7) \to 1$, $(5,2) \to 2$, $(8,3) \to 3$
- $M = 4P = (10, 2)$, so $-M = (10, -2) = (10, 9)$
- $q = 0$ : $R = Q = (7, 9)$ is not in the table
- $q = 1$ : $R = Q - M = (7,9) + (10,9)$. Slope $\lambda = (9 - 9)/(10 - 7) = 0$, so $x_3 = 0 - 7 - 10 = -17 \equiv 5$, $y_3 = -9 + 0 \cdot (7 - 5) = -9 \equiv 2$. $R = (5, 2)$ is in the table with $r = 2$
- Output $\ell = qm + r = 1 \cdot 4 + 2 = 6$, indeed $6P = (7, 9)$

**Other ECDLP facts** : brute force $O(n) \approx O(p)$ (fully exponential, since the instance has size $O(\log p)$). Pollard's algorithm $\approx \sqrt p$ additions with negligible space, perfectly parallelizable with VW. Special cases : polytime if $n = p$, subexponential if $n \mid p^c - 1$ for small $c$. Shor : $O((\log p)^2)$ on a quantum computer.

**Why ECC** : RSA is attacked in subexponential time, ECC in *fully exponential* time, so ECC uses smaller parameters for the same security level. P-256 $\Rightarrow$ $\sqrt p \approx 2^{128}$, i.e., the 128-bit security level.

## 5. ECDH and the malicious intruder-in-the-middle attack (Chapter 8)
**Domain parameters** : curve $E / \mathbb{Z}_p$ with $n = \#E(\mathbb{Z}_p)$ prime (e.g., P-256), base point $P \ne \infty$, a KDF.

**Unauthenticated ECDH**
1. Alice : $x \in_R [1, n-1]$, sends $X = xP$
2. Bob : $y \in_R [1, n-1]$, sends $Y = yP$
3. Alice computes $k = \text{KDF}(xY)$, Bob computes $k = \text{KDF}(yX)$. Same because $xY = x(yP) = (xy)P = y(xP) = yX$

Eve sees $X, Y$ and the domain parameters. She wants $xyP$ : the fastest known way is to solve the ECDLP (get $x$ or $y$).

**The MITM attack** (because $X$ and $Y$ are not authenticated)
1. Eve picks $x', y' \in_R [1, n-1]$
2. She intercepts $X$ and sends $X' = x'P$ to Bob; she intercepts $Y$ and sends $Y' = y'P$ to Alice
3. Alice computes $k_1 = \text{KDF}(xY')$, Bob computes $k_2 = \text{KDF}(yX')$ (**$k_1 \neq k_2$**)
4. Eve computes both : $k_1 = \text{KDF}(y'X)$ and $k_2 = \text{KDF}(x'Y)$
5. Alice sends $c = E_{k_1}(m)$. Eve decrypts $m = E_{k_1}^{-1}(c)$, reads/modifies it, re-encrypts $c' = E_{k_2}(m)$ for Bob. Alice and Bob think they talk directly, Eve has total control

**Countermeasure (authenticated ECDH)** : Alice sends $X$, her signature on $X$ (ECDSA) and a certificate of her public key; Bob verifies the certificate then the signature. Same for $Y$. The MITM is thwarted. In TLS : only the server signs (with its certified key) unless the client has a certificate.

**Forward secrecy** : *RSA key transport* (client picks $k$, encrypts under the server's long-term RSA key) has **no forward secrecy**, since if the server key leaks later, an eavesdropper that recorded $c$ gets $k$. With ECDH : $x$ and $y$ are one-time and **deleted** after use, and $k$ is deleted at the end of the session, so a later key leak reveals nothing. (Google started ECDH for this in 2011.)

## 6. ECDSA (given if asked, but the correctness proof is easy)
$a$ = private key, $A = aP$. Sign $M$ : $m = H(M)$, $k \in_R [1, n-1]$, $R = kP$, $r = x(R) \bmod n$, $s = k^{-1}(m + ar) \bmod n$. Signature $(r, s)$.

Verify : $u_1 = m s^{-1}$, $u_2 = r s^{-1} \pmod n$, $V = u_1 P + u_2 A$, accept iff $x(V) \bmod n = r$. Correct because
$$
u_1 P + u_2 A = s^{-1}(m + ar) P = kP = R
$$
- $k$ must be fresh and random for every signature and securely deleted. **If the same $k$ is used twice** (same $r$) on $m_1 \neq m_2$ : $s_1 - s_2 = k^{-1}(m_1 - m_2)$, so $k = (m_1 - m_2)(s_1 - s_2)^{-1}$ and then $a = r^{-1}(s_1 k - m_1) \pmod n$. The private key is leaked
- Deterministic ECDSA : $k = H(b, M)$ with a second long-term secret $b$

# Quick facts per chapter
For chapter 1-6 (stream/block ciphers, modes, hash, MAC, AE) see the [midterm review](/posts/cs432-midterm-review/) and my chapter notes. Things that I want to have fresh :

## Chapter 2-5 (short)
- Ciphers : $\text{ChaCha20}$ = 256-bit key, 96-bit nonce, 32-bit counter, 20 rounds of the quarter-round (add, xor, rotate). Never reuse a (key, nonce) pair for a stream cipher / one-time pad
- Block cipher design : `diffusion` (each ciphertext bit depends on all plaintext bits), `confusion` (key-ciphertext relation is complicated)
- DES problems : small key (exhaustive search, parallelizable), small block (birthday : a collision among ciphertext blocks after $\approx 2^{32}$ blocks leaks information)
- ECB leaks equal blocks; CBC with random IV hides it; CBC is *not* AE
- GCM with random 96-bit IVs : the birthday bound says to encrypt at most $B = 2^{32}$ chunks under the same key (NIST needs collision probability $\le 2^{-32}$)
- A secure MAC does **not** give confidentiality or non-repudiation (the key is shared, both parties can produce tags)

## Chapter 6 (public-key concepts)
- Symmetric-key techniques cannot give non-repudiation; public-key signatures can
- Public-key encryption and signature : the *secret* key is $S_A$, and the public key $P_A$ must be **authentic** (not secret)

## Chapter 9 (Bluetooth, only the ideas)
- Services : confidentiality, data integrity, entity authentication, authorization, pairing. Pairing produces a long-term **link key** (used to derive a fresh encryption key $K_E$ for each session)
- **Secure Connections / Numeric Comparison** has 5 phases : (1) ECDH on P-256 $\to$ unauthenticated shared secret; (2) authentication stage 1 : Bob commits to his nonce ($C_B$), nonces are revealed, both display a 6-digit value $V_A, V_B$ and the user checks they match (an active MITM makes them differ with probability $0.999999$); (3) authentication stage 2 : confirm the exchange and the Bluetooth addresses with HMAC; (4) link key computation; (5) authentication and encryption key derivation, encryption with AES-CCM
- The **commitment** ensures each party fixes its nonce *before* seeing the other's
- **KNOB attack** : the key length negotiation is neither authenticated nor encrypted $\Rightarrow$ an active attacker forces an 8-bit key $K_E$, then brute-forces it. Countermeasure : set the key length to 128 bits

## Chapter 10 (PKI and TLS 1.3)
- A `certificate` binds an identity to a public key, with the CA's signature on the data part. To get $A$'s key, $B$ needs an **authentic copy of the CA's public key**, then verifies $\text{Sign}_{CA}$ on $D_A$
- The CA does **not** need to be trusted with users' private keys, but must be trusted **not to create fraudulent certificates**
- Revocation (private key compromise, owner leaves) : short-lived certificates, online status checking, CRLs (problems : time granularity, size)
- TLS 1.3 removed RC4, 3DES, CBC mode, MAC-then-encrypt, MD5/SHA-1, **RSA key transport**; mandates AES-GCM (optionally ChaCha20-Poly1305); all key exchanges use (EC)DH $\Rightarrow$ **forward secrecy**
- Handshake : client sends supported algorithms + nonce + one-time ECDH key $X$ $\to$ server sends $Y$, certificate chain, signature on the transcript, finished MAC $\to$ client verifies chain/signature/MAC and sends its finished MAC $\to$ server verifies. Record layer : AES-GCM or ChaCha20-Poly1305 with separate keys for each direction
- Root CA keys are preinstalled in browsers; if clients have no certificates, authentication is **one-way** (server to client). "Can all CAs be trusted ?" No : hundreds of roots and thousands of intermediates, any of them can issue a fraudulent certificate

## Chapter 11 (post-quantum)
- Quantum : a qubit register is a superposition of $2^n$ states; **measurement** collapses it to one classical outcome; algorithm design uses **interference**. It would be misleading to say a quantum computer is "massively parallel"
- **Shor** (1994) : polynomial-time on RSA (factoring), DL and ECC (ECDLP) $\Rightarrow$ all totally broken
- **Grover** (1996) : finds $x$ with $F(x) = 1$ in $\sqrt{2^n}$ evaluations. Exhaustive search of an $\ell$-bit key in $2^{\ell/2}$ $\Rightarrow$ use **AES-256** for a 128-bit quantum security level
- Hash functions : quantum preimage / 2nd preimage $2^{n/2}$ (Grover), collisions $2^{n/2}$ (VW) $\Rightarrow$ SHA-256/384/512 are **not** threatened
- Physical vs logical qubits (decoherence, error correction). Reasons to migrate now : **Harvest-Now Decrypt-Later**, migration takes a long time, regulations, market
- NIST : FIPS 203 ML-KEM (Kyber), FIPS 204 ML-DSA (Dilithium), FIPS 205 SLH-DSA (SPHINCS+), SP 800-208 stateful hash-based signatures (LMS, XMSS)
- **Lamport-Diffie one-time signature** : private key $= 512$ random 256-bit strings $x_{i,j}$ ($i \in \{0,1\}$, $j \in [1, 256]$), public key $y_{i,j} = G(x_{i,j})$. To sign $M$ compute $H(M) = (h_1, \dots, h_{256})$ and reveal $s_j = x_{h_j, j}$. Verify $G(s_j) = y_{h_j, j}$. Each signature reveals half of the private key $\Rightarrow$ **one-time only**. If $H$ is collision resistant and $G$ is preimage resistant, it is a secure OTS. Merkle trees (authentication path) turn many OTS keys into one public key

# Lattices (whiteboard lectures)
Chapter 11.3 says "see whiteboard notes", so the lattice lectures are *in-class material* ($\Rightarrow$ I treat them as part of "all material covered in lectures"). My full notes : [Lattices in-class notes](/posts/cs432-lattices-inclass-notes-1/) (days 1-6). Not sure how deep the exam goes, so I only keep the core ideas :

- **Lattice** : the set of all *integer* linear combinations of linearly independent $b_1, \dots, b_m \in \mathbb{R}^n$; $L = \{Bx : x \in \mathbb{Z}^m\}$. Equivalently a discrete additive subgroup of $\mathbb{R}^n$. Dimension $n$, rank $m$, full-rank if $m = n$
- **SVP** : find a nonzero vector of length $\lambda_1(L)$. **SIVP** : find $n$ linearly independent vectors of length $\le \lambda_n(L)$ (need *not* be a basis). **CVP** : given a target $t$, find a lattice vector closest to $t$. Approximate versions : within a factor $\gamma$. Best classical algorithms are fully exponential in the dimension
- **Babai's rounding** : write $t = \sum t_i b_i$ and round every $t_i$ : $x = \sum \lfloor t_i \rceil b_i$. Quality depends on the basis (use LLL first)
- **LWE**$(m, n, q, B)$ : $A \in_R \mathbb{Z}_q^{m \times n}$, $s \in_R \mathbb{Z}_q^n$, $e \in_R [-B, B]^m$, $b = As + e \bmod q$. *Given $(A, b)$, find $s$.* Without the noise it is just Gaussian elimination. The noise is where the hardness comes from. Decisional version : distinguish $b$ from random
- **Lindner-Peikert** encryption relies on ss-DLWE; decryption works by $\text{Round}_q(v - s^T u)$ if the noise is small enough (needs $B \le \sqrt{q / (4(2n+1))}$ and $q > 6(2n+1)$)
- **Module-LWE / Kyber (ML-KEM)** works over $R_q = \mathbb{Z}_q[x]/(x^n + 1)$
- **LLL** : *size-reduced* ($|\mu_{ij}| \le 1/2$) + the **Lovász condition** $\|b_k^*\|^2 \le (3/4 - \mu_{k,k-1}^2)\|b_{k-1}^*\|^2$. Guarantee : $\|b_1\| \le 2^{(n-1)/2}\lambda_1(L)$ and $\|b_1\| \le 2^{(n-1)/4}\text{vol}(L)^{1/n}$

# Final checklist
- [ ] Re-read the Discord "miscellaneous-notes" (any new definition after 07-11 ?)
- [ ] For *every* security definition : write down *Given* / *Find*
- [ ] Run by hand : square-and-multiply, RSA toy example, Shanks on a tiny curve, ECDH with a tiny curve, the ECDH MITM
- [ ] Redo labs 1-6 + extra exercises (meet-in-the-middle time-memory tradeoff, Triple-DES $2^{112}$)
- [ ] Past exams (the `exam` folder) : practice writing *justified* answers, state assumptions
- [ ] No calculator $\Rightarrow$ numbers are small; remember $2^{10} \approx 10^3$, $\sqrt{2^{256}} = 2^{128}$
