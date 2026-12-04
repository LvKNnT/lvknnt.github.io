---
title: "[CS432] Lattices-Based Cryptography - Inclass Day 6"
date: 2026-12-4
description: "The LLL algorithm - Termination"
series: "Lattices-Based Cryptography Course - Inclass"
seriesOrder: 6
---

# DAY 6

You can access to the seminar notes [here](https://cryptography101.ca/latticecrypto) so this is just my own notes
- The LLL algorithm : Section 10.3
- Termination : Section 10.4

# 10.3 The LLL algorithm

Let $L$ be an $n$-dimensional integer lattice. As with Gauss's reduction in two dimensions, it is not difficult to find a lattice basis $B = [b_1, \dots, b_n]$ so that Gram-Schmidt coefficients $\mu_{ij}$ are small, specifically $|\mu_{ij}| \le \frac{1}{2}$ for $1 \le i < j \le n$. This condition, known as *size reduction*, ensures that the basis vectors are reasonably close to being orthogonal. However, it does not guarantee that the basis vectors themselves are short

Consider a randomly chosen lattice basis $B$. One expects that the Gram-Schmidt vectors $b_1^*, \dots, b_n^*$ rapidly decrease in length. THis is because each vector $b_i^*$ is obtained by projecting $b_i$ onyo the orthogonal complement of the subspace spanned by the earlier basis vector $b_1, \dots, b_{i-1}$. As $i$ increases, this orthogonal complement has smaller dimension, and consequently the projection of $b_i$ typically tends to be shorter

A key invariant of lattices comes into play here. Although the individual Gram-schmidt vectors depend on the chosen lattice basis, the product of their lengths does not - it is equal to the volume of the lattice (see Theorem 10.8). The central idea behind the LLL algorithm is to exploit this fact by reshaping the lattice basis so that the lengths of the Gram-Schmidt vectors are distributed more evenly, rather than dropping off too quickly. 

The mechanism that makes this possible is a sequence of local operations : *size reduction* and *swaps* of adjacent basis vectors. The swaps are designed to slow down the rate at which the Gram-Schmidt lengths decrease, thereby forcing earlier vectors to become relatively short. In particular, the first vector $b_i^*$ is expected to be relatively short, and thus so will the first lattice basis vector $b_1$ (since $b_1 = b_1^*$). More precisely, we will prove that the first vector in the lattice basis produced by the LLL algorithm is guanranteed to have length no more than $2 ^ {(n - 1) / 2}$ times the lengths of a shortest nonzero lattice vector

## 10.3.1 LLL-reduced bases and the Lovasz condition

We begin by formalizing what it means for a lattice basis to be reduced

**Definition 10.15** A lattice basis $[b_1, \dots, b_n]$ is called *size-reduced* if $|\mu_{ij} | \le \frac{1}{2}$ for all $1 \le j < i \le n$. A size-reduced basis is said to be *LLL-reduced* if it also satisfied the *Lovasz condition*:
$$
|| b_k^* || ^ 2 
\le (\frac{3}{4} - \mu_{k, k_1}^ 2) ||b_{k-1}^*||^2
\text{ for all } 2 \le k \le n
$$

Since $0 \le \mu_{k, k-1}^2 \le \frac{1}{4}$, the Lovasz condition implies that $|| b_k^*|| ^2 \ge \frac{1}{2} || b_{k-1}^* ||^2$. In other words, the Gram-Schmidt basis vectors are not allowed to shrink too quickly as we move along the basis

Here are two equivalent ways to express the Lovasz condition:
$$
|| b_k^* + \mu_{k,k-1} b_{k-1}^* || ^ 2 \ge \frac{3}{4} || b_{k-1}^*|| ^ 2
$$

and 
$$
|| \Pi_{k-2} (b_k) || ^ 2 \ge \frac{3}{4} || \Pi_{k-2}(b_{k-1})||^2
$$

Reall from the proof of Theorem 10.3 that for $1 \le i \le n$, $\Pi_i$ denotes the projection map $\Pi_{(V_i^*)^\perp} = \Pi_{V_i^\perp}$, where $V_i = \operatorname{Span}{b_1, \dots, b_n}$, $V_i^* = \operatorname{Span}{b_1^*, \dots, b_n^*}$, and $V_i = V_i^*$. The projection $\Pi_0$ is the identity map

One of the most important guarantess offered by the LLL algorithm concerns the length of the first basis vector

**Theorem 10.16** Let $[b_1, \dots, b_n]$ be an LLL-reduced basis of a lattice $L$. Then
$$
||b_1|| \le 2 ^ {(n-1) / 2} \lambda_1(L)
$$

**Proof** For each $2 \le i \le n$, we have
$$
||b_i^*||^2 \ge (\frac{3}{4} - \mu_{i, i- 1}^2) || b_{i-1}^* || ^ 2 
\ge (\frac{3}{4} - \frac{1}{4}) || b_{i-1} ^ * || ^ 2 
= \frac{1}{2} || b_{i-1}^* ||
$$

and so $||b_{i-1} ^ * || ^ 2 \le 2 ||b_i^*|| ^ 2$. Hence
$$
|| b_1 || ^ 2 = ||b_1 ^ * || ^ 2 \le 2 ^ {i-1} ||b_i^*|| ^ 2,
$$

so
$$
||b_1 || ^ 2 \le 2 ^ {n-1} \min_i ||b_i^*|| ^ 2 
\le 2 ^ {n-1} \lambda_1(L)^2
$$

by Theorem 10.7. Taking square roots of both sides yields $|| b_1 || \le 2 ^ {(n - 1) / 2} \lambda_1(L)$

The following result gives an upper bound on the length of the first LLL-reduced basis vector in terms of the lattice volume. The proof is left as an (Exercise 10.17)

**Theorem 10.17** Let $[b_1, \dots, b_n]$ be an LLL-reduced basis of a lattice $L$. Then
$$
||b_1 || \le 2 ^ {(n-1) / 4} \operatorname{vol} (L) ^ {1 / n}
$$

## 10.3.2 Size reduction
Algorithm 10.18 is a simple procedure for size reducing a lattice basis. The size reduction is performed in steps 2-5. In step 5, $b_i$ is size-reduced with respect to $b_j$

**Theorem 10.19** Size reduction works, i.e. the basis $\tilde{B} = [\tilde{b_1}, \dots, \tilde{b_n}]$ produced by Algorithm 10.18 is a size-reduced basis of $L(B)$. Moreover, size reduction leaves the Gram-Schmidt basis unchanged

---

**Algorithm 10.18:** Size reduction  

---
**Input:** Lattice basis $B = [b_1, \dots, b_n]$.  
**Output:** Size-reduced basis $\tilde{B} = [b_1, \dots, b_n]$.  

1. Compute the Gram-Schmidt orthogonalization $B^* = [b_1^*, \dots, b_n^*]$.  
2. **for** $i = 2$ **to** $n$ **do**  
3. $\quad$ **for** $j = i - 1$ **downto** 1 **do**  
4. $\quad\quad$ Compute $\mu_{ij} = \langle b_i, b_j^* \rangle / \|b_j^*\|^2$.  
5. $\quad\quad$ Set $b_i \leftarrow b_i - \lfloor \mu_{ij} \rceil b_j$. $\qquad\qquad$ // size-reduce $b_i$ with respect to $b_j$  
6. **return** ($\tilde{B} = [b_1, \dots, b_n]$).  
---

**Proof** Since each operation $b_i \gets b_i - \lfloor \mu_{ij} \rceil b_j$ in the inner loop preserves the basis, $\tilde{B}$ is a basis of $L(B)$

We claim that the Gram-Schmidt orthogonalization of $\tilde{B}$ is identical to that of $B$, i.e., $\tilde{b_i^*} = b_i^*$ for all $1 \le i \le n$. Let $V_i = \operatorname{Span}(b_1, \dots, b_i)$ and $\tilde{V_i} = \operatorname{Span}(\tilde{b_1}, \dots, \tilde{b_i})$ for $1 \le i \le n$. Since each $\tilde{b_i}$ is obtained by substracting integer multiples of earlier basis vectors $b_1, \dots, b_{i-1}$ from $b_i$, we can write $\tilde{b_i} = b_i + c_i$ where $c_i \in V_{i-1}$. It follows that $V_i = \tilde{V_i}$ for all $1 \le i \le n$. Thus,
$$
\tilde{b_i ^ *} = \Pi_{\tilde{V_{i-1}}^\perp} (\tilde{b_i})
= \Pi_{(V_{i-1}) ^ \perp} (\tilde(b_i))
= \Pi_{(V_{i-1}) ^ \perp} (b_i + c_i)
= \Pi_{(V_{i-1}) ^ \perp} (b_i)
= b_i^*
$$

which verifies the claim.

Lastly, we verify that the Gram-Schmidt coefficients for the output basis are bounded in absolute velue by $\frac{1}{2}$. Consider the operation
$$
\hat{b_i} \gets b_i - \lfloor \mu_{ij} \rceil b_j
$$

in step 5 of Algorithm 10.18. This operation does not change any $\mu_{i'j'}$ with $i' < i$ and $j' < i' $ that was previously computed in step 4 since $\mu_{i'j'} = \langle b_{i'}, b_{j'} ^* \rangle / || b_{j'}^*||^2$ and neither $b_{i'}$ nor $b_{j'}^*$ depend on $b_i$. Also, the operation does not change any previously computed $\mu_{ij'}$ with $j' > j$ since it subtracts an integer multiple of $b_j$ from $b_i$ and $\langle b_j, b_{j'} \rangle = 0$. Finally, the new value of $\mu_{ij}$ is 
$$
\hat{\mu_{ij}} = \frac{\langle \hat{b_i}, b_j^* \rangle}{|| b_j^* || ^ 2}
= \frac{\langle b_i, b_j^* \rangle}{|| b_j^* || ^ 2} - \lfloor u_{ij} \rceil \frac{\langle b_j, b_j^* \rangle}{|| b_j^* || ^ 2}
= \mu_{ij} - \lfloor u_{ij} \rceil
$$

since $\langle b_j, b_j^* \rangle = \langle b_j^*, b)j^* \rangle$. Thus $|\hat{\mu}_{ij} \le \frac{1}{2}$

## 10.3.3 Algorithm description
The LLL lattice basis reduction algorithm (Algorithm 10.20) begins by size reducing the input basis. It then swaps two adjacent basis vectors $b_{j-1}$ and $b_j$ for which the Lovasz condition is violated. The purpose of the swap is to reduce the rate at which the Gram-Schmidt vectors decrease in length. If multiple violations occur, the algorithm is free to choose any one of them; different choices may lead to different LLL-reduced bases, but all offer the same guarantess. After the swap, the new basis is size reduced. The process of swapping a pair of adjacent basis vectors and size reducing the new basis is repeated until all adjacent pairs satisfy the Lovasz condition, at which point the basis is LLL-reduced

---

**Algorithm 10.20:** LLL lattice basis reduction algorithm  

---

**Input:** Lattice basis $B = [b_1, \dots, b_n]$.  
**Output:** LLL-reduced basis $[b_1, \dots, b_n]$.  

1. Size-reduce $[b_1, \dots, b_n]$ using Algorithm 10.18.  
2. **if** there exists an index $j \in [2, n]$ such that $\|b_j^*\|^2 < (\frac{3}{4} - \mu_{j,j-1}^2)\|b_{j-1}^*\|^2$ **then**  
3. $\quad$ Swap $b_{j-1}$ and $b_j$.  
4. $\quad$ Go to step 1.  
5. **return** ($[b_1, \dots, b_n]$).  
---

**Example 10.21** *(LLL algorithm)* In Example 10.6, we considered the basis
$$
B = [(-5, -2, 5, 1), \ (3, 5, 2, 3), \ (0, 1, 2, -3), \ (-3, -4, -4, -5)]
$$

for a full-rank integer lattice $L \subseteq \mathbb{Z}^4$ with $\text{vol}(L) = 287$. The squared lengths of the basis vectors are:
$$
\|b_1\|^2 = 55, \quad \|b_2\|^2 = 47, \quad \|b_3\|^2 = 14, \quad \|b_4\|^2 = 66.
$$

An LLL-reduced basis of $L$ is
$$
\tilde{B} = [(0, 1, -2, -2), \ (0, 1, 2, -3), \ (-5, -1, -1, 0), \ (-2, 4, 1, 3)].
$$

The squared lengths of the vectors in $\tilde{B}$ are:
$$
\|\tilde{b}_1\|^2 = 9, \quad \|\tilde{b}_2\|^2 = 14, \quad \|\tilde{b}_3\|^2 = 27, \quad \|\tilde{b}_4\|^2 = 30.
$$

Minkowski’s Theorem (Theorem 2.15) guarantees that a shortest nonzero vector $v$ in $L$ satisfies
$$
\|v\| = \lambda_1(L) \leq \sqrt{n} \ \text{vol}(L)^{1/n} = \sqrt{4} \times 287^{1/4} \approx 8.23. \tag{71}
$$

The lattice vector $\tilde{b}_1 = (0, 1, -2, -2)$ has length 3, showing that the bound in (71) is not tight in this case. An exact SVP solver confirms that $\lambda_1(L) = 3$, and hence the vector $\tilde{b}_1$ appearing in the LLL-reduced basis is indeed a shortest nonzero vector in the lattice.

> **Remark 10.22** To better appreciate the intricacies of the LLL algorithm, the reader is strongly encouraged to implement the algorithm independently using a mathematics software system. SageMath (`sagemath.org`) is particularly well suited for this purpose, as it is open source and based on a Python-like language. The reader can validate their own LLL implementation by comparing it with SageMath’s built-in routine, and may also work through the computational exercises in §10.6 and §12.8.
>
> Figure 10.5 shows SageMath script for computing the Gram-Schmidt orthogonalization and the associated Gram-Schmidt coefficients of a lattice basis (see Example 10.6), an LLL-reduced basis of the lattice (see Example 10.21), and a shortest nonzero vector in $L$ (using the “enumeration” method that solves SVP exactly).

```python
# The rows of matrix B are the basis vectors for an integer lattice L
B = Matrix(ZZ, [[-5,-2,5,1], [3,5,2,3], [0,1,2,-3], [-3,-4,-4,-5]])

print(det(B))               # Determine the volume of L

C, mu = B.gram_schmidt()   # Determine the Gram-Schmidt basis and coefficients
print(C)
print(mu)

D = B.LLL(0.75)             # Determine a (3/4)-LLL-reduced basis for L
print(D)

# Determine a shortest nonzero vector in L
from sage.modules.free_module_integer import IntegerLattice
L = IntegerLattice(B)
v = L.shortest_vector()
print(v)

```

**Figure 10.5:** SageMath scripts (see Remark 10.22).

---

**Example 10.23** *(LLL algorithm)* Table 10.1 shows the intermediate basis matrices in one application of the LLL algorithm to a 5-dimensional lattice $L$. The components of the initial basis vectors were randomly selected from the interval $[0, 99]$. Note that the basis vectors are the *rows* of the matrix. The lengths of the vectors in the initial basis are 138.3, 66.4, 87.7, 164.8, and 110.7, respectively. The lengths of the vectors in the LLL-reduced basis are 34.8, 33.4, 42.0, 43.2, and 37.3, respectively. SageMath was used to confirm that the second vector $(16, -4, 21, -20, 2)$ is indeed a shortest nonzero lattice vector.


## 10.3.4 Termination
By the termination condition of Algorithm 10.20, the output of the LLL algorithm is an LLL-reduced lattice basis. Natural questions are whether the LLL algorithm must eventually terminate, and if so, how quickly. To show that the alogrithm terminates, we introduce the important notion of a *potential function*

$$
\begin{array}{ccc}
\text{Initial basis} & & \text{Size reduction} \\
\begin{bmatrix}
47 & 83 & 38 & 53 & 76 \\
24 & 15 & 49 & 23 & 26 \\
30 & 43 & 30 & 26 & 58 \\
92 & 69 & 80 & 73 & 47 \\
50 & 76 & 37 & 34 & 38
\end{bmatrix}
& \longrightarrow &
\begin{bmatrix}
47 & 83 & 38 & 53 & 76 \\
24 & 15 & 49 & 23 & 26 \\
-17 & -40 & -8 & -27 & -18 \\
10 & -41 & -34 & -27 & -41 \\
33 & 36 & 29 & 7 & 20
\end{bmatrix} \\[3ex]
\text{Swap}(1,2) + \text{size reduction} & & \text{Swap}(2,3) + \text{size reduction} \\
\begin{bmatrix}
24 & 15 & 49 & 23 & 26 \\
-1 & 53 & -60 & 7 & 24 \\
7 & -25 & 41 & -4 & 8 \\
34 & -26 & 15 & -4 & -15 \\
9 & 21 & -20 & -16 & -6
\end{bmatrix}
& \longrightarrow &
\begin{bmatrix}
24 & 15 & 49 & 23 & 26 \\
7 & -25 & 41 & -4 & 8 \\
-11 & -12 & -27 & -24 & 14 \\
27 & -1 & -26 & 0 & -23 \\
16 & -4 & 21 & -20 & 2
\end{bmatrix} \\[3ex]
\text{Swap}(1,2) + \text{size reduction} & & \text{Swap}(2,3) + \text{size reduction} \\
\begin{bmatrix}
7 & -25 & 41 & -4 & 8 \\
17 & 40 & 8 & 27 & 18 \\
-11 & -12 & -27 & -24 & 14 \\
27 & -1 & -26 & 0 & -23 \\
16 & -4 & 21 & -20 & 2
\end{bmatrix}
& \longrightarrow &
\begin{bmatrix}
7 & -25 & 41 & -4 & 8 \\
-11 & -12 & -27 & -24 & 14 \\
6 & 28 & -19 & 3 & 32 \\
27 & -1 & -26 & 0 & -23 \\
16 & -4 & 21 & -20 & 2
\end{bmatrix} \\[3ex]
\text{Swap}(1,2) + \text{size reduction} & & \text{Swap}(4,5) + \text{size reduction} \\
\begin{bmatrix}
-11 & -12 & -27 & -24 & 14 \\
7 & -25 & 41 & -4 & 8 \\
6 & 28 & -19 & 3 & 32 \\
27 & -1 & -26 & 0 & -23 \\
9 & 21 & -20 & -16 & -6
\end{bmatrix}
& \longrightarrow &
\begin{bmatrix}
-11 & -12 & -27 & -24 & 14 \\
7 & -25 & 41 & -4 & 8 \\
6 & 28 & -19 & 3 & 32 \\
9 & 21 & -20 & -16 & -6 \\
18 & -22 & -6 & 16 & -17
\end{bmatrix} \\[3ex]
\text{Swap}(3,4) + \text{size reduction} & & \text{Swap}(2,3) + \text{size reduction} \\
\begin{bmatrix}
-11 & -12 & -27 & -24 & 14 \\
7 & -25 & 41 & -4 & 8 \\
9 & 21 & -20 & -16 & -6 \\
6 & 28 & -19 & 3 & 32 \\
18 & -22 & -6 & 16 & -17
\end{bmatrix}
& \longrightarrow &
\begin{bmatrix}
-11 & -12 & -27 & -24 & 14 \\
9 & 21 & -20 & -16 & -6 \\
16 & -4 & 21 & -20 & 2 \\
-3 & 7 & 1 & 19 & 38 \\
18 & -22 & -6 & 16 & -17
\end{bmatrix} \\[3ex]
\text{Swap}(1,2) + \text{size reduction} & & \text{Swap}(2,3) + \text{size reduction} \\
\begin{bmatrix}
9 & 21 & -20 & -16 & -6 \\
-11 & -12 & -27 & -24 & 14 \\
16 & -4 & 21 & -20 & 2 \\
-3 & 7 & 1 & 19 & 38 \\
18 & -22 & -6 & 16 & -17
\end{bmatrix}
& \longrightarrow &
\begin{bmatrix}
9 & 21 & -20 & -16 & -6 \\
16 & -4 & 21 & -20 & 2 \\
-11 & -12 & -27 & -24 & 14 \\
-3 & 7 & 1 & 19 & 38 \\
18 & -22 & -6 & 16 & -17
\end{bmatrix}
\end{array}
$$

**Table 10.1:** Intermediate bases in an execution of the LLL algorithm (see Example 10.23). The order of the steps is left to right, top to bottom.

Consider a lattice $L$ with basis $B = [b_1, \dots, b_n]$ and associated Gram-Schmidt orthogonalization $B* = [b_1^*, \dots, b_n^*]$. For each $1 le \ell \le n$, define
$$
B_\ell = [b_1, \dots, b_\ell] \text{ and } L_\ell = L(B_\ell)
$$

Observe that $L_\ell$ is a rank-$\ell$ sublattice of $L$

**Remark** (*lattices that do not have full rank*) The notion of volume of a full-rank lattice (Definition 2.11) extends naturally to low-rank lattices. Let $L_\ell = L(B_\ell) \subseteq \mathbb{R} ^ n$ be a lattice of rank $\ell$, where $q \le \ell \le n$. The volumn of $L_\ell$ is defined to be 
$$
\operatorname{vol}(L_\ell) = \sqrt{\det(B_\ell ^ T B_\ell)}
$$

Note that $B_\ell$ is an $n \times \ell$ matrix, so $B_\ell ^ T B_ell$ is an $\ell \times \ell$ matrix. Let the Gram-Schmidt orthogonalization of $B_\ell$ be $B_\ell ^ * = [b_1 ^ *, \dots, b_ell^*]$. Theorem 10.8 extends naturally to low-rank lattices, so 
$$
\operatorname{vol}(L_\ell) = \prod_{i=1}^{\ell} || b_i ^ * ||
$$

**Definition 10.25** Let $B = [b_1, \dots, b_n]$ be a basis of a full-rank lattice. For each $1 \le \ell \le n$, define
$$
d_\ell = \operatorname{vol}(L_\ell) ^ 2 = \prod_{i=1}^\ell || b_i^* || ^ 2
$$

The *potential function* is 
$$
D(b_1, \dots, b_n) = \prod_{\ell = 1}^{n} d_\ell
= \prod_{i = 1} ^ {n} ||b_i ^ * || ^ {2 ( n + 1 - i)}
$$

The potential function assigns greater weight to the earlier Gram-Schmidt vectors. Since we are only considering integer lattices, $d_\ell = \operatorname{vol}(L_\ell) ^ 2 = \det(B_\ell^T B_\ell)$ is a positive integer, and hence $D = D(b_1, \dots, b_n)$ is also a positive integer

**Theorem 10.26** The LLL algorithm terminates after $O(n^2 \log{X})$ swaps, where $X$ is the maximum length of the original basis vector

**Proof** The only operation in the LLL algorithm that changes any sublattice $L_\ell$ is the Swap operation. Consider $\operatorname{Swap}(b_{j-1},b_j)$ for some $2 \le j \le n$, which only changes $L_{j-1}$. After this swap, the new lattice basis is $C = [c_1, \dots, c_n]$ where $c_{j-1} = b_j, c_j = b_{j-1}$, and $c_i = b_i$ for all $i \neq j - 1, j$. The new Gram-Schmidt orthogonalization is $C^* = [c_1^*, \dots, c_n^*]$, where $c_i^* = b_i^*$ for all $i \neq j - 1,j$. Now,
$$
||c_{j-1} ^* || ^ 2 = || \Pi_{j-2}(c_{j-1})||^2 
= || \Pi_{j-2}(b_j) || ^ 2 ||
= || b_j^* + \mu_{j,j-1} b_{j-1}^* || ^ 2
< \frac{3}{4} || b_{j-1} ^ *||^2
$$

Thus,
$$
||c_{j-1} ^ *|| ^ 2 < \frac{3}{4} || b_{j-1}^* || ^ 2,
$$

say $ ||c_{j-1}^*|| ^ 2 = \varepsilon ||b_{j-1} ^ *|| ^ 2$ for some $\varepsilon < \frac{3}{4}$. Let $\hat{d_i} = \Pi_{k = 1}^i || c_k^* || ^ 2$ for $1 \le i \le n$. Then we have $\tilde{d_{j-1}} = \varepsilon d_{j-1}$, whereas $\tilde{d_i} = d_i$ for all $i \neq j - 1$. It follows that the potential of the new lattice basis $C$% is 
$$
\tilde{D} = D(c_1, \dots, c_n) 
= \prod_{\ell = 1}^n (\tilde{d}_\ell)
= \varepsilon \prod_{\ell = 1}^n d_\ell = \varepsilon D
$$

Consequently, the potential $D$ decrease by a multiplicative factor greater than $\frac{4}{3}$ after each swap

Now, the potential of the initial basis is
$$
D = \prod_{i = 1} ^ n ||b_i ^ * || ^ {2(n + 1 - i)}
\le \prod_{i = 1} ^ n || b _ i || ^ {2(n + 1 - i)}
\le (\max_i ||b_i||) ^ {2(1 + 2 + \dots + n)} 
= X ^ {n^2 + n}
$$

Since the potential is a positive integer, the maximum number of swaps before the LLL algorithm terminates is 
$$
\log_{4/3} X ^ {n^2 + n} = O(n^2 \log{X})
$$

which concludes the proof

## 10.3.5 Bit complexity
By Theorem 10.26, the total number of iterations executed by the LLL algorithm is polynomial in $n$ and $log{X}$. Each iterations of a sawp followed by a size redcution, the number of arithmetic operations needed being bounded by a polynomial in $n$. It remains to show that the sizes of the integers arising during the execution of the algorithm do not grow exponentially

We begin by proving that the Gram-Schmidt orethogonalization process can be carred out in polynomial time, and then show the same for the full LLL alogrithm. We will use the following elementary observation to bound the bitlengths of integers appearing in the Gram-Schmidt orthogonaliztion process and in the LLL algorithm

**Lemma 10.27** Let $\alpha \in \mathbb{Q}$, and let $t \le X ^ {2n}$ be a positive integer such that $t\alpha \in \mathbb{Z}$ and $|t\alpha \le \sqrt{n}X^{2n}$. Then $\alpha = s / t$, where both $| s |$ and $t$ have bitlength $O(n\log{X})$.

**Proof** Since $t \alpha \in \mathbb{Z}$, we can weite $\alpha = s/t$ for some $s \in \mathbb{Z}$. Moreover, $|s| = |t \alpha| \le \sqrt{n} X ^ {2n}$. Consequently, both $|s|$ and $t$ have bitlength $O(n \log{X})$

We now establish that Gram-Schmidt orthogonalization process (Algorithm 10.5) runs in polynomial time

**Theorem 10.28** Let $B = [b_1, \dots, b_n]$ be a basis of an integer lattice $L \subseteq \mathbb{Z}$, and let $X = \max_i || b_i ||$. The Gram-Schmidt orthogonalization process for computing the Gram-Schmidt basis $B^* = [b_1 ^ *, \dots, b_n^*]$ is a polynomial-time algorithm

**Proof** Recall that $b_i^* = b_1$ and 
$$
b_i^* = b_i - \sum_{j = 1}^{i-1} \mu_{ij} b_j^* \text{ for } 2\le i \le n, \text{ where } \mu_{ij} = \frac{\langle b_i, b_j^* \rangle}{|| b_j^* || ^ 2}
$$

Each $\mu_{ij}$ lies in $\mathbb{Q}$, and each vector $b_i^*$ belongs to $\mathbb{Q}^n$. Our goal is to show that the bitlengths of the numerators and denominators appearing in the $\mu_{ij}$ and in the coordinates of the $b_i^*$ do not grow exponentially.

For each $1 \leq \ell \leq n$, let $B_\ell$, $L_\ell$ and $d_\ell$ be as defined in (72) and (75), and let $d_0 = 1$. Recall that each $d_\ell$ is a positive integer. Since $\|b_i^*\| \leq \|b_i\| \leq X$, it follows from (74) that $1 \leq d_\ell \leq X^{2\ell} \leq X^{2n}$ for $1 \leq \ell \leq n$.

Fix $i \in [2, n]$. Because $b_i^* - b_i \in \text{Span}(b_1, \dots, b_{i-1})$, there exist unique coefficients $x_{ij} \in \mathbb{Q}$ such that
$$
b_i^* = b_i + \sum_{j=1}^{i-1} x_{ij} b_j. \tag{79}
$$

We next derive a formula for the $x_{ij}$.

For each $1 \leq k \leq i - 1$, the orthogonality condition $\langle b_i^*, b_k \rangle = 0$ implies
$$
\langle b_i^*, b_k \rangle = \langle b_i, b_k \rangle + \sum_{j=1}^{i-1} x_{ij} \langle b_j, b_k \rangle = 0,
$$

and hence
$$
\sum_{j=1}^{i-1} x_{ij} \langle b_j, b_k \rangle = -\langle b_i, b_k \rangle \quad \text{for } 1 \leq k \leq i - 1. \tag{80}
$$

This system of $i - 1$ linear equations in $i - 1$ unknowns can be written compactly as $Ax = c$ where $A = B_{i-1}^T B_{i-1}$, and where the $j$-th entries of vectors $x$ and $c$ are $x_{ij}$ and $-\langle b_i, b_j \rangle$, respectively. Using Cramer’s rule yields
$$
x_{ij} = \frac{\det(A_j)}{\det(A)} = \frac{\det(A_j)}{\det(B_{i-1}^T B_{i-1})} = \frac{\det(A_j)}{d_{i-1}} \quad \text{for } 1 \leq j \leq i - 1,
$$

where $A_j$ is obtained from $A$ by replacing the $j$-th column with $c$. Both $\det(A_j)$ and $d_{i-1}$ are integers. Writing $e_j = \det(A_j)$, we have $x_{ij} = e_j / d_{i-1}$ for $1 \leq j \leq i - 1$. Substituting this expression into (79) and multiplying both sides by $d_{i-1}$ gives
$$
d_{i-1} b_i^* = d_{i-1} b_i + \sum_{j=1}^{i-1} e_j b_j,
$$

and therefore
$$
d_{i-1} b_i^* \in \mathbb{Z}^n. \tag{81}
$$

Furthermore,
$$\|d_{i-1} b_i^*\| = d_{i-1} \|b_i^*\| \leq d_{i-1} \|b_i\| \leq X^{2i-1} \leq X^{2n}. \tag{82}$$

Thus, each coordinate of $d_{i-1} b_i^*$ is an integer with absolute value at most $X^{2n}$. It follows by Lemma 10.27 that the numerator and denominator of each coordinate of $b_i^*$ have bitlength $O(n \log X)$.

We now bound the sizes of the Gram-Schmidt coefficients $\mu_{ij}$. Observe that for each $1 \leq j \leq i - 1$, we have
$$
d_j \mu_{ij} = d_j \frac{\langle b_i, b_j^* \rangle}{\|b_j^*\|^2} = d_{j-1} \langle b_i, b_j^* \rangle = \langle b_i, d_{j-1} b_j^* \rangle \in \mathbb{Z}. \tag{83}
$$

Moreover,
$$
|d_j \mu_{ij}| = |\langle b_i, d_{j-1} b_j^* \rangle| \leq \|b_i\| \cdot \|d_{j-1} b_j^*\| \leq X \cdot X^{2j-1} = X^{2j} \leq X^{2n},
$$

where the first inequality follows from the Cauchy-Schwarz inequality. Hence,
$$
|d_j \mu_{ij}| \leq X^{2n} \quad \text{for } 1 \leq j \leq i - 1. \tag{84}
$$

Applying Lemma 10.27 once again, we conclude that each $\mu_{ij}$ has numerator and denominator of bitlength $O(n \log X)$.

We have therefore shown that all the integers arising during the Gram-Schmidt orthogonalization process have bitlength $O(n \log X)$, which completes the proof. \hfill $\square$

We now prove that the LLL algorithm runs in polynomial time. Throughout, we use $\text{poly}(n, \log X)$ to denote a quantity of the form $O((n \log X)^c)$ for some constant $c$.

**Theorem 10.29** Let $B = [b_1, \dots, b_n]$ be a basis of a lattice $L \subseteq \mathbb{Z}^n$, and define $X = \max_i \|b_i\|$. The LLL algorithm outputs an LLL-reduced basis of $L$ in time $\text{poly}(n, \log X)$.

**Proof:** The LLL algorithm (Algorithm 10.20) starts with an initial size reduction (Algorithm 10.18), followed by a sequence of $O(n^2 \log X)$ additional size reductions each preceded by a swap. To prove that LLL runs in polynomial time, it is therefore sufficient to show that each invocation of the size reduction procedure executes in $\text{poly}(n, \log X)$ time.

**Claim 1.** Throughout the execution of the LLL algorithm, $\|b_i^*\| \leq X$ for all $1 \leq i \leq n$.

**Proof of Claim 1:** As observed in the proof of Theorem 10.26, the only operation in the LLL algorithm that modifies the Gram-Schmidt vectors is a swap. Consider the operation $\text{Swap}(b_{j-1}, b_j)$ for some $2 \leq j \leq n$, and let $C = [c_1, \dots, c_n]$ denote the new lattice basis. Then $c_{j-1} = b_j$, $c_j = b_{j-1}$, and $c_i = b_i$ for all $i \neq j-1, j$. Let $C^* = [c_1^*, \dots, c_n^*]$ be the Gram-Schmidt orthogonalization of $C$. We have $c_i^* = b_i^*$ for all $i \neq j-1, j$, and $\|c_{j-1}^*\|^2 < \frac{3}{4} \|b_{j-1}^*\|^2$ (see equation (77)).

Now,
$$
\begin{align}
c_j^* &= c_j - \sum_{k=1}^{j-1} \frac{\langle c_j, c_k^* \rangle}{\|c_k^*\|^2} c_k^* \\
&= b_{j-1} - \sum_{k=1}^{j-2} \frac{\langle b_{j-1}, b_k^* \rangle}{\|b_k^*\|^2} b_k^* - \frac{\langle b_{j-1}, c_{j-1}^* \rangle}{\|c_{j-1}^*\|^2} c_{j-1}^* \\
&= b_{j-1}^* - \frac{\langle b_{j-1}, c_{j-1}^* \rangle}{\|c_{j-1}^*\|^2} c_{j-1}^*. \tag{85}
\end{align}
$$

Since
$$
b_{j-1} = b_{j-1}^* + \sum_{k=1}^{j-2} \frac{\langle b_{j-1}, b_k^* \rangle}{\|b_k^*\|^2} b_k^*,
$$

we have
$$
\langle b_{j-1}, c_{j-1}^* \rangle = \langle b_{j-1}^*, c_{j-1}^* \rangle + \sum_{k=1}^{j-2} \frac{\langle b_{j-1}, b_k^* \rangle}{\|b_k^*\|^2} \langle b_k^*, c_{j-1}^* \rangle = \langle b_{j-1}^*, c_{j-1}^* \rangle
$$

because $\langle b_k^*, c_{j-1}^* \rangle = \langle c_k^*, c_{j-1}^* \rangle = 0$ for $1 \leq k \leq j - 2$. Thus, equation (85) can be written as
$$
c_j^* = b_{j-1}^* - \frac{\langle b_{j-1}^*, c_{j-1}^* \rangle}{\|c_{j-1}^*\|^2} c_{j-1}^*.
$$

This means that $c_j^*$ is the projection of $b_{j-1}^*$ onto the orthogonal complement of $\langle c_{j-1}^* \rangle$, implying that $\|c_j^*\| \leq \|b_{j-1}^*\|$. Altogether, this shows that $\max_i \|c_i^*\| \leq \max_i \|b_i^*\|$. Since initially $\|b_i^*\| \leq X$, it follows that every Gram-Schmidt vector computed during the algorithm satisfies $\|b_i^*\| \leq X$. $\square$

**Claim 2.** At the conclusion of each invocation to Algorithm 10.18, the basis vectors satisfy $\|b_i\| \leq \sqrt{n} X$ for all $1 \leq i \leq n$.

**Proof of Claim 2:** Since Algorithm 10.18 produces a size-reduced basis, we have
$$
b_i = b_i^* + \sum_{j=1}^{i-1} \mu_{ij} b_j^* \quad \text{with } |\mu_{ij}| \leq \frac{1}{2}.
$$

Therefore,
$$
\|b_i\|^2 = \|b_i^*\|^2 + \sum_{j=1}^{i-1} \mu_{ij}^2 \|b_j^*\|^2 \leq X^2 + \frac{n-1}{4} X^2 \leq n X^2,
$$

which implies that $\|b_i\| \leq \sqrt{n} X$. $\square$

**Claim 3.** The Gram-Schmidt orthogonalization performed in each invocation of Algorithm 10.18 runs in time $\text{poly}(n, \log X)$.

**Proof of Claim 3:** Let $B = [b_1, \dots, b_n]$ be the input basis to an invocation of Algorithm 10.18, and let $B^* = [b_1^*, \dots, b_n^*]$ denote its Gram-Schmidt orthogonalization. For $1 \leq i \leq n$, let $d_i$ be as defined in (75), and let $d_0 = 1$. Note that $d_i \leq X^{2i} \leq X^{2n}$.

As shown in the proof of Theorem 10.28, $d_{i-1} b_i^* \in \mathbb{Z}^n$ for each $1 \leq i \leq n$. Consequently,
$$
\|d_{i-1} b_i^*\| = d_{i-1} \|b_i^*\| \leq X^{2i-2} X \leq X^{2n}
$$

for $2 \leq i \leq n$. Hence, Lemma 10.27 implies that the numerators and denominators of the components of the $b_i^*$ have bitlength $O(n \log X)$.

The proof of Theorem 10.28 also established that $d_j \mu_{ij} = \langle b_i, d_{j-1} b_j^* \rangle \in \mathbb{Z}$ for all $1 \leq j < i \leq n$. Thus
$$
|d_j \mu_{ij}| = |\langle b_i, d_{j-1} b_j^* \rangle| \leq \|b_i\| \cdot d_{j-1} \cdot \|b_j^*\| \leq \sqrt{n} X \cdot X^{2j-2} \cdot X \leq \sqrt{n} X^{2n},
$$

where the first inequality follows from the Cauchy-Schwarz inequality. Hence, we can deduce by Lemma 10.27 that the numerators and denominators of each $\mu_{ij}$ also have bitlength $O(n \log X)$. Finally, since the input basis vectors satisfy $\|b_i\| \leq \sqrt{n} X$, it follows that the entire Gram-Schmidt orthogonalization can be computed in $\text{poly}(n, \log X)$ time. \hfill $\square$

**Claim 4.** The computations $\mu_{ij} = \langle b_i, b_j^* \rangle / \|b_j^*\|^2$ and $b_i \leftarrow b_i - \lfloor \mu_{ij} \rceil b_j$ in the inner loop of Algorithm 10.18 can be performed in time $\text{poly}(n, \log X)$.

**Proof of Claim 4:** It suffices to show that the updated vector $v_{ij} = b_i - \lfloor \mu_{ij} \rceil b_j$ has bitlength $\text{poly}(n, \log X)$. Indeed,

$$
|\lfloor \mu_{ij} \rceil| = \left| \left\lfloor \frac{\langle b_i, b_j^* \rangle}{\|b_j^*\|^2} \right\rceil \right| \leq 1 + \frac{\|b_i\| \cdot \|b_j^*\|}{\|b_j^*\|^2} = 1 + \frac{\|b_i\|}{\|b_j^*\|} \leq 1 + X^{2n-2} \|b_i\| \leq 2 X^{2n-2} \|b_i\|, \tag{86}
$$

where the first inequality follows from Cauchy-Schwarz, and the second uses the fact that $d_{j-1} b_j^* \in \mathbb{Z}^n$, implying $\|d_{j-1} b_j^*\| \geq 1$, whence $\|b_j^*\| \geq 1/d_{j-1} \geq 1/X^{2j-2} \geq 1/X^{2n-2}$. During the size reduction of $b_i$, all vectors $b_j$ with $j < i$ have already been size-reduced. Therefore, applying (86) gives
$$
\begin{align}
\|v_{ij}\| &= \|b_i - \lfloor \mu_{ij} \rceil b_j\| \\
&\leq \|b_i\| + |\lfloor \mu_{ij} \rceil| \cdot \|b_j\| \\
&\leq \|b_i\| + 2 X^{2n-2} \|b_i\| \cdot \|b_j\| \\
&\leq (1 + 2 X^{2n-2} \sqrt{n} X) \|b_i\| \\
&\leq 4 \sqrt{n} X^{2n} \|b_i\|.
\end{align}
$$

This shows that each execution of step 5 increases the length of $b_i$ by a factor of at most $4 \sqrt{n} X^{2n}$. During each invocation of Algorithm 10.18, $b_i$ is updated exactly $i - 1 \leq n - 1$ times. Since the input basis satisfies $\|b_i\| \leq \sqrt{n} X$, we have
$$
\|v_{ij}\| \leq (4 \sqrt{n} X^{2n})^{n-1} \sqrt{n} X,
$$

which implies that the bitlength of $v_{ij}$ is $\text{poly}(n, \log X)$. This completes the proof. $\square$

After incorporating some minor optimizations into the LLL algorithm, a more refined analysis (which we omit) yields the following explicit running-time bound.

**Theorem 10.30** *(Lenstra, Lenstra, and Lovász)* The running time of the LLL algorithm is $O(n^6 \log^3 X)$ bit operations.

> **Remark 10.31** The notion of an LLL-reduced basis extends naturally to lattices that do not have full rank. The LLL algorithm can be applied to find LLL-reduced bases in such lattices while preserving its polynomial-time complexity bound.

> **Remark 10.32** Up to this point, we have assumed that the input to the LLL algorithm is an integer lattice. However, the algorithm extends naturally to rational lattices $L \subseteq \mathbb{Q}^n$, while preserving its polynomial-time complexity bound.

## 10.3.6 A dimension-15 example

We conclude this section with a more substantial illustration of the LLL algorithm.

**Example 10.33** *(LLL algorithm)* We start with a randomly-chosen basis of a full-rank integer lattice $L$ in fifteen dimensions. Each coordinate of the basis vectors was sampled uniformly at random from the interval $[-2, 2]$. This initial basis is displayed in Figure 10.6. By construction, the basis vectors are quite short, with lengths ranging from 4.47 to 6.7.

Next, we deliberately distorted the basis to obtain a much more skewed basis with significantly longer vectors. This is done by repeating the following operation 100 times: choose distinct indices $i, j \in_R [1, 15]$ and a multiplier $t \in_R [-25, 25]$, and replace basis vector $b_i$ by $b_i - t \cdot b_j$. The resulting basis, which still spans the same lattice $L$, is shown in Figure 10.7.

Applying the LLL algorithm to this skewed basis produces the reduced basis shown in Figure 10.8. The resulting vectors are very short—indeed, even shorter than those of the original randomly generated basis. The shortest vector
$$v = (-2, -1, 1, -1, -1, 0, 1, 1, -1, 0, 0, 0, 0, 0, 1)$$

has length $\sqrt{12} \approx 3.46$, while the longest has length 5.0 (see also Table 10.3). Moreover, each coordinate of every basis vector lies in the interval $[-3, 3]$. SageMath was used to confirm that $v$ is indeed a shortest nonzero vector in $L$.

In total, the algorithm performed 1157 swaps. Table 10.2 lists the first 66 swaps and the last 66 swaps. The table also records $\log_2 D$, the base-2 logarithm of the potential $D$, as well as $\log_2(\Delta D)$, the base-2 logarithm of the ratio of the new potential to the old one. Notice that the potential is strictly decreasing, and that $\log_2(\Delta D)$ is always less than $\log_2(3/4)$, i.e., $\log_2(\Delta D) < -0.415037$.

Table 10.3 reports the lengths of the original (distorted) lattice basis vectors $b_i$ and their corresponding Gram-Schmidt basis vectors $b_i^*$. As expected, the Gram-Schmidt

---

$$
\begin{array}{ccc|ccc|ccc}
\hline
\text{Swap} & \log_2 D & \log_2(\Delta D) & \text{Swap} & \log_2 D & \log_2(\Delta D) & \text{Swap} & \log_2 D & \log_2(\Delta D) \\
\hline\hline
1 \quad 2 & 2550.7 & -2.447960 & 2 \quad 3 & 2415.6 & -1.859969 & 7 \quad 8 & 458.9 & -0.964809 \\
1 \quad 2 & 2547.6 & -3.147762 & 1 \quad 2 & 2413.8 & -1.837203 & 6 \quad 7 & 457.9 & -1.036352 \\
1 \quad 2 & 2536.8 & -10.758942 & 2 \quad 3 & 2413.1 & -0.683711 & 5 \quad 6 & 456.9 & -0.969374 \\
2 \quad 3 & 2533.0 & -3.751924 & 3 \quad 4 & 2411.8 & -1.301468 & 4 \quad 5 & 456.0 & -0.946371 \\
2 \quad 3 & 2529.8 & -3.202972 & 2 \quad 3 & 2411.3 & -0.540166 & 7 \quad 8 & 455.5 & -0.527695 \\
2 \quad 3 & 2520.1 & -9.709751 & 4 \quad 5 & 2409.4 & -1.895998 & 8 \quad 9 & 454.5 & -0.931297 \\
1 \quad 2 & 2517.8 & -2.294698 & 3 \quad 4 & 2408.7 & -0.657851 & 9 \quad 10 & 453.8 & -0.773329 \\
1 \quad 2 & 2514.1 & -3.688553 & 5 \quad 6 & 2406.2 & -2.456322 & 10 \quad 11 & 453.3 & -0.451904 \\
2 \quad 3 & 2512.0 & -2.125418 & 4 \quad 5 & 2404.8 & -1.441955 & 11 \quad 12 & 452.6 & -0.701915 \\
2 \quad 3 & 2505.5 & -6.547939 & 3 \quad 4 & 2404.2 & -0.599990 & 10 \quad 11 & 452.0 & -0.607623 \\
1 \quad 2 & 2502.2 & -3.251262 & 2 \quad 3 & 2403.4 & -0.753708 & 13 \quad 14 & 451.2 & -0.842960 \\
3 \quad 4 & 2499.4 & -2.841144 & 1 \quad 2 & 2403.0 & -0.448939 & 12 \quad 13 & 450.1 & -1.084172 \\
2 \quad 3 & 2498.6 & -0.733080 & 3 \quad 4 & 2402.2 & -0.830693 & 11 \quad 12 & 449.4 & -0.708663 \\
3 \quad 4 & 2494.7 & -3.987387 & 2 \quad 3 & 2401.7 & -0.494969 & 14 \quad 15 & 446.4 & -2.963863 \\
2 \quad 3 & 2491.0 & -3.627501 & 5 \quad 6 & 2396.2 & -5.509475 & 13 \quad 14 & 444.0 & -2.389888 \\
1 \quad 2 & 2487.9 & -3.161642 & 4 \quad 5 & 2390.9 & -5.266025 & 12 \quad 13 & 442.4 & -1.615325 \\
3 \quad 4 & 2484.5 & -3.353147 & 3 \quad 4 & 2386.5 & -4.412512 & 11 \quad 12 & 441.2 & -1.191619 \\
2 \quad 3 & 2482.2 & -2.339682 & 2 \quad 3 & 2383.4 & -3.086960 & 10 \quad 11 & 440.3 & -0.911681 \\
3 \quad 4 & 2481.3 & -0.917240 & 1 \quad 2 & 2381.3 & -2.071812 & 9 \quad 10 & 439.2 & -1.075492 \\
4 \quad 5 & 2477.4 & -3.824909 & 5 \quad 6 & 2379.9 & -1.460864 & 8 \quad 9 & 438.7 & -0.528563 \\
3 \quad 4 & 2475.1 & -2.296750 & 4 \quad 5 & 2379.0 & -0.858862 & 7 \quad 8 & 437.9 & -0.781122 \\
2 \quad 3 & 2473.5 & -1.666312 & & \dots\dots\dots\dots\dots & & 6 \quad 7 & 436.6 & -1.307679 \\
1 \quad 2 & 2472.4 & -1.085987 & & \dots\dots\dots\dots\dots & & 5 \quad 6 & 434.9 & -1.681067 \\
4 \quad 5 & 2470.0 & -2.381498 & & \dots\dots\dots\dots\dots & & 4 \quad 5 & 434.4 & -0.531945 \\
3 \quad 4 & 2467.1 & -2.943220 & 9 \quad 10 & 484.6 & -1.130753 & 3 \quad 4 & 433.9 & -0.521572 \\
2 \quad 3 & 2464.7 & -2.340614 & 8 \quad 9 & 482.9 & -1.669808 & 6 \quad 7 & 433.4 & -0.432818 \\
1 \quad 2 & 2462.9 & -1.846870 & 7 \quad 8 & 482.2 & -0.691385 & 7 \quad 8 & 432.4 & -1.042172 \\
4 \quad 5 & 2456.1 & -6.781332 & 6 \quad 7 & 481.5 & -0.728582 & 6 \quad 7 & 431.9 & -0.519962 \\
3 \quad 4 & 2450.8 & -5.270088 & 5 \quad 6 & 480.4 & -1.077897 & 8 \quad 9 & 430.2 & -1.689900 \\
2 \quad 3 & 2447.0 & -3.855391 & 4 \quad 5 & 478.8 & -1.630391 & 7 \quad 8 & 429.3 & -0.891293 \\
1 \quad 2 & 2445.7 & -1.223059 & 3 \quad 4 & 477.2 & -1.611077 & 6 \quad 7 & 428.6 & -0.653534 \\
4 \quad 5 & 2441.1 & -4.619216 & 2 \quad 3 & 476.1 & -1.087169 & 5 \quad 6 & 428.0 & -0.677866 \\
3 \quad 4 & 2439.1 & -1.997948 & 1 \quad 2 & 475.2 & -0.943416 & 4 \quad 5 & 427.3 & -0.636691 \\
5 \quad 6 & 2435.6 & -3.564133 & 9 \quad 10 & 473.8 & -1.344804 & 9 \quad 10 & 426.5 & -0.818747 \\
4 \quad 5 & 2434.1 & -1.448619 & 10 \quad 11 & 473.0 & -0.771700 & 10 \quad 11 & 425.2 & -1.287720 \\
3 \quad 4 & 2433.2 & -0.957347 & 11 \quad 12 & 472.6 & -0.474191 & 9 \quad 10 & 424.4 & -0.857999 \\
2 \quad 3 & 2432.1 & -1.055315 & 12 \quad 13 & 471.5 & -1.054905 & 8 \quad 9 & 423.4 & -1.004275 \\
3 \quad 4 & 2431.6 & -0.534558 & 11 \quad 12 & 470.7 & -0.836913 & 7 \quad 8 & 422.4 & -1.004637 \\
5 \quad 6 & 2428.7 & -2.848068 & 10 \quad 11 & 470.2 & -0.463727 & 6 \quad 7 & 421.8 & -0.587346 \\
4 \quad 5 & 2427.2 & -1.510119 & 13 \quad 14 & 467.0 & -3.184673 & 11 \quad 12 & 420.8 & -0.950476 \\
3 \quad 4 & 2426.3 & -0.899297 & 12 \quad 13 & 464.6 & -2.411948 & 10 \quad 11 & 420.2 & -0.579370 \\
4 \quad 5 & 2425.4 & -0.918421 & 11 \quad 12 & 463.2 & -1.433110 & 9 \quad 10 & 419.7 & -0.575864 \\
5 \quad 6 & 2421.4 & -3.949843 & 10 \quad 11 & 462.1 & -1.084950 & 12 \quad 13 & 418.8 & -0.867230 \\
4 \quad 5 & 2419.4 & -2.057158 & 9 \quad 10 & 460.9 & -1.161409 & 13 \quad 14 & 417.8 & -0.941581 \\
3 \quad 4 & 2417.5 & -1.909732 & 8 \quad 9 & 459.9 & -1.018782 & 14 \quad 15 & 417.2 & -0.655858 \\
\hline
\end{array}
$$

**Table 10.2:** The first 66 and the last 66 swaps executed by the LLL algorithm in Example 10.33. The order of the swaps is top to bottom, left to right.

---

$$
\begin{bmatrix}
2 & -1 & 2 & -1 & 0 & 1 & 1 & 2 & 0 & -2 & 2 & -1 & 0 & -1 & -1 \\
1 & 0 & 0 & -2 & -1 & 2 & 1 & 2 & -1 & 0 & -1 & 1 & -2 & 2 & 0 \\
-2 & 2 & 1 & 0 & 2 & 0 & 2 & 1 & 0 & -1 & 0 & -2 & -2 & 0 & 2 \\
2 & -1 & -1 & -1 & 0 & -1 & 1 & -1 & -2 & 2 & -2 & 1 & 1 & 2 & 0 \\
-1 & -2 & -1 & 1 & 2 & 0 & 1 & -2 & -2 & -2 & -1 & -1 & 0 & 1 & 2 \\
-2 & 1 & -2 & -1 & -2 & 2 & -2 & -2 & 1 & 0 & 2 & 1 & 1 & 1 & -1 \\
-1 & -1 & 0 & 2 & 2 & 1 & 0 & 0 & 2 & 0 & 0 & 2 & 0 & 1 & 0 \\
-1 & 2 & -1 & 0 & 0 & 1 & 0 & -2 & 1 & -1 & 0 & -1 & -2 & -2 & -2 \\
2 & -1 & 1 & 2 & 1 & -2 & 0 & -2 & 0 & -1 & 1 & -2 & 2 & -1 & 0 \\
-1 & 1 & -2 & -2 & -1 & -2 & 2 & 0 & -1 & 2 & 2 & 0 & -2 & 2 & 1 \\
1 & 2 & 0 & 0 & -2 & 2 & 0 & -2 & -1 & -2 & 1 & 2 & -2 & -2 & -2 \\
0 & -2 & -2 & 0 & 0 & -2 & 1 & 2 & 1 & -2 & -1 & 2 & 2 & -2 & -1 \\
-2 & 2 & 1 & 1 & 2 & 1 & -1 & -2 & 1 & -2 & 2 & -2 & -2 & 2 & -2 \\
1 & 2 & 1 & 2 & -2 & 2 & -1 & 2 & 2 & 2 & -1 & 0 & -2 & 1 & 1 \\
-1 & -1 & -1 & 1 & -2 & 2 & -1 & 2 & -1 & 2 & 2 & -2 & 2 & -1 & -1
\end{bmatrix}_{15 \times 15}
$$

**Figure 10.6:** A randomly-selected short basis of a 15-dimensional lattice (Example 10.33). The basis vectors are the rows of the matrix.

---

lengths $\|b_i^*\|$ decrease rapidly. The table also includes the lengths of the LLL-reduced basis vectors $\tilde{b}_i$ and their Gram-Schmidt counterparts $\tilde{b}_i^*$. Notice that the lengths of the $\tilde{b}_i^*$ are approximately uniformly distributed. One can verify that $\prod_{i=1}^{15} \|b_i^*\|$ and $\prod_{i=1}^{15} \|\tilde{b}_i^*\|$ both equal the integer 23677332, which is the lattice volume.

Finally, Table 10.4 displays the Gram-Schmidt coefficients $\mu_{ij}$ of the LLL-reduced basis. As expected, these coefficients satisfy $|\mu_{ij}| \leq \frac{1}{2}$ for $1 \leq j < i \leq 15$.

# Exercises that relates to these sections
## Exercise 10.17
Let $B = [b_1, \dots, b_n]$ be an LLL-reduced basis of a lattice $L \subseteq \mathbb{R} ^ n$, and let $B^* = [b_1^*, \dots, b_n^*]$ be its Gram-Schmidt orthogonalization

(a) Prove that $||b_j^*|| \le 2 ^{i-j} ||b_i^* || $ for all $1 \le j \le i \le n$

(b) Prove that $||b_i|| \le 2 ^ {(i-1) / 2} || b_i^*||$ for all $1 \le i \le n$

(c) Prove that $||b_j|| \le 2 ^ {(i-1) / 2} ||b_i^*||$ for all $1 \le i \le n$

(d) Prove that $||b_1|| \le 2 ^ {(n-1) / 4} \operatorname{vol}(L) ^ {1/ n}$

### Solutions
Recall that the Gram-Schmidt orthogonalization of $B$ satisfies

$$
b_i=b_i^*+\sum_{j=1}^{i-1}\mu_{i,j}b_j^*,
$$

where

$$
\mu_{i,j}
=\frac{\langle b_i,b_j^*\rangle}{\|b_j^*\|^2}.
$$

Since $B$ is an LLL-reduced basis, it satisfies:

- Size reduction condition:

  $$
  |\mu_{i,j}|\leq\frac12,
  \qquad 1\leq j<i\leq n.
  $$

- Lovász condition:

  $$
  \|b_i^*\|^2
  \geq
  \left(\frac34-\mu_{i,i-1}^2\right)
  \|b_{i-1}^*\|^2.
  $$

#### (a) Prove that $\|b_j^*\|^2\leq 2^{i-j}\|b_i^*\|^2$ for all $1\leq j\leq i\leq n$

**Proof.**

By the size reduction condition,

$$
\mu_{i,i-1}^2\leq\frac14.
$$

Combining this with the Lovász condition gives

$$
\begin{aligned}
\|b_i^*\|^2
&\geq
\left(\frac34-\mu_{i,i-1}^2\right)
\|b_{i-1}^*\|^2\\
&\geq
\left(\frac34-\frac14\right)
\|b_{i-1}^*\|^2\\
&=\frac12\|b_{i-1}^*\|^2.
\end{aligned}
$$

Equivalently,

$$
\|b_{i-1}^*\|^2\leq 2\|b_i^*\|^2.
$$

Applying this inequality repeatedly, we obtain

$$
\begin{aligned}
\|b_j^*\|^2
&\leq 2\|b_{j+1}^*\|^2\\
&\leq 2^2\|b_{j+2}^*\|^2\\
&\ \ \vdots\\
&\leq 2^{i-j}\|b_i^*\|^2.
\end{aligned}
$$

Therefore,

$$
\boxed{
\|b_j^*\|^2\leq 2^{i-j}\|b_i^*\|^2
}
$$

for all $1\leq j\leq i\leq n$.

$\square$

#### (b) Prove that $\|b_i\|\leq 2^{(i-1)/2}\|b_i^*\|$ for all $1\leq i\leq n$

**Proof.**

By the Gram-Schmidt decomposition,

$$
b_i=b_i^*+\sum_{j=1}^{i-1}\mu_{i,j}b_j^*.
$$

Since the Gram-Schmidt vectors are pairwise orthogonal,
the Pythagorean theorem gives

$$
\|b_i\|^2
=\|b_i^*\|^2+
\sum_{j=1}^{i-1}\mu_{i,j}^2\|b_j^*\|^2.
$$

By the size reduction condition,

$$
\mu_{i,j}^2\leq\frac14.
$$

Moreover, by part (a),

$$
\|b_j^*\|^2\leq 2^{i-j}\|b_i^*\|^2.
$$

Substituting these inequalities, we obtain

$$
\begin{aligned}
\|b_i\|^2
&\leq \|b_i^*\|^2+
\frac14\sum_{j=1}^{i-1}\|b_j^*\|^2\\
&\leq \|b_i^*\|^2+
\frac14\sum_{j=1}^{i-1}
2^{i-j}\|b_i^*\|^2\\
&=\left(1+\frac14\sum_{j=1}^{i-1}
2^{i-j}\right)\|b_i^*\|^2.
\end{aligned}
$$

Using the geometric series,

$$
\sum_{j=1}^{i-1}2^{i-j}
=\sum_{k=1}^{i-1}2^k
=2^i-2.
$$

Therefore,

$$
\begin{aligned}
\|b_i\|^2
&\leq
\left(1+\frac{2^i-2}{4}\right)
\|b_i^*\|^2\\
&=\left(2^{i-2}+\frac12\right)
\|b_i^*\|^2\\
&\leq 2^{i-1}\|b_i^*\|^2,
\end{aligned}
$$

where the last inequality holds because $i\geq1$.

Taking square roots, we obtain

$$
\boxed{
\|b_i\|\leq 2^{(i-1)/2}\|b_i^*\|
}
$$

for all $1\leq i\leq n$.

$\square$

#### (c) Prove that $\|b_j\|\leq 2^{(i-1)/2}\|b_i^*\|$ for all $1\leq j\leq i\leq n$

**Proof.**

By part (b), applied to $b_j$,

$$
\|b_j\|\leq 2^{(j-1)/2}\|b_j^*\|.
$$

By part (a),

$$
\|b_j^*\|^2\leq 2^{i-j}\|b_i^*\|^2.
$$

Taking square roots gives

$$
\|b_j^*\|\leq 2^{(i-j)/2}\|b_i^*\|.
$$

Combining these two inequalities,

$$
\begin{aligned}
\|b_j\|
&\leq 2^{(j-1)/2}\|b_j^*\|\\
&\leq
2^{(j-1)/2}2^{(i-j)/2}\|b_i^*\|\\
&=2^{(j-1+i-j)/2}\|b_i^*\|\\
&=2^{(i-1)/2}\|b_i^*\|.
\end{aligned}
$$

Therefore,

$$
\boxed{
\|b_j\|\leq 2^{(i-1)/2}\|b_i^*\|
}
$$

for all $1\leq j\leq i\leq n$.

$\square$

#### (d) Prove that $\|b_1\|\leq 2^{(n-1)/4}\operatorname{vol}(L)^{1/n}$

**Proof.**

By part (c), taking $j=1$, we obtain

$$
\|b_1\|\leq 2^{(i-1)/2}\|b_i^*\|
$$

for every $1\leq i\leq n$.

Multiplying these inequalities for $i=1,\ldots,n$ gives

$$
\begin{aligned}
\|b_1\|^n
&\leq\prod_{i=1}^n
\left(2^{(i-1)/2}\|b_i^*\|\right)\\
&=2^{\frac12\sum_{i=1}^n(i-1)}
\prod_{i=1}^n\|b_i^*\|.
\end{aligned}
$$

Since

$$
\sum_{i=1}^n(i-1)
=\frac{n(n-1)}2,
$$

we obtain

$$
\|b_1\|^n
\leq 2^{n(n-1)/4}
\prod_{i=1}^n\|b_i^*\|.
$$

Recall that the volume of a lattice is equal to the
product of the lengths of its Gram-Schmidt vectors:

$$
\operatorname{vol}(L)
=\prod_{i=1}^n\|b_i^*\|.
$$

Therefore,

$$
\|b_1\|^n
\leq 2^{n(n-1)/4}\operatorname{vol}(L).
$$

Taking the $n$-th root of both sides yields

$$
\boxed{
\|b_1\|
\leq 2^{(n-1)/4}\operatorname{vol}(L)^{1/n}
}.
$$

$\square$