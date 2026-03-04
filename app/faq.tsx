import { View, Text, ScrollView, TouchableOpacity, StatusBar, Linking, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, HelpCircle, Mail } from "lucide-react-native";

const C = { bg: "#F2EDE4", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#6A7A7A" };

const FAQ = [
  {
    q: "Kenapa jadwal sholat tidak muncul?",
    a: "Pastikan lokasi sudah diizinkan dan pilih provinsi serta kab/kota di pengaturan.",
  },
  {
    q: "Tajwid berwarna tidak tampil?",
    a: "Aktifkan Warna Tajwid di pengaturan Al-Qur'an dan pastikan perangkat online untuk unduh data pertama kali.",
  },
  {
    q: "Audio tidak terdengar?",
    a: "Pastikan volume perangkat aktif dan koneksi internet stabil untuk streaming audio.",
  },
  {
    q: "Kenapa font Arab berbeda?",
    a: "Kamu bisa mengatur ukuran font Arab di Pengaturan > Tampilan.",
  },
  {
    q: "Bagaimana cara bookmark ayat?",
    a: "Tekan lama pada ayat yang ingin disimpan, lalu pilih ikon bookmark yang muncul.",
  },
  {
    q: "Kompas kiblat tidak akurat?",
    a: "Jauhkan ponsel dari benda logam dan kalibrasi kompas dengan memutar ponsel.",
  },
];

export default function FaqScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 12 }}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Bantuan & FAQ</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>

        {/* Card FAQ */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, marginBottom: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>

          {/* Judul card */}
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 18 }}>
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: "#EEF4F4", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
              <HelpCircle size={22} color={C.teal} strokeWidth={1.6} />
            </View>
            <View>
              <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk }}>Pertanyaan Umum</Text>
              <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>Temukan jawaban cepat di bawah ini</Text>
            </View>
          </View>

          {/* List FAQ */}
          {FAQ.map((item, i) => (
            <View key={i} style={{ marginBottom: i < FAQ.length - 1 ? 16 : 0 }}>
              <Text style={{ fontSize: 14, fontWeight: "700", color: C.textDk, marginBottom: 4 }}>
                {item.q}
              </Text>
              <Text style={{ fontSize: 13, color: C.sub, lineHeight: 20 }}>
                {item.a}
              </Text>
            </View>
          ))}
        </View>

        {/* Card Kontak */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk, marginBottom: 4 }}>Masih butuh bantuan?</Text>
          <Text style={{ fontSize: 13, color: C.sub, marginBottom: 16 }}>
            Hubungi kami lewat email untuk pertanyaan atau saran.
          </Text>
          <TouchableOpacity
            onPress={async () => {
            const url = "mailto:support@itxpro.id?subject=Bantuan%20Quran%20Pesat";
            const canOpen = await Linking.canOpenURL(url);
            if (canOpen) {
                Linking.openURL(url);
            } else {
                Alert.alert(
                "Tidak ada aplikasi email",
                "Silakan kirim email manual ke: support@itxpro.id",
                [{ text: "OK" }]
                );
            }
            }}
            style={{ backgroundColor: C.teal, borderRadius: 12, paddingVertical: 15, alignItems: "center", flexDirection: "row", justifyContent: "center" }}
          >
            <Mail size={16} color="#fff" strokeWidth={2} style={{ marginRight: 8 }} />
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>Kirim Email</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}