import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BreadcrumbItem } from '@/types';

type BukuItem = {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    stok: number;
};

type BukuFormData = {
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: string;
    stok: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Data Buku', href: '/buku' },
    { title: 'Edit Buku', href: '#' },
];

export default function Edit({ buku }: { buku: BukuItem }) {
    const { data, setData, put, processing, errors } = useForm<BukuFormData>({
        judul: buku.judul,
        penulis: buku.penulis,
        penerbit: buku.penerbit,
        tahun_terbit: String(buku.tahun_terbit),
        stok: String(buku.stok),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        put(`/buku/${buku.id}`);
    };

    return (
        <>
            <Head title="Edit Buku" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <div>
                    <h1 className="text-xl font-semibold">Edit Buku</h1>
                    <p className="text-sm text-muted-foreground">Perbarui data buku "{buku.judul}".</p>
                </div>

                <form onSubmit={submit} noValidate className="max-w-xl space-y-4 rounded-xl border p-6">
                    <div className="grid gap-2">
                        <Label htmlFor="judul">Judul *</Label>
                        <Input id="judul" value={data.judul} onChange={(e) => setData('judul', e.target.value)} autoFocus />
                        <InputError message={errors.judul} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="penulis">Penulis *</Label>
                        <Input id="penulis" value={data.penulis} onChange={(e) => setData('penulis', e.target.value)} />
                        <InputError message={errors.penulis} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="penerbit">Penerbit *</Label>
                        <Input id="penerbit" value={data.penerbit} onChange={(e) => setData('penerbit', e.target.value)} />
                        <InputError message={errors.penerbit} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="grid gap-2">
                            <Label htmlFor="tahun_terbit">Tahun Terbit *</Label>
                            <Input
                                id="tahun_terbit"
                                type="number"
                                value={data.tahun_terbit}
                                onChange={(e) => setData('tahun_terbit', e.target.value)}
                            />
                            <InputError message={errors.tahun_terbit} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="stok">Stok *</Label>
                            <Input
                                id="stok"
                                type="number"
                                value={data.stok}
                                onChange={(e) => setData('stok', e.target.value)}
                            />
                            <InputError message={errors.stok} />
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </Button>
                        <Button asChild variant="secondary">
                            <Link href="/buku">Batal</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}