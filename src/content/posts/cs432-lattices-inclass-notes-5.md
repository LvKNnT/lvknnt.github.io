---
title: "[CS432] Lattices-Based Cryptography - Inclass Day 5"
date: 2026-12-1
description: "Estimating the security level of Kyber - Primal attack on short-secret LWE - Hardness of LWE"
series: "Lattices-Based Cryptography Course - Inclass"
seriesOrder: 5
---

# DAY 5

You can access to the seminar notes [here](https://cryptography101.ca/latticecrypto) so this is just my own notes
- Gram-Schmidt orthogonalization : Section 10.1
- Gauss's algorithm : Section 10.2

# The LLL lattice basis reduction algorithm

---
- 10.1 Gram-Schmidt orthogonalization
- 10.2 Gauss's algorithm
- 10.3 The LLL algorithm
- 10.4 LLL improvements
- 10.5 Notes and further references
- 10.6 Exercises
---

The LLL algorithm, also known as $L ^ 3$, is a polynomial-time algorithm that finds a relatively short and nearly orthogonal basis of a lattice. It was discovered in 1982 by Arjen Lenstra, Hendrik Lenstra, and Laszlo Lovasz. Its first major application was a polynomial-time algorithm for factoring polynomials with reational coefficients. Since then, LLL has become a fundamental tool in computational number theory and cryptography. Most notably, it is used to solve the approximate Shortest Vector Problem (approx-SVp) which, as we saw in $\S 3$ and $\S 4$, plays a central role in assessing the security of lattice-based cryptosystems.

The remainder of this section is organized as follows. In $\S 10.1$, we review the Gram-Schmidt orthogonalization process, a key ingredient of the LLL algorithm. Gauss's algorithm for computing a shortest basis of a two-dimensional integer lattice is presented in $\S 10.2$. The LLL algorithm itself is described and analyzed in $\S 10.3$, followed by an overview of several improvements in $\S 10.4$

# 10.1 Gram-Schmidt orthogonalization
We begin by recalling some basic notions from Euclidean geometry and linear algebra. 

The *Euclidean length* of a vector $u = (u_1, \dots, u_n) \in \mathbb{R}^n$ is
$$
|| u ||_2 = \sqrt{u_1 ^ 2 + \dots + u_n ^ 2}
$$

To simplify the notation, we write $|| u ||$ instead of $|| u ||_2$. The *inner product* or *dot product* of vectors $u = (u_1, \dots, u_n)$ and $v = (v_1, \dots, v_n) \in \mathbb{R}^n$ is
$$
\langle u,v \rangle = u_1v_1 + \dots + u_n v_n
$$

Notice that $\langle u,u \rangle = || u || ^ 2$. The vectors $u$ and $v$ are said to be *orthogonal* if $\langle u, v \rangle = 0$

**Orthogonal complements and projections** Let $V$ be a $k$-dimensional vector subspace of $\mathbb{R} ^ n$ with ordered basis $B = [b_1, \dots, b_k]$. The *orthogonal complement* of $V$ is the subspace
$$
V^\perp = \{x \in \mathbb{R}^n : \langle x, v \rangle = 0 \text{ for all } v \in V\}.
$$

The subspace $V ^ \perp$ has dimension $n-k$. The basis $B$ can be extended by adding vectors $b_{k+1}, \dots, b_n$ to form a basis $[b_1, \dots, b_k, b_{k+1}, \dots, b_n]$ of $\mathbb{R} ^ n$ such that $[b_{k+1}, \dots, b_n]$ is a basis of $V ^ \perp$

Any vector $w \in \mathbb{R} ^ n$ can be written uniquely as a linear combination of the basis elements : $w = c_1 b_1 + \dots c_n b_n$ with real coefficient $c_i$. Define $w_1 = c_1 b_1 + \dots + c_k b_k \in V$ and $w_2 = c_{k+1} b_{k+1} + c_n b_n \in V ^\perp$. Then $w = w_1 + w_2$, expressing $w$ as a sum of vectors in $V$ and $V ^ \perp$

**Definition 10.1** Let $w \in \mathbb{R} ^ n$. The *projection of $w$ onto  subspace $V$* is $\Pi_V(w) = w_1$, and the *projection of $w$ onto $V ^ \perp$* is $\Pi_{V ^ \perp}(w) = w_2$

Every vector $w$ decomposes as $w = \Pi_N(w) = \Pi_{V ^ \perp}(w)$. Theorem 10.4 shows that computing projections $\Pi_V(w)$ is particular simple when the basis of $V$ is orthogonal

**Definition 10.2** A basis $B = [b_1, \dots, b_k]$ of a $k$-dimensional subspace $V \subseteq \mathbb{R} ^ n$ is called an *orthogonal basis* if $\langle b_i, b_j \rangle = 0$ for all $1 \le j < i \le k$

A fundamental fact from linear algebra is that orthogonal bases always exist.

**Theorem 10.3** Every subspace $V \subseteq \mathbb{R} ^ n$ admits an orthogonal basis

**Proof** Let $B = [b_1, \dots, b_k]$ be any basis of $V$, and define $V_i = \operatorname{Span}(b_1, \dots, b_i)$ for $1 \le i \le k$. We construct vectors $b_1^*, \dots, b_k^*$ inductively as follows. Set $b_1^* = b_1$, and for $2 \le i \le k$, let $V_{i-1}^* = \operatorname{Span}(b_1^*, \dots, b_{i-1}^*)$ and $b_i^* = \Pi_{(V_{i-1}^*)^\perp}(b_i)$; that is, $b_i^*$ is the projection of $b_i$ onto the orthogonal complement of the subspace spanned by the previously contructed vectors $b_1^*, \dots, b_{i-1}^*$. Also, define $V_k^* = \operatorname{Span}(b_1^*, \dots, b_k^*)$. To ease the notation, we will write $\Pi_i$ instead of $\Pi_{(V_i^*)^\perp}$

We claim that for each $1 \le i \le k, V_i ^ * = V_i$ and $[b_1^*, \dots, b_i^*]$ is an orthogonal basis of $V_i^*$. The claim is proved by induction on $i$

Clearly, $V_1^* = V_1$ since $b_1^* = b_1$ and $[b_1^*]$ is an orthogonal basis of $V_1^*$. Let $i \ge 2$, and suppose that $V_{i-1}^* = V_{i-1}$ and that $[b_1^*, \dots, b_{i-1}^*]$ is an orthogonal basis of $V_{i-1}^*$. Now,
$$
b_i^* = \Pi_{i-1}(b_i) = b_i - \Pi_{V_{i-1}^*}(b_i) = b_i - \Pi_{V_{i-1}}(b_i) \in V_i
$$

and so $V_i^* \subseteq V_i$. Moreover, $b_i = b_i^* + \Pi_{V_{i-1}^*} \in V_i^*$, and so $V_i \subseteq V_i^*$. Hence $V_i^* = V_i$ and so $[b_1^*, \dots, b_i^*]$ is a basis of $V_i^*$. Finally, since $b_i \in (V_{i-1}^*)^\perp$, we have $\langle b_i^*, b_j^* \rangle = 0$ for all $1 \le j \le i-1$. Thus, $[b_1^*, \dots, b_i^*]$ is an orthogonal basis of $V_i^*$, which completes the proof of the claim

In conclusion, $B* = [b_1^*, \dots, b_k^*]$ is an orthogonal basis of $V_k^* = V_k = V$, which completes the proof of the theorem

The ultility of orthogonal bases for computing projections is demonstrated in the next result

**Theorem 10.4** Let $B = [b_1, \dots, b_k]$ be an orthogonal basis of a subspace $V \subseteq \mathbb{R}^n$, and let $w \in \mathbb{R}^n$. Then
$$
\Pi_V(w) = \sum_{j=1}^k \frac{\langle w, b_j \rangle}{\|b_j\|^2} b_j. \tag{61}
$$

**Proof:** Extend $B$ to a basis $[b_1, \dots, b_n]$ of $\mathbb{R}^n$ where $[b_{k+1}, \dots, b_n]$ is a basis of $V^\perp$, and write $w = c_1 b_1 + \dots + c_n b_n$ where $c_i \in \mathbb{R}$. For each $1 \leq j \leq k$, orthogonality implies that
$$
\langle w, b_j \rangle = \langle c_1 b_1 + \dots + c_n b_n, b_j \rangle = c_1 \langle b_1, b_j \rangle + \dots + c_n \langle b_n, b_j \rangle = c_j \langle b_j, b_j \rangle = c_j \|b_j\|^2.
$$

Hence, $c_j = \langle w, b_j \rangle / \|b_j\|^2$. Finally,
$$
\Pi_V(w) = \Pi_V \left( \sum_{j=1}^n c_j b_j \right) = \sum_{j=1}^n c_j \Pi_V(b_j) = \sum_{j=1}^k c_j \Pi_V(b_j) = \sum_{j=1}^k c_j b_j,
$$

and the result follows. \hfill $\square$

**Gram-Schmidt orthogonalization**. Let $B = [b_1, \dots, b_k]$ be a basis of a $k$-dimensional subspace $V \subseteq \mathbb{R} ^ n$. Applying the projection formula (61), we have
$$
b_i ^ * 
= \Pi_{i-1}(b_i)
= b_i -\Pi_{V_{i-1}^*} (b_i)
= b_i - \sum_{j = 1}^{i - 1} \mu_{ij}b_j^*
$$

where the *Gram-Schmidt coefficients $\mu_{ij}$*, for $1 \le j < i \le k$, are defined as follows :
$$
\mu_{ij} = \frac{\langle b_i, b_j^* \rangle}{|| b_j^* || ^ 2}
$$

---

**Algorithm 10.5:** Gram-Schmidt orthogonalization process  

---

**Input:** A basis $B = [b_1, \dots, b_k]$ of a $k$-dimensional subspace $V \subseteq \mathbb{R}^n$.  
**Output:** An orthogonal basis $B^* = [b_1^*, \dots, b_k^*]$ of $V$.  

1. $b_1^* \leftarrow b_1$.  
2. **for** $i = 2$ **to** $k$ **do**  
3. $\quad$ Compute $\mu_{ij} = \langle b_i, b_j^* \rangle / \|b_j^*\|^2$ for $1 \leq j < i$.  
4. $\quad b_i^* \leftarrow b_i - \sum_{j=1}^{i-1} \mu_{ij} b_j^*$.  
5. **return** $(B^* = [b_1^*, \dots, b_k^*])$.  
---

This yields the Gram-Schmidt process for computing an orthogonal basis of a vector space, which is summarized in Algorithm 10.5. Theorem $\S 10.28$ asserts that Algorithm 10.5 is a polynomial-time algorithm when $B$ is a basis of a full-rank integer lattice

Observe that each ordered basis determines a unique Gram-Schmidt basis. Two useful properties of Gram-Schmidt bases are that $||b_i^*|| \le ||b_i||$ and $\langle b_i, b_i^* \rangle = \langle b_i^*, b_i^* \rangle$ for all $1 \le i \le k$ (Exercise 10.3)

**Example 10.6** *(Gram-Schmidt orthogonalization)* Consider the basis
$$
B = [(-5, -2, 5, 1), \ (3, 5, 2, 3), \ (0, 1, 2, -3), \ (-3, -4, -4, -5)]
$$

for a full-rank integer lattice $L \subseteq \mathbb{Z}^4$. The squared lengths of the basis vectors are:
$$
\|b_1\|^2 = 55, \quad \|b_2\|^2 = 47, \quad \|b_3\|^2 = 14, \quad \|b_4\|^2 = 66.
$$

The Gram-Schmidt orthogonalization of $B$ is
$$
B^* = \left[ (-5, -2, 5, 1), \left(\frac{21}{11}, \frac{251}{55}, \frac{34}{11}, \frac{177}{55}\right), \left(\frac{995}{2441}, \frac{2611}{2441}, \frac{3587}{2441}, -\frac{7738}{2441}\right), \left(-\frac{35014}{32999}, \frac{31857}{32999}, -\frac{21525}{32999}, -\frac{3731}{32999}\right) \right].
$$

The squared lengths of the Gram-Schmidt basis vectors are:
$$
\|b_1^*\|^2 = 55, \quad \|b_2^*\|^2 \approx 44.4, \quad \|b_3^*\|^2 \approx 13.5, \quad \|b_4^*\|^2 \approx 2.5.
$$

Notice that $\|b_i^*\|^2 \leq \|b_i\|^2$ for $i = 1, 2, 3, 4$. The lengths of the Gram-Schmidt basis vectors are:
$$
\|b_1^*\| = \sqrt{55}, \quad \|b_2^*\| = \frac{\sqrt{134255}}{55}, \quad \|b_3^*\| = \frac{\sqrt{80550559}}{2441}, \quad \|b_4^*\| = \frac{287 \sqrt{32999}}{32999}.
$$

Even though these lengths are irrational numbers, their product is an integer:
$$
\|b_1^*\| \cdot \|b_2^*\| \cdot \|b_3^*\| \cdot \|b_4^*\| = 287.
$$

This is not unexpected since $\text{vol}(L) = \prod_{i=1}^4 \|b_i^*\|$, as we will prove in Theorem 10.8.

The matrix of Gram-Schmidt coefficients $\mu_{ij}$ is the following lower-triangular matrix, where $\mu_{ij} = 1$ if $i = j$ and $\mu_{ij} = 0$ if $i < j$:
$$
\begin{bmatrix}
1 & 0 & 0 & 0 \\
-\frac{12}{55} & 1 & 0 & 0 \\
\frac{1}{11} & \frac{60}{2441} & 1 & 0 \\
-\frac{2}{55} & -\frac{2884}{2441} & \frac{10913}{32999} & 1
\end{bmatrix}.
$$

**Applications to lattices** Let $B = [b_1, \dots, b_n]$ be a basis of a full-rank lattice $L$, and let $B^* = [b_1^*, \dots, b_n^*]$ be its *Gram-Schmidt orthogonalization*, so
$$
b_1^* = b_1 \text{ and } b_i^* = b_i - \sum_{j=1}^{i-1}\mu_{ij}b_j^* \text{ for } 2 \le i \le n \text{ where } \mu_{ij} = \frac{\langle b_i, b_j^* \rangle}{|| b_j^* || ^ 2}
$$

While $B^*$ is a basis of $\mathbb{R}^n$, it is typically *not* a basis of the lattice $L$ since the Gram-Schmidt coefficients $\mu_{ij}$ need not be integers. Nevertheless, as the next two theorems illustrate, $B^*$ reveals useful information about $L$, namely a lower bound for the first successive minimum and a formula for the lattice volume

**Theorem 10.7**. (*lower bound for the first successive minimum*) Let $B = [b_1, \dots, b_n]$ be a basis of a full-rank lattice $L \subseteq \mathbb{Z}^n$, and let $B^* = [b_1^*, \dots, b_n^*]$ be its Gram-Schmidt orthogonalization. Then $\lambda_1(L) \ge \min_i ||b_i^*||$

**Proof** Let $v = \Sigma_{i = 1}^n v_i b_i$ be a nonzero lattice vector, and let $k$ be the largest index with $v_k \neq 0$ so $v = \Sigma_{i = 1}^k v_i b_i$. Now,
$$
\langle v, b_k^* \rangle = \langle \sum_{i = 1}^k v_i b_i, b_k^* \rangle
= \langle \sum_{i=1}^{k-1} v_i b_i, b_k^* \rangle + \langle v_k b_k, b_k^* \rangle
= v_k \cdot \langle b_k^*, b_k^* \rangle
= v_k \cdot || b_k^* ||^2
$$

Hence the projection of $v$ onto the one-dimensional subspace $\langle b_k^* \rangle$ is
$$
\Pi_{\langle b_k^* \rangle} (v) = \frac{\langle v, b_k^* \rangle}{||b_k^* || ^ 2} b_k^*
= \frac{v_k ||b_k^* ||^2}{||b_k^* || ^ 2} b_k^*
= v_k b_k^*
$$

from which we conclude that 
$$
||v || \ge ||v_k b_k^* || = |v_k | \cdot ||b_k^* || \ge \min_i||b_i^*||
$$

since $|v_k| \ge 1$. This shows that $\lambda_1(L) \ge \min_i ||b_i^*||$

The proof of Theorem 10.7 can be modified to yield lower bounds on all the successive minima; See Exercise 10.5

**Theorem 10.8** (*volumn of a lattice*) Let $B = [b_1, \dots, b_n]$ be a basis of a full-rank lattice $L$, and let $B^* = [b_1^*, \dots, b_n^*]$ be its Gram-Schmidt orthogonalization. Then
$$
\operatorname{vol}(L) = \prod_{i=1}^{n} ||b_i^* ||
$$

**Proof** Let $B, B^*$ be the $n \times n$ matrices whose $i$-th clumns are $b_i, b_i^*$ and $b_i^* / ||b_i^*||$, respectively. Since $B^*$ is an orthogonal basis, $Q$ is an orthogonal matrix, meaning $Q^TQ = I_n$; hence $\operatorname{det}(Q) = \pm 1$. Let $U$ be the following upper-triangular matrix:
$$
U = \begin{bmatrix}
1 & \mu_{21} & \mu_{31} & \cdots & \mu_{n1} \\
  & 1        & \mu_{32} & \cdots & \mu_{n2} \\
  &          & 1        & \cdots & \mu_{n3} \\
  &          &          & \ddots &          \\
  &          &          &        & 1
\end{bmatrix}_{n \times n}
$$

and notice that $\det(U) = 1$. Let D be the $n \times n$ diagonal matrix with diagonal entries $||b_1^*||, \dots, ||b_n^*||$. By definition of Gram-Schmidt orthogonalization, we have $B = B^* U$. Furthermore, $B^* = QD$, so $B = QDU$. Taking the absolute values of the determinants of both sides gives
$$
\operatorname{vol}(L) = |\det(B)| = |\det(QDU)| = |\det(Q)\det(D)\det(U)|
= |\det(D)| = \prod_{i = 1}^{n} ||b_i^*||
$$

as required

Let $L = L(B)$ be an integer lattice, implying that $\operatorname{vol}(L) = |\det(B)|$ is a positive integer. By Theorem 10.8, the product $\Pi_{i=1}^n ||b_i^*||$ of the length of the Gram-Schmidt basis vectors is also a positive integer even though the $||B_i^*$'s are typically not integers

**Remark 10.9** The Gram-Schmidt orthogonalization process can be interpreted geometrically as transforming the fundamental parallelepiped determined by $n$ linearly independent vectors $[b_1, \dots, b_n]$ in $\mathbb{R}^n$ into an orthogonal rectangular box (also called an *orthotope*) of equal volume. Each new edge $b_i^*$ of the rectangular box is the height of the original parallelpiped in a new independent direction. Figures 10.2 and 10.3 show examples for $n = 2$ and $n = 3$

# 10.2 Gauss's algorithm

Let $[u,v ]$ be a basis of a two-dimensional integer lattice $L$, ordered so that $|| u || \le ||v||$. Gauss's algorithm is a polynomial-time algorithm for finding a shortest possible basis of $L$, namely a basis $[u', v']$ satisfying $|| u'|| = \lambda_1(L)$ and $||v'|| = \lambda_2(L)$. The geometric idea behind Gauss's algorithm is the following; see Figure 10.4. Consider the projection of $v$ onto the one-dimensional subspace spanned by $u$. Using formula (61), this projection is 
$$
\Pi_{\langle u \rangle}(v) = \mu u, \text{ where } \mu = \frac{\langle u, v \rangle}{|| u || ^2}
$$

Substracting this ccomponent from $v$ leaves the orthogonal component
$$
\Pi_{\langle u \rangle ^ \perp}(v) = v - \mu u
$$

IF $\mu$ were an integer, then $v - \mu u$ would itself be a lttice vector, and replacing $v$ by this vector would immediately yield a shorter basis. In general, however, $\mu$ is rational but not integral, so $v - \mu u$ does not lie in the lattice. So, even though the vectors $u$ and $v - \mu u$ are orthogonal, they do not form a basis of $L$. To address this, let $c = \lfloor u rceil$ be the closest integer to $\mu$ with ties broken by rounding towards 0 (so $\lfloor 3.5\rceil = 3$ and $\lfloor -3.5 \rceil = -3$). Then $v - cu$ is a lattice vector, which closely approximates the orthogonal projection $v - \mu u$. As a result, $v - cu$ is typically shorter than $v$ and nearly orthogonal to $u$. Consequently, the pair $[u, v- cu]$ is a new basis of $L$ that is usually shorter than the original one.

Gauss's algorithm (Algorithm 10.10) repeatedly applies this operation : replace $v$ by $v - cu$, and then swap $u$ and the new $v$ to maintain the ordering $|| u || \le ||v||$. This procedure terminates once $c = 0$, which occurs exactly when $| \mu | \le \frac{1}{2}$

**Example 10.11** *(Gauss’s algorithm)* Consider the lattice $L \subseteq \mathbb{R}^2$ with basis vectors $u = (3, 5)$, $v = (4, 7)$. Here are the steps of Gauss’s algorithm for finding a reduced basis of $L$.

$$
\begin{array}{|ccccccc|}
\hline
\text{iteration} & u & \|u\|^2 & v & \|v\|^2 & \mu & c & v - cu \\
\hline
1 & (3, 5) & 34 & (4, 7) & 65 & 47/34 & 1 & (1, 2) \\
2 & (1, 2) & 5 & (3, 5) & 34 & 13/5 & 3 & (0, -1) \\
3 & (0, -1) & 1 & (1, 2) & 5 & -2 & -2 & (1, 0) \\
4 & (0, -1) & 1 & (1, 0) & 1 & 0 & 0 & (1, 0) \\
\hline
\end{array}
$$

---

**Algorithm 10.10:** Gauss’s algorithm  

---
**Input:** A basis $[u, v]$ of an integer lattice $L \subseteq \mathbb{Z}^2$ with $\|u\| \leq \|v\|$.  
**Output:** A basis $[u', v']$ of $L$ with $\|u'\| = \lambda_1(L)$ and $\|v'\| = \lambda_2(L)$.  

1. $c \leftarrow 1$.  
2. **while** $c \neq 0$ **do**  
3. $\quad$ Compute $\mu = \langle u, v \rangle / \|u\|^2$ and $c = \lfloor \mu \rceil$.  
4. $\quad$ Set $v \leftarrow v - cu$.  
5. $\quad$ **if** $\|u\| > \|v\|$ **then**  
6. $\quad\quad$ Swap $u$ and $v$.  
7. **return** ($[u, v]$).  
---

A reduced basis of $L$ is $[u', v']$ where $u' = (0, -1)$ and $v' = (1, 0)$.

**Example 10.12** *(Gauss’s algorithm)* Consider the lattice $L \subseteq \mathbb{R}^2$ with basis vectors $u = (47928, 63649)$, $v = (68827, 91412)$. Here are the steps of Gauss’s algorithm for finding a reduced basis of $L$.

$$
\begin{array}{|ccccccc|}
\hline
\# & u & \|u\|^2 & v & \|v\|^2 & \mu & c & v - cu \\
\hline
1 & (47928, 63649) & 6348288385 & (68827, 91412) & 13093309673 & \frac{9117022844}{6348288385} & 1 & (20899, 27763) \\
2 & (20899, 27763) & 1207552370 & (47928, 63649) & 6348288385 & \frac{2768734459}{1207552370} & 2 & (6130, 8123) \\
3 & (6130, 8123) & 103560029 & (20899, 27763) & 1207552370 & \frac{353629719}{103560029} & 3 & (2509, 3394) \\
4 & (2509, 3394) & 17814317 & (6130, 8123) & 103560029 & \frac{42949632}{17814317} & 2 & (1112, 1335) \\
5 & (1112, 1335) & 3018769 & (2509, 3394) & 17814317 & \frac{7320998}{3018769} & 2 & (285, 724) \\
6 & (285, 724) & 605401 & (1112, 1335) & 3018769 & \frac{1283460}{605401} & 2 & (542, -113) \\
7 & (542, -113) & 306533 & (285, 724) & 605401 & \frac{72658}{306533} & 0 & (285, 724) \\
\hline
\end{array}
$$

A reduced basis of $L$ is $[u', v']$ where $u' = (542, -113)$ and $v' = (285, 724)$.

It is immediate that the output of Gauss's algorithm is a bsis of $L$. One can also show that algorithm always terminates after at most $)(\log{X})$ iteractions where $X = ||v ||$, and that all arithmetic operations involve integers that are $\le X$. Consequently, the total running tume of Gauss's algorithm is $O(\log^3{X})$ bit operations. We omit the proofs of these statements and instead present a proof that the algorithm produces a shortest possible basis

**Theorem 10.13** Let $[u, v]$ be the output of Gauss's algorithm. Then $|| u || = \lambda_1(L)$ and $|| v || = \lambda_2(L)$

**Proof** : We will first prove that $|| u || = \lambda_1(L)$. Let $w$ be any nonzero lattice vector and write $w = au + bv$ where $a, b \in \mathbb{Z}$; note that $a$ and $b$ cannot both be 0 since $w \neq 0$. We have
$$
\begin{align}
|| w || ^ 2 
& = || au + bv || ^ 2 \\
& = \langle au + bv, au + bv \rangle \\
& = a^2 ||u || ^ 2 + 2ab\langle u,v\rangle b^2 ||v||^2 \\
& = b^2 (|| v || ^ 2 - || u || ^ 2) + (a^2 + b^2) ||u || ^2 + 2ab \langle u,v\rangle \\
& \ge b^2 (|| v || ^ 2 - || u || ^ 2) + (a^2 + b ^ 2)||u || ^ 2 - 2|ab| \cdot |\langle u,v\rangle| \\
& \ge b^2 ( ||v || ^ 2 - || u || ^ 2) + (a^2 - |ab| + b^2)|| u || ^2 (\text{since } |\mu| = |\langle u,v \rangle| / || u || ^ 2 \le \frac{1}{2}) \\
& \ge b^2 (|| v || ^ 2 - || u ||^ 2) + || u || ^ 2 (\text{since } a^2 - |ab | + b^2 \ge 1) \\
& = (b^2 - 1)(|| v || ^ 2 - ||u || ^ 2) + ||v||^2 \\
& \ge ||v||^2 (\text{since } b \neq 0 \text{ and } ||v|| \ge ||u||) \\
\end{align}
$$

Thus, $||w|| \ge ||v||$. Finally, suppose that $[u', v']$ are any two linearly independent lattice vectors with $|| u' || \le ||v'||$. Then $u'$ and $v'$ cannot both be multiples of $u$. If $v'$ is not a multiple of $u$, then $||v'|| \ge ||v||$ by what we showed above. On the other hand, if $v'$ is a multiple of $u$, then $u'$ is not a multiple of $u$, whence $||u'|| \ge ||v||$. We conclude that $||v|| = \lambda_2(L)$

**Definition 10.14** A basis $[u, v]$ of a lattice $L \subseteq \mathbb{Z} ^ 2$ is called *Gauss-reduced* if $||u|| \le ||v||$ and $| \mu| \le \frac{1}{2}$ where $\mu = \langle u,v\rangle / ||u||^2$

Gauss's algorithm always produces a Gauss-basis. As we have seen, this basis is a shortest possible basis of $L$. The notion of a Gauss-reduced basis extends naturally to integer lattices in higher dimension. However, it turns out that such a reduced lattice basis is not necessarily short. Instead, we will consider a stronger notion of reduced lattice basis due to Lovasz. We will show that the vectors in such a reduced lattice basis are relatively short, and will present the LLL algorithm that efficiently finds such a basis.

# Exercises that relates to these sections
## Exercise 10.3 
Let $B = [b_1, \dots, b_k]$ be a basis of a vector space in $\mathbb{R}^n$, and let $B* = [b_1^*, \dots, b_k^*]$ be its Gram-Schmidt orthogonalization

(a) Prove that $||b_i^*|| \le ||b_i||$ for all $1 \le i \le k$

(b) Prove that $\langle b_i, b_i^* \rangle = \langle b_i^*, b_i^* \rangle$ for all $1 \le i \le l$

### Solutions
Recall that the Gram-Schmidt orthogonalization of $B$ is defined by

$$
b_i^*=b_i-\sum_{j=1}^{i-1}\mu_{i,j}b_j^*,
$$

where

$$
\mu_{i,j}=\frac{\langle b_i,b_j^*\rangle}{\|b_j^*\|^2}.
$$

Moreover, the vectors $b_1^*,\ldots,b_k^*$ are pairwise orthogonal.

#### (a) Prove that $\|b_i^*\|\leq\|b_i\|$

**Proof.**

By the definition of Gram-Schmidt orthogonalization,

$$
b_i=b_i^*+\sum_{j=1}^{i-1}\mu_{i,j}b_j^*.
$$

Since the vectors $b_1^*,\ldots,b_i^*$ are pairwise orthogonal, by the Pythagorean theorem,

$$
\|b_i\|^2
=\|b_i^*\|^2+\sum_{j=1}^{i-1}\mu_{i,j}^2\|b_j^*\|^2.
$$

Since every term in the summation is nonnegative,

$$
\|b_i\|^2\geq\|b_i^*\|^2.
$$

Taking square roots, we obtain

$$
\boxed{\|b_i^*\|\leq\|b_i\|.}
$$

This holds for all $1\leq i\leq k$.

#### (b) Prove that $\langle b_i,b_i^*\rangle=\langle b_i^*,b_i^*\rangle$

**Proof.**

By the definition of Gram-Schmidt orthogonalization,

$$
b_i=b_i^*+\sum_{j=1}^{i-1}\mu_{i,j}b_j^*.
$$

Taking the inner product of both sides with $b_i^*$ gives

$$
\begin{aligned}
\langle b_i,b_i^*\rangle
&=\left\langle b_i^*+
\sum_{j=1}^{i-1}\mu_{i,j}b_j^*,b_i^*\right\rangle\\
&=\langle b_i^*,b_i^*\rangle+
\sum_{j=1}^{i-1}\mu_{i,j}\langle b_j^*,b_i^*\rangle.
\end{aligned}
$$

Since the Gram-Schmidt vectors are pairwise orthogonal,

$$
\langle b_j^*,b_i^*\rangle=0
\qquad\text{for all }j<i.
$$

Therefore,

$$
\boxed{
\langle b_i,b_i^*\rangle
=\langle b_i^*,b_i^*\rangle
=\|b_i^*\|^2.
}
$$

This holds for all $1\leq i\leq k$.

## Exercise 10.5
Let $B = [b_1, \dots, b_n]$ be a basis of a lattice $L \subseteq \mathbb{R} ^ n$, and let $B^* = [b_1^*, \dots, b_n^*]$ be its Gram-Schmidt orthogonalization. For each $i, 1 \le i \le n$, prove that
$$
\lambda_i(L) \le \min_{i \le j \le n}||b_j^*||
$$

### Solutions
**Claim.** For every $1\leq i\leq n$,

$$
\lambda_i(L)\geq\min_{i\leq j\leq n}\|b_j^*\|.
$$

**Proof.**

By the definition of the $i$-th successive minimum, there exist
$i$ linearly independent lattice vectors

$$
v_1,\ldots,v_i\in L
$$

such that

$$
\|v_\ell\|\leq\lambda_i(L)
\qquad\text{for all }1\leq\ell\leq i.
$$

Consider the subspace

$$
V=\operatorname{span}_{\mathbb R}
\{b_1,\ldots,b_{i-1}\}.
$$

Since $\dim(V)=i-1$ and $v_1,\ldots,v_i$ are linearly
independent, at least one of these vectors, say $v$, does
not belong to $V$.

Since $v\in L$, we can write

$$
v=\sum_{\ell=1}^n z_\ell b_\ell,
\qquad z_\ell\in\mathbb Z.
$$

Let

$$
j=\max\{\ell:z_\ell\neq0\}.
$$

Since $v\notin V$, we must have $j\geq i$.

Therefore,

$$
v=\sum_{\ell=1}^j z_\ell b_\ell,
\qquad z_j\neq0.
$$

By the properties of Gram-Schmidt orthogonalization,
$b_j^*$ is orthogonal to $b_1,\ldots,b_{j-1}$.

Hence,

$$
\begin{aligned}
\langle v,b_j^*\rangle
&=\sum_{\ell=1}^j z_\ell\langle b_\ell,b_j^*\rangle\\
&=z_j\langle b_j,b_j^*\rangle\\
&=z_j\|b_j^*\|^2,
\end{aligned}
$$

where the last equality follows from Exercise 10.3(b).

By the Cauchy-Schwarz inequality,

$$
|\langle v,b_j^*\rangle|
\leq\|v\|\|b_j^*\|.
$$

Substituting the previous equality gives

$$
|z_j|\|b_j^*\|^2\leq\|v\|\|b_j^*\|.
$$

Since $\|b_j^*\|>0$, dividing both sides by $\|b_j^*\|$
yields

$$
\|v\|\geq|z_j|\|b_j^*\|.
$$

Since $z_j$ is a nonzero integer, $|z_j|\geq1$. Thus,

$$
\|v\|\geq\|b_j^*\|.
$$

Finally, since $j\geq i$,

$$
\begin{aligned}
\lambda_i(L)
&\geq\|v\|\\
&\geq\|b_j^*\|\\
&\geq\min_{i\leq\ell\leq n}\|b_\ell^*\|.
\end{aligned}
$$

Therefore,

$$
\boxed{
\lambda_i(L)\geq\min_{i\leq j\leq n}\|b_j^*\|.
}
$$