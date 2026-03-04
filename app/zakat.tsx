import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StatusBar, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Calculator } from "lucide-react-native";

const C = { bg: "#F2EDE4", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#7A9A9A", cream: "#EDE8DF", resultBg: "#EAECEC" };
const NISAB_DEFAULT = 85_000_000; // default nisab 85gr emas ~Rp85jt

function formatRp(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}

export default function zakat() {
  const router = useRouter();

  const [harta, setHarta]   = useState("");
  const [nisab, setNisab]   = useState("");

  const hartaNum  = parseInt(harta.replace(/\D/g, ""), 10) || 0;
  const nisabNum  = parseInt(nisab.replace(/\D/g, ""), 10) || NISAB_DEFAULT;
  const zakatNum  = hartaNum >= nisabNum ? Math.floor(hartaNum * 0.025) : 0;
  const memenuhi  = hartaNum >= nisabNum && hartaNum > 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Zakat Calculator</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>

        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>

          {/* Judul card */}
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: C.cream, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
              <Calculator size={22} color={C.teal} strokeWidth={1.6} />
            </View>
            <View>
              <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk }}>Hitung Zakat Mal</Text>
              <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>Masukkan total harta dan nisab (opsional).</Text>
            </View>
          </View>

          {/* Input Total Harta */}
          <Text style={{ fontSize: 13, color: C.sub, marginBottom: 6 }}>Total Harta (IDR)</Text>
          <TextInput
            value={harta}
            onChangeText={(t) => setHarta(t.replace(/\D/g, ""))}
            placeholder="Contoh: 15000000"
            placeholderTextColor="#C0BEBE"
            keyboardType="numeric"
            style={{ backgroundColor: C.cream, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: C.textDk, marginBottom: 16 }}
          />

          {/* Input Nisab */}
          <Text style={{ fontSize: 13, color: C.sub, marginBottom: 6 }}>Nisab (IDR) - opsional</Text>
          <TextInput
            value={nisab}
            onChangeText={(t) => setNisab(t.replace(/\D/g, ""))}
            placeholder="Contoh: 85000000"
            placeholderTextColor="#C0BEBE"
            keyboardType="numeric"
            style={{ backgroundColor: C.cream, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: C.textDk, marginBottom: 16 }}
          />

          {/* Hasil */}
          <View style={{ backgroundColor: C.resultBg, borderRadius: 12, padding: 16, marginBottom: 16 }}>
            <Text style={{ fontSize: 13, color: C.sub, marginBottom: 6 }}>Estimasi zakat (2.5%)</Text>
            <Text style={{ fontSize: 28, fontWeight: "800", color: C.teal, marginBottom: 4 }}>
              {formatRp(zakatNum)}
            </Text>
            <Text style={{ fontSize: 12, color: C.sub }}>
              {hartaNum === 0
                ? "Belum memenuhi nisab atau belum ada data harta."
                : memenuhi
                ? `Harta ${formatRp(hartaNum)} ≥ Nisab ${formatRp(nisabNum)} → wajib zakat`
                : `Harta ${formatRp(hartaNum)} < Nisab ${formatRp(nisabNum)} → belum wajib zakat`}
            </Text>
          </View>

          {/* Tombol Reset */}
          {(harta || nisab) ? (
            <TouchableOpacity
              onPress={() => { setHarta(""); setNisab(""); }}
              style={{ backgroundColor: C.cream, borderRadius: 10, paddingVertical: 12, alignItems: "center", marginBottom: 14 }}
            >
              <Text style={{ color: C.teal, fontWeight: "700", fontSize: 14 }}>Reset</Text>
            </TouchableOpacity>
          ) : null}

          {/* Catatan */}
          <Text style={{ fontSize: 12, color: C.sub, lineHeight: 18 }}>
            Catatan: Nisab mengikuti harga emas 85 gram. Masukkan nisab sesuai harga emas hari ini untuk hasil lebih akurat.
          </Text>
        </View>

        {/* Info tambahan */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, marginTop: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 14, fontWeight: "800", color: C.textDk, marginBottom: 10 }}>Cara Hitung Zakat Mal</Text>
          {[
            "Hitung total harta yang dimiliki selama 1 tahun (haul)",
            "Bandingkan dengan nisab (setara 85gr emas)",
            "Jika harta ≥ nisab, zakat = 2.5% × total harta",
            "Bayarkan zakat sebelum haul berikutnya",
          ].map((t, i) => (
            <View key={i} style={{ flexDirection: "row", marginBottom: 8 }}>
              <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: C.cream, alignItems: "center", justifyContent: "center", marginRight: 10, marginTop: 1 }}>
                <Text style={{ fontSize: 11, fontWeight: "700", color: C.teal }}>{i + 1}</Text>
              </View>
              <Text style={{ fontSize: 13, color: "#3A4A4A", flex: 1, lineHeight: 20 }}>{t}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}