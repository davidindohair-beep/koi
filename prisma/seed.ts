import { PrismaClient } from "../src/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  // ============ LOKASI ============
  const sukaraja = await prisma.lokasi.create({
    data: { nama: "Sukaraja", alamat: "Lokasi kolam filter utama" },
  });
  const keramat = await prisma.lokasi.create({
    data: { nama: "Ds. Keramat", alamat: "Lokasi kolam tanah pembesaran" },
  });
  const penican = await prisma.lokasi.create({
    data: { nama: "Ds. Penican", alamat: "Lokasi kolam tanah pembesaran" },
  });

  // ============ KOLAM FILTER - SUKARAJA ============

  // Kategori 1 - Indukan
  await prisma.kolam.create({
    data: { nama: "Kolam 1", golongan: "FILTER", kategori: "INDUKAN", lokasiId: sukaraja.id },
  });

  // Kategori 2 - Jumbo / Calon Indukan
  for (const i of [2, 3, 4]) {
    await prisma.kolam.create({
      data: { nama: `Kolam ${i}`, golongan: "FILTER", kategori: "JUMBO", lokasiId: sukaraja.id },
    });
  }

  // Kategori 3 - Siap Kontes
  await prisma.kolam.create({
    data: { nama: "Kolam 5", golongan: "FILTER", kategori: "KONTES", lokasiId: sukaraja.id },
  });

  // Kategori 4 - Small Size
  for (const i of [6, 7, 8, 9]) {
    await prisma.kolam.create({
      data: { nama: `Kolam ${i}`, golongan: "FILTER", kategori: "SMALL", lokasiId: sukaraja.id },
    });
  }

  // Kolam 10 - Pembesaran Khusus (Penjinak)
  await prisma.kolam.create({
    data: { nama: "Kolam 10", golongan: "FILTER", kategori: "PEMBESARAN", lokasiId: sukaraja.id },
  });

  // Kategori 5 - Penangkaran (Aquarium)
  for (let i = 1; i <= 7; i++) {
    await prisma.kolam.create({
      data: { nama: `Aquarium ${i}`, golongan: "FILTER", kategori: "PENANGKARAN", lokasiId: sukaraja.id },
    });
  }

  // ============ KOLAM TANAH - DS. KERAMAT ============
  for (let i = 1; i <= 4; i++) {
    await prisma.kolam.create({
      data: { nama: `Kolam ${i}`, golongan: "TANAH", kategori: "TANAH_BESAR", lokasiId: keramat.id },
    });
  }

  // ============ KOLAM TANAH - DS. PENICAN ============
  for (let i = 1; i <= 3; i++) {
    await prisma.kolam.create({
      data: { nama: `Kolam ${i}`, golongan: "TANAH", kategori: "TANAH_BESAR", lokasiId: penican.id },
    });
  }

  console.log("Seed selesai! 3 lokasi + 24 unit kolam/aquarium berhasil dibuat.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
