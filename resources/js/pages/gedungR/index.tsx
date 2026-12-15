import { Head } from "@inertiajs/react";
import AppLayout from "../../layouts/AppLayout";
import RuanganTable from "../../components/RuanganTable";

interface Props {
  gedung: {
    id: number;
    nama_gedung: string;
    slug: string;
    filters: {
      kelas: string;
      hari: string;
      search: string;
    };
  };
  ruangans: any;
  auth: {
    user: {
      nama: string;
      email: string;
      is_kosma: boolean;
      is_dosen: boolean;
      is_admin: boolean;
      is_superAdmin: boolean;
    };
  };
}
export default function GedungR({ gedung, ruangans, auth, filters }: Props) {
  return (
    <>
      <Head title="Gedung R" />

      <AppLayout userName={auth.user.nama} userEmail={auth.user.email}>
        <RuanganTable
          namaGedung={gedung.nama_gedung}
          ruangans={ruangans}
          filters={filters}
          canEditStatus={
            auth.user.is_kosma ||
            auth.user.is_dosen ||
            auth.user.is_admin ||
            auth.user.is_superAdmin
          }
        />
      </AppLayout>
    </>
  );
}
