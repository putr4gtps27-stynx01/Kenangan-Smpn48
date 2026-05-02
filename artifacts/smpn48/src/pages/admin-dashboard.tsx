import React, { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  useGetSchoolInfo, useUpdateSchoolInfo, 
  useListStudents, useCreateStudent, useDeleteStudent,
  useListGallery, useCreateGalleryItem, useDeleteGalleryItem,
  useListEvents, useCreateEvent, useDeleteEvent,
  useListTestimonials, useCreateTestimonial, useDeleteTestimonial,
  useListAnnouncements, useCreateAnnouncement, useDeleteAnnouncement
} from "@workspace/api-client-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (localStorage.getItem("admin_authed") !== "true") {
      setLocation("/admin");
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("admin_authed");
    setLocation("/admin");
  };

  return (
    <div className="min-h-screen bg-muted/10 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-secondary">Admin Dashboard</h1>
          <Button variant="outline" onClick={handleLogout}>Logout</Button>
        </div>

        <Tabs defaultValue="info">
          <TabsList className="grid grid-cols-2 md:grid-cols-6 h-auto">
            <TabsTrigger value="info">Info Sekolah</TabsTrigger>
            <TabsTrigger value="galeri">Galeri</TabsTrigger>
            <TabsTrigger value="acara">Jadwal Acara</TabsTrigger>
            <TabsTrigger value="siswa">Daftar Siswa</TabsTrigger>
            <TabsTrigger value="pesan">Pesan & Kesan</TabsTrigger>
            <TabsTrigger value="pengumuman">Pengumuman</TabsTrigger>
          </TabsList>
          
          <TabsContent value="info" className="mt-6"><InfoTab /></TabsContent>
          <TabsContent value="galeri" className="mt-6"><GaleriTab /></TabsContent>
          <TabsContent value="acara" className="mt-6"><AcaraTab /></TabsContent>
          <TabsContent value="siswa" className="mt-6"><SiswaTab /></TabsContent>
          <TabsContent value="pesan" className="mt-6"><PesanTab /></TabsContent>
          <TabsContent value="pengumuman" className="mt-6"><PengumumanTab /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function InfoTab() {
  const { data: info } = useGetSchoolInfo();
  const updateInfo = useUpdateSchoolInfo();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ name: "", tagline: "", description: "", visi: "", misi: "", address: "" });

  useEffect(() => {
    if (info) setFormData(info);
  }, [info]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateInfo.mutate({ data: formData }, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/school-info"] })
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-card p-6 rounded-lg border shadow-sm">
      <h2 className="text-xl font-bold text-secondary mb-4">Profil Sekolah</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Nama Sekolah</label>
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Tagline</label>
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.tagline || ""} onChange={e => setFormData({...formData, tagline: e.target.value})} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium mb-1 block text-muted-foreground">Deskripsi</label>
        <textarea className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.description || ""} onChange={e => setFormData({...formData, description: e.target.value})} />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Visi</label>
          <textarea className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.visi || ""} onChange={e => setFormData({...formData, visi: e.target.value})} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Misi</label>
          <textarea className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.misi || ""} onChange={e => setFormData({...formData, misi: e.target.value})} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium mb-1 block text-muted-foreground">Alamat</label>
        <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.address || ""} onChange={e => setFormData({...formData, address: e.target.value})} />
      </div>
      <Button type="submit" className="w-full md:w-auto">Simpan Perubahan</Button>
    </form>
  );
}

function GaleriTab() {
  const { data: gallery } = useListGallery();
  const createItem = useCreateGalleryItem();
  const deleteItem = useDeleteGalleryItem();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ title: "", subtitle: "", imageUrl: "" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    createItem.mutate({ data: { ...formData, sortOrder: 0 } }, {
      onSuccess: () => {
        setFormData({ title: "", subtitle: "", imageUrl: "" });
        queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      }
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4 items-end bg-card p-6 rounded-lg border shadow-sm">
        <div className="flex-1 w-full">
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Judul Foto</label>
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
        </div>
        <div className="flex-1 w-full">
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Sub Judul</label>
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})} />
        </div>
        <div className="flex-1 w-full">
          <label className="text-sm font-medium mb-1 block text-muted-foreground">URL Gambar</label>
          <input type="url" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} required />
        </div>
        <Button type="submit" className="w-full md:w-auto">Tambah Foto</Button>
      </form>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gallery?.map(item => (
          <div key={item.id} className="bg-card rounded-lg border shadow-sm overflow-hidden group">
            <div className="aspect-square bg-muted relative">
              {item.imageUrl && <img src={item.imageUrl} alt={item.title} className="object-cover w-full h-full" />}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button variant="destructive" size="sm" onClick={() => {
                  if (confirm("Hapus foto ini?")) deleteItem.mutate({ id: item.id }, { onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/gallery"] }) });
                }}>Hapus</Button>
              </div>
            </div>
            <div className="p-3">
              <div className="font-bold text-sm truncate">{item.title}</div>
              <div className="text-xs text-muted-foreground truncate">{item.subtitle || "-"}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AcaraTab() {
  const { data: events } = useListEvents();
  const createEvent = useCreateEvent();
  const deleteEvent = useDeleteEvent();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ title: "", dateStr: "", location: "", description: "", status: "Akan Datang" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    createEvent.mutate({ data: formData }, {
      onSuccess: () => {
        setFormData({ title: "", dateStr: "", location: "", description: "", status: "Akan Datang" });
        queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      }
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="space-y-4 bg-card p-6 rounded-lg border shadow-sm">
        <h2 className="text-xl font-bold text-secondary mb-4">Tambah Acara</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block text-muted-foreground">Nama Acara</label>
            <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block text-muted-foreground">Waktu/Tanggal</label>
            <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Contoh: 15 Juni 2025" value={formData.dateStr} onChange={e => setFormData({...formData, dateStr: e.target.value})} required />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block text-muted-foreground">Lokasi</label>
            <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block text-muted-foreground">Status</label>
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
              <option value="Akan Datang">Akan Datang</option>
              <option value="Sedang Berlangsung">Sedang Berlangsung</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Deskripsi</label>
          <textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
        </div>
        <Button type="submit">Tambah Acara</Button>
      </form>
      <div className="bg-card rounded-lg border shadow-sm divide-y">
        {events?.map(e => (
          <div key={e.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="font-bold text-secondary flex items-center gap-2">
                {e.title}
                <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded uppercase">{e.status}</span>
              </div>
              <div className="text-sm font-medium">{e.dateStr}</div>
              {e.location && <div className="text-xs text-muted-foreground mt-1">Lokasi: {e.location}</div>}
            </div>
            <Button variant="destructive" size="sm" onClick={() => {
              if (confirm("Hapus acara ini?")) deleteEvent.mutate({ id: e.id }, { onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/events"] }) });
            }}>Hapus</Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SiswaTab() {
  const { data: students } = useListStudents();
  const createStudent = useCreateStudent();
  const deleteStudent = useDeleteStudent();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ name: "", className: "", color: "#f97316" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    createStudent.mutate({ data: { ...formData, sortOrder: 0 } }, {
      onSuccess: () => {
        setFormData({ name: "", className: "", color: "#f97316" });
        queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      }
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4 items-end bg-card p-6 rounded-lg border shadow-sm">
        <div className="flex-1 w-full">
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Nama Siswa</label>
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        </div>
        <div className="w-full md:w-32">
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Kelas</label>
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.className} onChange={e => setFormData({...formData, className: e.target.value})} required />
        </div>
        <div className="w-full md:w-20">
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Warna</label>
          <input type="color" className="flex h-10 w-full rounded-md border border-input bg-background px-1 py-1 text-sm cursor-pointer" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} />
        </div>
        <Button type="submit" className="w-full md:w-auto">Tambah Siswa</Button>
      </form>
      <div className="bg-card rounded-lg border shadow-sm divide-y">
        {students?.map(s => (
          <div key={s.id} className="p-3 px-4 flex items-center justify-between hover:bg-muted/20 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: s.color }} />
              <div>
                <div className="font-bold text-secondary text-sm">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.className}</div>
              </div>
            </div>
            <Button variant="destructive" size="sm" onClick={() => {
              if (confirm("Hapus data siswa?")) deleteStudent.mutate({ id: s.id }, { onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/students"] }) });
            }}>Hapus</Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PesanTab() {
  const { data: testimonials } = useListTestimonials();
  const createTestimonial = useCreateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ authorName: "", className: "", message: "" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    createTestimonial.mutate({ data: { ...formData, sortOrder: 0 } }, {
      onSuccess: () => {
        setFormData({ authorName: "", className: "", message: "" });
        queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] });
      }
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="space-y-4 bg-card p-6 rounded-lg border shadow-sm">
        <h2 className="text-xl font-bold text-secondary mb-4">Tambah Pesan & Kesan</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block text-muted-foreground">Nama Pengirim</label>
            <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.authorName} onChange={e => setFormData({...formData, authorName: e.target.value})} required />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block text-muted-foreground">Kelas / Peran</label>
            <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.className} onChange={e => setFormData({...formData, className: e.target.value})} required />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Pesan / Kesan</label>
          <textarea className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required />
        </div>
        <Button type="submit">Tambah Pesan</Button>
      </form>
      <div className="grid md:grid-cols-2 gap-4">
        {testimonials?.map(t => (
          <div key={t.id} className="bg-card p-5 rounded-lg border shadow-sm flex flex-col">
            <p className="italic text-foreground/80 mb-4 text-sm flex-1">"{t.message}"</p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
              <div>
                <div className="font-bold text-sm text-secondary">{t.authorName}</div>
                <div className="text-xs text-muted-foreground">{t.className}</div>
              </div>
              <Button variant="destructive" size="sm" onClick={() => {
                if (confirm("Hapus pesan ini?")) deleteTestimonial.mutate({ id: t.id }, { onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] }) });
              }}>Hapus</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PengumumanTab() {
  const { data: announcements } = useListAnnouncements();
  const createAnnouncement = useCreateAnnouncement();
  const deleteAnnouncement = useDeleteAnnouncement();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ title: "", content: "" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    createAnnouncement.mutate({ data: formData }, {
      onSuccess: () => {
        setFormData({ title: "", content: "" });
        queryClient.invalidateQueries({ queryKey: ["/api/announcements"] });
      }
    });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="space-y-4 bg-card p-6 rounded-lg border shadow-sm">
        <h2 className="text-xl font-bold text-secondary mb-4">Buat Pengumuman</h2>
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Judul Pengumuman</label>
          <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block text-muted-foreground">Isi Pengumuman</label>
          <textarea className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} required />
        </div>
        <Button type="submit">Terbitkan Pengumuman</Button>
      </form>
      <div className="space-y-4">
        {announcements?.map(a => (
          <div key={a.id} className="bg-card p-5 rounded-lg border shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-secondary mb-1">{a.title}</h3>
              <div className="text-xs text-muted-foreground mb-3">{new Date(a.createdAt).toLocaleString('id-ID')}</div>
              <p className="text-sm text-foreground/80">{a.content}</p>
            </div>
            <Button variant="destructive" size="sm" onClick={() => {
              if (confirm("Hapus pengumuman ini?")) deleteAnnouncement.mutate({ id: a.id }, { onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/announcements"] }) });
            }}>Hapus</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
