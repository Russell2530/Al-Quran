import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react-native";

// ─── Konversi Gregorian → Hijriah (algoritma Umm Al-Qura) ────────────────────
function toHijri(date: Date): { day: number; month: number; year: number; monthName: string } {
  const jd = Math.floor((date.getTime() / 86400000) + 2440587.5);
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719)
    + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)
    - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  const names = ["Muharram","Safar","Rabi'ul Awwal","Rabi'ul Akhir","Jumadil Awwal","Jumadil Akhir","Rajab","Sya'ban","Ramadan","Syawal","Dzulqa'dah","Dzulhijjah"];
  return { day, month, year, monthName: names[month - 1] };
}

// Angka Arab
function toArabNum(n: number): string {
  return n.toString().replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[+d]);
}

// Nama hari Indo
const HARI = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
const BULAN_ID = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const HARI_FULL = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];

// Jumlah hari bulan Hijriah (30 atau 29 bergantian, Dzulhijjah 30)
function daysInHijriMonth(month: number): number {
  return month % 2 === 1 || month === 12 ? 30 : 29;
}

// Hitung hari pertama bulan Hijriah (Gregorian weekday)
function firstDayOfHijriMonth(hMonth: number, hYear: number): number {
  // Konversi hari ke-1 bulan Hijriah ke Gregorian lalu ambil weekday
  // Menggunakan algoritma sederhana
  const jd = Math.floor((11 * hYear + 3) / 30) + 354 * hYear + 30 * hMonth
    - Math.floor((hMonth - 1) / 2) + 1948440 - 385;
  const date = new Date((jd - 2440587.5) * 86400000);
  return date.getDay(); // 0=Min
}

// Peringatan per bulan Hijriah
const PERINGATAN: Record<number, { tanggal: number; nama: string }[]> = {
  1:  [{ tanggal: 1, nama: "Tahun Baru Hijriah" }, { tanggal: 10, nama: "Hari Asyura" }],
  3:  [{ tanggal: 12, nama: "Maulid Nabi SAW" }],
  7:  [{ tanggal: 27, nama: "Isra Mi'raj" }],
  8:  [{ tanggal: 15, nama: "Nisfu Sya'ban" }],
  9:  [{ tanggal: 1, nama: "Awal Ramadan" }, { tanggal: 17, nama: "Nuzulul Quran" }, { tanggal: 21, nama: "Lailatul Qadr (ganjil)" }],
  10: [{ tanggal: 1, nama: "Idul Fitri" }],
  12: [{ tanggal: 9, nama: "Wukuf Arafah" }, { tanggal: 10, nama: "Idul Adha" }],
};

const C = { bg: "#F2EDE4", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#7A9A9A", cream: "#EDE8DF" };

export default function kalenderhijriah() {
  const router = useRouter();
  const today = new Date();
  const todayHijri = toHijri(today);

  const [viewMonth, setViewMonth] = useState(todayHijri.month);
  const [viewYear, setViewYear]   = useState(todayHijri.year);

  const hijriMonthNames = ["Muharram","Safar","Rabi'ul Awwal","Rabi'ul Akhir","Jumadil Awwal","Jumadil Akhir","Rajab","Sya'ban","Ramadan","Syawal","Dzulqa'dah","Dzulhijjah"];

  function prevMonth() {
    if (viewMonth === 1) { setViewMonth(12); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 12) { setViewMonth(1); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  const daysInMonth = daysInHijriMonth(viewMonth);
  const firstDay    = firstDayOfHijriMonth(viewMonth, viewYear); // 0=Min
  // Shift agar Senin = kolom 0
  const offset = (firstDay + 6) % 7;

  const peringatan = PERINGATAN[viewMonth] ?? [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Kalender Hijriah</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>

        {/* ── Card Tanggal Hari Ini ── */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, marginBottom: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <View>
              <Text style={{ fontSize: 16, fontWeight: "800", color: C.textDk }}>Tanggal Hijriah Hari Ini</Text>
              <Text style={{ fontSize: 13, color: C.sub, marginTop: 2 }}>
                {HARI_FULL[today.getDay()]}, {today.getDate()} {BULAN_ID[today.getMonth()]} {today.getFullYear()}
              </Text>
            </View>
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: C.cream, alignItems: "center", justifyContent: "center" }}>
              <Calendar size={22} color={C.teal} strokeWidth={1.8} />
            </View>
          </View>
          <View style={{ backgroundColor: C.cream, borderRadius: 10, paddingVertical: 14, paddingHorizontal: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: C.textDk, textAlign: "center" }}>
              {HARI_FULL[today.getDay()]}, {toArabNum(todayHijri.day)} {todayHijri.monthName} {toArabNum(todayHijri.year)} H
            </Text>
          </View>
        </View>

        {/* ── Card Kalender Grid ── */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, marginBottom: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          {/* Navigasi bulan */}
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <TouchableOpacity onPress={prevMonth} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.cream, alignItems: "center", justifyContent: "center" }}>
              <ChevronLeft size={18} color={C.teal} strokeWidth={2} />
            </TouchableOpacity>
            <View style={{ alignItems: "center" }}>
              <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>{hijriMonthNames[viewMonth - 1]}</Text>
              <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>هـ {toArabNum(viewYear)}</Text>
            </View>
            <TouchableOpacity onPress={nextMonth} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.cream, alignItems: "center", justifyContent: "center" }}>
              <ChevronRight size={18} color={C.teal} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Header hari */}
          <View style={{ flexDirection: "row", marginTop: 14, marginBottom: 8 }}>
            {["Sen","Sel","Rab","Kam","Jum","Sab","Min"].map(h => (
              <Text key={h} style={{ flex: 1, textAlign: "center", fontSize: 12, fontWeight: "600", color: C.sub }}>{h}</Text>
            ))}
          </View>

          {/* Grid tanggal */}
          {(() => {
            const cells: (number | null)[] = Array(offset).fill(null);
            for (let d = 1; d <= daysInMonth; d++) cells.push(d);
            while (cells.length % 7 !== 0) cells.push(null);
            const rows: (number | null)[][] = [];
            for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
            return rows.map((row, ri) => (
              <View key={ri} style={{ flexDirection: "row", marginBottom: 4 }}>
                {row.map((d, ci) => {
                  const isToday = d === todayHijri.day && viewMonth === todayHijri.month && viewYear === todayHijri.year;
                  const hasEvent = d !== null && peringatan.some(p => p.tanggal === d);
                  return (
                    <View key={ci} style={{ flex: 1, alignItems: "center", paddingVertical: 4 }}>
                      {d !== null ? (
                        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: isToday ? C.teal : "transparent", alignItems: "center", justifyContent: "center" }}>
                          <Text style={{ fontSize: 13, color: isToday ? "#fff" : C.textDk, fontWeight: isToday ? "800" : "400" }}>
                            {toArabNum(d)}
                          </Text>
                        </View>
                      ) : <View style={{ width: 34, height: 34 }} />}
                      {hasEvent && !isToday && <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: "#E87722", marginTop: -3 }} />}
                    </View>
                  );
                })}
              </View>
            ));
          })()}
        </View>

        {/* ── Card Peringatan ── */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk, marginBottom: 12 }}>Peringatan Bulan Ini</Text>
          {peringatan.length === 0 ? (
            <Text style={{ color: C.sub, fontSize: 13 }}>Tidak ada peringatan bulan ini.</Text>
          ) : (
            peringatan.map((p, i) => (
              <View key={i} style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
                <Text style={{ fontSize: 14, color: C.teal, fontWeight: "700", width: 30 }}>{toArabNum(p.tanggal)}</Text>
                <Text style={{ fontSize: 14, color: C.textDk }}>{p.nama}</Text>
              </View>
            ))
          )}
          <Text style={{ fontSize: 11, color: C.sub, marginTop: 10, fontStyle: "italic" }}>
            Catatan: tanggal peringatan dapat berbeda sesuai penetapan resmi.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}