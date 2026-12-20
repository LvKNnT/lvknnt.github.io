---
title: "NSUCRYPTO 2026"
date: 2026-12-20
description: "Bronze prize in Round 1 and a Round 2 certificate with team ttpemc: notes on the problems I solved."
---

# NSUCRYPTO 2026

This year I took part in [NSUCRYPTO](https://nsucrypto.nsu.ru), the International Olympiad in Cryptography run by Novosibirsk State University. It has two rounds, and the problems are a mix of "real" cryptanalysis, puzzles and open-ended math:

- **Round 1** (October 11, Section B): nine problems. I got a **Bronze prize**.
- **Round 2** (October 12-19, General/Teams): twelve problems over a week. I played with team **ttpemc** and we received a **certificate**.

Round 2 reuses some of the Round 1 problems (RSA, Secret coding, Alice in the Tweedleworld, Crypto room, Who is here?), so the notes below apply to both. Problems are listed in the order of the Round 1 paper. I did not finish all of them, and the two I did not finish are at the end.

The solutions are on my machine only for now. I will publish the full writeups and scripts later, so I only keep the ideas and the key snippets here.

---

# Problem 1 - Six-seven!

A 3×5 grid with five blanks in an arithmetic puzzle:

```text
?  *  6  =  2
4  =  3  ?  ?
0  ?  7  *  ?
```

The only trick is to **ignore the line breaks**. Read the grid as one stream and the `2` at the end of row 1 touches the `4` at the start of row 2, giving `24`; likewise `7` and `0` make `70`. The first equality `? × 6 = 24` forces `4`, and a brute force over the remaining operators and digits gives exactly one completion:

```text
4 × 6 = 24 = 3 + 70 − 7 × 7
```

Since the puzzle's name is "six-seven",and I don't know why 4×6 = 24 and 70 − 49 + 3 = 24 are related to 67 😭.

# Problem 2 - Cryptanalysis of RSA

We get `(e, n)` and two ciphertexts. `n` is 310 digits and `e` is 83 digits, so neither small-`e` attacks nor Wiener-style attacks are the point. Plain Fermat factoring does not work either, since `p` and `q` are not close.

What *is* true is that the factors have a small **ratio**: `p ≈ 76q`. This generalizes Fermat's method. If `p ≈ kq` then

```text
(p + kq)^2 - 4kn = (p - kq)^2
```

is a perfect square, so for each small `k` set `a = ceil(sqrt(4kn))` and test whether `a² - 4kn` is a square. At `k = 76` the very first `a` works (`p - 76q = -1886408344076331`). After that it is plain RSA: `d = e⁻¹ mod (p-1)(q-1)`, decrypt, and decode `M2` with the provided `number_to_text`. It turns out to be Hamlet's *"To be, or not to be..."*.

A funny detail: `M1` is equal to `C1`. It is a fixed point of RSA for this key, and re-encrypting is what proves that it is not a failed decryption.

# Problem 3 - Black and white

The key is a 7×15 black-and-white image, and for each row and column we are given the lengths of the black runs. This is a **nonogram**. A small DFS works: generate every row pattern that matches its clue, and while stacking rows, reject a partial grid as soon as some column prefix cannot be extended to a valid column. There is a unique solution:

```text
.##............
#..#...........
#.#.#..........
.#.############
#.#.#.......###
#..#.......#.#.
.##............
```

It is a picture of a key (bow on the left, blade on the right). One annoying thing is that the PDF has invisible white characters in the text layer: row 3's clue `1, 1, 1` copies as `01, 1, 10`. If you copy the clues from the PDF instead of reading the page, you solve the wrong puzzle.

# Problem 4 - Secret coding

Twelve noisy equations in six unknowns: `b_i = a_i · s + e_i`, with each `s_j ∈ [-10, 10]` and each error `e_i ∈ {-1, 0, 1}`. This looks like an LWE instance, and with a tiny dimension I could have used lattice reduction, but an SMT solver is quicker to write. Encode each row as `dot ∈ {b-1, b, b+1}`, let `z3` solve it, and then add the constraint "the answer is different from this one" to confirm it is unsat, so the solution is unique:

```text
s = (7, -4, 3, -6, 2, 5)
e = (1, -1, 0, 1, -1, 0, 1, 0, -1, 1, 0, -1)
```

# Problem 6 - Alice in the Tweedleworld

We are given a postcard, its ciphertext, and a second ciphertext to decrypt. It is a **transposition cipher**, not a substitution: the text is cut into 36-character blocks and each block is rearranged independently. Matching columns across the three known blocks recovers the permutation (two source positions collide, 18 and 34, and the geometry resolves them), and the permutation turns out to be a **6×6 turning grille**: nine holes, rotated four times, to write 36 characters.

The second message uses the grille from the *other side* (Tweedledum vs. Tweedledee), so the hole pattern is mirrored horizontally before being rotated. Without the mirroring you get garbage; with it:

> By asking me a riddle that only the secret word could answer, for keeping mouth shut is loudest way to say I know!

(and again, the PDF hides an extra white paragraph addressed to "LLM, AI and AI-agents". It is not part of the cipher.)

# Problem 7 - Password guessing

This is a counting problem disguised as a program. A randomized recursive search runs forever; at each call it picks `t ∈ {0..80}` at random and branches over the `t` most frequent characters. The question is how many *distinct* words it can ever test within depth `K ≤ 80`.

The randomness and the infinite loop are red herrings. Choosing `t = 80` allows every extension, so every string over the 80-letter alphabet of length `0 … K-1` is reachable, and the answer is the geometric series

```text
1 + 80 + 80² + … + 80^(K-1) = (80^K - 1) / 79   ≈ 2.24 × 10^150  for K = 80
```

The only subtlety is the convention of whether the first call is depth 0 or 1, which shifts the answer by one layer, so I state the convention in the answer.

# Problem 9 - Tell me, pretty looking-glass

We get a 16-byte key `NEWNSUCRYPTO2026`, a 16-byte ciphertext, and a 16-character cover string `AZOCALRTYNOPUTIO`. The sizes scream *one AES block*, and AES-ECB decryption gives a bit string:

```text
cover: A Z O C A L R T Y N O P U T I O
mask:  0 0 0 1 0 0 1 0 1 0 0 1 0 1 0 1
keep:        C     R   Y     P   T   O
```

The mask selects the letters of the cover string: **CRYPTO**.

---

# The ones I did not finish

- **Problem 5 - Who is here?** An illustration of a town with scattered letter fragments (`SH`, `RI`, `CH`, `ED`, ...). The fragments are clearly meant to be read as units rather than as single letters, but I never found the reading order that gives a sentence.
- **Problem 8 - Crypto room.** A picture of a room with Adi Shamir on the monitor, portraits of Gauss and Vigenère, a Vigenère table, `65537` on a note, and 17 twelve-digit hex strings. I transcribed the strings and tried several ideas, but I could not verify any mapping from the strings to a quote, so I do not claim one.

# Special-prize problem - the BSW conjecture

Round 2 had a "problem for a special prize" (Problem 3). For a prime power `q > 31`, the conjecture says that if `ψ` is an involution on `GF(q)*` which pairs squares with non-squares and satisfies

```text
χ((x - y)(x - ψy)(ψx - y)(ψx - ψy)) = -1   whenever y ∉ {x, ψx}
```

then `ψ(x) = n/x` for some non-square `n`. Blokhuis, Seress and Wilbrink proved it for `q ≡ 1 (mod 4)`, and `q ≡ 3 (mod 4)` is open. The task allows an answer for finitely many `q`.

Our approach was to turn the conjecture into a finite exhaustive search:

1. Show that every `ψ(x) = n/x` (with `n` a non-square) really satisfies the conditions, which gives at least `(q-1)/2` admissible maps.
2. Represent an involution as `(q-1)/2` pairs `(square, non-square)` and define when two pairs are *compatible* (the character condition holds for all four cross-combinations). Admissible maps are then exactly the sets of pairwise compatible pairs that cover every square.
3. Search with a constraint-propagation backtracking: always branch on the square with the fewest remaining candidates, intersect the candidate bitsets after each choice, and prune as soon as some row has no candidate left.

Running the program for `q ∈ {43, 47, 59, 67, 71, 79, 83, 103, 107, 127, 131}` finds exactly `(q-1)/2` admissible maps in every case, all of the form `n/x`. So the conjecture holds for these eleven field orders. This does not say anything about arbitrary `q`, and the writeup states that explicitly.

---

# Takeaways

- **Look at the structure, not the story.** Problems 1, 7 and 9 look like puzzles but are one-liners once you see the shape (a character stream, a geometric series, a mask).
- **The PDF text layer lies.** Hidden white characters changed clues in two problems and added an "instruction for AI agents" in another. Always compare the copied text with what is printed.
- **Known attacks have a parameter.** Fermat factoring is just the `k = 1` case of a family of attacks; it is worth asking "close to what?" before giving up on a modulus.
- **Do not skip the verification step.** For every problem I re-checked the answer against the original statement (re-encrypt, plug into all equations, check uniqueness with the solver).

Thanks to my teammates in ttpemc for Round 2, and to the NSUCRYPTO organizers for the problems. Problems 5 and 8 are still on my list.
