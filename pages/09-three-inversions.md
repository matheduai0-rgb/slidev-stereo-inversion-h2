# Kuliah 9: Lemma 4.17 — Pertukaran Inversi (Langkah 10a)

<div class="socratic-box">

<span class="socratic-title">Mengapa $I_{H_{p_1,p_2}}$ "refleksi hiperbolik"?</span> Oleh Teorema 4.16 & 4.4, $H_{p_1,p_2}$ adalah garis vertikal atau lingkaran berpusat di sumbu-$x$, sehingga $I_{H_{p_1,p_2}} \in \operatorname{Iso}(\mathbb{H}^2)$. Untuk bukti Teorema Tiga Inversi kita perlu: **inversi terhadap $H_{p_1,p_2}$ mempertukarkan $p_1$ dan $p_2$**.

</div>

<div v-click class="thm-box">

**Lemma 4.17 (Inversion Swap Lemma — Lee).** **Hipotesis $H$:** $H_{p_1,p_2}$ garis hiperbolik dari $p_1 \neq p_2$. **Kesimpulan $C$:** $I_{H_{p_1,p_2}}(p_1) = p_2$.

</div>

<div v-click class="proof-box">

**Bukti — Tahap I (Normalisasi ke Sumbu-$y$).** <span class="sn">(1)</span>&nbsp;Misalkan $\Gamma$ garis vertikal atau lingkaran berpusat di sumbu-$x$ yang melalui $p_1, p_2$; menurut Lemma 4.8 ada $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ dengan $\phi(\Gamma) = \text{sumbu-}y$.
<span class="sn">(2)</span>&nbsp;Karena $\phi$ mengawetkan jarak, $\phi(H_{p_1,p_2}) = H_{\phi(p_1),\phi(p_2)}$.
<span class="sn">(3)</span>&nbsp;Menurut Teorema 4.16, bisektor ini garis vertikal atau lingkaran berpusat di sumbu-$x$, dan ia simetris terhadap sumbu-$y$ karena refleksi $\bar r(x,y) = (-x,y)$ menetapkan $\phi(p_1)$ dan $\phi(p_2)$.
<span class="sn">(4)</span>&nbsp;Bisektor ini bukan sumbu-$y$, sebab $\phi(p_1) \in \text{sumbu-}y$ tidak berjarak sama ke $\phi(p_1)$ dan $\phi(p_2)$; jadi ia **setengah lingkaran berpusat di $0$**.
<span class="sn">(5)</span>&nbsp;Pilih $q_1 = (a, b)$ dan $q_2 = (-a, b)$ dengan $a > 0$ pada setengah lingkaran itu; menurut Proposisi 4.14, $H_{q_1,q_2} = \text{sumbu-}y = \phi(\Gamma)$.
<span class="sn">(6)</span>&nbsp;Dengan menerapkan isometri $\phi^{-1}$ diperoleh $\phi^{-1}(q_1), \phi^{-1}(q_2) \in H_{p_1,p_2}$ dan $H_{\phi^{-1}(q_1),\phi^{-1}(q_2)} = \Gamma$.

</div>

---

# Lemma 4.17: Bukti Tahap II & Eksperimen

<div class="grid grid-cols-12 gap-4 items-start">

<div class="col-span-7">

<div class="proof-box">

**Tahap II (menunjukkan $p := I(p_1) = p_2$ dengan $I = I_{H_{p_1,p_2}}$).** <span class="sn">(7)</span>&nbsp;Menurut Teorema 4.16 dan 4.4, $I$ isometri, dengan $I^2 = \mathrm{id}$ dan $\operatorname{Fix}(I) = H_{p_1,p_2}$.
<span class="sn">(8)</span>&nbsp;Menurut Definisi 4.13, $p_1 \notin H_{p_1,p_2}$, jadi $p \neq p_1$.
<span class="sn">(9)</span>&nbsp;Refleksi terhadap sumbu-$y$ menukar $q_1, q_2$ dan menetapkan $\phi p_1$, jadi $d(q_1, \phi p_1) = d(q_2, \phi p_1)$.
<span class="sn">(10)</span>&nbsp;Karena $I$ menetapkan $\phi^{-1}q_1$ dan $\phi^{-1}q_2$ menurut (6), dari (9) diperoleh

$$d(\phi^{-1}q_1, p) = d(\phi^{-1}q_1, p_1) = d(q_1, \phi p_1) = d(q_2, \phi p_1) = d(\phi^{-1}q_2, p).$$

<span class="sn">(11)</span>&nbsp;Jadi $p \in H_{\phi^{-1}q_1, \phi^{-1}q_2} = \Gamma$ menurut Definisi 4.13 dan (6), sehingga $\phi p$ terletak pada sumbu-$y$.
<span class="sn">(12)</span>&nbsp;Misalkan $q$ titik potong sumbu-$y$ dengan $H_{\phi p_1, \phi p_2}$; karena $I$ menetapkan $\phi^{-1}q \in H_{p_1,p_2}$, berlaku $d(q, \phi p) = d(q, \phi p_1) = d(q, \phi p_2)$.
<span class="sn">(13)</span>&nbsp;Pada sumbu-$y$ hanya ada dua titik yang berjarak $d(q, \phi p_1) > 0$ dari $q$ (Definisi 4.10), jadi $\phi p \in \{\phi p_1, \phi p_2\}$.
<span class="sn">(14)</span>&nbsp;Karena $\phi$ bijektif dan $p \neq p_1$ menurut (8), $p = p_2$. <span class="qed">∎</span>

</div>

</div>

<div class="col-span-5">

<JxgSwap height="270px" />

</div>

</div>

---

# Lemma 4.18 & Teorema 4.19: Kekakuan Tiga Titik (Langkah 11)

<div class="def-box">

**Definisi (Kolinearitas Hiperbolik — Lee 4.3).** Titik-titik di $\mathbb{H}^2$ **segaris** jika terletak pada satu garis hiperbolik $H_{p,q}$.

</div>

<div v-click class="thm-box">

**Lemma 4.18 (Pelestarian Ketidaksegarisan).** Setiap $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ memetakan tiga titik tak segaris ke tiga titik tak segaris.

**Bukti (RAA).** <span class="sn">(1)</span>&nbsp;Misalkan $p_1, p_2, p_3$ tak segaris, dan andaikan $\phi(p_1), \phi(p_2), \phi(p_3) \in H_{p,q}$ dengan $p \neq q$.
<span class="sn">(2)</span>&nbsp;Menurut Definisi 4.13, $d(p, \phi p_i) = d(q, \phi p_i)$ untuk $i = 1, 2, 3$.
<span class="sn">(3)</span>&nbsp;Karena $\phi^{-1}$ isometri, $d(\phi^{-1}p, p_i) = d(\phi^{-1}q, p_i)$.
<span class="sn">(4)</span>&nbsp;Karena $\phi^{-1}p \neq \phi^{-1}q$, ketiga titik $p_i$ terletak pada $H_{\phi^{-1}p, \phi^{-1}q}$, yakni segaris: kontradiksi. <span class="qed">∎</span>

</div>

<div v-click class="thm-box">

**Teorema 4.19 (Tiga Titik untuk $\mathbb{H}^2$).** Jika $\phi, \psi \in \operatorname{Iso}(\mathbb{H}^2)$ berimpit pada tiga titik tak segaris $p_1, p_2, p_3$, maka $\phi = \psi$.

**Bukti (RAA).** <span class="sn">(1)</span>&nbsp;Menurut Lemma 4.18, $\phi(p_1), \phi(p_2), \phi(p_3)$ tak segaris.
<span class="sn">(2)</span>&nbsp;Andaikan $\phi(p) \neq \psi(p)$ untuk suatu $p$, dan misalkan $H = H_{\phi(p), \psi(p)}$ (Definisi 4.13).
<span class="sn">(3)</span>&nbsp;Karena $\phi, \psi$ isometri dan $\phi(p_i) = \psi(p_i)$, berlaku $d(\phi p, \phi p_i) = d(p, p_i) = d(\psi p, \psi p_i) = d(\psi p, \phi p_i)$ untuk $i = 1, 2, 3$.
<span class="sn">(4)</span>&nbsp;Jadi $\phi(p_1), \phi(p_2), \phi(p_3) \in H$ segaris, bertentangan dengan (1).
<span class="sn">(5)</span>&nbsp;Maka $\phi = \psi$. <span class="qed">∎</span>

</div>

---

# Diskusi Sokratik & Latihan Kuliah 9 (Lee Subbab 4.3 Bagian 1)

<div class="socratic-box">

<span class="socratic-title">Diskusi Sokratik:</span> Di geometri Euklides dan bola, jelas bahwa pencerminan terhadap pembagi tegak lurus $p_1p_2$ memetakan $p_1$ ke $p_2$. Mengapa di $\mathbb{H}^2$ bukti Lemma 4.17 membutuhkan normalisasi ke sumbu-$y$ via Lemma 4.8, dan bagaimana $\phi(\Gamma) = \text{sumbu-}y$ mengunci argumennya?

</div>

<div v-click class="latihan-box">

- **Latihan 4.5 (Titik Tetap pada Garis Hiperbolik — Lee):** Jika $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ memfiksasi dua titik berbeda $p, q$, buktikan bahwa **setiap titik** pada garis hiperbolik melalui $p$ dan $q$ juga titik tetap $\phi$.
- **Latihan 4.6 (Rumus Konjugasi — Lee):** Untuk $\phi, \psi \in \operatorname{Iso}(\mathbb{H}^2)$ definisikan ${}^{\phi}\psi = \phi \circ \psi \circ \phi^{-1}$.
  (a) Untuk inversi $I_H, I_M$ pada garis hiperbolik, buktikan ${}^{I_M}I_H = I_{H'}$ dengan $H' = I_M(H)$ *(gunakan Lemma 3.15)*.
  (b) Untuk **sebarang** $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ dan garis hiperbolik $H$: $\;{}^{\phi}I_H = \phi \circ I_H \circ \phi^{-1} = I_{\phi(H)}$.

</div>

---

# Kuliah 10: Teorema 4.20 — Kasus 1 & Kasus 2 (Langkah 12a)

<div class="thm-box">

**Teorema 4.20 (Tiga Inversi untuk Bidang Hiperbolik — Lee).** **Hipotesis $H$:** $\phi \in \operatorname{Iso}(\mathbb{H}^2)$. **Kesimpulan $C$:** $\phi$ adalah komposisi **paling banyak tiga inversi** pada garis hiperbolik.

</div>

<div v-click class="proof-box">

**Bukti.** <span class="sn">(1)</span>&nbsp;Pilih tiga titik tak segaris $p_1, p_2, p_3$, misalnya $(0,1), (0,2), (1,1)$: menurut Teorema 4.16, satu-satunya garis hiperbolik yang memuat $(0,1)$ dan $(0,2)$ adalah sumbu-$y$, yang tidak memuat $(1,1)$.
<span class="sn">(2)</span>&nbsp;Bagi kasus menurut banyaknya $p_i$ dengan $\phi(p_i) = p_i$; bila perlu, tukar indeksnya.

**Kasus 1 (ketiganya tetap).** <span class="sn">(3)</span>&nbsp;Isometri $\phi$ berimpit dengan $\mathrm{id}$ pada tiga titik tak segaris, sehingga $\phi = \mathrm{id}$ menurut Teorema 4.19 (**0 inversi**).

**Kasus 2 ($\phi(p_1) = p_1$, $\phi(p_2) = p_2$, $\phi(p_3) \neq p_3$).** <span class="sn">(4)</span>&nbsp;Misalkan $H = H_{p_3, \phi(p_3)}$; menurut Teorema 4.16 dan 4.4, $I_H \in \operatorname{Iso}(\mathbb{H}^2)$.
<span class="sn">(5)</span>&nbsp;Untuk $i = 1, 2$ berlaku $d(p_3, p_i) = d(\phi p_3, \phi p_i) = d(\phi p_3, p_i)$, jadi $p_1, p_2 \in H$ menurut Definisi 4.13.
<span class="sn">(6)</span>&nbsp;Karena $\operatorname{Fix}(I_H) = H$, dari (5) isometri $\psi = I_H \circ \phi$ menetapkan $p_1$ dan $p_2$.
<span class="sn">(7)</span>&nbsp;Menurut Lemma 4.17, $\psi(p_3) = I_H(\phi(p_3)) = p_3$.
<span class="sn">(8)</span>&nbsp;Jadi $\psi = \mathrm{id}$ menurut Teorema 4.19, dan karena $I_H$ involusi, $\phi = I_H^{-1} = I_H$ (**1 inversi**).

</div>

---

# Teorema 4.20: Kasus 3 & Kasus 4 (Langkah 12b)

<div class="grid grid-cols-12 gap-4 items-start">

<div class="col-span-6">

<div class="proof-box">

**Kasus 3 ($\phi(p_1) = p_1$ saja).** <span class="sn">(9)</span>&nbsp;Misalkan $M = H_{p_2, \phi(p_2)}$.
<span class="sn">(10)</span>&nbsp;Karena $d(p_2, p_1) = d(\phi p_2, \phi p_1) = d(\phi p_2, p_1)$, berlaku $p_1 \in M$ menurut Definisi 4.13.
<span class="sn">(11)</span>&nbsp;Isometri $\phi' = I_M \circ \phi$ menetapkan $p_1$ karena $p_1 \in M$, dan menetapkan $p_2$ menurut Lemma 4.17.
<span class="sn">(12)</span>&nbsp;Menurut Kasus 1 atau 2, $\phi' = \mathrm{id}$ atau $\phi' = I_H$ untuk suatu garis hiperbolik $H$, jadi $\phi = I_M$ atau $\phi = I_M \circ I_H$ (**paling banyak 2**).

**Kasus 4 (tak ada $p_i$ yang tetap).** <span class="sn">(13)</span>&nbsp;Misalkan $N = H_{p_1, \phi(p_1)}$; menurut Lemma 4.17, $\phi'' = I_N \circ \phi$ menetapkan $p_1$.
<span class="sn">(14)</span>&nbsp;Menurut Kasus 1–3, $\phi''$ adalah komposisi paling banyak dua inversi.
<span class="sn">(15)</span>&nbsp;Jadi $\phi = I_N \circ \phi''$ adalah $I_N$, $I_N \circ I_H$, $I_N \circ I_M$, atau $I_N \circ I_M \circ I_H$ (**paling banyak 3**). <span class="qed">∎</span>

</div>

</div>

<div class="col-span-6">

<JxgThreeInversions height="225px" />

</div>

</div>

---

# Akibat 4.21: Konformalitas & Orientasi

<div class="thm-box">

**Akibat 4.21 (Setiap Isometri Hiperbolik Mengawetkan Sudut — Lee).** Setiap $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ mengawetkan sudut antara kurva mulus di $\mathbb{H}^2$.

**Bukti.** <span class="sn">(1)</span>&nbsp;Menurut Teorema 4.20, $\phi$ adalah komposisi paling banyak tiga inversi pada garis hiperbolik.
<span class="sn">(2)</span>&nbsp;Setiap inversi $I_C$ mengawetkan sudut menurut Akibat 3.12(b), yang bersandar pada Teorema 3.5 (dikutip).
<span class="sn">(3)</span>&nbsp;Komposisi peta pengawet sudut mengawetkan sudut, jadi $\phi$ mengawetkan sudut. <span class="qed">∎</span>

</div>

<div v-click class="def-box">

**Dikotomi Orientasi pada $\operatorname{Iso}(\mathbb{H}^2)$:**

- $\operatorname{Iso}^+(\mathbb{H}^2)$: komposisi **genap** (0 atau 2) inversi, **mengawetkan orientasi**.
- $\operatorname{Iso}^-(\mathbb{H}^2)$: komposisi **ganjil** (1 atau 3) inversi, **membalik orientasi**.

</div>

<div v-click class="proof-box">

**Rumus Konjugasi $\phi \circ I_H \circ \phi^{-1} = I_{\phi(H)}$ (Latihan 4.6b).** <span class="sn">(1)</span>&nbsp;Misalkan $H = H_{p_1,p_2}$; karena $\phi$ isometri, $\phi(H) = H_{\phi p_1, \phi p_2}$.
<span class="sn">(2)</span>&nbsp;Isometri $\psi = \phi \circ I_H \circ \phi^{-1}$ menetapkan setiap titik $\phi(H)$, karena $I_H$ menetapkan setiap titik $H$.
<span class="sn">(3)</span>&nbsp;Menurut Lemma 4.17, $\psi(\phi p_1) = \phi(I_H(p_1)) = \phi p_2 \neq \phi p_1$.
<span class="sn">(4)</span>&nbsp;Dua titik berbeda pada $\phi(H)$ bersama $\phi p_1 \notin \phi(H)$ tak segaris, karena hanya satu garis hiperbolik melalui kedua titik itu.
<span class="sn">(5)</span>&nbsp;Jadi Kasus 2 Teorema 4.20 memberikan $\psi = I_{H_{\phi p_1, \phi p_2}} = I_{\phi(H)}$. <span class="qed">∎</span>

</div>

---

# Dekomposisi Translasi & Dilatasi menjadi Dua Inversi (Latihan 4.7)

<div class="proof-box">

**Translasi horizontal.** <span class="sn">(1)</span>&nbsp;Untuk $t_{(a,0)}(x, y) = (x + a, y)$, ambil garis $L_1: x = 0$ dan $L_2: x = a/2$.
<span class="sn">(2)</span>&nbsp;Maka untuk setiap $(x, y) \in \mathbb{H}^2$ berlaku

$$(\bar r_{L_2} \circ \bar r_{L_1})(x, y) = \bar r_{L_2}(-x, y) = (x + a, y) = t_{(a,0)}(x, y).$$

<span class="sn">(3)</span>&nbsp;Jadi $t_{(a,0)} = \bar r_{L_2} \circ \bar r_{L_1}$.

**Dilatasi.** <span class="sn">(4)</span>&nbsp;Untuk $d_r(p) = rp$ dengan $r > 0$, ambil lingkaran $C_1 = C_{0,1}$ dan $C_2 = C_{0,\sqrt r}$.
<span class="sn">(5)</span>&nbsp;Maka untuk setiap $p \in \mathbb{H}^2$ berlaku

$$(I_{C_2} \circ I_{C_1})(p) = I_{C_2}\!\left(\frac{p}{|p|^2}\right) = \frac{(\sqrt r)^2}{\left|p/|p|^2\right|^2}\,\frac{p}{|p|^2} = r|p|^2\,\frac{p}{|p|^2} = rp = d_r(p).$$

<span class="sn">(6)</span>&nbsp;Jadi $d_r = I_{C_2} \circ I_{C_1}$.

</div>

<div v-click class="socratic-box">

<span class="socratic-title">Eksperimen:</span> pada gambar Teorema 4.20 pilih **translasi $t_{(1,0)}$**: algoritma Lee memakai tepat **2 inversi** (orientasi terawetkan). **Refleksi** memberi 1 inversi, **$\phi = \mathrm{id}$** memberi 0, dan isometri **umum** pembalik orientasi memberi 3.

</div>

---

# Sintesis Puncak: Rantai Deduktif 12 Langkah Menuju Teorema 4.20

<div class="ma-table text-[0.72rem]">

| No | Teorema / Lemma (Lee) | Peran dalam Rantai Bukti Teorema 4.20 |
| :-: | --- | --- |
| 1 | **Akibat 3.12** (3.2) | $I_C$ involutif, memfiksasi $C$, mengawetkan circline & sudut. |
| 2 | **Contoh 4.1–4.3 & Prop. 4.3** | $t_{(a,0)}, \bar r_L, d_r$ dan $I(x,y) = (x,y)/(x^2+y^2)$ mengawetkan $l_{\mathbb{H}^2}$. |
| 3 | **Teorema 4.4** (4.1) | Via $I_{C_{(a,0),r}} = t_{(a,0)} \circ d_r \circ I \circ d_{1/r} \circ t_{(-a,0)}$, setiap inversi ortogonal $I_C \in \operatorname{Iso}(\mathbb{H}^2)$. |
| 4 | **Proposisi 4.6** (4.2) | Segmen vertikal adalah lintasan terpendek tunggal, $l_{\mathbb{H}^2} = \lvert\ln(b/a)\rvert$. |
| 5 | **Lemma 4.8** | Circline ortogonal $\Gamma$ dipetakan ke sumbu-$y$ oleh $\phi = t \circ I_{C_{q,1}}$. |
| 6 | **Teorema 4.9 & Akibat 4.11** | Lintasan terpendek tunggal; metrik $d_{\mathbb{H}^2}$ & ketaksamaan segitiga ketat. |
| 7 | **Proposisi 4.14** | Untuk $(-a,b), (a,b)$: $H_{p_1,p_2}$ = sumbu-$y$ (RAA & Akibat 4.11). |
| 8 | **Lemma 4.15** | Sebarang $p_1 \neq p_2$ dipetakan ke $(a,b), (-a,b)$ (IVT). |
| 9 | **Teorema 4.16** | $H_{p_1,p_2} = \phi^{-1}(\text{sumbu-}y)$ garis vertikal/lingkaran ortogonal, jadi $I_{H_{p_1,p_2}} \in \operatorname{Iso}(\mathbb{H}^2)$. |
| 10 | **Lemma 4.17** | $I_{H_{p_1,p_2}}(p_1) = p_2$. |
| 11 | **Lemma 4.18 & Teorema 4.19** | Isometri mengawetkan ketidaksegarisan; berimpit di 3 titik tak segaris berarti sama. |
| 12 | **Teorema 4.20** | Reduksi 4 kasus: setiap $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ komposisi $\le 3$ inversi. |

</div>

---

# Diskusi Sokratik & Latihan Kuliah 10 (Lee Subbab 4.3 Bagian 2)

<div class="socratic-box">

<span class="socratic-title">Diskusi Sokratik:</span> Telusuri Kasus 1–4 Teorema 4.20: di baris mana tepatnya Teorema 4.4, Teorema 4.16, Lemma 4.17, dan Teorema 4.19 dipanggil pada tiap kasus? Mengapa Kasus 4 dijamin berhenti dalam paling banyak **tiga** inversi?

</div>

<div v-click class="latihan-box">

- **Latihan 4.7 (Lee):** Buktikan secara aljabar bahwa setiap $t_{(a,0)}$ dan setiap $d_r$ ($r > 0$) adalah komposisi tepat dua inversi pada garis hiperbolik.
- **Latihan 4.8 (Ultraparalel & Dilatasi — Lee):** Garis hiperbolik $L, M$ **ultraparalel** jika ada garis ketiga yang tegak lurus keduanya. Untuk $\phi = I_M \circ I_L$, buktikan ada $\psi \in \operatorname{Iso}(\mathbb{H}^2)$ dengan $\psi \circ \phi \circ \psi^{-1} = d_r$ untuk suatu $r > 0$. *(Petunjuk: petakan garis tegak lurus persekutuan ke sumbu-$y$ via Lemma 4.8.)*
- **Latihan 4.9 (Batas Ideal $\mathbb{R}_\infty$ & Möbius — Lee):** (1) Jika $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ memfiksasi titik batas $(1,0), (0,0), \infty$, buktikan $\phi = \mathrm{id}$. (2) Untuk setiap $f(x) = \frac{ax + b}{cx + d}$ pada $\mathbb{R}_\infty$, tunjukkan ada isometri tunggal $\phi \in \operatorname{Iso}(\mathbb{H}^2)$ yang menginduksi $f$ pada sumbu-$x$.

</div>
