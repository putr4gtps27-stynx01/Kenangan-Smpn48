import React, { useState } from "react";
import { Link } from "wouter";
import { useGetSchoolInfo, useListGallery, useListEvents, useListStudents, useListTestimonials, useListAnnouncements } from "@workspace/api-client-react";

export default function Home() {
  const { data: schoolInfo } = useGetSchoolInfo();
  const { data: gallery } = useListGallery();
  const { data: events } = useListEvents();
  const { data: students } = useListStudents();
  const { data: testimonials } = useListTestimonials();
  const { data: announcements } = useListAnnouncements();

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans text-foreground">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">48</div>
            <span className="font-bold text-secondary tracking-tight">SMPN 48 Makassar</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#profil" className="text-sm font-medium hover:text-primary transition-colors">Profil</a>
            <a href="#galeri" className="text-sm font-medium hover:text-primary transition-colors">Galeri</a>
            <a href="#acara" className="text-sm font-medium hover:text-primary transition-colors">Acara</a>
            <a href="#siswa" className="text-sm font-medium hover:text-primary transition-colors">Siswa</a>
            <a href="#pesan" className="text-sm font-medium hover:text-primary transition-colors">Pesan & Kesan</a>
          </div>
          <Link href="/admin" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2">
            Tombol Admin
          </Link>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="profil" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/50 -z-10" />
          <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-secondary mb-6">
              {schoolInfo?.name || "SMPN 48 Makassar"}
            </h1>
            <p className="text-xl md:text-2xl text-primary mb-8 font-serif italic">
              {schoolInfo?.tagline || "Angkatan 2025"}
            </p>
            <div className="text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
              {schoolInfo?.description || "Kenangan indah selama bersekolah."}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="galeri" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-secondary mb-12 text-center">Galeri Kenangan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {gallery?.map((item) => (
                <div key={item.id} className="group relative aspect-square overflow-hidden rounded-2xl bg-muted shadow-sm">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-muted">Tidak ada gambar</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                      <h3 className="font-bold text-xl mb-1">{item.title}</h3>
                      {item.subtitle && <p className="text-sm opacity-90">{item.subtitle}</p>}
                    </div>
                  </div>
                </div>
              ))}
              {(!gallery || gallery.length === 0) && (
                <div className="col-span-full text-center text-muted-foreground py-12 bg-muted/20 rounded-2xl border border-dashed">Belum ada foto galeri.</div>
              )}
            </div>
          </div>
        </section>

        {/* Info, Pengumuman & Acara */}
        <section id="acara" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1">
                <h2 className="text-3xl font-bold text-secondary mb-8">Visi & Misi</h2>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                  <h4 className="text-lg font-bold text-primary mb-2">Visi</h4>
                  <p className="text-foreground/80 mb-6">{schoolInfo?.visi}</p>
                  <h4 className="text-lg font-bold text-primary mb-2">Misi</h4>
                  <p className="text-foreground/80">{schoolInfo?.misi}</p>
                </div>
              </div>
              
              <div className="lg:col-span-1">
                <h2 className="text-3xl font-bold text-secondary mb-8">Jadwal Acara</h2>
                <div className="space-y-4">
                  {events?.map(e => (
                    <div key={e.id} className="bg-white p-6 rounded-2xl shadow-sm border border-border flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-lg text-secondary">{e.title}</h3>
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded-md">{e.status}</span>
                      </div>
                      <div className="text-sm font-medium text-muted-foreground">{e.dateStr}</div>
                      {e.location && <div className="text-sm text-foreground/70">Lokasi: {e.location}</div>}
                      {e.description && <p className="text-foreground/80 mt-2 text-sm">{e.description}</p>}
                    </div>
                  ))}
                  {(!events || events.length === 0) && (
                    <p className="text-muted-foreground text-center py-8">Tidak ada acara.</p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-1">
                <h2 className="text-3xl font-bold text-secondary mb-8">Pengumuman</h2>
                <div className="space-y-4">
                  {announcements?.map(a => (
                    <div key={a.id} className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                      <h3 className="font-bold text-lg mb-2 text-secondary">{a.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{new Date(a.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      <p className="text-foreground/80 text-sm leading-relaxed">{a.content}</p>
                    </div>
                  ))}
                  {(!announcements || announcements.length === 0) && (
                    <p className="text-muted-foreground text-center py-8">Tidak ada pengumuman.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Siswa */}
        <section id="siswa" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-secondary mb-12 text-center">Daftar Siswa</h2>
            <div className="flex flex-wrap gap-3 justify-center max-w-5xl mx-auto">
              {students?.map(s => (
                <div key={s.id} className="px-5 py-3 rounded-full border shadow-sm bg-background text-sm font-medium flex items-center gap-3 transition-transform hover:scale-105">
                  <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: s.color || "#f97316" }} />
                  <span className="text-secondary">{s.name}</span>
                  <span className="text-muted-foreground bg-muted px-2 py-0.5 rounded text-xs">{s.className}</span>
                </div>
              ))}
              {(!students || students.length === 0) && (
                <div className="text-center text-muted-foreground py-12 w-full">Belum ada data siswa.</div>
              )}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="pesan" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-secondary mb-12 text-center">Pesan & Kesan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {testimonials?.map(t => (
                <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm border border-border relative">
                  <div className="text-5xl text-primary/20 absolute top-4 right-6 font-serif">"</div>
                  <p className="text-foreground/80 relative z-10 italic mb-6">"{t.message}"</p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                      {t.authorName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-secondary text-sm">{t.authorName}</div>
                      <div className="text-xs text-muted-foreground">{t.className}</div>
                    </div>
                  </div>
                </div>
              ))}
              {(!testimonials || testimonials.length === 0) && (
                <div className="col-span-full text-center text-muted-foreground py-12">Belum ada pesan & kesan.</div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="w-12 h-12 rounded-full bg-primary/20 mx-auto flex items-center justify-center text-primary font-bold mb-6">48</div>
          <h3 className="font-bold text-xl mb-2">SMPN 48 Makassar</h3>
          <p className="opacity-80 max-w-md mx-auto mb-8">Kenangan indah bersama angkatan 2025. Teruslah berkarya dan raih cita-citamu.</p>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60">
            <p>© 2025 SMPN 48 Makassar. All rights reserved.</p>
            <p>Developed by Stynx</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
