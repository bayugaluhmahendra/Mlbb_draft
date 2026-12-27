"use client"
import Image from "next/image";
import style from "@/styles/AboutPage.module.css";

export default function AboutPage() {
    return (
        <main className={style.about}>
            {/* === PAGE TITLE === */}
            <h1>MLBB Draft Assistant</h1>

            {/* === SECTION: INTRODUCTION === */}
            <section className={style.aboutSection}>
                <h2>Apa itu MLBB Draft Assistant?</h2>
                <p>
                    <strong>MLBB Draft Assistant</strong> membantu pemain Mobile Legends mengambil keputusan draft lebih cerdas dengan menganalisis hubungan antar hero: siapa yang di-counter, siapa yang meng-counter, dan siapa yang cocok satu tim.
                    <br /><br />
                </p>
                <p>
                    Alat ini menilai kecocokan hero dalam draft kamu memakai sistem skor berdasarkan empat jenis hubungan:
                </p>
                <br />
                <ul>
                    <li>
                        <strong className={style.blueAcccent}>Counter</strong> — hero yang unggul <em>melawan</em> hero lain. <strong className={style.blueAcccent}>+1</strong> poin.
                    </li>
                    <li>
                        <strong className={style.blueAcccent}>Di-counter</strong> — hero yang lemah <em>melawan</em> hero lain. <strong className={style.blueAcccent}>−1</strong> poin.
                    </li>
                    <li>
                        <strong className={style.blueAcccent}>Sinergi</strong> — hero yang cocok <em>bersama</em> hero lain. <strong className={style.blueAcccent}>+0,1</strong> poin.
                    </li>
                    <li>
                        <strong className={style.blueAcccent}>Anti-sinergi</strong> — hero yang kurang cocok <em>bersama</em> hero lain. <strong className={style.blueAcccent}>−0,1</strong> poin.
                    </li>
                </ul>
            </section>

            {/* === SECTION: DATA SOURCE + DISCLAIMER === */}
            <section className={style.aboutSection}>
                <h2>Sumber Data dan Catatan</h2>
                <p>
                    Data hero dan matchup diambil dari konten publik di
                    <strong> situs resmi Mobile Legends:
                        <a href="https://www.mobilelegends.com/" className={style.blueAcccent}> https://www.mobilelegends.com/</a>
                    </strong>.
                </p>

                {/* Reference image from official MLBB site */}
                <div className={style.imageWrapper}>
                    <Image
                        src="/images/counterRelationshipImg.png"
                        alt="Counter relationship chart — from the official MLBB website"
                        width={500}
                        height={280}
                        className={style.aboutImage}
                    />
                </div>

                <p>
                    Hubungan antar hero hanya memuat 5–10 interaksi teratas yang ditampilkan untuk tiap hero.
                </p>
                <p>
                    Jadi hasilnya <strong>tidak lengkap</strong>. Pakai saran ini sebagai <em>panduan</em>, bukan patokan mutlak.
                </p>
                <p className={style.dataNote}>
                    <strong>Data hubungan hero:</strong> <span>November 2025. Sora, Marcel, Hirara, dan Dori sudah ada di daftar, tetapi belum punya data counter/sinergi.</span>
                </p>
            </section>

            {/* === SECTION: ABOUT THE DEVELOPER === */}
            <section className={style.aboutSection}>
                <h2>Tentang Pembuat</h2>
                <br />
                <div className={style.devContainer}>
                    {/* Developer bio */}
                    <div className={style.devText}>
                        <p>
                            Halo! Saya <strong>Vincenzo Farro</strong>, developer dan pemain Mobile Legends dari Italia. Proyek ini lahir karena saya ingin unggul saat fase draft. Ke depannya saya ingin menambahkan data win rate, update patch, dan preferensi pemain.
                        </p>
                    </div>

                    {/* Developer image */}
                    <div className={style.devImageWrapper}>
                        <Image
                            src="/images/vincenzoImage.png"
                            alt="Vincenzo Farro - Developer"
                            width={200}
                            height={200}
                            className={style.devImage}
                        />
                    </div>
                </div>
            </section>

            {/* === SECTION: TECHNOLOGIES USED === */}
            <section className={style.aboutSection}>
                <h2>Teknologi yang Dipakai</h2>
                <ul>
                    <li>Next.js 15</li>
                    <li>React</li>
                    <li>Puppeteer (untuk mengambil data)</li>
                    <li>Algoritma JavaScript buatan sendiri</li>
                </ul>
            </section>

            {/* === SECTION: CONTACT LINKS === */}
            <section className={style.aboutSection}>
                <h2>Kontak Pembuat</h2>
                <ul>
                    <li>GitHub : <a href="https://github.com/vin-03" target="_blank" rel="noopener noreferrer" className={style.blueAcccent}>github.com/vin-03</a></li>
                    <li>Ko-fi : <a href="https://ko-fi.com/vincenzofarro" target="_blank" rel="noopener noreferrer" className={style.blueAcccent}>ko-fi.com/vincenzofarro</a></li>
                    <li>LinkedIn : <a href="https://www.linkedin.com/in/vincenzo-farro/" target="_blank" rel="noopener noreferrer" className={style.blueAcccent}>linkedin.com/in/vincenzo-farro</a></li>
                    <li>My WebSite : <a href="https://vincenzofarro.com/" target="_blank" rel="noopener noreferrer" className={style.blueAcccent}>vincenzofarro.com</a></li>
                </ul>
            </section>
        </main>
    );
}
