"use state"
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <div className="hero">
            <div className="background">
                <Image
                    src="/images/homeimg2.jpg"
                    alt="Background home page image - mlbb art"
                    fill
                    priority
                    className="img"
                />
                <div className="overlay" />
            </div>
            <div className="content">
                <h1>Kuasai Medan Pertempuran</h1>
                <h2>Susun strategi menang dengan alat bantu draft. Analisis komposisi tim, cari counter pick, dan perbesar peluang menang</h2>
                <Link href="/draft" className="cta">Bantu Draft</Link>
            </div>
        </div>
    );
}
