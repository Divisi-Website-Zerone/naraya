import type { Metadata } from "next";
import Link from "next/link";
import PillLink from "@/components/PillLink";
import Stats from "@/components/Stats";
import FaqAccordion from "@/components/FaqAccordion";
import { TestimonialCard, TestimonialSide } from "@/components/Testimonial";

export const metadata: Metadata = {
  title: "Naraya School — Belajar untuk Mengenal Diri, Berani Mewujudkan Ide",
  description:
    "Di Naraya School, anak bukan hanya belajar mengejar nilai. Sejak 2008, kami mendampingi setiap siswa mengenal dirinya, bekerja sama, dan berani mewujudkan idenya.",
};

const VALUES = [
  {
    icon: (
      <img
        src="/assets/icon-value-target.svg"
        alt=""
        className="h-[22px] w-[22px]"
      />
    ),
    title: "Fokus pada Siswa",
    text: "Setiap anak berbeda. Karena itu, belajar di Naraya dimulai dari mengenal setiap siswa, bukan dari menyamakan mereka.",
    tone: "bg-white",
    muted: "text-muted",
  },
  {
    icon: (
      <img
        src="/assets/icon-value-users.svg"
        alt=""
        className="h-[22px] w-[22px]"
      />
    ),
    title: "Komunitas Hangat",
    text: "Sekolah adalah rumah kedua. Anak belajar paling baik ketika ia merasa aman, dikenal, dan didukung oleh guru, teman, dan keluarga.",
    tone: "bg-white",
    muted: "text-muted",
  },
  {
    icon: (
      <img
        src="/assets/icon-value-globe.svg"
        alt=""
        className="h-[22px] w-[22px]"
      />
    ),
    title: "Belajar Kontekstual",
    text: "Belajar menjadi bermakna ketika terhubung dengan kehidupan nyata. Anak tidak hanya menghafal, tetapi memahami, mencoba, dan menerapkan.",
    tone: "bg-white",
    muted: "text-muted",
  },
  {
    icon: (
      <img
        src="/assets/icon-value-award.svg"
        alt=""
        className="h-[22px] w-[22px]"
      />
    ),
    title: "Karakter Unggul",
    text: "Nilai penting, karakter lebih penting. Kami mendampingi anak tumbuh jujur, bertanggung jawab, dan berani, dalam belajar dan dalam bekerja sama.",
    tone: "bg-white",
    muted: "text-muted",
  },
];

const PROGRAMS = [
  {
    image: "/images/program-sains.jpg",
    alt: "Sains dan Inovasi",
    title: "Sains & Inovasi",
    text: "Bertanya, mencoba, dan menemukan. Anak belajar berpikir seperti ilmuwan: penasaran, teliti, dan berani menguji idenya.",
  },
  {
    image: "/images/program-digital.jpg",
    alt: "Digital dan Teknologi",
    title: "Digital & Teknologi",
    text: "Belajar memahami dan menggunakan teknologi dengan bijak, untuk berkarya, bukan sekadar mengikuti.",
  },
  {
    image: "/images/kampus.jpg",
    alt: "Kepemimpinan",
    title: "Kepemimpinan",
    text: "Belajar memimpin dimulai dari memimpin diri sendiri: bertanggung jawab, mendengarkan, dan berani mengambil langkah.",
  },
  {
    image: "/images/program-seni.jpg",
    alt: "Seni dan Kreativitas",
    title: "Seni & Kreativitas",
    text: "Ruang untuk berekspresi dan berimajinasi. Ide yang baik lahir dari keberanian mencoba hal baru.",
  },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-svh overflow-hidden">
        <img
          src="/images/hero-bg.png"
          alt="Kampus Naraya School"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0"></div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/30 via-black/10 to-transparent"></div>

        <div className="hero-inner relative mx-auto flex min-h-svh max-w-[1448px] items-end px-5 pb-16 pt-32 sm:pb-20 sm:pt-40 lg:px-9 lg:pb-20 lg:pt-44">
          <div className="grid w-full gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:gap-16">
            <div className="max-w-[760px]">
              <h1 className="home-hero-title font-extrabold tracking-[-0.05em] text-white">
                Tumbuh Berani.
                <br />
                Belajar
                <br />
                <span className="text-lime">Bermakna.</span>
              </h1>
            </div>
            <div className="lg:justify-self-end lg:max-w-[480px]">
              <p className="hero-description max-w-[576px] text-white/85 lg:text-right">
                Setiap anak punya potensi yang berbeda. Di Naraya, kami
                menghadirkan ruang belajar yang aman, aktif, dan relevan untuk
                membantu mereka bertumbuh.
              </p>
              <div className="hero-ctas mt-7 flex flex-row flex-wrap items-center gap-3 lg:justify-end">
                <PillLink href="/#tentang" variant="white">
                  Jelajahi Sekolah
                </PillLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TENTANG ============ */}
      <section
        id="tentang"
        className="mx-auto max-w-[1448px] px-5 py-20 lg:px-9 lg:py-28"
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="about-left">
            <h2 className="max-w-[576px] text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
              Sekolah yang Mengenal
              <br />
              Setiap Anak.
            </h2>
            {/* Statistik — langsung di bawah judul */}
            <Stats
              items={[
                { value: "18+", label: "Tahun pengalaman" },
                { value: "32+", label: "Prestasi nasional" },
                { value: "98%", label: "Lulusan diterima" },
              ]}
            />
          </div>
          <div>
            <p className="p1 max-w-[576px] text-muted2">
              Sejak 2008, selama 18+ tahun, kami percaya belajar yang baik
              dimulai dari mengenal setiap siswa: siapa dirinya, apa yang
              membuatnya penasaran, dan ke mana ia ingin melangkah. Di sini,
              belajar tidak berhenti di ruang kelas. Anak belajar dari
              pengalaman nyata, kerja sama, dan keberanian mencoba, lalu mencoba
              lagi. Itulah komunitas hangat yang kami jaga: tempat anak tumbuh
              percaya diri, berkarakter, dan siap ke jenjang berikutnya.
              Buktinya: 32+ prestasi nasional, dan 98% lulusan diterima.
            </p>
            <PillLink href="/tentang/profil-sekolah" size="sm" className="mt-6">
              Kenali Naraya Lebih Dekat
            </PillLink>
          </div>
        </div>

        {/* Empat nilai */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <article key={v.title} className={`mt-4 rounded-[20px] ${v.tone} p-6`}>
              {v.icon}
              <h3 className="mt-5 text-base font-bold">{v.title}</h3>
              <p className={`p2 mt-2 ${v.muted}`}>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ PROGRAM UNGGULAN ============ */}
      <section
        id="program"
        className="mx-auto max-w-[1448px] px-5 pb-20 lg:px-9"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[384px]">
            <p className="p1 text-muted2">
              Empat program unggulan kami mendampingi anak bertanya, berkarya,
              memimpin, dan berekspresi, dengan satu tujuan: anak yang percaya
              diri dan berkarakter.
            </p>
            
          </div>
          <h2 className="max-w-[576px] text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-right">
            Program Unggulan Naraya School 
          </h2>
        </div>

        <div className="mt-12 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((p) => (
            <article
              key={p.title}
              tabIndex={0}
              className="group relative h-[400px] overflow-hidden rounded-[24px] border border-white/20 shadow-lg transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-inset"
            >
              <img
                src={p.image}
                alt={p.alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-black/90 via-black/55 to-transparent opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"></div>
              <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                <h3 className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] text-lg font-bold text-white">
                  {p.title}
                </h3>
                <p className="p2 mt-1 max-h-0 translate-y-2 overflow-hidden text-white/85 opacity-0 transition-all duration-300 group-hover:max-h-48 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:max-h-48 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {p.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============ CAMPUS TOUR ============ */}
      <section
        id="fasilitas"
        className="mx-auto max-w-[1448px] px-5 pb-20 lg:px-9"
      >
        <div className="relative h-[540px] overflow-hidden rounded-[28px]">
          <img
            src="/images/program-seni.jpg"
            alt="Ruang belajar Naraya School"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="tour-overlay absolute inset-0"></div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-7 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-12">
            <div className="max-w-[640px]">
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
                Lihat Naraya dari Dekat,
                <br />
                dalam 01:42 Menit
              </h2>
              <p className="p2 mt-4 max-w-[448px] text-white/80">
                Penasaran seperti apa hari-hari di Naraya School? Tonton video
                tur kampus kami dan rasakan suasana belajarnya, sebelum Anda
                datang langsung.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-bold text-ink"
              >
                Tonton Video Tur Kampus
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-panel">
                  <img src="/assets/icon-play.svg" alt="" className="h-3 w-3" />
                </span>
              </a>
              <span className="rounded-full bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                01:42
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONI ============ */}
      <section
        id="testimoni"
        className="mx-auto max-w-[1448px] px-5 pb-20 lg:px-9"
      >
        <div className="testi-head">
          <div className="max-w-[640px]">
            <span className="inline-block rounded-full bg-lime px-4 py-1.5 text-xs font-bold text-ink">
              Testimoni
            </span>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
              Kata Mereka yang Pernah
              <br />
              Belajar di Sini
            </h2>
          </div>
          <p className="p1 max-w-[430px] text-muted2">
            Satu cerita dari alumni kami: tentang belajar mengenal diri, bekerja
            sama, dan berani mewujudkan ide selama belajar di Naraya.
          </p>
        </div>

        <div className="testi-layout mt-12">
          <TestimonialCard
            cta={{ href: "/#faq", label: "Jadwalkan Kunjungan" }}
          />
          <TestimonialSide />
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="mx-auto max-w-[1448px] px-5 pb-20 lg:px-9">
        <div className="grid gap-10 lg:grid-cols-[512px_1fr] lg:gap-16">
          <div>
            <h2 className="max-w-[366px] text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="p1 mt-5 max-w-[384px] text-muted2">
              Jawaban singkat seputar pendaftaran 2026/2027, Open House 2026,
              dan tur kampus.
            </p>
            <p className="p2 mt-4 max-w-[384px] text-muted2">
              Tidak menemukan jawaban? Hubungi tim penerimaan kami, kami siap
              membantu.
            </p>
            <PillLink href="/#faq" size="sm" className="mt-6">
              Hubungi Admisi
            </PillLink>
          </div>

          <FaqAccordion
            items={[
              {
                q: "Kapan pendaftaran siswa baru dibuka?",
                a: "Pendaftaran 2026/2027 sudah dibuka. Hubungi tim penerimaan untuk langkah berikutnya, atau datang ke Open House 2026.",
              },
              {
                q: "Apakah tersedia program beasiswa?",
                a: "Hubungi tim penerimaan untuk info beasiswa terbaru.",
              },
              {
                q: "Bagaimana metode pembelajarannya?",
                a: "Belajar terhubung dengan kehidupan nyata: anak memahami, mencoba, dan menerapkan, didampingi sesuai potensinya.",
              },
              {
                q: "Apa saja fasilitas yang tersedia?",
                a: (
                  <>
                    Ruang kelas, perpustakaan, area sains, ruang digital, studio
                    seni, dan area olahraga &amp; outdoor. Lihat semuanya di
                    halaman{" "}
                    <Link
                      href="/fasilitas"
                      style={{ fontWeight: 700, textDecoration: "underline" }}
                    >
                      Fasilitas
                    </Link>
                    , tonton video tur kampus (01:42), atau datang langsung di
                    Open House 2026.
                  </>
                ),
              },
              {
                q: "Apakah tersedia layanan antar-jemput?",
                a: "Hubungi tim penerimaan untuk info antar-jemput terbaru.",
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}
