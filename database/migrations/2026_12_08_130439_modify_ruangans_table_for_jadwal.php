<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // kosongkan data lama supaya kolom baru yang NOT NULL tidak error
        DB::table('ruangans')->delete();

        Schema::table('ruangans', function (Blueprint $table) {
            $table->dropColumn(['lantai', 'kapasitas']);

            $table->char('kelas', 1)->after('gedung_id');
            $table->enum('hari', ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'])->after('kelas');
            $table->string('mata_kuliah')->after('hari');
            $table->time('jam_mulai')->after('mata_kuliah');
            $table->time('jam_selesai')->after('jam_mulai');
            // nama_ruangan tetap dipakai sebagai kolom "Ruang"
            $table->string('dosen')->after('nama_ruangan');
        });
    }

    public function down(): void
    {
        Schema::table('ruangans', function (Blueprint $table) {
            $table->dropColumn(['kelas', 'hari', 'mata_kuliah', 'jam_mulai', 'jam_selesai', 'dosen']);
            $table->string('lantai')->nullable();
            $table->unsignedInteger('kapasitas')->nullable();
        });
    }
};