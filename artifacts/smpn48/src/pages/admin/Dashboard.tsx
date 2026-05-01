import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { LogOut, School, Image as ImageIcon, Calendar, Users, MessageSquare, Megaphone, Trash2, Edit, Plus } from "lucide-react";
import {
  useGetSchoolInfo, useUpdateSchoolInfo,
  useListGallery, useCreateGalleryItem, useUpdateGalleryItem, useDeleteGalleryItem, getListGalleryQueryKey,
  useListEvents, useCreateEvent, useUpdateEvent, useDeleteEvent, getListEventsQueryKey,
  useListStudents, useCreateStudent, useUpdateStudent, useDeleteStudent, getListStudentsQueryKey,
  useListTestimonials, useCreateTestimonial, useUpdateTestimonial, useDeleteTestimonial, getListTestimonialsQueryKey,
  useListAnnouncements, useCreateAnnouncement, useUpdateAnnouncement, useDeleteAnnouncement, getListAnnouncementsQueryKey
} from "@workspace/api-client-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (localStorage.getItem("admin_authed") !== "true") {
      setLocation("/admin");
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("admin_authed");
    setLocation("/admin");
    toast({ title: "Logout berhasil", description: "Anda telah keluar dari panel admin." });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold font-serif text-sm">48</div>
            <h1 className="font-bold text-lg font-serif">Admin Panel</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="info" className="space-y-6">
          <div className="overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            <TabsList className="bg-background border border-border h-auto p-1 flex w-max min-w-full md:w-auto md:min-w-0">
              <TabsTrigger value="info" className="py-2.5 px-4"><School className="w-4 h-4 mr-2" /> Info</TabsTrigger>
              <TabsTrigger value="galeri" className="py-2.5 px-4"><ImageIcon className="w-4 h-4 mr-2" /> Galeri</TabsTrigger>
              <TabsTrigger value="jadwal" className="py-2.5 px-4"><Calendar className="w-4 h-4 mr-2" /> Jadwal</TabsTrigger>
              <TabsTrigger value="siswa" className="py-2.5 px-4"><Users className="w-4 h-4 mr-2" /> Siswa</TabsTrigger>
              <TabsTrigger value="pesan" className="py-2.5 px-4"><MessageSquare className="w-4 h-4 mr-2" /> Pesan</TabsTrigger>
              <TabsTrigger value="pengumuman" className="py-2.5 px-4"><Megaphone className="w-4 h-4 mr-2" /> Pengumuman</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="info" className="focus-visible:outline-none">
            <SchoolInfoTab />
          </TabsContent>
          <TabsContent value="galeri" className="focus-visible:outline-none">
            <GalleryTab />
          </TabsContent>
          <TabsContent value="jadwal" className="focus-visible:outline-none">
            <EventsTab />
          </TabsContent>
          <TabsContent value="siswa" className="focus-visible:outline-none">
            <StudentsTab />
          </TabsContent>
          <TabsContent value="pesan" className="focus-visible:outline-none">
            <TestimonialsTab />
          </TabsContent>
          <TabsContent value="pengumuman" className="focus-visible:outline-none">
            <AnnouncementsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

// Info Tab
function SchoolInfoTab() {
  const { data: info, isLoading } = useGetSchoolInfo();
  const updateInfo = useUpdateSchoolInfo();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "", tagline: "", description: "", visi: "", misi: "", address: "", heroImageUrl: ""
  });

  useEffect(() => {
    if (info) {
      setFormData({
        name: info.name || "",
        tagline: info.tagline || "",
        description: info.description || "",
        visi: info.visi || "",
        misi: info.misi || "",
        address: info.address || "",
        heroImageUrl: info.heroImageUrl || ""
      });
    }
  }, [info]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateInfo.mutate({ data: formData }, {
      onSuccess: () => toast({ title: "Berhasil", description: "Info sekolah diperbarui." }),
      onError: () => toast({ title: "Error", description: "Gagal menyimpan.", variant: "destructive" })
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Informasi Sekolah</CardTitle>
        <CardDescription>Ubah detail informasi yang tampil di halaman utama.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nama Sekolah</Label>
              <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <Label>Tagline</Label>
              <Input value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Deskripsi</Label>
              <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Visi</Label>
              <Textarea value={formData.visi} onChange={e => setFormData({...formData, visi: e.target.value})} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Misi</Label>
              <Textarea value={formData.misi} onChange={e => setFormData({...formData, misi: e.target.value})} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Alamat</Label>
              <Input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>URL Background Hero (Opsional)</Label>
              <Input value={formData.heroImageUrl} onChange={e => setFormData({...formData, heroImageUrl: e.target.value})} />
            </div>
          </div>
          <Button type="submit" disabled={updateInfo.isPending}>
            {updateInfo.isPending ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// Generic Tab Generator
function createTabComponent({ 
  title, description, useListHook, useCreateHook, useUpdateHook, useDeleteHook, getQueryKey,
  fields, renderItem 
}: any) {
  return function TabComponent() {
    const { data: items = [], isLoading } = useListHook();
    const createItem = useCreateHook();
    const updateItem = useUpdateHook();
    const deleteItem = useDeleteHook();
    const queryClient = useQueryClient();
    const { toast } = useToast();

    const [isEditing, setIsEditing] = useState<number | null>(null);
    const [formData, setFormData] = useState<any>({});

    const startAdd = () => {
      setIsEditing(0);
      const empty = fields.reduce((acc: any, f: any) => ({...acc, [f.key]: ""}), {});
      if (fields.some((f: any) => f.key === 'status')) empty.status = 'upcoming';
      if (fields.some((f: any) => f.key === 'sortOrder')) empty.sortOrder = 0;
      setFormData(empty);
    };

    const startEdit = (item: any) => {
      setIsEditing(item.id);
      const initial = fields.reduce((acc: any, f: any) => ({...acc, [f.key]: item[f.key] || ""}), {});
      setFormData(initial);
    };

    const cancel = () => {
      setIsEditing(null);
      setFormData({});
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const payload = { ...formData };
      
      const options = {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getQueryKey() });
          toast({ title: "Berhasil", description: "Data disimpan." });
          cancel();
        },
        onError: () => toast({ title: "Error", description: "Gagal menyimpan.", variant: "destructive" })
      };

      if (isEditing === 0) {
        createItem.mutate({ data: payload }, options);
      } else if (isEditing) {
        updateItem.mutate({ id: isEditing, data: payload }, options);
      }
    };

    const handleDelete = (id: number) => {
      if (confirm("Yakin ingin menghapus?")) {
        deleteItem.mutate({ id }, {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getQueryKey() });
            toast({ title: "Berhasil", description: "Data dihapus." });
          }
        });
      }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
      <div className="space-y-6">
        {isEditing !== null && (
          <Card className="border-primary/20 shadow-md">
            <CardHeader className="bg-primary/5 pb-4 border-b border-border/50">
              <CardTitle>{isEditing === 0 ? "Tambah" : "Edit"} {title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fields.map((f: any) => (
                    <div key={f.key} className={`space-y-2 ${f.type === 'textarea' ? 'md:col-span-2' : ''}`}>
                      <Label>{f.label}</Label>
                      {f.type === 'textarea' ? (
                        <Textarea value={formData[f.key]} onChange={e => setFormData({...formData, [f.key]: e.target.value})} required={f.required !== false} />
                      ) : (
                        <Input value={formData[f.key]} onChange={e => setFormData({...formData, [f.key]: e.target.value})} required={f.required !== false} type={f.type || 'text'} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={cancel}>Batal</Button>
                  <Button type="submit" disabled={createItem.isPending || updateItem.isPending}>
                    Simpan
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border/50">
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
            {!isEditing && (
              <Button onClick={startAdd} size="sm"><Plus className="w-4 h-4 mr-2" /> Tambah</Button>
            )}
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {items.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">Belum ada data.</div>
              ) : (
                items.map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex-1 min-w-0 pr-4">
                      {renderItem(item)}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Button variant="ghost" size="icon" onClick={() => startEdit(item)}>
                        <Edit className="w-4 h-4 text-primary" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };
}

const GalleryTab = createTabComponent({
  title: "Galeri", description: "Kelola foto-foto kenangan",
  useListHook: useListGallery, useCreateHook: useCreateGalleryItem, useUpdateHook: useUpdateGalleryItem, useDeleteHook: useDeleteGalleryItem, getQueryKey: getListGalleryQueryKey,
  fields: [
    { key: "title", label: "Judul" },
    { key: "subtitle", label: "Sub Judul (Opsional)", required: false },
    { key: "imageUrl", label: "URL Gambar (Opsional)", required: false },
    { key: "sortOrder", label: "Urutan", type: "number" }
  ],
  renderItem: (item: any) => (
    <div>
      <p className="font-bold">{item.title}</p>
      {item.subtitle && <p className="text-sm text-muted-foreground">{item.subtitle}</p>}
    </div>
  )
});

const EventsTab = createTabComponent({
  title: "Jadwal Acara", description: "Kelola jadwal perpisahan dan kegiatan",
  useListHook: useListEvents, useCreateHook: useCreateEvent, useUpdateHook: useUpdateEvent, useDeleteHook: useDeleteEvent, getQueryKey: getListEventsQueryKey,
  fields: [
    { key: "title", label: "Nama Acara" },
    { key: "dateStr", label: "Tanggal & Waktu" },
    { key: "location", label: "Lokasi", required: false },
    { key: "status", label: "Status (upcoming/ongoing/completed)" },
    { key: "description", label: "Deskripsi", type: "textarea", required: false }
  ],
  renderItem: (item: any) => (
    <div>
      <p className="font-bold">{item.title}</p>
      <p className="text-sm text-muted-foreground">{item.dateStr} • {item.location}</p>
    </div>
  )
});

const StudentsTab = createTabComponent({
  title: "Daftar Siswa", description: "Kelola daftar siswa lulusan",
  useListHook: useListStudents, useCreateHook: useCreateStudent, useUpdateHook: useUpdateStudent, useDeleteHook: useDeleteStudent, getQueryKey: getListStudentsQueryKey,
  fields: [
    { key: "name", label: "Nama Siswa" },
    { key: "className", label: "Kelas" },
    { key: "color", label: "Warna (Hex atau name)" },
    { key: "sortOrder", label: "Urutan", type: "number" }
  ],
  renderItem: (item: any) => (
    <div>
      <p className="font-bold">{item.name}</p>
      <p className="text-sm text-muted-foreground">Kelas: {item.className}</p>
    </div>
  )
});

const TestimonialsTab = createTabComponent({
  title: "Pesan & Kesan", description: "Kelola pesan dari siswa/guru",
  useListHook: useListTestimonials, useCreateHook: useCreateTestimonial, useUpdateHook: useUpdateTestimonial, useDeleteHook: useDeleteTestimonial, getQueryKey: getListTestimonialsQueryKey,
  fields: [
    { key: "authorName", label: "Nama Pengirim" },
    { key: "className", label: "Kelas / Jabatan" },
    { key: "message", label: "Pesan", type: "textarea" },
    { key: "sortOrder", label: "Urutan", type: "number" }
  ],
  renderItem: (item: any) => (
    <div>
      <p className="font-bold">{item.authorName} <span className="font-normal text-muted-foreground text-sm">({item.className})</span></p>
      <p className="text-sm line-clamp-1">{item.message}</p>
    </div>
  )
});

const AnnouncementsTab = createTabComponent({
  title: "Pengumuman", description: "Kelola pengumuman penting",
  useListHook: useListAnnouncements, useCreateHook: useCreateAnnouncement, useUpdateHook: useUpdateAnnouncement, useDeleteHook: useDeleteAnnouncement, getQueryKey: getListAnnouncementsQueryKey,
  fields: [
    { key: "title", label: "Judul" },
    { key: "content", label: "Isi Pengumuman", type: "textarea" }
  ],
  renderItem: (item: any) => (
    <div>
      <p className="font-bold">{item.title}</p>
      <p className="text-sm line-clamp-1 text-muted-foreground">{item.content}</p>
    </div>
  )
});
