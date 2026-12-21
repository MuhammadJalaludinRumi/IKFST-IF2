import { Head } from "@inertiajs/react";
import AppLayout from "../../layouts/AppLayout";
import RuanganTable, {
    Paginated,
    Ruangan,
} from "../../components/RuanganTable";
interface Props {
    gedung: {
        id: number;
        nama_gedung: string;
        slug: string;
    };
    ruangans: Paginated<Ruangan>;
    canEditStatus: boolean;
    filters: {
        kelas: string;
        hari: string;
        search: string;
    };
    auth: {
        user: {
            nama: string;
            email: string;
        };
    };
}
export default function GedungR({ gedung, ruangans, canEditStatus, auth, filters }: Props) {
    return (
        <>
            <Head title="Gedung R" />

            <AppLayout userName={auth.user.nama} userEmail={auth.user.email}>
                <RuanganTable
                    namaGedung={gedung.nama_gedung}
                    ruangans={ruangans}
                    canEditStatus={canEditStatus}
                    filters={filters}
                />
            </AppLayout>
        </>
    );
}
