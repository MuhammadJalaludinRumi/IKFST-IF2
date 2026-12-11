import { Head } from "@inertiajs/react";
import AppLayout from "../../layouts/AppLayout";
import RuanganTable from "../../components/RuanganTable";

interface Props {
  gedung: {
    id: number;
    nama_gedung: string;
    slug: string;
  };
  ruangans: any;
  auth: {
    user: {
      nama: string;
      email: string;
    }
  }
}

export default function GedungR({ gedung, ruangans, auth }: Props) {
  return (
    <>
      <Head title="Gedung R" />

      <AppLayout userName={auth.user.nama} userEmail={auth.user.email}>
        <RuanganTable namaGedung={gedung.nama_gedung} ruangans={ruangans} />
      </AppLayout>
    </>
  );
}
