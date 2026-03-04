import { View, Text, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Shield } from "lucide-react-native";

const C = { bg: "#F2EDE4", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#6A7A7A" };

export default function PrivasiScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 12 }}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Privasi</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>

          {/* Judul card */}
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: "#EEF4F4", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
              <Shield size={22} color={C.teal} strokeWidth={1.6} />
            </View>
            <View>
              <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk }}>Kebijakan Privasi</Text>
              <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>Data tetap di perangkat kamu</Text>
            </View>
          </View>

          <Text style={{ fontSize: 14, color: C.sub, lineHeight: 22, marginBottom: 14 }}>
            Quran Pesat menyimpan data seperti bookmark, preferensi tajwid, dan pengaturan tampilan hanya di perangkat kamu. Kami tidak mengirimkan data tersebut ke server pihak ketiga.
          </Text>
          <Text style={{ fontSize: 14, color: C.sub, lineHeight: 22, marginBottom: 14 }}>
            Beberapa fitur membutuhkan koneksi internet (contoh: audio, artikel, tajwid berwarna). Data yang diambil hanya digunakan untuk menampilkan konten yang kamu minta.
          </Text>
          <Text style={{ fontSize: 14, color: C.sub, lineHeight: 22 }}>
            Jika ada pertanyaan terkait privasi, silakan hubungi tim kami melalui email dukungan.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}