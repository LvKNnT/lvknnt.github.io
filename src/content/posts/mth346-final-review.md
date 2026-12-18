---
title: "[MTH346] Number Theory - Final Review"
date: 2026-12-18
description: "Final exam review notes, one section per course chapter (1-7) with the matching book chapter, plus the full 2025 exam solved"
---

# First Notes
The reference is the **2025 final exam** (`MTH346_FinalExam2025.docx`, lecturer : Tran Nam Dung), the course slides / outlines, and the textbook `ntb-v2.pdf` (Shoup, *A Computational Introduction to Number Theory and Algebra*). This is the summary of what I need to review : one section per **course chapter** (7 sections), and each section starts with the **matching book chapter**, because the numbering is *not* the same. Things marked **(my note)** are *not* from the lecturer : they are my own reading or my own practice problems, so double check them.

## Exam info (from the 2025 exam paper)
- **Time** : `90` minutes, `4` questions, total `10` points
- **Aids** : hard copies and **calculators allowed**, but no phones, laptops or other electronic devices
- **Points** : `[1.0 + 1.5, 1.5 + 1.5, 2.0, 1.5 + 1.0]` for Q1, Q2, Q3, Q4 (each of Q1, Q2, Q4 has two parts)
- **Style** : *prove* a statement, or *compute* something with a named method. No multiple choice
- **Syllabus** : *all* course chapters $1, 2, \dots, 7$

## Course chapters vs book chapters (the numbering trap)
The course chapters are **not** the book chapters. The slides and the outlines (`Chapter456Outlines`, `Chapter7_Outlines`) keep quoting **book** theorem numbers (for example the "Chapter 7" outline says *Theorems 12.1, 12.2, 12.3, 12.4*), so I must always read "Theorem x.y" as *book chapter x*.

| Course chapter | Topic | Book chapter | Where the course material is |
| --- | --- | --- | --- |
| 1 | Basic properties of the integers | **Ch 1** | `MTH346_ChapterI.pptx` |
| 2 | Congruences | **Ch 2** | `MTH346_ChapterTwo.pptx` |
| 3 | Computing with large integers | **Ch 3** | `MTH346_Lecture3.pptx` |
| 4 | Euclid's algorithm | **Ch 4** | `Chapter456Outlines.docx` |
| 5 | The distribution of primes | **Ch 5** | `Chapter456Outlines.docx` |
| 6 | Finding generators and discrete logarithms in $\mathbb{Z}_p^*$ | **Ch 11** | `Chapter456Outlines.docx` |
| 7 | Quadratic reciprocity and computing modular square roots | **Ch 12** | `Chapter7_Outlines.docx` |

> My own list of book chapters was `2-3-4-5-11-12`. The *Chapter I* slides are "Basic properties of the integers" which is book Ch 1, so I count it as course chapter 1 (the exam also needs it : unique factorization, divisors, gcd). Book chapters 6 - 10 (abelian groups, rings, probability, probabilistic algorithms, primality testing) are **not** in the course : course "Chapter 6" is *not* "Abelian groups" and course "Chapter 7" is *not* "Rings".

## Where the 2025 exam questions come from
| Question | Points | Course chapter(s) | Book source |
| --- | --- | --- | --- |
| Q1(a) $\mu$ is multiplicative | 1.0 | 2 (summations over divisors) | §2.9, definition of multiplicative function |
| Q1(b) $\sum_{d \mid n} \mu(d) = 0$ for $n > 1$ | 1.5 | 2 | Theorem 2.38 with $f = 1$ |
| Q2(a) $x^2 \equiv 2 \pmod{529}$ | 1.5 | 7 (square roots mod prime power) + 2 | §12.5.2 **Hensel lifting**, Theorem 2.30 |
| Q2(b) $x^2 \equiv 2 \pmod{3703}$ | 1.5 | 7 (composite modulus) + 2 / 4 (CRT) | §12.5.3, Theorem 2.6 / 4.6 |
| Q3 $\sum_{p \le x} \frac{1}{\log p}$ estimate | 2.0 | 5 (+ 3 for $O$-notation) | **Exercise 5.8** (word for word), Theorem 5.12 (Abel), Theorem 5.1 (Chebyshev) |
| Q4(a) how RSA works, related problems | 1.5 | 4 | §4.7 |
| Q4(b) find $d$ for $n = 9991$, $e = 53$ | 1.0 | 4 (+ 2 for $\varphi$) | Theorem 4.5 (extended Euclid), Theorem 2.10 / 2.9 |

Observations **(my note)** :
- Chapters **2, 4, 5, 7** appear in 2025. Chapter **1** is used silently (every proof uses divisors, factorization). Chapter **3** appears only through the $O(\cdot)$ notation in Q3.
- **Chapter 6 (book 11)** did not appear in 2025, but its outline is explicit (generator algorithm, baby step / giant step, Algorithm RDL, Diffie-Hellman). Do not skip it.
- Q3 is a **book exercise copied verbatim**, and Q4(a) is a question printed in the outline ("How it works? Which algorithmic problems are related?"). So : *redo the exercises of the book chapters*, and *answer every question printed in the outlines*.
- Q2 and Q4(b) are pure computation with a calculator. Show the method (Hensel step, CRT step, extended Euclid table), not only the final number.

---

# 1. Basic properties of the integers (course Ch 1 = **book Ch 1**)

## 1.a Divisibility and primes (§1.1)
- $a \mid b$ iff $az = b$ for some $z \in \mathbb{Z}$. **Theorem 1.1** : $a \mid a$, $1 \mid a$, $a \mid 0$; $0 \mid a \iff a = 0$; $a \mid b \iff -a \mid b \iff a \mid -b$; $a \mid b, a \mid c \Rightarrow a \mid (b + c)$; transitivity ($a \mid b$, $b \mid c \Rightarrow a \mid c$)
- **Theorem 1.2** : $a \mid b$ and $b \mid a$ iff $a = \pm b$. In particular $a \mid 1 \iff a = \pm 1$
- $n > 1$ is **prime** if its only positive divisors are $1, n$; **composite** otherwise. $1$ is neither
- **Theorem 1.4 (division with remainder)** : for $b > 0$ there are *unique* $q, r$ with $a = bq + r$, $0 \le r < b$. Theorem 1.5 : same with $r \in [x, x + b)$ for any real $x$ (this is what makes "least positive residue" and "centered residue" well defined)

## 1.b Ideals and gcd (§1.2) - the engine of every proof
- An **ideal** of $\mathbb{Z}$ : non-empty, closed under $+$ and under multiplication by any integer. $a\mathbb{Z} = \{az\}$ is the **principal ideal** generated by $a$
- **Theorem 1.6** : every ideal is $d\mathbb{Z}$ for a *unique* $d \ge 0$ (take the smallest positive element, use division with remainder)
- **Theorem 1.7** : $\gcd(a, b)$ exists, is unique, and $a\mathbb{Z} + b\mathbb{Z} = d\mathbb{Z}$ with $d = \gcd(a, b)$
- **Theorem 1.8 (Bezout)** : $as + bt = r$ is solvable iff $\gcd(a, b) \mid r$. In particular $\gcd(a, b) = 1 \iff as + bt = 1$ for some $s, t$
- **Theorem 1.9** : $c \mid ab$ and $\gcd(a, c) = 1 \Rightarrow c \mid b$. *Proof* : $as + ct = 1$, multiply by $b$ : $b = abs + cbt$, both terms divisible by $c$
- **Theorem 1.10 (Euclid's lemma)** : $p$ prime, $p \mid ab \Rightarrow p \mid a$ or $p \mid b$ (from 1.9: if $p \nmid a$ then $\gcd(a, p) = 1$)

## 1.c Fundamental Theorem of Arithmetic and consequences (§1.1, 1.3)
- **Theorem 1.3 (FTA)** : every non-zero $n$ is $\pm p_1^{e_1} \cdots p_r^{e_r}$ with distinct primes, **unique** up to order. *Existence* by induction (a composite splits), *uniqueness* from Euclid's lemma (cancel $p_1$ from both sides, induct)
- **Theorem 1.11** : infinitely many primes. *Proof* : if $p_1, \dots, p_k$ were all of them, a prime factor of $p_1 \cdots p_k + 1$ is none of them
- The exponent function $\nu_p(n)$ = the $e$ with $n = p^e m$, $p \nmid m$. Then :
    - $\nu_p(ab) = \nu_p(a) + \nu_p(b)$
    - $a \mid b \iff \nu_p(a) \le \nu_p(b)$ for *all* primes $p$
    - $\nu_p(\gcd(a, b)) = \min(\nu_p(a), \nu_p(b))$, $\nu_p(\operatorname{lcm}(a, b)) = \max(\nu_p(a), \nu_p(b))$, hence $\gcd(a, b) \cdot \operatorname{lcm}(a, b) = |ab|$
- **lcm** : the non-negative common multiple dividing all common multiples
- Many integers : $\gcd(a_1, \dots, a_k)$, $\operatorname{lcm}$ likewise. **Relatively prime** ($\gcd$ of the whole family is 1) is *weaker* than **pairwise relatively prime** (every pair). Example : $6, 10, 15$ are relatively prime but no two of them are coprime. The Chinese remainder theorem needs **pairwise**

> Where it is used in the exam : Q1 (factorization of $n$, squarefree divisors), Q4(b) (factor $n = pq$). The whole point : $\gcd(a, b) = 1$ turns "divides a product" into "divides one factor".

---

# 2. Congruences (course Ch 2 = **book Ch 2**) - Q1, Q2

## 2.a Basics (§2.1, 2.2)
- Congruence is an **equivalence relation** (reflexive, symmetric, transitive). Equivalence classes **partition** the set
- $a \equiv b \pmod n \iff n \mid (a - b)$. Compatible with $+$, $-$, $\times$, so $f(a) \equiv f(b)$ for integer polynomials $f$
- Typical slide examples : digit sum $\equiv$ number $\pmod 9$; $7y^3 + 2 = z^3$ has no integer solution (cubes mod 7 are $0, \pm 1$, so $z^3 \equiv 2 \pmod 7$ is impossible); there are exactly 14 yearly calendars

## 2.b Linear congruences (§2.3)
- **Theorem 2.5** : let $d = \gcd(a, n)$. (i) $az \equiv b \pmod n$ is solvable iff $d \mid b$; (ii) $az \equiv 0 \pmod n \iff z \equiv 0 \pmod{n/d}$
- When solvable, the solutions form **one class modulo $n/d$** (so $d$ classes modulo $n$). Algorithm : divide $a, b, n$ by $d$, then $z \equiv (a')^{-1} b' \pmod{n'}$
- **Cancellation** : $\gcd(a, n) = 1$ and $az \equiv az'$ $\Rightarrow$ $z \equiv z'$. In general cancel $a$ and replace $n$ by $n / \gcd(a, n)$
- $a$ has an inverse mod $n$ iff $\gcd(a, n) = 1$, and the inverse is unique mod $n$

## 2.c Chinese remainder theorem (§2.4)
- **Theorem 2.6** : $n_1, \dots, n_k$ **pairwise coprime**. Then $z \equiv a_i \pmod{n_i}$ for all $i$ has a solution, unique modulo $n = \prod n_i$
- Concretely : $\mathbb{Z}_n \to \mathbb{Z}_{n_1} \times \cdots \times \mathbb{Z}_{n_k}$, $a \mapsto (a \bmod n_i)$ is a **bijection** (even a ring isomorphism, Theorem 2.8)
- **Construction** : $n_i' = n / n_i$, $t_i = (n_i')^{-1} \bmod n_i$, $e_i = n_i' t_i$ (so $e_i \equiv 1 \pmod{n_i}$ and $\equiv 0$ mod the others), then $a = \sum a_i e_i \bmod n$
- Slide example $n = (3, 5, 7)$ : $e_1 = 70, e_2 = 21, e_3 = 15$. For $a \equiv (1, 1, 5)$ : $a = 70 + 21 + 75 = 166 \equiv 61 \pmod{105}$. Check : $61 \bmod 3 = 1$, $\bmod 5 = 1$, $\bmod 7 = 5$ ✓
- Idea to remember : **to solve a congruence modulo $n$, split $n$ into coprime parts, solve each, glue with CRT**. This is the whole of Q2(b)

## 2.d Residue classes, $\varphi$, Euler and Fermat (§2.5 - 2.7)
- $\mathbb{Z}_n$ = residue classes, a ring ($[a] + [b] = [a + b]$, $[a][b] = [ab]$). $\mathbb{Z}_n^*$ = classes with $\gcd(a, n) = 1$ = invertible elements, a group under $\times$
- $\varphi(n) = |\mathbb{Z}_n^*|$. **Theorem 2.9** : multiplicative ($\gcd(m, n) = 1 \Rightarrow \varphi(mn) = \varphi(m)\varphi(n)$). **Theorem 2.10** : $\varphi(p^e) = p^{e-1}(p - 1)$. **Theorem 2.11** : $\varphi(n) = n \prod_{p \mid n} (1 - 1/p)$
- **Multiplicative order** of $\alpha \in \mathbb{Z}_n^*$ = least $k \ge 1$ with $\alpha^k = 1$; the powers $\alpha^0, \dots, \alpha^{k-1}$ are distinct and then repeat
- **Euler (Theorem 2.13)** : $\gcd(a, n) = 1 \Rightarrow a^{\varphi(n)} \equiv 1 \pmod n$. **Fermat** : $p$ prime, $p \nmid a \Rightarrow a^{p-1} \equiv 1 \pmod p$ (so $a^{p-2}$ is the inverse of $a$ mod $p$)

## 2.e Quadratic residues (§2.8)
- $\alpha \in \mathbb{Z}_n^*$ is a **quadratic residue** (QR) if $\alpha = \beta^2$ for some $\beta \in \mathbb{Z}_n^*$
- $p$ odd prime : **Theorem 2.20** exactly $(p-1)/2$ residues, and each has exactly **2** square roots ($\pm\beta$). **Euler's criterion (2.21)** : $\alpha \in (\mathbb{Z}_p^*)^2 \iff \alpha^{(p-1)/2} = 1$ (else it is $-1$). **Wilson (2.22)** : $(p-1)! \equiv -1$
- Prime powers : **Theorem 2.30** : $a$ is a QR mod $p^e$ $\iff$ $a$ is a QR mod $p$ (for $p \nmid a$). A unit mod $p^e$ has exactly **2** square roots
- Composite $n = p_1^{e_1} \cdots p_r^{e_r}$ (odd primes) : a QR *unit* has exactly **$2^r$** square roots (CRT : a sign choice $\pm$ in each component). Slide question "how many square roots?" $\rightarrow$ $2^r$
- **$-1$ is a QR mod $p$ iff $p \equiv 1 \pmod 4$** (Theorem 2.31). If $p \equiv 1 \pmod 4$ and $\gamma$ is a non-residue then $\gamma^{(p-1)/4}$ is a square root of $-1$ (2.32). This gives **Thue's lemma** (2.33) and **Fermat's two squares theorem** $p = a^2 + b^2$ (2.34); also infinitely many primes $\equiv 1$ and $\equiv 3 \pmod 4$ (2.35, 2.36)

## 2.f Summations over divisors (§2.9) - this is Q1
- An **arithmetic function** is $f : \mathbb{Z}_{>0} \to \mathbb{C}$. **Multiplicative** : $f(1) = 1$ and $f(nm) = f(n)f(m)$ whenever $\gcd(n, m) = 1$. **Theorem 2.37** : then $f(n) = f(p_1^{e_1}) \cdots f(p_r^{e_r})$, so a multiplicative function is determined by its values on prime powers
- **Dirichlet product** $(f \star g)(n) = \sum_{d \mid n} f(d) g(n/d)$ : commutative, associative
- Three special functions : $I(n) = [n = 1]$ (identity for $\star$), $\mathbf{1}(n) = 1$, and the **Möbius function** $\mu$ : $\mu(n) = 0$ if some $p^2 \mid n$, else $(-1)^r$ where $r$ = number of distinct prime factors. $\mu(1) = 1, \mu(2) = -1, \mu(3) = -1, \mu(4) = 0, \mu(5) = -1, \mu(6) = 1$
- $I$, $\mathbf{1}$, $\mu$, $\varphi$ are all multiplicative
- **Theorem 2.38** : $f$ multiplicative $\Rightarrow \sum_{d \mid n} \mu(d) f(d) = \prod_{i=1}^r (1 - f(p_i))$. With $f = \mathbf{1}$ : $\sum_{d \mid n} \mu(d) = [n = 1]$, i.e. $\mathbf{1} \star \mu = I$ (this is Q1(b))
- **Möbius inversion (2.39)** : $F = \mathbf{1} \star f \iff f = \mu \star F$, that is $F(n) = \sum_{d \mid n} f(d)$ for all $n$ iff $f(n) = \sum_{d \mid n} \mu(d) F(n/d)$ for all $n$
- **Theorem 2.40** : $\sum_{d \mid n} \varphi(d) = n$. *Proof by inversion* : $\mu \star N = \varphi$ because $\sum_{d \mid n} \mu(d) \frac{n}{d} = n \prod (1 - 1/p) = \varphi(n)$ (Thm 2.38 with $f(d) = 1/d$)

> Proof pattern for "$\sum_{d \mid n} (\dots)$ is multiplicative" : if $\gcd(a, b) = 1$ then divisors of $ab$ correspond **bijectively** to pairs $(d_1, d_2)$ with $d_1 \mid a$, $d_2 \mid b$, via $d = d_1 d_2$, and $\gcd(d_1, d_2) = 1$. Then split the sum using multiplicativity of the summand.

**Practice (my note)**
1. Solve $15z \equiv 25 \pmod{35}$. $d = 5 \mid 25$ so divide : $3z \equiv 5 \pmod 7$, $z \equiv 5 \cdot 3^{-1} = 5 \cdot 5 = 25 \equiv 4 \pmod 7$. So $z \in \{4, 11, 18, 25, 32\} \pmod{35}$ (5 = $d$ classes)
2. $\varphi(3703) = \varphi(7)\varphi(23^2) = 6 \cdot (23 \cdot 22) = 6 \cdot 506 = 3036$
3. Check $\sum_{d \mid 12} \mu(d) \frac{12}{d} = 12 - 6 - 4 + 2 = 4 = \varphi(12)$ (only squarefree $d \in \{1, 2, 3, 6\}$ count)
4. How many square roots of $1$ modulo $3703 = 7 \cdot 23^2$ ? $r = 2$ distinct odd primes $\Rightarrow 2^2 = 4$
5. Is $2$ a QR mod $15$ ? $(2 \mid 3) = -1$ and $(2 \mid 5) = -1$, so the Jacobi symbol $(2 \mid 15) = +1$ **but** $2$ is not a QR mod 15. See Chapter 7

---

# 3. Computing with large integers (course Ch 3 = **book Ch 3**)

> Course slides : asymptotic notation, growth functions, computing in $\mathbb{Z}_n$ (repeated squaring), applications, faster integer arithmetic. This is the "cost model" behind chapters 4, 6, 7, and the $O(\cdot)$ language of Q3.

## 3.a Asymptotic notation (§3.1)
- $f = O(g)$ : $|f(x)| \le c\,g(x)$ for large $x$. $f = \Omega(g)$ : $g = O(f)$. $f = \Theta(g)$ : both. $f = o(g)$ : $f/g \to 0$. $f \sim g$ : $f/g \to 1$
- **$O(1)$** is a bounded function, **$o(1)$** a function tending to $0$. One may write $O(g)$ *inside* an expression : $x^3 - 2x^2 + x - 3 = x^3 + O(x^2)$. "$=$" is read as a one-way relation
- Chebyshev's theorem in this language : $\pi(x) = \Theta(x / \log x)$
- $\operatorname{len}(n)$ = number of bits of $n$ ($\approx \log_2 n$). Costs are measured in $\operatorname{len}$ of the inputs, *not* in their values

## 3.b Basic integer arithmetic (§3.2, 3.3)
| Operation | Cost (bit operations, schoolbook) |
| --- | --- |
| $a \pm b$ | $O(\operatorname{len}(a) + \operatorname{len}(b))$ |
| $a \cdot b$ | $O(\operatorname{len}(a)\operatorname{len}(b))$ |
| $a \bmod b$, $\lfloor a / b \rfloor$ | $O(\operatorname{len}(b) \cdot \operatorname{len}(q))$ where $q$ is the quotient |
| $\alpha + \beta$, $\alpha - \beta$ in $\mathbb{Z}_n$ | $O(\operatorname{len}(n))$ |
| $\alpha \cdot \beta$ in $\mathbb{Z}_n$ | $O(\operatorname{len}(n)^2)$ (one product, one division) |

- Theorems 3.1, 3.2 : the quotient digits can be estimated from the leading digits (basis of fast long division). Faster multiplication (Karatsuba, FFT, §3.5) is a starred section : know it exists and why it helps, not the details

## 3.c Repeated squaring (§3.4)
**Compute $\alpha^e$ in $\mathbb{Z}_n$ with $O(\operatorname{len}(e))$ multiplications**, total time $O(\operatorname{len}(e)\operatorname{len}(n)^2)$ (naive : $e$ multiplications, exponential in $\operatorname{len}(e)$). Write $e = (b_{\ell-1} \cdots b_0)_2$ :
```
beta <- 1
for i from l-1 down to 0:
    beta <- beta * beta          # square
    if b_i = 1: beta <- beta * alpha   # multiply
output beta
```
It uses $\ell$ squarings and at most $\ell$ extra multiplications.

**Worked example (my note)** : $2^{37} \bmod 101$, $37 = (100101)_2$.
| bit | operation | value |
| --- | --- | --- |
| 1 | square, multiply | $1 \cdot 1 \cdot 2 = 2$ |
| 0 | square | $4$ |
| 0 | square | $16$ |
| 1 | square, multiply | $256 \cdot 2 = 512 \equiv 7$ |
| 0 | square | $49$ |
| 1 | square, multiply | $2401 \cdot 2 = 4802 \equiv 55$ |

So $2^{37} \equiv 55 \pmod{101}$ (6 squarings instead of 36 multiplications).

## 3.d Applications (slides 5, 6)
- **Inverse mod a prime** : $\alpha^{-1} = \alpha^{p-2}$ (Fermat/Euler), cost $O(\operatorname{len}(p)^3)$. Euclid does it faster, $O(\operatorname{len}(n)^2)$, see chapter 4
- **RSA encryption/decryption** are exactly modular exponentiations (chapter 4)
- **Square root mod $p \equiv 3 \pmod 4$** : $\alpha^{(p+1)/4}$ (chapter 7)
- **Euler's criterion / Legendre symbol** by exponentiation $a^{(p-1)/2}$ (chapter 7) : cost $O(\operatorname{len}(p)^3)$, worse than the $O(\operatorname{len}(p)^2)$ of the Jacobi algorithm

---

# 4. Euclid's algorithm (course Ch 4 = **book Ch 4**) - Q4

The outline has 7 items. Items 1 - 3 and 7 are the core.

## 4.a Basic Euclidean algorithm (§4.1) - item 1
- Key fact : $a = bq + r \Rightarrow \gcd(a, b) = \gcd(b, r)$ (a common divisor of $a, b$ divides $r$ and vice versa)
- **Theorem 4.1 (theory)** : for $a \ge b \ge 0$, repeat $r_{i-1} = r_i q_i + r_{i+1}$ with $0 < r_{i+1} < r_i$. The last non-zero remainder $r_\ell$ equals $\gcd(a, b)$
- **Theorem 4.2 (analysis)** : runs in time $O(\operatorname{len}(a)\operatorname{len}(b))$ (the number of division steps is $O(\operatorname{len}(b))$, the remainders at least halve every two steps, and the costs telescope)

## 4.b Extended Euclidean algorithm (§4.2) - item 2
- **Theorem 4.3** : keep $s_i, t_i$ with $r_i = a s_i + b t_i$, starting from $(s_0, t_0) = (1, 0)$, $(s_1, t_1) = (0, 1)$ and $s_{i+1} = s_{i-1} - q_i s_i$, $t_{i+1} = t_{i-1} - q_i t_i$. At the end $\gcd(a, b) = a s_\ell + b t_\ell$ (Bezout coefficients). Also the bounds $|s_i|, |t_i|$ stay below $b/\gcd$ and $a/\gcd$, so the numbers do not blow up
- **Theorem 4.4** : still $O(\operatorname{len}(a)\operatorname{len}(b))$

**Worked example (my note)** : $\gcd(1071, 462)$.
| $i$ | $r_{i-1} = q_i r_i + r_{i+1}$ |
| --- | --- |
| 1 | $1071 = 2 \cdot 462 + 147$ |
| 2 | $462 = 3 \cdot 147 + 21$ |
| 3 | $147 = 7 \cdot 21 + 0$ |

So $\gcd = 21$ and $21 = 462 - 3 \cdot 147 = 462 - 3(1071 - 2 \cdot 462) = 7 \cdot 462 - 3 \cdot 1071$.

## 4.c Modular inverses and CRT (§4.3) - item 3
- **Theorem 4.5** : given $0 \le b < n$, decide whether $\gcd(b, n) = 1$ and compute $b^{-1} \bmod n$ in $O(\operatorname{len}(n)^2)$. Run EEA on $(n, b)$, get $ns + bt = d$. If $d = 1$ then $t$ is the inverse; add $n$ if $t < 0$
- Linear congruence $az \equiv b \pmod n$ : $d = \gcd(a, n)$, no solution if $d \nmid b$, else $z = (a/d)^{-1}(b/d) \bmod (n/d)$
- **Theorem 4.6 (effective CRT)** : the $a$ with $a \equiv a_i \pmod{n_i}$ is computed in $O(\operatorname{len}(n)^2)$ with the formula of section 2.c

## 4.d The other items of the outline (§4.4 - 4.6)
- **Speeding up algorithms via modular computation** (item 4) : compute $C = AB$ for $m \times m$ integer matrices by computing $AB \bmod p_i$ for several small primes $p_i$ whose product exceeds the possible size of the entries, then **CRT** back. Works because the entries are bounded
- **Effective Fermat two squares** (item 5) : for a prime $p = 4k + 1$ find $a, b$ with $p = a^2 + b^2$. Find $\beta$ with $\beta^2 \equiv -1 \pmod p$ (a non-residue $\gamma$, $\beta = \gamma^{(p-1)/4}$, **Theorem 2.32**), then apply **effective Thue's lemma (Theorem 4.7)** : run EEA on $(p, \beta)$ with $r = t = \lceil \sqrt p \rceil$, stop at the first remainder $r_j < \sqrt{p}$, get $r_j \equiv \beta t_j$ so $r_j^2 + t_j^2 \equiv 0 \pmod p$ and $0 < r_j^2 + t_j^2 < 2p$, hence $= p$
- **Rational reconstruction** (item 6) : **Theorem 4.8** (uniqueness) : if $n > 2rt$ and $r \equiv bt$, $r' \equiv bt'$ with $|r|, |r'| \le r$ and $0 < |t|, |t'| \le t$ then $r/t = r'/t'$. **Theorem 4.9** : run EEA on $(n, b)$ and take the first remainder $r_j \le r$ and its $t_j$. Application : recover a fraction from (a prefix of) its decimal expansion

## 4.e The RSA cryptosystem (§4.7) - item 7, and Q4(a)
The outline asks : **How does it work ? Which algorithmic problems are related to it ?** Memorize this as a full answer.

**Key generation** (Bob)
1. Generate two large random distinct primes $p, q$ (about 512 bits each); $n = pq$, $\varphi(n) = (p - 1)(q - 1)$
2. Choose $e > 1$ with $\gcd(e, \varphi(n)) = 1$
3. Compute $d = e^{-1} \bmod \varphi(n)$ with the **extended Euclidean algorithm**
4. **Public key** $(n, e)$, **private key** $(n, d)$

**Encryption** (Alice) : message $\alpha \in \mathbb{Z}_n$, send $\beta = \alpha^e$ (repeated squaring). **Decryption** (Bob) : $\alpha = \beta^d$.

**Why it works** : $ed = 1 + \varphi(n) k$. For $\alpha \in \mathbb{Z}_n^*$, Euler gives $\alpha^{ed} = \alpha \cdot (\alpha^{\varphi(n)})^k = \alpha$. For general $a$ : if $p \mid a$ then both sides are $0 \bmod p$, otherwise $a^{ed} = a \cdot (a^{p-1})^{k(q-1)} \equiv a \pmod p$ (Fermat); same mod $q$; combine by CRT (so it works even for non-units).

**Algorithmic problems related to RSA** :
- **Factoring** $n = pq$. If the adversary factors $n$, she computes $\varphi(n)$ and $d$ exactly as Bob. This is believed infeasible for large $n$
- **Computing $\varphi(n)$** from $n$ : equivalent to factoring $n$ (from $n$ and $\varphi(n) = n - p - q + 1$ get $p + q$, then $p, q$ as roots of $X^2 - (p + q)X + n$)
- **Computing the decryption exponent $d$** from $(n, e)$ : equivalent to factoring, because $ed - 1$ is a multiple of $\varphi(n)$ and a multiple of $\varphi(n)$ lets one factor $n$ (book §10.4, outside the course : just remember the statement)
- **The RSA problem** : given $(n, e)$ and $\beta = \alpha^e$, find $\alpha$ ($e$-th root modulo $n$). Not known to be equivalent to factoring
- **Tools** needed : modular exponentiation (repeated squaring), modular inverse (extended Euclid), generating large primes (primality testing, outside the course)
- **Weakness** of the plain version : deterministic, so an adversary who knows the few possible messages encrypts each and compares. Real systems pad with random bits

**Q4(b)-style computation (my note, the exam instance is solved in the last section)** : with $p = 61$, $q = 53$, $n = 3233$, $\varphi(n) = 3120$, $e = 17$ : EEA gives $d = 17^{-1} \bmod 3120 = 2753$. Encrypt $65$ : $65^{17} \bmod 3233 = 2790$. Decrypt : $2790^{2753} \bmod 3233 = 65$ ✓

---

# 5. The distribution of primes (course Ch 5 = **book Ch 5**) - Q3

Notation : sums and products over the letter $p$ are over **primes**. $\pi(x)$ = number of primes $\le x$. $\vartheta(x) = \sum_{p \le x} \log p$ (Chebyshev's function).

## 5.a Chebyshev's theorem (§5.1) - outline item 1
**Theorem 5.1** : $\pi(x) = \Theta(x / \log x)$. The proof (Theorems 5.4 - 5.7) in the order of the outline :
1. **Lemma 5.2** : $\binom{2m}{m} \ge 2^{2m} / 2m$ and $\binom{2m+1}{m} < 2^{2m}$ (largest term of $(1 + 1)^{2m}$ / appears twice in $(1+1)^{2m+1}$)
2. **Lemma 5.3 (Legendre)** : $\nu_p(n!) = \sum_{k \ge 1} \lfloor n / p^k \rfloor$ (count multiples of $p^k$)
3. **Theorem 5.4 (lower bound)** : $\pi(n) \ge \frac{1}{2}(\log 2)\, n / \log n$. Take $N = \binom{2m}{m}$ : only primes $\le 2m$ divide it and $\nu_p(N) \le \log(2m)/\log p$ so $p^{\nu_p(N)} \le 2m$, therefore $N \le (2m)^{\pi(2m)}$; combine with Lemma 5.2
4. **Theorem 5.5** : $\vartheta(x) = \Theta(\pi(x) \log x)$. Easy direction $\vartheta \le \pi \log x$. Other direction : keep only primes in $(\sqrt{x}, x]$, $\vartheta(x) \ge \frac12 \log x\,(\pi(x) - \pi(\sqrt x))$, and $\pi(\sqrt x)/\pi(x) = o(1)$ by 5.4
5. **Theorem 5.6 (upper bound)** : $\vartheta(x) < 2(\log 2)\,x$, i.e. $\prod_{p \le x} p < 4^x$. Induction on $n$ : for $n = 2m + 1$ the binomial $M = \binom{2m+1}{m} < 2^{2m}$ is divisible by all primes in $(m + 1, 2m + 1]$
6. **Theorem 5.7** : $\vartheta(x) = \Theta(x)$ ; then 5.1 follows from 5.4, 5.5, 5.6 : $\pi(x) = \Theta(\vartheta(x) / \log x) = \Theta(x / \log x)$

## 5.b Bertrand's postulate (§5.2) - item 2
- **Theorem 5.8** : for every positive integer $m$, $\pi(2m) - \pi(m) > \dfrac{m}{3 \log(2m)}$, so there is **always a prime in $(m, 2m)$**, in fact $\Omega(m / \log m)$ of them
- Proof : again $N = \binom{2m}{m}$. **Lemma 5.9** (for $m \ge 3$) : $p^{\nu_p(N)} \le 2m$; $\nu_p(N) \le 1$ if $p > \sqrt{2m}$; $\nu_p(N) = 0$ if $2m/3 < p \le m$; $\nu_p(N) = 1$ if $m < p < 2m$. So $N \le (2m)^{\sqrt{2m}} \cdot 4^{2m/3} \cdot \prod_{m < p \le 2m} p$, compare with $N \ge 4^m / 2m$

## 5.c Mertens' theorem (§5.3) - item 3
1. **Theorem 5.11** : $\sum_{p \le x} \dfrac{\log p}{p} = \log x + O(1)$. *Idea* : estimate $\log(n!)$ **in two ways** ($n = \lfloor x \rfloor$) : by Legendre, $\log n! = \sum_{p \le n} \lfloor n/p \rfloor \log p + O(n) = n \sum_{p \le n} \frac{\log p}{p} + O(n)$ (using $\vartheta(n) = O(n)$), and by integral comparison $\log n! = n \log n - n + O(\log n)$. Divide by $n$
2. **Theorem 5.12 (Abel's identity)** : see below
3. **Theorem 5.10** : $\sum_{p \le x} \dfrac{1}{p} = \log\log x + O(1)$. Apply Abel to $c_i = \frac{\log i}{i}$ ($i$ prime, else $0$) with $f(t) = 1/\log t$ : $C(t) = \log t + R(t)$ with $R = O(1)$ by 5.11
4. **Theorem 5.13 (Mertens)** : $\prod_{p \le x} (1 - 1/p) = \Theta(1 / \log x)$. Take logs, use $-\frac{1}{p^2} \le \frac{1}{p} + \log(1 - \frac1p) \le 0$, sum over $p$ (the $\sum 1/p^2$ converges), plug in 5.10

## 5.d Abel's identity (Theorem 5.12) - the tool of Q3
Let $\{c_i\}_{i=k}^\infty$ be real numbers, $C(t) = \sum_{k \le i \le t} c_i$, and $f$ with a continuous derivative on $[k, x]$. Then
$$
\sum_{k \le i \le x} c_i f(i) = C(x) f(x) - \int_k^x C(t) f'(t)\,dt .
$$
It is the discrete **integration by parts** ($C$ is the "antiderivative" of the sequence). Proof idea : $c_i = C(i) - C(i-1)$, regroup (summation by parts), and note $C$ is constant on each $[i, i+1)$ so $C(i)[f(i) - f(i+1)] = -\int_i^{i+1} C(t) f'(t)\,dt$.

**Recipe for "estimate a sum over primes"** (Exercises 5.7, 5.8, Theorem 5.10, Q3) :
1. Choose $c_i$ = indicator of primes (then $C = \pi$), or $\log p$ (then $C = \vartheta$), or $\frac{\log p}{p}$ (then $C(t) = \log t + O(1)$)
2. Choose $f$ = the nice function in the sum ($1/\log t$, $\log t$, ...)
3. Boundary term $C(x) f(x)$ : main term
4. Integral : bound $C(t) = O(t / \log t)$ by Chebyshev and use $\int_2^x \frac{dt}{(\log t)^k} = \frac{x}{(\log x)^k} + O\!\left(\frac{x}{(\log x)^{k+1}}\right)$ (**Exercise 5.6**; the crude bound $O(x/(\log x)^k)$ is enough, see the proof in the last section)

## 5.e The sieve of Eratosthenes (§5.4) - item 4
```
for k from 2 to n: A[k] <- 1
for k from 2 to floor(sqrt(n)):
    if A[k] = 1:
        i <- 2k
        while i <= n: A[i] <- 0; i <- i + k
```
- **Correct** because a composite $k \le n$ has a prime factor $\le \sqrt n$ (Exercise 1.2); by induction $A[i] = 0$ iff $i$ is divisible by a prime $< k$
- **Analysis** : the inner loop for $k$ costs $O(n/k)$. Over all $k$ it would be $n \sum 1/k = O(n \log n)$, but it only runs for **primes** $k$, so the cost is $n \sum_{p \le \sqrt n} 1/p = O(n \log\log n)$ by **Theorem 5.10** (Mertens). Space : array of size $n$ (Exercise 5.18 gives $O(\sqrt n)$)

**Practice (my note)**
1. Exercise 5.7 (same method as Q3) : $\vartheta(x) = \pi(x) \log x + O(x / \log x)$. Abel with $c_i = [i \text{ prime}]$, $f = \log t$ gives $\vartheta(x) = \pi(x)\log x - \int_2^x \frac{\pi(t)}{t}\,dt$ and $\int_2^x \frac{\pi(t)}{t}\,dt = O(\int_2^x \frac{dt}{\log t}) = O(x / \log x)$
2. Exercise 5.3 : $\sum_{p \le x} \frac{1}{\log p} = \Theta(x / (\log x)^2)$ (a weaker version of Q3, by Chebyshev only)

---

# 6. Finding generators and discrete logarithms in $\mathbb{Z}_p^*$ (course Ch 6 = **book Ch 11**)

> "In this chapter our focus lies on **Algorithms**" (outline). Beware : **not** book Chapter 6. For a prime $p$, $\mathbb{Z}_p^*$ is cyclic of order $p - 1$ (a generator exists; this fact is used here and proved in the book's groups/rings chapters, so I only *use* it).

## 6.a Finding a generator (§11.1) - item 1
No efficient algorithm is known unless the factorization $p - 1 = \prod_{i=1}^r q_i^{e_i}$ is given (and even then the algorithm is **probabilistic**).
```
for i from 1 to r:
    repeat: choose alpha_i in Z_p^* at random; gamma_i <- alpha_i^((p-1)/q_i)
    until gamma_i != 1
    beta_i <- alpha_i^((p-1)/q_i^{e_i})
output beta = beta_1 * ... * beta_r
```
- **Correctness** : $\beta_i^{q_i^{e_i}} = 1$ but $\beta_i^{q_i^{e_i - 1}} = \gamma_i \ne 1$, so $\beta_i$ has order exactly $q_i^{e_i}$; the orders are pairwise coprime so $\beta$ has order $\prod q_i^{e_i} = p - 1$ : a generator
- **Time** : $\gamma_i = 1$ with probability $1/q_i$ (the $(p-1)/q_i$-power map has image of size $q_i$), so each loop takes $\le 2$ tries on average; expected total $O(r \operatorname{len}(p)^3) = O(\operatorname{len}(p)^4)$
- To *build* a prime $p$ **together with** a generator : generate a random *factored* number $n$ (Algorithm RFN), test $n + 1$ for primality, repeat

**Example (my note)** : $p = 13$, $p - 1 = 12 = 2^2 \cdot 3$. Try $\alpha = 2$ : $2^{12/2} = 2^6 = 64 \equiv 12 \ne 1$ and $2^{12/3} = 2^4 = 16 \equiv 3 \ne 1$, so $2$ has order $12$ : a generator (the generators are $2, 6, 7, 11$).

## 6.b Computing discrete logarithms in $\mathbb{Z}_p^*$ (§11.2) - item 2
Setting : $\gamma \in \mathbb{Z}_p^*$ generates a subgroup $G$ of order $q > 1$ (not necessarily prime), given $p, q, \gamma$ and $\alpha \in G$, find $x = \log_\gamma \alpha$ with $\gamma^x = \alpha$, $0 \le x < q$.

| Method | Idea | Time | Space |
| --- | --- | --- | --- |
| 2.1 **Brute force** | try $\gamma^0, \gamma^1, \dots$ | $O(q \operatorname{len}(p)^2)$ | $O(1)$ |
| 2.2 **Baby step / giant step** | $m \approx \sqrt q$; table of $\gamma^i$, $0 \le i < m$; then $\alpha \gamma^{-mj}$ for $j = 0, 1, \dots$ until it is in the table | $O(\sqrt q \operatorname{len}(p)^2)$ | $\sqrt q$ elements |
| 2.3 **Groups of order $q^e$** (Algorithm RDL) | reduce to $e$ logs in the subgroup of order $q$ | $O((e\sqrt q + e \operatorname{len}(e)\operatorname{len}(q)) \operatorname{len}(p)^2)$ | |
| 2.4 **In $\mathbb{Z}_p^*$** | $p - 1 = \prod q_i^{e_i}$, solve each $x_i$ with RDL, glue by **CRT** | $\sqrt{q_{\max}} \cdot \operatorname{len}(p)^{O(1)}$ | |

- **Baby step / giant step** : write $x = vm + u$ with $0 \le u < m$, $0 \le v \le \lceil q/m \rceil$. Then $\alpha \gamma^{-mj} = \gamma^{(v - j)m + u}$, and the table hit happens exactly at $j = v$, giving $i = u$. Output $x = jm + i$. **Time/space trade-off** : smaller table $m$ costs more giant steps ($q/m$)
- **Algorithm RDL** (group of order $q^e$, $x = q^f v + u$, $0 \le u < q^f$) : first $\log$ of $\alpha^{q^{e-f}}$ to the base $\gamma^{q^{e-f}}$ (order $q^f$) gives $u$; then $\log$ of $\alpha / \gamma^u$ to the base $\gamma^{q^f}$ (order $q^{e-f}$) gives $v$. Return $q^f v + u$. Balanced split $f \approx e/2$ gives depth $O(\operatorname{len}(e))$
- **Key conclusion** : *the difficulty of discrete logarithms in $\mathbb{Z}_p^*$ is determined by the **largest prime factor** of $p - 1$.* This is why one avoids $p$ with $p - 1$ smooth, and works in a prime-order subgroup

**Example (my note, baby step / giant step)** : $p = 19$, $\gamma = 2$ (order $q = 18$), find $x$ with $2^x \equiv 13$. $m = 5$. Baby steps $\gamma^i$ : $1, 2, 4, 8, 16$ for $i = 0..4$. $\gamma^{-5} = (2^5)^{-1} = 13^{-1} = 3$ (since $13 \cdot 3 = 39 \equiv 1$). Giant steps : $j = 0$ : $13$ not in table; $j = 1$ : $13 \cdot 3 = 39 \equiv 1 = \gamma^0$ so $i = 0$. $x = jm + i = 5$. Check $2^5 = 32 \equiv 13 \pmod{19}$ ✓

## 6.c The Diffie-Hellman key establishment protocol (§11.3) - item 3
**Setup (public "telephone book")** : primes $p, q$ with $q \mid p - 1$ and $\gamma \in \mathbb{Z}_p^*$ generating the subgroup $G$ of order $q$.

**Protocol** : Alice picks $x \in \{0, \dots, q-1\}$ at random, publishes $\alpha = \gamma^x$. Bob picks $y$, publishes $\beta = \gamma^y$. Alice computes $\beta^x$, Bob computes $\alpha^y$ :
$$
\beta^x = \gamma^{xy} = \alpha^y =: \text{shared key.}
$$
**Related algorithmic problems** :
- **Discrete logarithm** (DL) : from $\alpha$ recover $x$. If DL is easy the protocol is broken. But DL being hard is not known to be *enough*
- **Diffie-Hellman problem** (DH) : given $\alpha = \gamma^x$ and $\beta = \gamma^y$, compute $\gamma^{xy}$. DH reduces to DL ($\mathrm{DH} \le \mathrm{DL}$); the converse is not known
- Practical sizes : $p \approx 1024$ bits (against subexponential-time attacks), $q \approx 160$ bits (against $\sqrt q$ attacks). Working in the prime-order subgroup makes exponents short and exponentiation faster

**Poly-time reductions (the outline question)** : problem $A$ is **deterministic poly-time reducible** to $B$ if there is a deterministic algorithm solving $A$ with calls to a subroutine for $B$, whose own running time (not counting the calls) is polynomial in the input length. $A$ and $B$ are **deterministic poly-time equivalent** if each reduces to the other.

**Example (Exercise 11.10, my note)** : *Diffie-Hellman* $\Longleftrightarrow$ *squaring* ("given $\gamma^x$ compute $\gamma^{x^2}$"), for odd $q$.
- Squaring $\le$ DH : give the oracle for DH the pair $(\alpha, \alpha) = (\gamma^x, \gamma^x)$ and it returns $\gamma^{x \cdot x}$
- DH $\le$ squaring : from $\alpha = \gamma^x$, $\beta = \gamma^y$ ask the squaring oracle for $\gamma^{x^2}$, $\gamma^{y^2}$ and $\gamma^{(x+y)^2}$ (input $\alpha\beta$). Then $\gamma^{xy} = \left(\gamma^{(x+y)^2} / (\gamma^{x^2}\gamma^{y^2})\right)^{2^{-1} \bmod q}$ because $(x + y)^2 - x^2 - y^2 = 2xy$

---

# 7. Quadratic reciprocity and modular square roots (course Ch 7 = **book Ch 12**) - Q2

> Outline of Chapter 7 quotes **Theorems 12.1 - 12.4** (Legendre) and **12.5** (Jacobi). The line *"Prime-Power Modulus : please pay attention to this part"* is exactly Q2(a) (Hensel lifting) : it appeared in the exam.

## 7.a The Legendre symbol (§12.1)
For an odd prime $p$ : $(a \mid p) = 1$ if $a$ is a QR mod $p$, $-1$ if not, $0$ if $p \mid a$.
**Theorem 12.1** : for odd prime $p$, any $a, b$ :
- **(i)** $(a \mid p) \equiv a^{(p-1)/2} \pmod p$ (Euler's criterion). In particular $(-1 \mid p) = (-1)^{(p-1)/2}$
- **(ii)** $(a \mid p)(b \mid p) = (ab \mid p)$ (multiplicative)
- **(iii)** $a \equiv b \pmod p \Rightarrow (a \mid p) = (b \mid p)$
- **(iv)** $(2 \mid p) = (-1)^{(p^2-1)/8}$, i.e. $+1$ iff $p \equiv \pm 1 \pmod 8$ (proved with **Gauss' lemma**, Theorem 12.2)
- **(v)** **Quadratic reciprocity** : $q$ odd prime : $(p \mid q) = (-1)^{\frac{p-1}{2}\frac{q-1}{2}} (q \mid p)$. So the two symbols are *equal* unless $p \equiv q \equiv 3 \pmod 4$, in which case they are *opposite*

**Cheat-sheet : which primes $p$ have a given QR ?** (Examples 12.1, 12.2)
| $a$ | is a QR mod $p$ iff |
| --- | --- |
| $-1$ | $p \equiv 1 \pmod 4$ |
| $2$ | $p \equiv \pm 1 \pmod 8$ |
| $3$ | $p \equiv \pm 1 \pmod{12}$ |
| $5$ | $p \equiv \pm 1 \pmod 5$ |

(for $q \equiv 1 \pmod 4$ the answer depends on $p \bmod q$; for $q \equiv 3 \pmod 4$ on $p \bmod 4q$)

## 7.b The Jacobi symbol (§12.2) and how to compute it (§12.3)
For odd $n = q_1 \cdots q_k$ (primes, not necessarily distinct), $(a \mid n) = (a \mid q_1) \cdots (a \mid q_k)$, and $(a \mid 1) = 1$. Values in $\{0, \pm 1\}$; $= 0$ iff $\gcd(a, n) > 1$.

**Theorem 12.5** ($m, n$ odd positive) : (i) $(ab \mid n) = (a \mid n)(b \mid n)$; (ii) $(a \mid mn) = (a \mid m)(a \mid n)$; (iii) $a \equiv b \pmod n \Rightarrow (a \mid n) = (b \mid n)$; (iv) $(-1 \mid n) = (-1)^{(n-1)/2}$; (v) $(2 \mid n) = (-1)^{(n^2-1)/8}$; (vi) $(m \mid n) = (-1)^{\frac{m-1}{2}\frac{n-1}{2}} (n \mid m)$.

> **QR $\Rightarrow$ Jacobi $= +1$, but NOT conversely.** $(a \mid n) = -1$ or $0$ proves $a$ is a non-residue. $(a \mid n) = +1$ proves nothing (for composite $n$). Example : $(2 \mid 15) = (2 \mid 3)(2 \mid 5) = (-1)(-1) = 1$ but $2$ is not a square mod $15$.

**Algorithm (compute $(a \mid n)$ with no factoring)**, an Euclid-like loop :
```
repeat   # invariant: n odd, positive
    a <- a mod n
    if a = 0: return (n = 1 ? sign : 0)
    write a = 2^h * a', a' odd
    if h odd and n = +-3 mod 8: sign <- -sign
    if a' = 3 mod 4 and n = 3 mod 4: sign <- -sign
    (a, n) <- (n, a')
```
Time $O(\operatorname{len}(a)\operatorname{len}(n))$, same analysis as Euclid.

**Example (my note)** : $(219 \mid 383)$. $219 \equiv 3$, $383 \equiv 3 \pmod 4$ so $(219 \mid 383) = -(383 \mid 219) = -(164 \mid 219) = -(41 \mid 219)$ [$164 = 4 \cdot 41$, square factor dropped]. $41 \equiv 1 \pmod 4$ so $(41 \mid 219) = (219 \mid 41) = (14 \mid 41) = (2 \mid 41)(7 \mid 41) = (+1)(41 \mid 7) = (6 \mid 7) = (-1 \mid 7) = -1$. Hence $(219 \mid 383) = -(-1) = +1$.

## 7.c Testing quadratic residuosity (§12.4)
| Modulus | Method | Cost |
| --- | --- | --- |
| **prime** $p$ | Euler $a^{(p-1)/2}$ **or** Jacobi/Legendre algorithm | $O(\operatorname{len}(p)^3)$ vs $O(\operatorname{len}(p)^2)$ : prefer the **Jacobi algorithm** |
| **prime power** $p^e$ | $a$ is a QR mod $p^e$ $\iff$ QR mod $p$ (Thm 2.30) : reduces to the prime case | same |
| **composite** $n$ | with the factorization, test each prime factor. **Without it no efficient algorithm is known** : Jacobi $= -1$ or $0$ $\Rightarrow$ non-residue, otherwise inconclusive | |

## 7.d Computing square roots (§12.5) - Q2
**Prime modulus** $p$, $a$ with $(a \mid p) = 1$, find $\beta$ with $\beta^2 = \alpha$ :
- **$p \equiv 3 \pmod 4$ (easy case)** : $\beta = \alpha^{(p+1)/4}$. *Proof* : $\alpha = \tilde\beta^2$, so $\beta^2 = \alpha^{(p+1)/2} = \tilde\beta^{p+1} = \tilde\beta^2 \cdot \tilde\beta^{p-1} = \alpha$ (Fermat). Time $O(\operatorname{len}(p)^3)$. *Example* : $\sqrt 2 \bmod 7$ : $2^{2} = 4$, $4^2 = 16 \equiv 2$ ✓ ; $\sqrt 2 \bmod 23$ : $2^6 = 64 \equiv 18$, $18^2 = 324 \equiv 2$ ✓ (so $18 \equiv -5$, consistent with $5^2 \equiv 2$ in Q2)
- **General $p$** ($p - 1 = 2^h m$, $m$ odd, given a non-residue $\gamma$) : $\gamma^m$ generates the subgroup of order $2^h$ and $\alpha^m = (\gamma^m)^x$ with $x$ **even** (discrete log in a $2^h$-group, §11.2.3 : this is where Chapter 6 comes back). Put $\rho = \gamma^{mx/2}$, so $\rho^2 = \gamma^{mx} = \alpha^m$. Since $m$ is odd write $m = 2t + 1$ : then $(\rho\,\alpha^{-t})^2 = \alpha^m \alpha^{-2t} = \alpha$, so $\beta = \rho\,\alpha^{-t}$. A non-residue $\gamma$ is found by random search (half of $\mathbb{Z}_p^*$ are non-residues, expected 2 tries). If $h = 1$ ($p \equiv 3 \pmod 4$) none of this is needed, use the easy formula

**Prime-power modulus** $p^e$ - **Hensel lifting** (Q2(a), "pay attention") :
Start with $b$ such that $b^2 \equiv a \pmod p$ (from above). Suppose $b^2 \equiv a \pmod{p^f}$. Look for $c = b + p^f h$ with $c^2 \equiv a \pmod{p^{f+1}}$. Since $c^2 \equiv b^2 + 2b\,p^f h \pmod{p^{f+1}}$ (the $p^{2f}h^2$ term vanishes for $f \ge 1$), we need
$$
2b\,p^f h \equiv a - b^2 \pmod{p^{f+1}} \iff 2b\,h \equiv \frac{a - b^2}{p^f} \pmod p .
$$
Because $p \nmid 2b$ this has a **unique** $h \bmod p$ (invert $2b$ mod $p$). Iterate until $f = e$. Every step : *one inverse mod $p$*.
- Any solution mod $p^{f+1}$ is $\equiv \pm b \pmod{p^f}$, so you get **exactly 2 roots** $\pm c$ mod $p^e$. Start from $+b$ or $-b$ : you land on $c$ or $-c$

**Composite modulus** $n = \prod p_i^{e_i}$ : with the factorization, take a root mod each $p_i^{e_i}$ ($2$ choices $\pm$ per factor) and combine them with **CRT** : $2^r$ roots in total. *Without the factorization* there is no efficient algorithm; indeed **computing square roots mod $n$ is at least as hard as factoring** : given an algorithm $A$ that returns *a* square root, pick random $\rho \in \mathbb{Z}_n$, set $\alpha = \rho^2$, $\sigma = A(\alpha)$. With probability $\ge 1/2$, $\sigma \ne \pm\rho$ and then $\gcd(\rho - \sigma, n)$ is a non-trivial factor (for $n = pq$ : $\rho - \sigma \equiv 0$ mod exactly one prime)

## 7.e The quadratic residuosity assumption (§12.6)
- **QR assumption** : for $n = pq$ (distinct primes) it is hard, given $n$ but **not** its factorization, to distinguish a random element of $\ker J_n \setminus (\mathbb{Z}_n^*)^2$ from a random element of $(\mathbb{Z}_n^*)^2$. ($J_n : \mathbb{Z}_n^* \to \{\pm 1\}$ is the Jacobi map, a group homomorphism; $(\mathbb{Z}_n^*)^2 \subseteq \ker J_n$.) We restrict to $\ker J_n$ because the Jacobi symbol is easy
- **Cryptosystem** (Goldwasser-Micali style, §12.6) : $p \equiv q \equiv 3 \pmod 4$, so $[-1] \in \ker J_n \setminus (\mathbb{Z}_n^*)^2$. Public key $n$, secret key = factorization. Encrypt a bit $b$ : $\beta = (-1)^b \rho^2$ with random $\rho \in \mathbb{Z}_n^*$. Decrypt : Bob (knowing $p$) checks whether $\beta$ is a square mod $p$ : square $\Rightarrow b = 0$, non-square $\Rightarrow b = 1$. An eavesdropper without the factorization cannot tell squares from non-squares in $\ker J_n$ (QR assumption). Less efficient than RSA, but its security is more closely tied to a clean assumption

**Practice (my note)**
1. $\sqrt{3} \bmod 11$ ? $11 \equiv 3 \pmod 4$ : $3^{(11+1)/4} = 3^3 = 27 \equiv 5$, and $5^2 = 25 \equiv 3$ ✓
2. Is $5$ a QR mod $11$ ? $5^{(11-1)/2} = 5^5 = 3125 \equiv 1$, so yes ($4^2 = 16 \equiv 5$)
3. Does $x^2 \equiv 7 \pmod{23}$ have a solution ? $23 \equiv 3 \pmod 4$ and $7 \equiv 3 \pmod 4$ so $(7 \mid 23) = -(23 \mid 7) = -(2 \mid 7) = -1$ : no

---

# The 2025 exam, solved (MTH346_FinalExam2025)

> Statements restated from the exam paper. The equations of the exam are embedded objects in the Word file, so I re-read each one separately : Q1(b) is $\sum_{d \mid n} \mu(d) = 0$ ; Q3 is $\sum_{p \le x} \frac{1}{\log p} = \frac{\pi(x)}{\log x} + O\!\left(\frac{x}{(\log x)^3}\right)$.

## Q1 (1.0 + 1.5) - course Ch 2, §2.9
The Möbius function is $\mu(1) = 1$, $\mu(n) = 0$ if $n$ has a squared prime factor, $\mu(n) = (-1)^r$ if $n$ is a product of $r$ distinct primes.

**(a)** *Prove $\mu$ is multiplicative : $\mu(ab) = \mu(a)\mu(b)$ for coprime $a, b$.*

If $a = 1$ or $b = 1$ it is trivial ($\mu(1) = 1$). Otherwise consider two cases.
- If $a$ or $b$ has a squared prime factor, say $p^2 \mid a$, then $p^2 \mid ab$, so $\mu(ab) = 0$, and $\mu(a) = 0$ gives $\mu(a)\mu(b) = 0$ ✓
- If both are squarefree, $a = p_1 \cdots p_r$, $b = q_1 \cdots q_s$ (distinct primes). Since $\gcd(a, b) = 1$ the $p_i$ and $q_j$ are **all distinct**, so $ab = p_1 \cdots p_r q_1 \cdots q_s$ is squarefree with $r + s$ prime factors and $\mu(ab) = (-1)^{r+s} = (-1)^r (-1)^s = \mu(a)\mu(b)$ ✓

(The coprimality is used exactly once : to know the primes of $a$ and $b$ do not overlap, otherwise $ab$ would get a square factor.)

**(b)** *Prove $\sum_{d \mid n} \mu(d) = 0$ for $n > 1$.*

*Proof 1 (using (a), the intended route).* Let $F(n) = \sum_{d \mid n} \mu(d)$. $F$ is **multiplicative** : for $\gcd(a, b) = 1$ the divisors of $ab$ are exactly the products $d_1 d_2$ with $d_1 \mid a$, $d_2 \mid b$ (each divisor written in a unique way), and $\gcd(d_1, d_2) = 1$, so by (a)
$$
F(ab) = \sum_{d_1 \mid a}\sum_{d_2 \mid b} \mu(d_1 d_2) = \sum_{d_1 \mid a}\mu(d_1)\sum_{d_2 \mid b}\mu(d_2) = F(a)F(b).
$$
For a prime power $p^e$ ($e \ge 1$) the divisors are $1, p, \dots, p^e$ and $\mu(p^k) = 0$ for $k \ge 2$, so $F(p^e) = \mu(1) + \mu(p) = 1 - 1 = 0$. For $n = p_1^{e_1}\cdots p_r^{e_r}$ with $r \ge 1$ : $F(n) = F(p_1^{e_1}) \cdots F(p_r^{e_r}) = 0$ ∎

*Proof 2 (direct count).* Let $n > 1$ have $r \ge 1$ distinct prime factors $p_1, \dots, p_r$. Only squarefree divisors contribute, and a squarefree divisor is a product of a subset of $\{p_1, \dots, p_r\}$ ; there are $\binom{r}{k}$ of them with $k$ primes, each contributing $(-1)^k$. So
$$
\sum_{d \mid n} \mu(d) = \sum_{k=0}^{r} \binom{r}{k}(-1)^k = (1 - 1)^r = 0 \quad (r \ge 1) \; ∎
$$

## Q2 (1.5 + 1.5) - course Ch 7 (square roots) with Ch 2 / Ch 4 (CRT)
Given : $3^2 \equiv 2 \pmod 7$ and $5^2 \equiv 2 \pmod{23}$.

**(a)** *Find the least positive integer $x$ with $x^2 \equiv 2 \pmod{529}$.* ($529 = 23^2$.)

**Hensel lifting from $b = 5$** ($f = 1$). Write $x = 5 + 23h$ :
$$
(5 + 23h)^2 = 25 + 230h + 529h^2 \equiv 25 + 230h \pmod{529}.
$$
Need $25 + 230h \equiv 2 \pmod{529}$, i.e. $23 + 230h \equiv 0 \pmod{529}$. Divide by $23$ : $1 + 10h \equiv 0 \pmod{23}$, so $10h \equiv -1$. $10^{-1} \equiv 7 \pmod{23}$ ($10 \cdot 7 = 70 = 3 \cdot 23 + 1$), thus $h \equiv -7 \equiv 16 \pmod{23}$ and
$$
x \equiv 5 + 23 \cdot 16 = 373 \pmod{529}.
$$
The other root is $-373 \equiv 529 - 373 = 156$. Since $23$ is an odd prime and $2$ is a unit, there are **exactly two** roots mod $529$, $\pm 373$, so the least positive solution is
$$
\boxed{x = 156}
$$
Check : $156^2 = 24336 = 46 \cdot 529 + 2$ ✓. (Starting from $b = -5 = 18$ gives $156$ directly : $18^2 = 324 = 14 \cdot 23 + 2$, $36h \equiv -14 \pmod{23}$, $h \equiv 6$, $x = 18 + 138 = 156$.)

**(b)** *Find at least one $x$ with $x^2 \equiv 2 \pmod{3703}$.* $3703 = 7 \cdot 529 = 7 \cdot 23^2$, coprime factors. So $x^2 \equiv 2 \pmod{3703}$ iff

$$
x^2 \equiv 2 \pmod 7 \quad\text{and}\quad x^2 \equiv 2 \pmod{529}.
$$
Take $x \equiv 3 \pmod 7$ and $x \equiv 156 \pmod{529}$ and glue with CRT : $x = 156 + 529 s$. Since $156 \equiv 2$ and $529 \equiv 4 \pmod 7$, need $2 + 4s \equiv 3 \pmod 7$, $4s \equiv 1$, $s \equiv 2 \pmod 7$ ($4 \cdot 2 = 8 \equiv 1$). So
$$
\boxed{x = 156 + 529 \cdot 2 = 1214}
$$
Check : $1214^2 = 1\,473\,796 = 398 \cdot 3703 + 2$ ✓. The other choices of signs (two for mod 7, two for mod 529 : $2^2 = 4$ roots in total) give $1431$, $2272$, $2489$ (these are $\pm 1214$ and $\pm 1431$ mod $3703$).

## Q3 (2.0) - course Ch 5 (book **Exercise 5.8**)
*Abel's identity : $\sum_{k \le i \le x} c_i f(i) = C(x) f(x) - \int_k^x C(t) f'(t)\,dt$ with $C(t) = \sum_{k \le i \le t} c_i$. Chebyshev : $\pi(x) = \Theta(x / \log x)$. Prove*
$$
\sum_{p \le x} \frac{1}{\log p} = \frac{\pi(x)}{\log x} + O\!\left(\frac{x}{(\log x)^3}\right).
$$

**Setup.** Let $x \ge 2$. Apply Abel's identity with $k = 2$, $c_i = 1$ if $i$ is prime and $c_i = 0$ otherwise, and $f(t) = 1/\log t$. Then $C(t) = \sum_{2 \le i \le t} c_i = \pi(t)$ and $f'(t) = -\dfrac{1}{t(\log t)^2}$ is continuous on $[2, x]$. So
$$
\sum_{p \le x} \frac{1}{\log p} = \sum_{2 \le i \le x} c_i f(i) = \frac{\pi(x)}{\log x} + \int_2^x \frac{\pi(t)}{t(\log t)^2}\,dt .
$$
The first term is the main term, we must show the integral $I(x)$ is $O(x / (\log x)^3)$.

**Bound the integral.** By Chebyshev there is a constant $c$ with $\pi(t) \le c\,t/\log t$ for $t \ge 2$. Hence
$$
0 \le I(x) \le c \int_2^x \frac{dt}{(\log t)^3}.
$$
For $x \ge 4$ split the integral at $\sqrt x$ :
- $\int_2^{\sqrt x} \frac{dt}{(\log t)^3} \le \frac{\sqrt x}{(\log 2)^3} = O(\sqrt x)$ (the integrand is at most $1/(\log 2)^3$)
- $\int_{\sqrt x}^{x} \frac{dt}{(\log t)^3} \le \frac{x}{(\log \sqrt x)^3} = \frac{8x}{(\log x)^3}$ (here $\log t \ge \log\sqrt x = \frac12 \log x$)

And $\sqrt x = O(x/(\log x)^3)$ because $(\log x)^3 = O(\sqrt x)$. Therefore $I(x) = O(x/(\log x)^3)$ (for $2 \le x < 4$ everything is bounded, so the $O$ still holds) and
$$
\sum_{p \le x} \frac{1}{\log p} = \frac{\pi(x)}{\log x} + O\!\left(\frac{x}{(\log x)^3}\right) \; ∎
$$

Notes : only the *upper* bound $\pi(t) = O(t/\log t)$ of Chebyshev was used. The split-the-integral trick is Exercise 5.6 (with $k = 3$). The same template proves Exercise 5.7, Theorem 5.10 and Theorem 5.13.

## Q4 (1.5 + 1.0) - course Ch 4
**(a)** *How does RSA work ? Which algorithmic problems are related ?* See section 4.e. Short version : Bob picks primes $p \ne q$, $n = pq$, $e$ with $\gcd(e, \varphi(n)) = 1$, $d = e^{-1} \bmod \varphi(n)$ (extended Euclid) ; public $(n, e)$, private $d$. Encrypt $\beta = \alpha^e \bmod n$, decrypt $\alpha = \beta^d \bmod n$ (repeated squaring) ; correct because $ed \equiv 1 \pmod{\varphi(n)}$ and Euler's theorem. Related problems : **integer factoring**, **computing $\varphi(n)$**, **computing $d$** (the last two equivalent to factoring), the **RSA problem** ($e$-th roots mod $n$), plus modular exponentiation and modular inverse as the algorithmic tools.

**(b)** *$n = 9991$, $e = 53$. Find $d$.*

*Step 1 : factor $n$.* Fermat's difference of squares : $9991 = 10000 - 9 = 100^2 - 3^2 = (100 - 3)(100 + 3) = 97 \cdot 103$. (Trial division also finds $97$ after trying all primes below it.) Both $97$ and $103$ are prime.

*Step 2 : $\varphi(n)$.* $\varphi(9991) = (97 - 1)(103 - 1) = 96 \cdot 102 = 9792$ $(= 2^6 \cdot 3^2 \cdot 17)$. $\gcd(53, 9792) = 1$ since $53$ is prime and does not divide $9792$ ✓.

*Step 3 : $d = 53^{-1} \bmod 9792$ by extended Euclid.*
| step | division |
| --- | --- |
| 1 | $9792 = 184 \cdot 53 + 40$ |
| 2 | $53 = 1 \cdot 40 + 13$ |
| 3 | $40 = 3 \cdot 13 + 1$ |
| 4 | $13 = 13 \cdot 1 + 0$ |

Back-substitute :
$$
\begin{aligned}
1 &= 40 - 3 \cdot 13 \\
  &= 40 - 3(53 - 40) = 4 \cdot 40 - 3 \cdot 53 \\
  &= 4(9792 - 184 \cdot 53) - 3 \cdot 53 = 4 \cdot 9792 - 739 \cdot 53 .
\end{aligned}
$$
So $53 \cdot (-739) \equiv 1 \pmod{9792}$ and $d \equiv -739 \equiv 9792 - 739 = \boxed{9053}$.

Check : $53 \cdot 9053 = 479\,809 = 49 \cdot 9792 + 1$ ✓.

---

# Last-minute checklist
**Numbering** (check this first when reading a theorem number)
- Course Ch 1, 2, 3, 4, 5 = book Ch 1, 2, 3, 4, 5. Course **Ch 6 = book Ch 11**. Course **Ch 7 = book Ch 12**
- Outline "Theorem 4.x / 5.x / 12.x" = **book** numbers

**Proofs I must be able to write from scratch**
- $\mu$ multiplicative, $\sum_{d \mid n} \mu(d) = [n = 1]$, Möbius inversion, $\sum_{d \mid n} \varphi(d) = n$ (Ch 2)
- Bezout (Thm 1.8), Euclid's lemma, FTA uniqueness, infinitely many primes (Ch 1)
- Euler's theorem, Euler's criterion, $-1$ is a QR iff $p \equiv 1 \pmod 4$ (Ch 2)
- RSA correctness, repeated squaring cost, Euclid's algorithm cost (Ch 3, 4)
- Chebyshev lower bound via $\binom{2m}{m}$, Legendre formula for $\nu_p(n!)$, Abel's identity, the Abel + Chebyshev estimates (Ch 5)
- generator algorithm correctness, baby step / giant step correctness, DH $\Leftrightarrow$ discrete-log-type reductions (Ch 6)
- Jacobi algorithm, $\sqrt{\alpha} = \alpha^{(p+1)/4}$, Hensel lifting step, "square roots mod $n$ $\Rightarrow$ factoring" (Ch 7)

**Computations to practice with a calculator**
- Extended Euclid + back-substitution (RSA $d$, modular inverse) ; CRT gluing ; Hensel lifting ; repeated squaring ; Jacobi symbol

**Exam habits**
- State the theorem you use (CRT, Euler, Chebyshev, Abel) and **say where coprimality / oddness is needed**
- Show the *method* for computations, then **check** the answer ($x^2 \bmod n$, $e \cdot d \bmod \varphi(n)$)
- Format reminder : Q1 and Q3 are proofs (write cleanly), Q2 and Q4(b) are computations (show steps), Q4(a) is a memorized definition-style answer
