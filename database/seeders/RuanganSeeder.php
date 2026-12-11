<?php

namespace Database\Seeders;

use App\Models\Gedung;
use App\Models\Ruangan;
use Illuminate\Database\Seeder;

class RuanganSeeder extends Seeder
{
    public function run(): void
    {
        $gedungR   = Gedung::updateOrCreate(['slug' => 'gedung-r'],   ['nama_gedung' => 'Gedung R']);
        $gedungFST = Gedung::updateOrCreate(['slug' => 'gedung-fst'], ['nama_gedung' => 'Gedung FST']);
        Gedung::updateOrCreate(['slug' => 'gedung-fst'], ['nama_gedung' => 'Gedung FST']);

        Ruangan::query()->delete();

        $pai   = 'PAI Integratif';
        $kal   = 'Kalkulus I';
        $ara   = 'Arabic for Scientific Sources';
        $olr   = 'Olah Raga';
        $pen   = 'Pengenalan Informatika';
        $ct    = 'Computational Thinking';
        $eng   = 'English for Science and Technology';
        $dp    = 'Dasar Pemrograman';
        $fiq   = 'Fiqih Dalam Kajian Sains dan Teknologi';

        $wahyu = 'Wahyu Hidayat S.H., M.Ag.';
        $esih  = 'Dr. Esih Sukaesih';
        $dede  = 'Dede Sutisna M.Pd.I.';
        $alvin = 'Alvin Yanuar Rahman M.Or.';
        $has   = 'Hasnatul Hidayah, S.Kom., M.Kom.';
        $yogi  = 'Yogi Saputra, S.T., M.Kom.';
        $teddy = 'Teddy Yusuf S.Pd., M.Hum';
        $irfan = 'Mohamad Irfan ST., M.Kom., Ph.D';
        $ali   = 'Dr. H. Ali Khosim M.Ag., MM';
        $elvi  = 'Elvi Syukrina Erianto S.Pd., M.Si';
        $rifqi = 'Rifqi Syamsul Fuadi S.T., M.Kom.';

        // [kelas, hari, mulai, selesai, mata kuliah, ruang, dosen]
        $rows = [
            // KELAS A
            ['A', 'Senin', '16:20', '18:00', $pai, 'R.3.9', $wahyu],
            ['A', 'Selasa', '09:30', '12:00', $kal, 'R.4.01', $esih],
            ['A', 'Selasa', '14:20', '16:00', $ara, 'R.3.9', $dede],
            ['A', 'Rabu', '08:40', '10:20', $olr, 'R.3.9', $alvin],
            ['A', 'Rabu', '14:20', '16:00', $pen, 'R.4.01', $has],
            ['A', 'Kamis', '09:30', '12:00', $ct, 'R.4.11', $yogi],
            ['A', 'Kamis', '12:40', '14:20', $eng, 'R.3.9', $teddy],
            ['A', 'Jumat', '07:00', '09:30', $dp, 'R.4.01', $irfan],
            ['A', 'Jumat', '14:20', '16:00', $fiq, 'R.3.9', $ali],

            // KELAS B
            ['B', 'Senin', '12:40', '14:20', $olr, 'R.3.9', $alvin],
            ['B', 'Selasa', '07:00', '09:30', $kal, 'R.4.01', $esih],
            ['B', 'Selasa', '10:20', '12:00', $ara, 'R.3.9', $dede],
            ['B', 'Rabu', '07:00', '09:30', $dp, 'R.4.12', $irfan],
            ['B', 'Rabu', '16:20', '18:00', $pen, 'R.4.01', $has],
            ['B', 'Kamis', '10:20', '12:00', $eng, 'R.3.9', $teddy],
            ['B', 'Kamis', '14:20', '16:00', $pai, 'R.3.9', $wahyu],
            ['B', 'Jumat', '09:30', '12:00', $ct, 'R.4.12', $yogi],
            ['B', 'Jumat', '12:40', '14:20', $fiq, 'R.3.9', $ali],

            // KELAS C
            ['C', 'Senin', '14:20', '16:00', $olr, 'R.3.9', $alvin],
            ['C', 'Senin', '16:20', '18:00', $fiq, 'R.4.11', $ali],
            ['C', 'Selasa', '08:40', '10:20', $eng, 'R.4.11', $teddy],
            ['C', 'Selasa', '16:20', '18:00', $ara, 'R.3.9', $dede],
            ['C', 'Rabu', '12:40', '14:20', $pen, 'R.4.01', $has],
            ['C', 'Rabu', '15:30', '18:00', $kal, 'R.4.11', $elvi],
            ['C', 'Kamis', '16:20', '18:00', $pai, 'R.4.11', $wahyu],
            ['C', 'Jumat', '07:00', '09:30', $ct, 'R.4.12', $yogi],
            ['C', 'Jumat', '09:30', '12:00', $dp, 'R.4.01', $rifqi],

            // KELAS D (hari perlu dicek ulang)
            ['D', 'Senin', '10:20', '12:00', $eng, 'R.4.10', $teddy],
            ['D', 'Selasa', '12:40', '14:20', $ara, 'R.3.9', $dede],
            ['D', 'Selasa', '15:30', '18:00', $kal, 'R.4.11', $elvi],
            ['D', 'Rabu', '07:00', '08:40', $olr, 'R.3.9', $alvin],
            ['D', 'Rabu', '09:30', '12:00', $dp, 'R.4.12', $irfan],
            ['D', 'Kamis', '07:00', '09:30', $ct, 'R.4.11', $yogi],
            ['D', 'Kamis', '10:20', '12:00', $pen, 'R.4.09', $has],
            ['D', 'Jumat', '07:00', '08:40', $pai, 'R.4.10', $wahyu],
            ['D', 'Jumat', '16:20', '18:00', $fiq, 'R.4.01', $ali],
        ];

        foreach ($rows as [$kelas, $hari, $mulai, $selesai, $mk, $ruang, $dosen]) {
            // "Gedung R.3.9" di PDF = Gedung R, ruang lain (R.4.xx) = Gedung FST
            $gedung = $ruang === 'R.3.9' ? $gedungR : $gedungFST;

            Ruangan::create([
                'gedung_id'    => $gedung->id,
                'kelas'        => $kelas,
                'hari'         => $hari,
                'mata_kuliah'  => $mk,
                'jam_mulai'    => $mulai,
                'jam_selesai'  => $selesai,
                'nama_ruangan' => $ruang,
                'dosen'        => $dosen,
            ]);
        }
    }
}
