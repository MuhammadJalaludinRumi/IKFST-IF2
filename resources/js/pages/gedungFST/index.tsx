import { Head } from "@inertiajs/react";
import AppLayout from "../../layouts/AppLayout";
import RuanganTable, { Paginated, Ruangan } from "../../components/RuanganTable";

interface Props {
  gedung: {
    id: number;
    nama_gedung: string;
    slug: string;
  };
  ruangans: Paginated<Ruangan>;
  auth: {
    user: {
      nama: string;
      email: string;
    };
  };
}

export default function GedungFST({ gedung, ruangans, auth }: Props) {
  return (
    <>
      <Head title="Jadwal Gedung FST" />

      <AppLayout userName={auth.user.nama} userEmail={auth.user.email}>
        <RuanganTable namaGedung={gedung.nama_gedung} ruangans={ruangans} />
      </AppLayout>
    </>
  );
}