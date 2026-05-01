import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { MapPin, Calendar, Clock, BookOpen, Heart, Users, Quote, ChevronDown, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  useGetSchoolInfo,
  useListGallery,
  useListEvents,
  useListStudents,
  useListTestimonials,
  useListAnnouncements
} from "@workspace/api-client-react";

// Fallback Assets
import heroBgFallback from "../assets/hero-bg.png";
import gallery1Fallback from "../assets/gallery-1.png";
import gallery2Fallback from "../assets/gallery-2.png";
import gallery3Fallback from "../assets/gallery-3.png";

// Helper for smooth scrolling
const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

// Components
const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // API Data
  const { data: schoolInfo } = useGetSchoolInfo();
  const { data: gallery = [] } = useListGallery();
  const { data: events = [] } = useListEvents();
  const { data: students = [] } = useListStudents();
  const { data: testimonials = [] } = useListTestimonials();
  const { data: announcements = [] } = useListAnnouncements();

  const heroImage = schoolInfo?.heroImageUrl || heroBgFallback;
  
  // Define fallback texts in case API fails or returns empty fields
  const schoolName = schoolInfo?.name || "SMPN 48 Makassar";
  const tagline = schoolInfo?.tagline || "Sampai Jumpa, Kisah Indah.";
  const description = schoolInfo?.description || "Tiga tahun tawa, tangis, dan cerita di lorong-lorong SMPN 48 Makassar. Sebuah perpisahan untuk awal yang baru. Kenangan ini akan selalu abadi.";
  const visi = schoolInfo?.visi || "Terwujudnya peserta didik yang cerdas, terampil, beriman, dan bertaqwa, serta berwawasan lingkungan dan budaya lokal.";
  const misi = schoolInfo?.misi || "Meningkatkan kualitas pembelajaran yang aktif, inovatif, kreatif, efektif, dan menyenangkan. Menumbuhkembangkan semangat keunggulan secara intensif kepada seluruh warga sekolah.";
  const address = schoolInfo?.address || "Makassar, Sulawesi Selatan, Indonesia";

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background overflow-x-hidden selection:bg-primary selection:text-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/90 backdrop-blur-md shadow-sm border-b border-border/50 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="text-xl md:text-2xl font-bold font-serif tracking-tight flex items-center gap-2 group">
            <span className="bg-primary text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm shadow-sm group-hover:scale-105 transition-transform">48</span>
            <span className={isScrolled ? "text-foreground" : "text-white drop-shadow-md"}>Makassar</span>
          </Link>
          
          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden md:flex items-center gap-6">
              <a href="#profil" onClick={(e) => scrollToSection(e, "profil")} className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? "text-foreground/80" : "text-white/90 drop-shadow-sm hover:text-white"}`}>Profil</a>
              <a href="#kenangan" onClick={(e) => scrollToSection(e, "kenangan")} className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? "text-foreground/80" : "text-white/90 drop-shadow-sm hover:text-white"}`}>Kenangan</a>
              <a href="#jadwal" onClick={(e) => scrollToSection(e, "jadwal")} className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? "text-foreground/80" : "text-white/90 drop-shadow-sm hover:text-white"}`}>Jadwal</a>
              <a href="#pesan" onClick={(e) => scrollToSection(e, "pesan")} className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? "text-foreground/80" : "text-white/90 drop-shadow-sm hover:text-white"}`}>Pesan</a>
              {announcements.length > 0 && (
                <a href="#pengumuman" onClick={(e) => scrollToSection(e, "pengumuman")} className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? "text-foreground/80" : "text-white/90 drop-shadow-sm hover:text-white"}`}>Info</a>
              )}
            </div>
            <Link href="/admin" className="text-sm font-semibold px-3 py-1.5 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors shadow-sm">
              Admin
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY }}
        >
          <img 
            src={heroImage} 
            alt={`${schoolName} Hero`} 
            className="w-full h-full object-cover object-center scale-105"
          />
          {/* Overlay gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background"></div>
        </motion.div>

        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs md:text-sm font-medium tracking-widest uppercase mb-6">
              Angkatan 2025
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-serif mb-6 drop-shadow-lg"
            dangerouslySetInnerHTML={{ __html: tagline.replace(/, /g, ', <br/>') }}
          />
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 font-medium mb-10 leading-relaxed"
          >
            {description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <a 
              href="#kenangan" 
              onClick={(e) => scrollToSection(e, "kenangan")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-semibold shadow-lg hover:shadow-primary/25 hover:bg-primary/90 transition-all hover:-translate-y-1"
            >
              Lihat Kenangan
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* Profil Sekolah */}
      <section id="profil" className="py-24 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-3xl -z-10 transform rotate-3"></div>
                <img 
                  src={gallery[0]?.imageUrl || gallery1Fallback} 
                  alt="Ruang Kelas SMPN 48" 
                  className="rounded-2xl shadow-xl w-full aspect-[4/3] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-card p-4 rounded-xl shadow-lg border border-border flex items-center gap-3">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <MapPin className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Lokasi</p>
                    <p className="text-xs text-muted-foreground">{address}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h2 className="text-sm uppercase tracking-widest text-primary font-bold mb-3">Profil Sekolah</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">{schoolName}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {description}
              </p>
              
              <div className="space-y-6 mt-8">
                <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
                  <h4 className="font-bold text-lg mb-2 text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Visi
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {visi}
                  </p>
                </div>
                
                <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
                  <h4 className="font-bold text-lg mb-2 text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span>
                    Misi
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {misi}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Kenangan / Gallery */}
      <section id="kenangan" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-sm uppercase tracking-widest text-primary font-bold mb-3">Galeri Kenangan</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Jejak Langkah Kita</h3>
              <p className="text-muted-foreground">
                Setiap sudut sekolah menyimpang berjuta cerita. Ini adalah sebagian kecil dari perjalanan panjang kita bersama di {schoolName}.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.length > 0 ? (
              gallery.map((item, index) => (
                <FadeIn key={item.id} delay={index * 0.1} className={index === 0 ? "lg:col-span-2" : ""}>
                  <div className="group relative rounded-2xl overflow-hidden aspect-video md:aspect-[2/1] bg-muted shadow-md h-full min-h-[250px]">
                    <img src={item.imageUrl || (index % 2 === 0 ? gallery2Fallback : gallery3Fallback)} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8">
                      <h4 className="text-white text-xl md:text-2xl font-bold mb-2">{item.title}</h4>
                      {item.subtitle && <p className="text-white/80">{item.subtitle}</p>}
                    </div>
                  </div>
                </FadeIn>
              ))
            ) : (
              // Fallback default gallery if empty
              <>
                <FadeIn delay={0.1} className="lg:col-span-2">
                  <div className="group relative rounded-2xl overflow-hidden aspect-video md:aspect-[2/1] bg-muted shadow-md">
                    <img src={gallery2Fallback} alt="Sekolah kita" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8">
                      <h4 className="text-white text-2xl font-bold mb-2">Halaman Sekolah Tercinta</h4>
                      <p className="text-white/80">Tempat bermulanya ribuan kisah dan canda tawa.</p>
                    </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-full bg-gradient-to-br from-primary/80 to-secondary/80 shadow-md min-h-[250px]">
                    <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
                    <div className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center">
                      <h4 className="text-white text-3xl font-bold font-serif mb-2">Class of 2025</h4>
                      <p className="text-white/90 font-medium">Lulusan Terbaik</p>
                    </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <div className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-muted shadow-md">
                    <img src={gallery3Fallback} alt="Belajar" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                      <h4 className="text-white text-xl font-bold mb-1">Masa-masa Ujian</h4>
                      <p className="text-white/80 text-sm">Perjuangan meraih nilai terbaik.</p>
                    </div>
                  </div>
                </FadeIn>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Jadwal Acara */}
      <section id="jadwal" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-sm uppercase tracking-widest text-primary font-bold mb-3">Agenda</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Menuju Hari Puncak</h3>
              <p className="text-muted-foreground">
                Rangkaian acara perpisahan dan kelulusan angkatan 2025. Catat tanggalnya agar tidak terlewat momen berharga ini.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {events.length > 0 ? (
              events.map((acara, index) => (
                <FadeIn key={acara.id} delay={index * 0.1}>
                  <Card className={`h-full border-border/50 hover:border-primary/30 transition-colors shadow-sm hover:shadow-md overflow-hidden group ${acara.status === 'completed' ? 'opacity-70' : ''}`}>
                    <div className={`h-2 w-full bg-gradient-to-r from-primary to-secondary ${acara.status === 'upcoming' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'} transition-transform origin-left duration-500`}></div>
                    <CardContent className="p-6 md:p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div className="bg-primary/10 p-3 rounded-2xl">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-xs font-bold px-3 py-1 bg-muted rounded-full text-muted-foreground">
                          {acara.dateStr}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold text-foreground mb-2">{acara.title}</h4>
                      {acara.description && <p className="text-muted-foreground text-sm mb-6 min-h-[40px]">{acara.description}</p>}
                      
                      <div className="space-y-2 pt-4 border-t border-border/50">
                        {acara.location && (
                          <div className="flex items-center gap-2 text-sm text-foreground/80">
                            <MapPin className="w-4 h-4 text-primary/70" />
                            <span>{acara.location}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-foreground/80">
                          <Award className="w-4 h-4 text-primary/70" />
                          <span className="capitalize">{acara.status}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))
            ) : (
              <div className="col-span-2 text-center text-muted-foreground py-8">
                Belum ada jadwal acara yang ditambahkan.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Daftar Siswa */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl">
              <FadeIn>
                <h2 className="text-sm uppercase tracking-widest text-primary font-bold mb-3">Angkatan 2025</h2>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Wajah-wajah Penuh Harapan</h3>
                <p className="text-muted-foreground">
                  Beberapa teman seperjuangan kita. Setiap nama membawa cerita dan mimpinya masing-masing.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <Button variant="outline" className="rounded-full border-primary/20 text-primary hover:bg-primary/10">
                <Users className="w-4 h-4 mr-2" />
                Lihat Semua Siswa
              </Button>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {students.length > 0 ? (
              students.map((siswa, index) => (
                <FadeIn key={siswa.id} delay={index * 0.05}>
                  <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow text-center group h-full">
                    <Avatar className="w-20 h-20 mx-auto mb-4 border-4 border-muted group-hover:border-primary/20 transition-colors">
                      <AvatarFallback className="text-white font-bold text-xl" style={{ backgroundColor: siswa.color || 'var(--primary)' }}>
                        {siswa.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <h4 className="font-bold text-foreground text-lg mb-1 truncate px-2">{siswa.name}</h4>
                    <span className="inline-block px-3 py-1 bg-muted text-muted-foreground text-xs font-bold rounded-full mb-4">
                      {siswa.className}
                    </span>
                  </div>
                </FadeIn>
              ))
            ) : (
              <div className="col-span-full text-center text-muted-foreground py-8">
                Daftar siswa belum tersedia.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pesan & Kesan */}
      <section id="pesan" className="py-24 relative bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary/80 mix-blend-multiply"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <Quote className="w-12 h-12 mx-auto text-primary-foreground/40 mb-6" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Pesan & Kesan</h2>
              <p className="text-primary-foreground/80 text-lg">
                Untaian kata dari hati untuk almamater tercinta.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.length > 0 ? (
              testimonials.map((testi, index) => (
                <FadeIn key={testi.id} delay={index * 0.1}>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-3xl h-full flex flex-col">
                    <p className="text-primary-foreground/90 leading-relaxed mb-8 flex-grow">
                      "{testi.message}"
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <Avatar className="border-2 border-white/20">
                        <AvatarFallback className="bg-white/20 text-white">
                          {testi.authorName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-bold">{testi.authorName}</h4>
                        <p className="text-sm text-primary-foreground/70">{testi.className}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))
            ) : (
              <div className="col-span-3 text-center text-primary-foreground/70 py-8">
                Belum ada pesan dan kesan.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pengumuman */}
      {announcements.length > 0 && (
        <section id="pengumuman" className="py-24 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <FadeIn>
                <h2 className="text-sm uppercase tracking-widest text-primary font-bold mb-3">Informasi</h2>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Pengumuman Terbaru</h3>
              </FadeIn>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {announcements.map((ann, index) => (
                <FadeIn key={ann.id} delay={index * 0.1}>
                  <Card className="border-border/50 hover:border-primary/30 transition-colors shadow-sm overflow-hidden">
                    <div className="bg-muted px-6 py-3 border-b border-border/50 flex justify-between items-center">
                      <h4 className="font-bold text-lg text-foreground">{ann.title}</h4>
                      <span className="text-xs text-muted-foreground">{new Date(ann.createdAt).toLocaleDateString('id-ID')}</span>
                    </div>
                    <CardContent className="p-6">
                      <p className="text-muted-foreground whitespace-pre-wrap">{ann.content}</p>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-card border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <Link href="/" className="text-2xl font-bold font-serif flex items-center gap-2 mb-6">
                <span className="bg-primary text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm shadow-sm">48</span>
                <span className="text-foreground">Makassar</span>
              </Link>
              <p className="text-muted-foreground max-w-sm leading-relaxed mb-6">
                Website kenang-kenangan ini didedikasikan untuk seluruh siswa, guru, dan staf {schoolName} angkatan 2025. Terima kasih atas memori indahnya.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Tautan</h4>
              <ul className="space-y-3">
                <li><a href="#profil" onClick={(e) => scrollToSection(e, "profil")} className="text-muted-foreground hover:text-primary transition-colors">Profil Sekolah</a></li>
                <li><a href="#kenangan" onClick={(e) => scrollToSection(e, "kenangan")} className="text-muted-foreground hover:text-primary transition-colors">Galeri</a></li>
                <li><a href="#jadwal" onClick={(e) => scrollToSection(e, "jadwal")} className="text-muted-foreground hover:text-primary transition-colors">Agenda</a></li>
                <li><a href="#pesan" onClick={(e) => scrollToSection(e, "pesan")} className="text-muted-foreground hover:text-primary transition-colors">Pesan & Kesan</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-foreground mb-4">Kontak</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>{address}</span>
                </li>
                <li className="flex gap-3">
                  <Heart className="w-5 h-5 text-primary shrink-0" />
                  <span>Dibuat dengan penuh cinta oleh siswa kelas IX.</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; 2025 {schoolName} Angkatan 2025. Hak cipta memori abadi.</p>
            <p className="font-medium bg-muted px-4 py-2 rounded-full text-foreground">
              Website dibuat oleh <span className="text-primary font-bold">Stynx</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
