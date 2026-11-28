import { servicesData } from "@/config/services";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { UnifiedCtaBanner } from "@/components/sections/unified-cta-banner";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jasa Pembuatan Website dan Aplikasi",
  description:
    "Jasa pembuatan aplikasi Android & iOS, website enterprise Next.js, dan sistem ERP kustom terpercaya di Indonesia. 100% kepemilikan source code resmi.",
  keywords: [
    "Jasa Pembuatan Aplikasi Mobile",
    "Jasa Pembuatan Aplikasi Android iOS",
    "Jasa Bikin Aplikasi HP",
    "Jasa Pembuatan Website Enterprise",
    "Jasa Buat Web Perusahaan Next.js",
    "Jasa Pembuatan Sistem ERP",
    "Bikin Program Kasir & Stok Gudang",
    "Custom Software Development Indonesia",
    "Fullstack Next.js Development Agency",
    "Flutter React Native Mobile Developers",
    "Cloud DevOps AWS GCP Indonesia",
    "Software House Jakarta Selatan",
    "Software House Tegal",
    "Software House Kota Tegal",
    "Software House Kabupaten Tegal",
    "Jasa Pembuatan Website Tegal Slawi",
    "Jasa Pembuatan Aplikasi Mobile Tegal Brebes",
    "Software House Jawa Tengah",
    "Jasa Pembuatan Software Seluruh Kota Indonesia",
  ],
  alternates: {
    canonical: "/layanan",
  },
  openGraph: {
    title: `Katalog Layanan Rekayasa Perangkat Lunak | ${siteConfig.name}`,
    description:
      "Solusi rekayasa perangkat lunak terintegrasi: Mobile App, Enterprise Web, ERP System, & Cloud Infrastructure.",
    url: `${siteConfig.url}/layanan`,
    siteName: siteConfig.name,
    locale: "id_ID",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Standar Breadcrumb Navigasi Seragam */}
      <Breadcrumbs items={[{ title: "Layanan" }]} />

      <div className="py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal direction="up" delay={0.05} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1482C2] block mb-2">
            KATALOG LAYANAN TEKNOLOGI
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#233876]">
            Solusi Rekayasa Perangkat Lunak Terintegrasi
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Kami mengkombinasikan arsitektur sistem modern dengan metodologi agile untuk membangun solusi digital yang tangguh, aman, dan siap scale-up.
          </p>
        </ScrollReveal>

        {/* Detailed Services List */}
        <div className="space-y-10">
          {servicesData.map((service, index) => {
            return (
              <ScrollReveal
                key={service.id}
                id={service.slug}
                direction="up"
                delay={0.05 + index * 0.05}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-8 md:p-10 shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <span className="text-xs font-bold text-[#1482C2] tracking-widest uppercase">
                      Layanan #{index + 1}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#233876]">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.fullDesc}
                    </p>

                    <div className="pt-2">
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                        Cakupan Fitur & Solusi Kunci:
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.features.map((feature, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-start gap-2 text-xs text-slate-700"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#1482C2] shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-center rounded-xl bg-[#F8FAFC] p-6 sm:p-8 border border-slate-200">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      Teknologi Pendukung
                    </h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded bg-white border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <Link
                        href={service.slug.startsWith("http") || service.slug.includes("#") ? `/layanan/${service.slug}` : `/layanan/${service.slug}`}
                        className="flex-1"
                      >
                        <Button variant="outline" className="w-full gap-2 text-xs font-bold border-slate-300 hover:border-[#1482C2] hover:text-[#1482C2]">
                          <span>Detail Layanan &amp; Harga</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </Link>

                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                          `Halo Tim Bahari Tech Solution, saya ingin konsultasi mengenai layanan ${service.title}. Mohon informasi alur pengerjaan, estimasi biaya, dan jadwal diskusinya. Terima kasih.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button variant="primary" className="w-full gap-2 text-xs font-bold">
                          <span>Konsultasi WhatsApp</span>
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
        {/* Regional Focus Block: Jasa Pembuatan Website & Aplikasi Tegal */}
        <ScrollReveal direction="up" delay={0.05} className="mt-16 rounded-2xl border border-slate-200 bg-linear-to-b from-slate-50 to-white p-8 md:p-12 shadow-xs">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1482C2] block mb-2">
              LAYANAN LOKAL &amp; KONSULTASI TATAP MUKA
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#233876] tracking-tight">
              Jasa Pembuatan Website, Aplikasi Mobile &amp; Sistem ERP di Tegal
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Sebagai software house resmi yang berpusat di Kabupaten Tegal, kami siap mendampingi perusahaan, instansi, dan pelaku usaha di Kota Tegal, Slawi, Brebes, Pemalang, Pekalongan, dan sekitarnya. Dapatkan layanan konsultasi langsung tatap muka di kantor operasional kami di Kramat atau via daring.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-[#233876] mb-1.5">
                Jasa Pembuatan Website Tegal
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Website profil perusahaan modern, portal e-commerce toko online, dan landing page berkecepatan tinggi dengan Next.js yang ramah SEO Google.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-[#233876] mb-1.5">
                Aplikasi Mobile Android &amp; iOS
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Pembuatan aplikasi smartphone kustom untuk operasional kurir, kasir lapangan, absensi karyawan, hingga aplikasi pemesanan pelanggan.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-[#233876] mb-1.5">
                Sistem ERP &amp; Program Kasir Gudang
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Digitalisasi pencatatan stok multi-cabang, laporan keuangan otomatis, dan sistem operasional bisnis terpadu tanpa biaya langganan bulanan.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-600 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
              <span>Kantor Operasional: Jl. Tj. 1, Kepel, Tanjungharja, Kec. Kramat, Kabupaten Tegal</span>
            </div>
            <Link href="/bantuan#konsultasi">
              <Button variant="primary" className="gap-2 shrink-0">
                <span>Jadwalkan Konsultasi di Tegal</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {/* CTA Section Terpadu */}
      <UnifiedCtaBanner
        eyebrow="KONSULTASI LAYANAN TEKNOLOGI"
        title="Punya Kebutuhan Solusi Digital Spesifik untuk Bisnis Anda?"
        description="Konsultasikan kebutuhan pembuatan website modern, aplikasi mobile Android & iOS, sistem enterprise ERP, atau arsitektur cloud server bersama software engineer kami. Kami siap menyusun arsitektur sistem dan estimasi RAB transparan."
        whatsappMessage="Halo Tim Engineer Bahari Tech Solution, saya ingin konsultasi mengenai kebutuhan layanan teknologi untuk bisnis kami."
        consultationLink="/kontak"
        consultationButtonText="Ajukan Konsultasi & RAB"
        whatsappButtonText="Chat Tim Engineer"
      />
    </div>
  </div>
  );
}
