---
title: "[CS432] Lattices-Based Cryptography - Inclass Day 4"
date: 2026-11-27
description: "Estimating the security level of Kyber - Primal attack on short-secret LWE - Hardness of LWE"
series: "Lattices-Based Cryptography Course - Inclass"
seriesOrder: 4
---

# DAY 4

You can access to the seminar notes [here](https://cryptography101.ca/latticecrypto) so this is just my own notes
- Estimating the security level of Kyber : Section 11.6
- Primal attack on short-secret LWE : Section 12.1
- Hardness of LWE : Section 4.4

# Estimating the security level of Kyber
## 11.6 Estimating the security level of Kyber
Recall the parameters in Kyber key generation (Algorithm 6.10) : $A \in_R R_q ^ {k \times k}, s \in_{CBD} S_{\eta_1}^k, e \in_{CBD} S_{\eta_1} ^k$, and $t = As + e \pmod{q}$, where $\in_{CBD}$ denotes sampling from a centered binomial distribution. We are interested in assessing the difficulty of recovreing the Kyber decryption key $s$ from an encryption key $(A, t)$; this is an instance of the short-secret MLWE problem (Definition 5.17).

**From MLWE to LWE**. Since no attacks on MLWE are knonwn to be substantially faster than corresponding attacks on LWE, the complexity is analyzed by solving the standard short-secret LWE problem (Definition 4.7) with matching dimensions. Accordingly, let $A \in_R \mathbb{R}_q ^ {m \times n}, s \in_{CBD} [-\eta_1, \eta_1] ^ n, e \in_{CBD} [-\eta_1, \eta_1] ^ m$, and $t = As + e \pmod{q} \in \mathbb{Z}_q^m$. In Kyber key generation, these parameters are $m = 256k$ and $n = 256k$

### 11.6.1 Primal attack
The primal attack constructs a lattice where the ss-LWE solution $(s, e)$ corresponds to a nonzero vector $x$ of unusually small length. This transforms the problem to an instance of the Unique Shortest Vector Problem (uSVP). Applying the BKZ lattice reduction algorithm produces a basis containing sufficiently short vectors, from which the target vector $x$, and hence the ss-LWE solution $(s, e)$ can be extracted

**Definition 11.16** The lattice associated with the ss-LWE instance $(A,t)$ is defined as :
$$
L = \{x \in \mathbb{Z}^{m+n+1} : [I_m | A | -t]x = 0 \pmod{q} \}
$$

**Theorem 11.17** $L$ is a full-rank lattice of dimension $d = m + n + 1$ and volume $q ^ m$

**Proof** $l$ is a discrete additive subgroup, and therefore a lattice. We will show that 
$$
B = 
\begin{bmatrix} 
q T_m & -A & t \\
0 & I_n & 0 \\
0 & 0 & 1
\end{bmatrix}
$$

is a basis matrix of $L$, from which it follows that $L$ has full rank and volumn $q ^ m$.

First note that the columns of $B$ are in $L$, since  :
$$
[I_m | A | -t] B = [qI_m | -A + A | t - t] = [q I_m | 0 | 0] = 0 \pmod{q}
$$

Hence, $L(B) \subseteq B$, let $x \in L$ and write $x = (x_1, x_2, x_3)$ where $x_1 \in \mathbb{Z} ^ m, x_2 \in \mathbb{Z} ^ 2$, and $x_3 \in \mathbb{Z}$. By the definition of $L$, we have :
$$
x_1 + Ax_2 - tx_3 = 0 \pmod{q}
$$

whence
$$
x_1 = -A x_2 + t x_3 + qu
$$

for some $u \in \mathbb{Z} ^ m$. Thus,
$$
x = 
\begin{bmatrix}
x_1 \\
x_2 \\
x_3
\end{bmatrix}
=
\begin{bmatrix} 
q T_m & -A & t \\
0 & I_n & 0 \\
0 & 0 & 1
\end{bmatrix}
\begin{bmatrix}
u \\
x_2 \\
x_3
\end{bmatrix}
$$

which shows that $B$ is a bsis matrix of $L$.

The vector $x = (e, s,1)$ belongs to this lattice $L$. By Theorem 6.6, each component $e_i$ of $e$ and each component $s_j$ of $s$ satisfies $E(e_i ^2) = E(s_j ^ 2) = \frac{\eta_1}{2}$. Hence, the expected length of $x$ is 
$$
E(|| x ||) = E(\sqrt{|| x || ^ 2}) \approx \sqrt{E(|| x || ^ 2)} = \sqrt{(m + n)\frac{\eta_1}{2} + 1} = \sqrt{(m+ n ) \frac{\eta_1}{2}}
$$

Hence the first approximation holds since $|| x ||$ concentrates tightly around $\sqrt{E(|| x || ^ 2)}$ for large $m + n$. On the other hand, the Gaussian Heuristic (8) predicts the length of a shortest nonzero vector $v$ in $L$ to be:
$$
|| v || = \sqrt{\frac{m + n + 1}{2 \pi e}} q ^ {\frac{m}{m + n + 1}} \approx \sqrt{\frac{m + n}{2 \pi e}} q ^ {\frac{1}{2}}
$$

where the latter approximation uses $m \approx n$. Consequently, if 
$$
\eta_1 \ll q / (\pi e)
$$

then $x$ is expected to be an unusually short vector, and thus may reasonably be expected to be a shortest nonzero vector of $L$. For the ML-KEM-768 parameter set where $q = 3329$ and $\eta_1 = 2$, this condition is satisfied (since $2 \ll 389.8$)

### 11.6.2 Geometric Series Assumption (GSA)
The GSA is used to estimate the performance of the BKZ lattice basis reduction algorithm. Let $L ]subseteq \mathbb{Z} ^ n$ be a random full-rank lattice. The GSA asserts that the Gram-schmidt norms $|| b_i *||$ of a $\beta$-BKZ-reduced basis $B = [b_1, \dots, b_n]$ of $L$ approximate a decreasing geometric series, i.e.,
$$
\frac{|| b_{i+1}^* ||}{|| b_i^*||} \approx r \text{ for } 1 \le i \le n-1
$$

for some $0 < r < 1$. Equivalently,
$$
|| b_i ^ * || \approx r ^ {i-1} ||b_1|| \text{ for } 1 le i le n
$$

Now by Theorem 10.8, 
$$
\operatorname{vol}(L) = \prod_{i=1}^{n} || b_i ^ * || \approx \prod_{i=1}{n} r^{i-1}||b_i|| = ||b_1|| ^ n r ^ {n ( n - 1) / 2}
$$

Thus
$$
\operatorname{vol}(L) ^ {1 / n} \approx ||b_1 || r ^ {(n-1) / 2}
$$

Recalling the definition (100) of the Hermite factor $\delta$ of lattice basis $B$, we obtain
$$
r \approx \delta ^ {-2 / (n-1)}
$$

Define the *root Hermite factor* of $B$ by
$$
\delta_0 = \delta_0(B) = \delta ^ {1 /n}
$$

Then (112) becomems
$$
r \approx \delta_0 ^ {-2n / (n-1)} \approx \delta_0^{-2}
$$

where the latter approximation holds for large $n$. Substituting into (111) yields the following estimate for $||b_i ^*||$ :
$$
||b_i^*|| \approx \delta ^ {-2 (i-1)} || b_1 || 
= \delta_0 ^{-2(i-1)} \delta_0^ n \operatorname{vol}(L) ^ {1 /n }
= \delta_0^{n - 2i + 2} \operatorname{vol}(L) ^ {1 /n} \text{ for } 1 \le i \le n
$$

Assuming both the Gaussian heuristic (8) and the GSA, it has been shown that for $\beta$-BKZ-reduced bases $B$ of random full-rank lattices,
$$
\lim_{n \to \infty} \delta_0(B) = \left(\frac{\beta}{2 \pi e} (\pi \beta) ^ {\frac{1}{\beta}}\right)^\frac{1}{2(\beta - 1)}
$$

Experimental evidence suggests that for fixed $\beta \ge 50$, this asymtotic estimate quickly converges as $n$ gets larger. Consequently, we have the following approximation for the lengths of the Gram-Schmidt basis vectors of $B$ :
$$
||b_i ^ *|| \approx \delta_0^{n - 2i + 2} \operatorname{vol}(L) ^ {1 / n} \text{ for } 1\le i \le n
$$

where 
$$
\delta_0 = \left(\frac{\beta}{2 \pi e} (\pi \beta) ^ {\frac{1}{\beta}}\right)^\frac{1}{2(\beta - 1)} 
\approx \left(\frac{\beta}{2 \pi e} \right)^ \frac{1}{2\beta}
$$

As one should expect, for fixed demension $n$, larger values of $\beta$ produce a smaller root Hermite factor, and hence a more reduced lattice basis, but at the cost of increased running time. Table 11.2 shows the root Hermite factors for some values of $\beta$
$$
\begin{array}{|c|cccccccc|}
\hline
\beta & 50 & 100 & 200 & 300 & 400 & 500 & 600 & 700 \\
\hline
\delta_0 & 1.0121 & 1.0093 & 1.0063 & 1.0048 & 1.0040 & 1.0034 & 1.0030 & 1.0027 \\
\hline
\end{array}
$$

**Table 11.2:** Root Hermite factors for $\beta$-BKZ-reduced bases.

## 11.6.3 Primal attack analysis
Let $d = m + n + 1$ denote the dimension of the lattice $L$ in (107). Recall that the lattice vector we seek is $x = (e, s, 1)$, whose expected length is 
$$
\ell = \sqrt{(m + n) \frac{\eta_1}{2} + 1}
$$

The attack begins by selecting the smallest blocksize $\beta \ge 50$ for which
$$
\sqrt{\frac{\beta}{d}} \ell \le \delta_0 ^{2\beta - d} q ^ {m / d}
$$

The BKZ algorithm with blocksize $\beta$ is then applied to the lattice basis (108). After sufficiently many tours, one expects to obtain a basis $[b_1, \dots, b_d]$ satisfying the GSA, so that the Gram-Schmidt lengths $|| b_i^*||$ are approximately by (116).

Now consider the local projected block
$$
B[d - \beta + 1, d] = [\Pi_{d - \beta}(b_{d - \beta + 1}), \Pi_{d - \beta}(b_{d - \beta + 2}), \dots, \Pi_{d - \beta}(b_d)]
$$

whose vectors span the $\beta$-dimensional projected lattice $L' = L[d - \beta + 1, d]$. Recall that 
$$
b_{d - \beta + 1}^* = \Pi_{d - \beta}(b_{d - \beta + 1})
$$

Hence, by (116) we have 
$$
|| \Pi_{d - \beta}(d_{d - \beta + 1}) || = || b_{d - \beta + 1}^* \approx \delta_0 ^{2 \beta - d} q ^{m/d}
$$

Let $x' = \Pi_{d - \beta}(x)$ denote the projection of the target vector. Assuming that $x$ behaves indepently of the reduced basis $[b_1, \dots, b_d]$, one expects that 
$$
|| x' || \approx \sqrt{\beta \frac{\eta_1}{2}} \approx \sqrt{\frac{\beta}{d}} \ell
$$

Since the condition (118) holds, it is expected that $x'$ is a shortest nonzero vector in $L'$. Consequently, an SVP applied to $L'$ should recover $x'$ (or $-x'$). Once $x'$ is known, $x$ can be then reconstructed (details omitted)

As discussed in $\S 11.3$, no satisfactory upper bound is known for the number of tours performed by the BKZ algorithm. To sidestep this issue, the complexity of the promal attack is typically estimated by the running time of the best algorithm known for solving SVP in $\beta$-dimensional lattices, wwhere $\beta$ is selected as described above. Currently, the fastest knwon classical approach is *sieving*, with a running time of approximately $2 ^ {0.292 \beta}$. This estimate is called the *classical core-SVP hardness* of Kyber. Similarly, the *quantum core-SVP hardness* is estimated as $2 ^ {0.256 \beta}$, corresponding to the fastest known quantum algorithm for solving SVP in $\beta$-dimensional lattices. These security estimates should be regarded as conservative lower bounds on the actual security of Kyber

The smalles feasible BKZ blocksize $\beta$ was obtained by determining, for each $m' \le m$, the smallest $\beta \ge 50$ satisfying (118), where $m'$ denotes the number of LWE samples. The minimum such $\beta$ is then used to estimate the core-SVP hardness of Kyber. The resulting estimates for the standardized Kyber parameter sets are presented in Table 11.3. In the table, $d' = m' + n + 1$
$$
\begin{array}{lccc}
\hline
& \text{ML-KEM-512} & \text{ML-KEM-768} & \text{ML-KEM-1024} \\
\hline
\quad (k, \eta_1) & (2,3) & (3,2) & (4,2) \\
\text{lattice dimension } d' & 1025 & 1483 & 1950 \\
\text{BKZ blocksize } \beta & 406 & 623 & 873 \\
\text{classical core-SVP hardness} & 119 & 182 & 255 \\
\text{quantum core-SVP hardness} & 104 & 159 & 223 \\
\hline
\end{array}
$$

**Table 11.3:** Core-SVP hardness for the standardized Kyber parameter sets.

**Remark 11.18** (*state-of-the-art security analysis*) We presented a simplified security analysis of Kyber key generation. A comprehensive security analysis of Kyber-KEM would also include : 
- the use of a simulator to better predict the lengths of the Gram-Schmidt vectors after each BKZ tour
- an analysis of the MLWE instance arising from the encryption operation, in which $e_1$ and $e_2$ may be drawn from distributions different from those of $r$
- an analysis of dual attacks on LWE (see $\S 4.4$)
- an analysis of recent improvements to hybrid dual attacks on MLWE

# Primal attack on short-secret LWE

---
- 12.1 Primal attack on short-secret LWE
- 12.2 Dual attack on SIS$_2$
- 12.3 Finding integer relations
- 12.4 Simultaneous Diophantine approximation
- 12.5 Side-channel attack on ECDSA
- 12.6 Finding small roots of a polynomial modulo $N$
- 12.7 Notes and further references
- 12.8 Exercises
---

The general methodology for applying the LLL algorithm proceeds as follows. One first constructs a lattice $L$ in which the (unknown) solution to the problem at hand is encoded by a nonzero lattice vector $v$ that is significantly shorter than the Gaussian heuristic (8) predicts for a shortest nonzero lattice vector. The LL algorithm is then applied to compute a reduced basis $B$ of $L$. Although LLL does not guarantee recovery of a shortest nonzero lattice vector, in practice its performance is often substantially better than suggested by the worst-case bounds, and in many practical instances the target vector $v$ appears among the vectors of the reduced basis. One then inspects the basis $B$ to determine whetger $v$ has been recovered; if so, the original problem can be solved efficiently

This section illustrates this methodology through six applications of the LLL algorithm. The first application is the dual attack on SIS$_2$ discussed previously in $\S 3.3$ The third application, discussed in $\S 12.3$, concerns the discovery of integer relations among real numbers. This problem is mainly of theoretical intereest and may be skipped by readers whose primary focus is cryptographic applications. The fourth application, simultaneous Diophantine approximation, presented in $\S 12.4$, arises naturally in numerous cryptanalysis setttings. The fifth applications, described in $\S 12.5$, is a concrete side-channel attack on the ECDSA signature scheme. Lastly, $\S 12.6$ introduces a technique based on LLL for finding small roots of a univariate polynomial modulo a composite integer with unknown factorization; this technique has found numerous applications are explored in the Exercises including solving approximate CVP (Exercise 12.5 and 12.6), solving the subset sum problem (Exercise 12.13), and writing a prime as a sum of four squares (Exercise 12.14)

## 12.1 Primal attack on short-secret LWE
Consider an ss-LWE($m,n,q,B)$ instance $(A,t)$ (Definition 4.7), where $A \in_R \mathbb{Z}_q^{m \times n}, s \in_R [-B, B]^n, e \in_R [-B, B]^m$, and $t = As + r \pmod{q}$. The goal is to recover $s$ and $e$.

Recall the primal the primal attack on ss-LWE from $\S 11.6$. The vector $x = (e,s,1) \in \mathbb{Z}^{m+n+1}$ belongs to the $(m + n + 1)$-dimensional lattice $L_A$ of volume $q^m$ with basis matrix
$$
\begin{bmatrix}
q I_m & -A & t \\
0 & I_n & 0 \\
0 & 0 & 1 
\end{bmatrix}
$$

The expected value of the square of a component of either $e$ or $s$ is 
$$
\frac{1}{2B + 1} \sum_{i = -B}{B} i^2
= \frac{2B(B + 1)(2B + 1)}{6(2B + 1)} 
= \frac{B(B+1)}{3}
\approx \frac{B ^ 2}{3}
$$

Hence, the expected length of the target vector $x = (e, s, 1)$ is 
$$
|| x ||
\approx \sqrt{(m + n) B ^ 2 / 3 + 1}
\approx B\sqrt{(m + n ) / 3}
$$

On the other hand, by the Gaussian heuristic (8), the expected length of a shortest nonzero vector in $L_A$ is approximately
$$
\sqrt{\frac{m + n + 1}{2 \pi e}} q ^ {\frac{m}{m + n + 1}}
$$

Therefore, if 
$$
B \sqrt{\frac{m+n}{3}}
\ll \sqrt{\frac{m + n + 1}{2 \pi e}} q ^ {\frac{m}{m+n+1}}
$$

then $\pm x$ are expected to be the shortest nonzero vectors in $L_A$, and so can likely be determined by finding a sufficiently reduced basis of $L_A$

**Example 12.1** *(primal attack on short-secret LWE)* Let $m = 5$, $n = 3$, $q = 7919$, and $B = 100$,$^{25}$ and consider the ss-LWE($m, n, q, B$) instance $(A, t)$ where
$$
A = \begin{bmatrix} 306 & 7354 & 1517 \\ 5470 & 4491 & 670 \\ 6522 & 3601 & 5578 \\ 7427 & 917 & 607 \\ 3855 & 7914 & 896 \end{bmatrix} \quad \text{and} \quad t = \begin{bmatrix} 5891 \\ 4669 \\ 6299 \\ 4043 \\ 5973 \end{bmatrix}.
$$

A basis matrix for the associated 9-dimensional lattice $L_A$ is
$$
\begin{bmatrix}
7919 & 0 & 0 & 0 & 0 & 7613 & 565 & 6402 & 5891 \\
0 & 7919 & 0 & 0 & 0 & 2449 & 3428 & 7249 & 4669 \\
0 & 0 & 7919 & 0 & 0 & 1397 & 4318 & 2341 & 6299 \\
0 & 0 & 0 & 7919 & 0 & 492 & 7002 & 7312 & 4043 \\
0 & 0 & 0 & 0 & 7919 & 4064 & 5 & 7023 & 5973 \\
0 & 0 & 0 & 0 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0 & 1 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 & 0 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 1
\end{bmatrix}.
$$

---
$^{25}\text{In this example, the parameters } m, n, q \text{ and } B \text{ do not satisfy the Gaussian heuristic condition (121)}$

The LLL algorithm finds the following LLL-reduced basis of $L_A$:
$$
\begin{align}
b_1 & = (-19, 33, -80, -20, -8, 53, 48, -62, 1)    \\
b_2 & = (-14, 30, 6, 44, -11, -11, 89, 25, 39)     \\
b_3 & = (-52, -94, 87, 15, 12, -29, 30, -17, 45)   \\
b_4 & = (43, 6, -19, -114, -30, -28, 29, -65, 57)  \\
b_5 & = (101, -34, 18, -31, -17, 21, 91, 107, -54) \\
b_6 & = (-46, 31, 91, -69, -126, -14, 31, 61, 12)  \\
b_7 & = (-20, -6, -119, 16, 3, -111, -76, 47, 19)  \\
b_8 & = (-83, 46, 13, -28, 80, -61, -20, 34, -135) \\
b_9 & = (-11, -57, 89, 4, -72, -76, 58, -35, -118) \\
\end{align}
$$

The basis vector $b_1$ is a potential choice for the target vector $x$, since its last coordinate is $1$. The ss-LWE solution $(s, e)$ is then extracted from $b_1$:
$$
s = 
\begin{bmatrix} 
53 \\ 48 \\ -62 
\end{bmatrix}, \quad 
e = 
\begin{bmatrix} 
-19 \\ 33 \\ -80 \\ -20 \\ -8 
\end{bmatrix}.
$$

# Hardness of LWE
## 4.4 Hardness of LWE
This section describes three attacks on LWE and briefly discusses the average-case hardness of LWE. 

### 4.4.1 Primal attack
Consider an LWE instance $(A, b)$ with $b = As + e \pmod{q}$, and define $y = b - e \in L_A$. If we are able to determine $y$ from $(A, b)$, then the secret vector $s$ could be efficiently recovered by solving the overdetermined system of linear equations $As = y \pmod{q}$.

Since the error vector satisfies $e \in [-B, B] ^ m$, we have 
$$
|| b - y ||_2 = ||e ||_2 \le \sqrt{m} B
$$

In other words, the lattice vector $y$ is close to the target vector $b$. This observation naturally leads to a connection between LWE and the Bounded Distance Decoding (BDD) problem, which seeks a lattice vector that is close to a given target vector

**Definition 4.19** The *Bounded Decoding Problem*, denoed BDD$_\alpha$, is defined as follows : Given a lattice $L = L(D) \subseteq \mathbb{R} ^ m$ and a vector $b \in \mathbb{R} ^ m$ with the guarantee that there is a unique $y \in L$ within distance $\alpha$ of $b$, find $y$.

BDD$_\alpha$ can be seen as a promise version CVP$_\gamma$ (Definition 2.23). We next use *Kannan's embedding technique* (see also Exercise 12.6) to reduce BDD$_\alpha$ to unique SVP (uSVP) under the assumption that
$$
\alpha < \lambda_1(L) / \sqrt{2}
$$

This strategy of reducing LWE to na instance of uSVP is known as the *primal attack* on LWE. An example of the promal attack on the short-secret variant of LWE is pre/sented in $\S 12.1$.

Define 
$$
\begin{align}
& D' =
\begin{bmatrix}
D & -b \\
0 & a \\
\end{bmatrix} \in \mathbb{R} ^ {(m + 1) \times (m + 1)} \\
\text{ and } 
& L' = L(D') = \left\{ 
    \begin{bmatrix}
v -cb \\
c\alpha \\
\end{bmatrix} : v \in :(D) \text{ and } c \in \mathbb{Z}
\right\}
\end{align}
$$

Notice that for $(v, c) = (y, 1)$ we obtain the lattice vector
$$
\tilde{v} =
\begin{bmatrix}
y - b \\
\alpha
\end{bmatrix} \in L' 
\text{ with }
|| \tilde{v} ||_2 = \sqrt{|| y - b||_2 ^ 2 + \alpha ^ 2} \le \sqrt{2} \alpha
$$

Thus, $\lambda_1(L') \le \sqrt{2} \alpha < \lambda_1(L)$ by (13)

Now, let
$$
v' = 
\begin{bmatrix}
v - cb \\ c \alpha
\end{bmatrix} \in L'
$$

be a shortest nonzero vector, i.e., $|| v'||_2 = \lambda_1(L')$. We can rule out several possibilities for $c$. If $c = 0$, then
$$
||v'||_2 = ||v||_2 \ge \lambda_1(L) > \lambda_1(L')
$$

a contradiction. If $|c| \ge 2$, then
$$
||v'||_2 \ge 2\alpha > \sqrt{2}\alpha \ge \lambda_1(L')
$$

also a contradiction. Hence, the only possibilities are $c = \pm 1$. Suppose that $c = 1$, so
$$
v' = 
\begin{bmatrix}
v - b \\
\alpha
\end{bmatrix}
$$

for some $v \in L$. (The case $c = -1$ is similar, except for the signs.) If $v \neq y$, then $|| v - b||_2 > || y - b||_2$ implying that
$$
||v'||_2 = \sqrt{||v-b||_2 ^ 2 + \alpha^2} > \sqrt{||y - b||_2^2 + \alpha ^ 2} = ||\tilde{v}||
$$

this contradicts the assumption that $v'$ is a nonzero vector of shortest length in $L'$. We conclude that $\pm \tilde{v}$ are the only vectors of length $\lambda_1(L')$ in $L'$, and solving SVP in $L'$ immediately yields the BDD solution $y$.

### 4.4.2 Dual attack
This attack reduces DLWE to SIS$_2$ (Definition 3.13), which is then solved using the dual attack described in $\S 3.3.1$. Let $(A, c)$ be a DLWE($m,n,q,B$) instance, where either $c = b$ or $c = r$ (see Definition 4.5). Select a positive integer $\beta$ such that 
$$
\beta B \sqrt{m} \ll q / 4
$$

Applying the SIS$_2$ dual attack to obtain a nonzero vector $x \in \mathbb{Z}^m$ such that $A^Tx = 0 \pmod{q}$ and $||x||_2 \le \beta$. If $(A, c)$ is an LWE instance, so that $c = As + e \pmod{q}$ for some error vector $e \in [-B, B] ^ m$, then
$$
c ^ Tx = s^T A^T x + e^T x = e^T x \pmod{q}
$$

Since both $||e||_2 \le B\sqrt{m}$ and $||x||_2 \le \beta$, the Cauchy-Schwarz inequality implies that 
$$
|e^T x | \le \beta B \sqrt{m} \ll q/4
$$

Hence 
$$
| c^T \operatorname{mods} q| = | e^T x \operatorname{mods} q | \ll q/4
$$

In constrast, if $(A, c)$ is a random instance, so that $c$ is uniformly random, then one expects that 
$$
| c^T \operatorname{mods} q | \approx q / 4
$$

Consequently, the value $v = | c ^ T x \operatorname{mods} q |$ can be used to distinguish LWE instances

### Arora-Ge attack
The Arora-Ge attack on LWE runs in polynomial time when the error bound $B$ is fixed. However, it is inefficient because its running time function is a polynomial of very high degree in $n$. Furthermore, the attack is ineffective against LWE instance arising in Kyber and Dilithium since it requires a large number of LWE samples ($m \gg n ^ {2B + 1}$), whereas in Kyber and Dilithium one has $m \approx n$

We first treat the case $B =  1$. Suppose that $m \gg n ^ 3$, and let $(s, e)$ be the solution to an LWE($m,n,q,1$) instance $(A, b)$. For each $1 \le \ell \le m$, we have
$$
a_\ell^T - b_\ell = e_\ell
$$

where $a_\ell^T$ denotes the $\ell$-th row of $A$, and $e_\ell$ and $b_\ell$ denote the $\ell$-th components of $e$ and $b$, respectively. Since $e_\ell \in \{-1, 0, 1\}$, it follows that
$$
(a_\ell ^ T - b_\ell - 1) \cdot (a_\ell^T  s - b_\ell) \cdot (a_\ell ^ T s - b_\ell + 1) = 0
$$

Viewing the components $s_1, s_2, \cdots, s_n$ of $s$ as variables over $\mathbb{Z}_q$, equation (14) can be expanded into the form
$$
\sum_{1 \le i \le j \le k \le n} a_{ijk}s_is_js_k +
\sum_{1 \le i \le j \le n} \beta_{ij}s_is_j +
\sum_{1 \le i \le n} \gamma_i s_i = c_\ell
$$

where the coefficients $\alpha_{ijk}, \beta_{ij}, \gamma_i$ and $c_\ell$ are known elements of $\mathbb{Z}_q$. This nonlinear system of equations can be solved using the method of *linearization*

For each $1 \le i \le j \le k \le n$, introduce new variables :
$$
x_{ijk} = s_i s_j s_k, y_{ij} = s_i s_j, z_i = s_i
$$

Equation (15) then becomes
$$
\sum_{1 \le i \le j \le k \le n} \alpha_{ijk}x_{ijk} +
\sum_{1 \le i \le j \le n} \beta_{ij}y_{ij} +
\sum_{1 \le i \le n} \gamma_iz_i = c_\ell
$$

Notice that (16) is a linear equation in $N = \binom{n+2}{3} + \binom{n+1}{2} + n$ variables, and there is one such equation for each $1 \le \ell \le m$. Since $m \gg n^3 > N$ for all $n \ge 3$, we have an overdetermined system of $m$ linear equations over $\mathbb{Z}_q$, which can be solved efficiently. Since $z_i = s_i$, the solution immediately yields the secret $s$.

Because the linear algebra step takes cubic time, the running time of the Arora-Ge attack is 
$$
O(N ^ 3) = O(n ^ 9)
$$

More generally, for arbitrary fixed $B$. the same linearization approach applies with monomials of degree up to $2B + 1$, yielding $)(n ^ {2 B + 1})$ variables. The running time is then 
$$
O((n ^ {2B+1})^3) = O(n ^ {6B + 3})
$$

provided that $m \gg n ^ {2B + 1}$

### 4.4.4 Average-case hardness of LWE
As with SIS, it is reasonable to conjecture that LWE is hard in the *worst case*. However, LWE instances are generated by selecting $A$ and $s$ uniformly at random and $e$ from the error distribution. For cryptographic applications, it is therefore crucial to establish *average-case hardness*, namely that every efficient algorithm succeeds only with negligible probability over the random choice of $(A, s, e)$

In his seminal 2005 work, Regev proved that LWE is hard *on average* against quantum attacks, assuming that approx-SIVP is quantum hard (i.e., intractable on quantum as well as classical computers) evidence for the average-case hardness of LWE, since it is reasonable to assume that approx-SIVP is quantum hard in the worst case, at least for relatively small approxomation factors. As with Ajtai's reduction for SIS ($\S 3.3.2$), Regev's result is asymtotic and non-tight, and thus does not directly yield concrete parameter choices for practical cryptosystems

# Exercises that relates to these sections
## Exercise 12.5 (*Babai's rounding algorithm*)
Let $L = L(B) \subseteq \mathbb{Z}^n$ be a full-rank integer lattice, and let $t \in \mathbb{Z}^n$ be a target vector. Babai’s rounding algorithm for approximate CVP proceeds as follows. First, compute an LLL-reduced basis $\tilde{B} = [\tilde{b}_1, \dots, \tilde{b}_n]$ of $L$. Next, express $t = \sum_{i=1}^n t_i \tilde{b}_i$ with $t_i \in \mathbb{R}$. The algorithm then outputs the lattice vector $x = \sum_{i=1}^n \lfloor t_i \rceil \tilde{b}_i$.

(a) Suppose that $L$ is given with an orthogonal basis. Show that in this case, Babai’s rounding algorithm solves CVP exactly, i.e., with approximation factor $\gamma = 1$.

(b) ($\dagger$) For each of the following pairs $(B, t)$, apply Babai’s rounding algorithm to find a lattice vector $x \in L(B)$ that is close to $t$.

(i)
$$
B = \begin{bmatrix}
-84 & 7 & 41 & -80 \\
85 & -57 & -23 & 36 \\
-4 & 86 & -53 & -80 \\
81 & -69 & 1 & 57
\end{bmatrix}, \quad
t = \begin{bmatrix}
-1576 \\
1520 \\
-1276 \\
1718
\end{bmatrix}.
$$

(ii)
$$
B = \begin{bmatrix}
10 & 14 & 14 & -81 & 93 \\
72 & 43 & 71 & -61 & 39 \\
-30 & -35 & 24 & 6 & 29 \\
-49 & 25 & 36 & 36 & -83 \\
-22 & -34 & 29 & 64 & -27
\end{bmatrix}, \quad
t = \begin{bmatrix}
275 \\
209 \\
26 \\
204 \\
-311
\end{bmatrix}.
$$

(iii)
$$
B = \begin{bmatrix}
2 & -14 & -83 & 99 & 49 & -11 \\
-15 & 87 & 73 & 76 & 94 & -56 \\
95 & -28 & 88 & 16 & -41 & -92 \\
-88 & -19 & 83 & 2 & -36 & -49 \\
-35 & -59 & 48 & 1 & 15 & -32 \\
-11 & -43 & 47 & 50 & 22 & -32
\end{bmatrix}, \quad
t = \begin{bmatrix}
-608 \\
-1323 \\
686 \\
-809 \\
-408 \\
-530
\end{bmatrix}.
$$

### Solutions
#### Exercise 12.5(a)

**Claim.** If $B=[b_1,\ldots,b_n]$ is an orthogonal basis of $L$, then Babai's rounding algorithm solves CVP exactly.

**Proof.**

Since $B$ is a basis of $\mathbb R^n$, every target vector $t$ can be written uniquely as

$$
t=\sum_{i=1}^n t_i b_i,
\qquad t_i\in\mathbb R.
$$

Every lattice vector $v\in L$ has the form

$$
v=\sum_{i=1}^n z_i b_i,
\qquad z_i\in\mathbb Z.
$$

Since the basis vectors are pairwise orthogonal,

$$
\begin{aligned}
\|t-v\|^2
&=\left\|\sum_{i=1}^n(t_i-z_i)b_i\right\|^2\\
&=\sum_{i=1}^n(t_i-z_i)^2\|b_i\|^2.
\end{aligned}
$$

Each term depends only on $z_i$. Therefore, minimizing $\|t-v\|^2$ is equivalent to independently minimizing

$$
(t_i-z_i)^2
$$

over all integers $z_i$.

The minimum is attained by choosing

$$
z_i=\lfloor t_i\rceil,
$$

where $\lfloor\cdot\rceil$ denotes rounding to the nearest integer.

Hence the closest lattice vector is

$$
\boxed{
v=\sum_{i=1}^n\lfloor t_i\rceil b_i.
}
$$

This is exactly the vector output by Babai's rounding algorithm, because LLL may return the already orthogonal basis (up to reordering and signs).

Therefore, Babai's rounding algorithm solves CVP exactly and has approximation factor

$$
\boxed{\gamma=1.}
$$

#### Exercise 12.5(b)

For each instance, apply LLL to the columns of $B$, obtaining a reduced basis $\widetilde B$.

Compute

$$
c=\widetilde B^{-1}t,
\qquad
z=\lfloor c\rceil,
\qquad
x=\widetilde Bz.
$$

##### (i)

One LLL-reduced basis is

$$
\widetilde B=
\begin{pmatrix}
-5&-31&-37&-54\\
18&-13&-26&67\\
24&5&-23&-61\\
-14&27&-25&16
\end{pmatrix}.
$$

Expressing $t$ in this basis gives approximately

$$
c\approx
\begin{pmatrix}
-11.042\\
28.304\\
-16.012\\
24.931
\end{pmatrix}.
$$

Rounding coordinatewise,

$$
z=
\begin{pmatrix}
-11\\28\\-16\\25
\end{pmatrix}.
$$

Thus,

$$
\boxed{
x=\widetilde Bz=
\begin{pmatrix}
-1571\\1529\\-1281\\1710
\end{pmatrix}.
}
$$

The residual is

$$
t-x=
\begin{pmatrix}
-5\\-9\\5\\8
\end{pmatrix}.
$$

Therefore,

$$
\boxed{\|t-x\|^2=195,\qquad \|t-x\|=\sqrt{195}.}
$$

In the original basis,

$$
x=B
\begin{pmatrix}
8\\-8\\-3\\9
\end{pmatrix}.
$$

##### (ii)

One LLL-reduced basis is

$$
\widetilde B=
\begin{pmatrix}
26&-30&-42&-15&3\\
21&8&30&24&26\\
0&5&-30&-29&53\\
-22&-52&-5&17&41\\
3&9&-28&36&-10
\end{pmatrix}.
$$

The coordinates of $t$ in this basis are approximately

$$
c\approx
\begin{pmatrix}
7.580\\-7.157\\4.598\\-3.371\\1.924
\end{pmatrix}.
$$

Rounding gives

$$
z=
\begin{pmatrix}
8\\-7\\5\\-3\\2
\end{pmatrix}.
$$

Therefore,

$$
\boxed{
x=\widetilde Bz=
\begin{pmatrix}
259\\242\\8\\194\\-307
\end{pmatrix}.
}
$$

The residual is

$$
t-x=
\begin{pmatrix}
16\\-33\\18\\10\\-4
\end{pmatrix}.
$$

Hence,

$$
\boxed{\|t-x\|^2=1785,\qquad \|t-x\|=\sqrt{1785}.}
$$

In the original basis,

$$
x=B
\begin{pmatrix}
-2\\-5\\2\\-12\\-7
\end{pmatrix}.
$$

##### (iii)

One LLL-reduced basis is

$$
\widetilde B=
\begin{pmatrix}
-50&-44&36&55&-94&-4\\
18&-19&69&57&17&22\\
-57&23&29&39&-4&15\\
-38&-25&19&-23&34&-101\\
14&29&-73&30&16&-50\\
-28&-61&-15&-11&15&22
\end{pmatrix}.
$$

The coordinates of $t$ are approximately

$$
c\approx
\begin{pmatrix}
-11.660\\
18.805\\
-1.677\\
-13.175\\
-4.857\\
8.792
\end{pmatrix}.
$$

Rounding gives

$$
z=
\begin{pmatrix}
-12\\19\\-2\\-13\\-5\\9
\end{pmatrix}.
$$

Therefore,

$$
\boxed{
x=\widetilde Bz=
\begin{pmatrix}
-589\\-1343\\711\\-837\\-391\\-527
\end{pmatrix}.
}
$$

The residual is

$$
t-x=
\begin{pmatrix}
-19\\20\\-25\\28\\-17\\-3
\end{pmatrix}.
$$

Hence,

$$
\boxed{\|t-x\|^2=2468,\qquad \|t-x\|=\sqrt{2468}.}
$$

In the original basis,

$$
x=B
\begin{pmatrix}
9\\-2\\-2\\-6\\-4\\1
\end{pmatrix}.
$$

## Exercise 12.6 (*Kannan’s embedding technique*)
Let $L = L(B) \subseteq \mathbb{Z}^n$ be a full-rank integer lattice, and let $t \in \mathbb{Z}^n$ be a target vector. Let $v \in L$ be a lattice vector that is closest to $t$, and define $d = v - t$. Let $Q = \|d\|$ and suppose that $Q < \lambda_1(L)/\sqrt{2}$.

(a) Prove that $(d, Q)$ is a shortest nonzero vector in the lattice $L' \subseteq \mathbb{Z}^{n+1}$ with basis matrix
$$
B' = \begin{bmatrix}
B & -t \\
0 & Q
\end{bmatrix}.
$$

(b) The result in (a) suggests the following algorithm which, given $B$ and $t$, attempts to find a vector $v \in L(B)$ that is close to $t$.
For $M = 1, 2, 3, \dots$, let $L_M$ be the lattice with basis matrix
$$
B_M = \begin{bmatrix}
B & -t \\
0 & M
\end{bmatrix}.
$$

Apply the LLL algorithm to find a reduced basis $\tilde{B}_M$ for $L_M$. If $\tilde{B}_M$ has a vector of the form $(d, M)$, then output $v = d + t$ (and stop).
Show that $v \in L$, and explain why $v$ can be expected to be close to $t$ when the algorithm terminates.

(c) ($\dagger$) For the $(B, t)$ pairs listed in Exercise 12.5(b), use the method in (b) to find a vector $v \in L(B)$ that is close to $t$. Compare your results with the vectors found using Babai’s rounding method.

### Solutions
#### Exercise 12.6(a)

**Claim.** If $d=v-t$, where $v$ is a closest lattice vector to $t$, and

$$
Q=\|d\|<\frac{\lambda_1(L)}{\sqrt2},
$$

then $(d,Q)$ is a shortest nonzero vector of the embedded lattice $L'$.

**Proof.**

The embedded lattice has basis

$$
B'=
\begin{pmatrix}
B&-t\\
0&Q
\end{pmatrix}.
$$

Every vector $w'\in L'$ can be written as

$$
w'=(w-kt,kQ),
$$

where $w\in L$ and $k\in\mathbb Z$.

Since $v\in L$, choosing $w=v$ and $k=1$ gives

$$
(d,Q)=(v-t,Q)\in L'.
$$

Its squared norm is

$$
\|(d,Q)\|^2=\|d\|^2+Q^2=2Q^2.
$$

We show that every nonzero vector in $L'$ has norm at least $\sqrt2Q$.

**Case 1: $k=0$.**

Then $w'=(w,0)$, where $w\in L\setminus\{0\}$.

Thus,

$$
\|w'\|=\|w\|\ge\lambda_1(L)>\sqrt2Q.
$$

**Case 2: $|k|\ge2$.**

We have

$$
\begin{aligned}
\|w'\|^2
&=\|w-kt\|^2+k^2Q^2\\
&\ge k^2Q^2\\
&\ge4Q^2>2Q^2.
\end{aligned}
$$

Therefore,

$$
\|w'\|>\sqrt2Q.
$$

**Case 3: $|k|=1$.**

If $k=1$, then $w\in L$. Since $v$ is a closest lattice vector to $t$,

$$
\|w-t\|\ge\|v-t\|=Q.
$$

Hence,

$$
\|w'\|^2=\|w-t\|^2+Q^2\ge2Q^2.
$$

If $k=-1$, use $-w\in L$ to obtain

$$
\|w+t\|=\|-w-t\|\ge Q.
$$

Again,

$$
\|w'\|^2\ge2Q^2.
$$

Therefore every nonzero vector $w'\in L'$ satisfies

$$
\|w'\|\ge\sqrt2Q=\|(d,Q)\|.
$$

Consequently,

$$
\boxed{(d,Q)\text{ is a shortest nonzero vector of }L'.}
$$

#### Exercise 12.6(b)

**Claim.** If the algorithm outputs $v=d+t$ from a reduced basis vector $(d,M)$, then $v\in L$.

**Proof.**

By construction, every vector in the embedded lattice $L_M$ has the form

$$
(w-kt,kM),
$$

where $w\in L$ and $k\in\mathbb Z$.

Suppose the algorithm finds a basis vector of the form

$$
(d,M).
$$

Comparing the last coordinates gives

$$
kM=M.
$$

Since $M>0$, we obtain $k=1$.

Therefore,

$$
d=w-t
$$

for some $w\in L$.

Consequently,

$$
\boxed{v=d+t=w\in L.}
$$

This proves that every output is a valid lattice vector.

**Why should $v$ be close to $t$?**

Observe that

$$
\|v-t\|=\|d\|.
$$

The squared norm of the corresponding embedded vector is

$$
\|(d,M)\|^2=\|d\|^2+M^2.
$$

Thus, when LLL finds a short vector $(d,M)$, its first component $d$ is also expected to be short.

If $v^*$ is a closest lattice vector to $t$, then

$$
(v^*-t,M)\in L_M
$$

and

$$
\|(v^*-t,M)\|^2
=\operatorname{dist}(t,L)^2+M^2.
$$

Hence the embedded lattice contains a relatively short vector corresponding to the CVP solution.

By Exercise 12.6(a), when

$$
M=\operatorname{dist}(t,L)
<\frac{\lambda_1(L)}{\sqrt2},
$$

the corresponding embedded vector is a shortest vector.

Therefore, LLL can be expected to recover a vector associated with a good CVP approximation when the target is sufficiently close to the lattice.

However, LLL only approximates SVP, so the method does not guarantee recovery of the closest vector in every instance.

#### Exercise 12.6(c)

For each instance, construct

$$
B_M=
\begin{pmatrix}
B&-t\\
0&M
\end{pmatrix},
\qquad M=1,2,\ldots
$$

and apply LLL until a reduced basis contains a vector of the form $(d,M)$.

The output is $v=d+t$.

##### (i)

For $M=1$, an LLL-reduced basis contains

$$
(d,1)=(5,9,-5,-8,1).
$$

Therefore,

$$
v=d+t
=
\begin{pmatrix}
-1571\\1529\\-1281\\1710
\end{pmatrix}.
$$

Furthermore,

$$
\|v-t\|^2
=5^2+9^2+(-5)^2+(-8)^2
=\boxed{195}.
$$

This agrees with Babai's rounding result.

##### (ii)

For $M=3$, an LLL-reduced basis contains

$$
(d,3)=(0,-18,12,17,29,3).
$$

Therefore,

$$
\boxed{
v=d+t=
\begin{pmatrix}
275\\191\\38\\221\\-282
\end{pmatrix}.
}
$$

The squared distance is

$$
\begin{aligned}
\|v-t\|^2
&=0^2+(-18)^2+12^2+17^2+29^2\\
&=\boxed{1598}.
\end{aligned}
$$

This improves upon the result of Babai's rounding algorithm, whose squared distance is $1785$.

##### (iii)

For $M=1$, an LLL-reduced basis contains

$$
(d,1)=(19,-20,25,-28,17,3,1).
$$

Therefore,

$$
\boxed{
v=d+t=
\begin{pmatrix}
-589\\-1343\\711\\-837\\-391\\-527
\end{pmatrix}.
}
$$

Its squared distance is

$$
\begin{aligned}
\|v-t\|^2
&=19^2+(-20)^2+25^2+(-28)^2\\
&\quad+17^2+3^2\\
&=\boxed{2468}.
\end{aligned}
$$

This agrees with Babai's rounding result.

### Comparison

| Instance | Babai squared distance | Kannan squared distance |
|---|---:|---:|
| (i) | 195 | 195 |
| (ii) | 1785 | 1598 |
| (iii) | 2468 | 2468 |

Thus, in these computations, Kannan's embedding technique produces an equally good result in (i) and (iii), and a better result in (ii).

## Exercise 12.13
The *subset sum problem* is the following. Fix positive integers $k$ and $n$. Select $a_i \in_R [1, 2^k - 1]$ and $e_i \in_R \{0, 1\}$ for $1 \leq i \leq n$, and define $s = \sum_{i=1}^n e_i a_i$. Given $a = (a_1, \dots, a_n)$ and $s$, the problem is to determine $x_1, \dots, x_n \in \{0, 1\}$ such that $\sum_{i=1}^n a_i x_i = s$.
*Note:* The *density* of $a$ is $d = n/k$. If $d \ll 1$, then one expects that the subset sum problem has a unique solution, namely $e = (e_1, \dots, e_n)$.
Suppose now that $d < 0.6463$. Then the subset sum problem can be solved (with high probability) using the lattice-based method outlined below.
We will suppose, without loss of generality, that $0 < \sum_{i=1}^n e_i \leq \frac{1}{2}n$. Select an integer $N > \sqrt{n}$, and define the $(n + 1)$-dimensional integer lattice $L = L(B)$ with basis matrix
$$
B = \begin{bmatrix}
1 & 0 & 0 & \dots & 0 & 0 \\
0 & 1 & 0 & \dots & 0 & 0 \\
0 & 0 & 1 & \dots & 0 & 0 \\
0 & 0 & 0 & \dots & 1 & 0 \\
N a_1 & N a_2 & N a_3 & \dots & N a_n & N s
\end{bmatrix}_{(n+1) \times (n+1)}.
$$

(a) Let $v = (e_1, \dots, e_n, 0)$. Prove that $v \in L$ and $\|v\| \leq \sqrt{n/2}$.

(b) Using the Gaussian Heuristic, give an informal argument that $v$ can be expected to be a lattice vector of shortest nonzero length. Hence, one can expect that $v$ appears as a basis vector in an LLL-reduced basis of $L$.

(c) ($\dagger$) Use this LLL-based method to solve the following instances of subset sum:
(i) $a = (491761, 618427, 742119, 526658, 100492, 607921, 945509, 570458, 654371, 381711)$, $s = 1899948$.
(ii) $a = (551012, 435750, 764101, 642331, 28000, 882705, 994024, 530149, 192346, 711419)$, $s = 2584681$.

### Solutions

#### Exercise 12.13(a)

**Claim.** Let $v=(e_1,\ldots,e_n,0)$. Then

$$
v\in L
\qquad\text{and}\qquad
\|v\|\le\sqrt{\frac n2}.
$$

**Proof.**

Recall that the lattice $L$ has basis

$$
B=
\begin{pmatrix}
I_n&0\\
Na_1\ \cdots\ Na_n&Ns
\end{pmatrix}.
$$

Since the subset sum instance satisfies

$$
\sum_{i=1}^n e_i a_i=s,
$$

consider the integer coefficient vector

$$
z=
\begin{pmatrix}
e_1\\
\vdots\\
e_n\\
-1
\end{pmatrix}
\in\mathbb Z^{n+1}.
$$

Then

$$
Bz=
\begin{pmatrix}
e_1\\
\vdots\\
e_n\\
N\sum_{i=1}^n a_ie_i-Ns
\end{pmatrix}
=
\begin{pmatrix}
e_1\\
\vdots\\
e_n\\
0
\end{pmatrix}
=v.
$$

Hence,

$$
\boxed{v\in L.}
$$

Furthermore, since $e_i\in\{0,1\}$, we have $e_i^2=e_i$.

Thus,

$$
\begin{aligned}
\|v\|^2
&=\sum_{i=1}^n e_i^2\\
&=\sum_{i=1}^n e_i\\
&\le\frac n2,
\end{aligned}
$$

where the last inequality follows from the assumption in the question.

Taking square roots,

$$
\boxed{\|v\|\le\sqrt{\frac n2}.}
$$

#### Exercise 12.13(b)

**Claim.** By the Gaussian heuristic, the solution vector $v$ can be expected to be unusually short in $L$. Hence, one can expect $v$ to appear among the vectors of an LLL-reduced basis.

**Argument.**

The lattice has dimension

$$
m=n+1.
$$

Since its basis matrix is block triangular,

$$
\det(B)=Ns.
$$

Therefore,

$$
\boxed{\det(L)=Ns.}
$$

The Gaussian heuristic predicts that a typical lattice with dimension $m$ and determinant $\det(L)$ has shortest-vector length approximately

$$
\lambda_1(L)
\approx
\sqrt{\frac{m}{2\pi e}}\det(L)^{1/m}.
$$

Substituting $m=n+1$ gives

$$
\boxed{
\lambda_{\mathrm{GH}}(L)
\approx
\sqrt{\frac{n+1}{2\pi e}}
(Ns)^{1/(n+1)}.
}
$$

On the other hand, by part (a),

$$
\|v\|\le\sqrt{\frac n2}.
$$

For a random subset-sum instance with $k$-bit coefficients, we expect $s$ to be of order $2^k$, up to factors depending on $n$.

Consequently,

$$
(Ns)^{1/(n+1)}
\approx
N^{1/(n+1)}2^{k/(n+1)}
$$

up to polynomial factors.

Since the density is

$$
d=\frac nk,
$$

we have

$$
\frac{k}{n+1}
=\frac{n}{d(n+1)}
\approx\frac1d.
$$

Hence,

$$
\lambda_{\mathrm{GH}}(L)
\approx
\sqrt{\frac{n+1}{2\pi e}}
N^{1/(n+1)}2^{1/d},
$$

up to polynomial factors.

Thus, when $d$ is sufficiently small, the Gaussian heuristic predicts that ordinary lattice vectors are relatively long, whereas the subset-sum solution vector satisfies

$$
\|v\|\le\sqrt{\frac n2}.
$$

Therefore, $v$ is expected to be an unusually short lattice vector.

LLL is designed to find short, nearly orthogonal lattice basis vectors. Consequently, when the planted solution is sufficiently distinguished from other short vectors, LLL can often reveal $v$ (or $-v$) as a basis vector.

Once $v$ is recovered, its first $n$ coordinates give the subset-sum solution

$$
\boxed{(e_1,\ldots,e_n).}
$$

**Remark.** The Gaussian heuristic gives an informal, probabilistic explanation, not a rigorous guarantee. The threshold $d<0.6463$ comes from a more detailed low-density subset-sum analysis; the simple Gaussian-heuristic argument alone does not establish this precise constant.

#### Exercise 12.13(c)

We solve the subset-sum instances using the LLL-based lattice construction.

Choose $N=1000>\sqrt{10}$ and construct

$$
B=
\begin{pmatrix}
I_{10}&0\\
Na_1\ \cdots\ Na_{10}&Ns
\end{pmatrix}.
$$

Apply LLL to the lattice basis. Search for a reduced basis vector of the form

$$
(e_1,\ldots,e_{10},0),
\qquad e_i\in\{0,1\},
$$

or its negative.

##### (i)

Given

$$
\begin{aligned}
a=(&491761,618427,742119,526658,100492,\\
&607921,945509,570458,654371,381711)
\end{aligned}
$$

and

$$
s=1899948.
$$

LLL produces a reduced basis containing

$$
(0,-1,0,-1,-1,0,0,0,-1,0,0).
$$

Negating this vector gives the solution

$$
\boxed{
e=(0,1,0,1,1,0,0,0,1,0).
}
$$

**Verification.**

The selected numbers are

$$
618427,\quad526658,\quad100492,\quad654371.
$$

Their sum is

$$
\begin{aligned}
618427+526658+100492+654371
=1899948=s.
\end{aligned}
$$

Thus the solution is correct.

Moreover,

$$
\|e\|^2=4,
\qquad
\boxed{\|e\|=2.}
$$

##### (ii)

Given

$$
\begin{aligned}
a=(&551012,435750,764101,642331,28000,\\
&882705,994024,530149,192346,711419)
\end{aligned}
$$

and

$$
s=2584681.
$$

LLL produces a reduced basis containing

$$
(-1,0,-1,0,-1,0,0,-1,0,-1,0).
$$

Negating it yields

$$
\boxed{
e=(1,0,1,0,1,0,0,1,0,1).
}
$$

**Verification.**

The selected numbers are

$$
551012,\quad764101,\quad28000,\quad530149,\quad711419.
$$

Their sum is

$$
\begin{aligned}
&551012+764101+28000\\
&\qquad+530149+711419\\
&=2584681=s.
\end{aligned}
$$

Thus the solution is correct.

Moreover,

$$
\|e\|^2=5,
\qquad
\boxed{\|e\|=\sqrt5.}
$$

### Final answers

$$
\boxed{
\begin{aligned}
\text{(i)}\quad
e&=(0,1,0,1,1,0,0,0,1,0),\\[2mm]
\text{(ii)}\quad
e&=(1,0,1,0,1,0,0,1,0,1).
\end{aligned}
}
$$

## Exercise 12.14
Let $p$ be an odd prime. Lagrange’s Theorem states that $p$ can be written as a sum of four squares (and thus, so can every positive integer). This exercise develops an efficient method to compute this representation.

(a) Prove that there exist integers $u, v \in [0, p - 1]$ such that $u^2 + v^2 \equiv -1 \pmod p$.
*Hint:* Show that the sets $U = \{u^2 + 1 : u \in \mathbb{Z}_p\}$ and $V = \{-v^2 : v \in \mathbb{Z}_p\}$ have a non-trivial intersection.

(b) Let $u, v \in [0, p - 1]$ with $u^2 + v^2 \equiv -1 \pmod p$. Consider the lattice $L \subseteq \mathbb{Z}^4$ with basis matrix
$$
B = \begin{bmatrix}
1 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 \\
u & v & p & 0 \\
-v & u & 0 & p
\end{bmatrix}.
$$

Prove that every lattice vector $w \in L$ satisfies $\|w\|^2 \equiv 0 \pmod p$.

(c) Let $\tilde{B} = \{\tilde{b}_1, \tilde{b}_2, \tilde{b}_3, \tilde{b}_4\}$ be an $\frac{8}{9}$-LLL-reduced basis of $B$. Use (89) to prove that $\|\tilde{b}_1\|^2 = p$.

(d) Describe and analyze a polynomial-time algorithm for expressing a prime $p$ as a sum of four squares.

(e) ($\dagger$) Write each of the following primes as the sum of four squares.

(i) $p = 7919 \quad (u = 4, v = 3211)$.

(ii) $p = 59359 \quad (u = 4, v = 41632)$.

(iii) $p = 104743 \quad (u = 2, v = 59657)$.

### Solutions

#### Exercise 12.14(a)

**Claim.** For every odd prime $p$, there exist integers $u,v\in\{0,\ldots,p-1\}$ such that

$$
u^2+v^2\equiv-1\pmod p.
$$

**Proof.**

Consider the subsets of $\mathbb Z_p$

$$
U=\{u^2+1:u\in\mathbb Z_p\}
$$

and

$$
V=\{-v^2:v\in\mathbb Z_p\}.
$$

Since $p$ is odd, each nonzero square has exactly two square roots, while zero has exactly one.

Therefore, the set of quadratic residues modulo $p$ has exactly

$$
\frac{p+1}{2}
$$

elements.

Consequently,

$$
|U|=|V|=\frac{p+1}{2}.
$$

Since both $U,V\subseteq\mathbb Z_p$ and

$$
|U|+|V|=p+1>p=|\mathbb Z_p|,
$$

the pigeonhole principle implies

$$
U\cap V\ne\varnothing.
$$

Thus there exist $u,v\in\mathbb Z_p$ such that

$$
u^2+1\equiv-v^2\pmod p.
$$

Rearranging,

$$
\boxed{u^2+v^2\equiv-1\pmod p.}
$$

Choosing representatives in $\{0,\ldots,p-1\}$ completes the proof.

#### Exercise 12.14(b)

**Claim.** Every vector $w\in L$ satisfies

$$
\|w\|^2\equiv0\pmod p.
$$

**Proof.**

The lattice basis matrix is

$$
B=
\begin{pmatrix}
1&0&0&0\\
0&1&0&0\\
u&v&p&0\\
-v&u&0&p
\end{pmatrix}.
$$

Every lattice vector can be expressed as

$$
w=B
\begin{pmatrix}
a\\b\\c\\d
\end{pmatrix},
\qquad a,b,c,d\in\mathbb Z.
$$

Hence,

$$
w=
\begin{pmatrix}
a\\
b\\
ua+vb+pc\\
-va+ub+pd
\end{pmatrix}.
$$

Reducing modulo $p$ gives

$$
w\equiv
\begin{pmatrix}
a\\
b\\
ua+vb\\
-va+ub
\end{pmatrix}
\pmod p.
$$

Therefore,

$$
\begin{aligned}
\|w\|^2
&\equiv a^2+b^2+(ua+vb)^2\\
&\qquad+(-va+ub)^2\pmod p.
\end{aligned}
$$

Expanding,

$$
\begin{aligned}
\|w\|^2
&\equiv a^2+b^2\\
&\quad+u^2a^2+2uvab+v^2b^2\\
&\quad+v^2a^2-2uvab+u^2b^2\\
&\equiv(a^2+b^2)(1+u^2+v^2)
\pmod p.
\end{aligned}
$$

From part (a),

$$
u^2+v^2\equiv-1\pmod p.
$$

Thus,

$$
1+u^2+v^2\equiv0\pmod p.
$$

Consequently,

$$
\boxed{\|w\|^2\equiv0\pmod p.}
$$

#### Exercise 12.14(c)

**Claim.** If $\widetilde B=(\widetilde b_1,\ldots,\widetilde b_4)$ is a $(9/8)$-LLL-reduced basis of $L$, then

$$
\boxed{\|\widetilde b_1\|^2=p.}
$$

**Proof.**

Since the lattice basis matrix is lower triangular,

$$
\det(B)=p^2.
$$

Therefore,

$$
\boxed{\det(L)=p^2.}
$$

By the standard LLL first-vector bound, for a lattice of dimension $n$ with reduction parameter $\alpha$,

$$
\|\widetilde b_1\|
\le
\alpha^{(n-1)/4}\det(L)^{1/n}.
$$

Substituting $n=4$ and $\alpha=9/8$ gives

$$
\|\widetilde b_1\|
\le
\left(\frac98\right)^{3/4}(p^2)^{1/4}.
$$

Squaring,

$$
\|\widetilde b_1\|^2
\le
\left(\frac98\right)^{3/2}p.
$$

Since

$$
\left(\frac98\right)^{3/2}<2,
$$

we obtain

$$
\boxed{\|\widetilde b_1\|^2<2p.}
$$

On the other hand, by part (b), the squared norm of every lattice vector is divisible by $p$. Thus,

$$
\|\widetilde b_1\|^2=kp
$$

for some integer $k\ge1$, since $\widetilde b_1\ne0$.

Combining the two inequalities,

$$
0<kp<2p.
$$

Dividing by $p>0$,

$$
0<k<2.
$$

Since $k$ is a positive integer, necessarily $k=1$.

Therefore,

$$
\boxed{\|\widetilde b_1\|^2=p.}
$$

#### Exercise 12.14(d)

**Algorithm: Expressing an odd prime $p$ as a sum of four squares**

**Input:** An odd prime $p$.

**Output:** Nonnegative integers $a,b,c,d$ satisfying

$$
p=a^2+b^2+c^2+d^2.
$$

##### Step 1: Find $u,v$

Find integers $u,v\in\{0,\ldots,p-1\}$ such that

$$
u^2+v^2\equiv-1\pmod p.
$$

A randomized method is:

1. Choose $u\in\mathbb Z_p$ uniformly at random.
2. Compute $r=-1-u^2\pmod p$.
3. Test whether $r$ is a quadratic residue modulo $p$.
4. If it is, compute a modular square root $v$ of $r$. Otherwise, repeat.

By part (a), at least $(p-1)/2$ choices of $u$ give a valid $v$, so the expected number of trials is bounded by a constant.

Quadratic-residuosity testing and modular square-root extraction can be performed in expected polynomial time in $\log p$.

##### Step 2: Construct the lattice

Define

$$
B=
\begin{pmatrix}
1&0&0&0\\
0&1&0&0\\
u&v&p&0\\
-v&u&0&p
\end{pmatrix}.
$$

This defines a full-rank integer lattice $L\subseteq\mathbb Z^4$ with

$$
\det(L)=p^2.
$$

##### Step 3: Apply LLL

Compute a $(9/8)$-LLL-reduced basis

$$
\widetilde B=
(\widetilde b_1,\ldots,\widetilde b_4).
$$

By part (c),

$$
\|\widetilde b_1\|^2=p.
$$

##### Step 4: Extract the representation

Write

$$
\widetilde b_1=(a,b,c,d)^T.
$$

Then

$$
\boxed{p=a^2+b^2+c^2+d^2.}
$$

Replace negative coordinates by their absolute values if necessary.

##### Complexity analysis

Let $m=\lceil\log_2p\rceil$ be the input bit length.

- Step 1 uses expected polynomial time in $m$.
- Step 2 constructs a fixed-dimensional integer matrix with entries of $O(m)$ bits.
- Step 3 runs LLL on a lattice of fixed dimension $4$. LLL has polynomial bit complexity.
- Step 4 requires only a constant number of integer operations.

Therefore, the algorithm runs in

$$
\boxed{\text{expected polynomial time in }\log p.}
$$

**Conclusion.** LLL provides an efficient randomized algorithm for representing any odd prime as a sum of four squares.

#### Exercise 12.14(e)

For each instance, construct

$$
B=
\begin{pmatrix}
1&0&0&0\\
0&1&0&0\\
u&v&p&0\\
-v&u&0&p
\end{pmatrix}
$$

and apply $(9/8)$-LLL reduction.

##### (i) $p=7919$, $u=4$, $v=3211$

The basis matrix is

$$
B=
\begin{pmatrix}
1&0&0&0\\
0&1&0&0\\
4&3211&7919&0\\
-3211&4&0&7919
\end{pmatrix}.
$$

LLL produces a first reduced basis vector

$$
\widetilde b_1=
\begin{pmatrix}
5\\37\\42\\-69
\end{pmatrix}.
$$

Therefore,

$$
\begin{aligned}
7919
&=5^2+37^2+42^2+69^2\\
&=25+1369+1764+4761.
\end{aligned}
$$

Hence,

$$
\boxed{7919=5^2+37^2+42^2+69^2.}
$$

##### (ii) $p=59359$, $u=4$, $v=41632$

The basis matrix is

$$
B=
\begin{pmatrix}
1&0&0&0\\
0&1&0&0\\
4&41632&59359&0\\
-41632&4&0&59359
\end{pmatrix}.
$$

LLL produces

$$
\widetilde b_1=
\begin{pmatrix}
10\\221\\67\\77
\end{pmatrix}.
$$

Therefore,

$$
\begin{aligned}
59359
&=10^2+221^2+67^2+77^2\\
&=100+48841+4489+5929.
\end{aligned}
$$

Hence,

$$
\boxed{59359=10^2+221^2+67^2+77^2.}
$$

##### (iii) $p=104743$, $u=2$, $v=59657$

The basis matrix is

$$
B=
\begin{pmatrix}
1&0&0&0\\
0&1&0&0\\
2&59657&104743&0\\
-59657&2&0&104743
\end{pmatrix}.
$$

LLL produces

$$
\widetilde b_1=
\begin{pmatrix}
79\\-151\\-151\\230
\end{pmatrix}.
$$

Therefore,

$$
\begin{aligned}
104743
&=79^2+151^2+151^2+230^2\\
&=6241+22801+22801+52900.
\end{aligned}
$$

Hence,

$$
\boxed{104743=79^2+151^2+151^2+230^2.}
$$

### Final answers

$$
\boxed{
\begin{aligned}
7919
&=5^2+37^2+42^2+69^2,\\[2mm]
59359
&=10^2+221^2+67^2+77^2,\\[2mm]
104743
&=79^2+151^2+151^2+230^2.
\end{aligned}
}
$$