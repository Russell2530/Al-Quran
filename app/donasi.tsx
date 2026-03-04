import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Linking,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Share2, Trophy, Heart, ExternalLink } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ─── Types ───────────────────────────────────────────────
type Donatur = {
  nama: string;
  nominal: number;
  pesan: string;
  tanggal: string;
};

// ─── Konstanta ───────────────────────────────────────────
const SAWERIA_URL = "https://saweria.co/itxpro";
const TARGET      = 100_000_000;
const STORAGE_KEY = "donasi_leaderboard";

// Format Rupiah
function formatRp(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}

// Format tanggal
function formatTgl(iso: string): string {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

// Medal warna
function medalColor(i: number): string {
  if (i === 0) return "#FFD700";
  if (i === 1) return "#C0C0C0";
  if (i === 2) return "#CD7F32";
  return "#9AACAC";
}

// ─── Main Screen ─────────────────────────────────────────
export default function donasi() {
  const router = useRouter();

  const [leaderboard, setLeaderboard] = useState<Donatur[]>([]);
  const [totalTerkumpul, setTotalTerkumpul] = useState(0);
  const [showModal, setShowModal] = useState(false);

  // Form donasi manual
  const [formNama, setFormNama] = useState("");
  const [formNominal, setFormNominal] = useState("");
  const [formPesan, setFormPesan] = useState("");

  // ── Load leaderboard dari storage ──
  useEffect(() => {
    loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data: Donatur[] = JSON.parse(raw);
        setLeaderboard(data);
        setTotalTerkumpul(data.reduce((s, d) => s + d.nominal, 0));
      }
    } catch (e) {
      console.error(e);
    }
  }

  async function simpanDonasi() {
    const nominal = parseInt(formNominal.replace(/\D/g, ""), 10);
    if (!formNama.trim()) { Alert.alert("Nama tidak boleh kosong"); return; }
    if (!nominal || nominal < 1000) { Alert.alert("Nominal minimal Rp1.000"); return; }

    const baru: Donatur = {
      nama: formNama.trim(),
      nominal,
      pesan: formPesan.trim(),
      tanggal: new Date().toISOString(),
    };

    const updated = [...leaderboard, baru]
      .sort((a, b) => b.nominal - a.nominal)
      .slice(0, 50); // max 50 donatur

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setLeaderboard(updated);
      setTotalTerkumpul(updated.reduce((s, d) => s + d.nominal, 0));
      setShowModal(false);
      setFormNama(""); setFormNominal(""); setFormPesan("");
      Alert.alert("Terima kasih!", `${baru.nama}, jazakumullah khairan atas dukunganmu!`);
    } catch (e) {
      Alert.alert("Gagal menyimpan data");
    }
  }

  const progress = Math.min(totalTerkumpul / TARGET, 1);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2EDE4" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2EDE4" />

      {/* ── Header ── */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: "#1C2828" }}>Dukung Developer</Text>
        <TouchableOpacity onPress={() => Linking.openURL(SAWERIA_URL)}>
          <Share2 size={20} color="#4A7070" strokeWidth={1.8} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* ── Milestone Card ── */}
        <View style={{ margin: 16, backgroundColor: "#fff", borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 }}>
          <Text style={{ fontSize: 16, fontWeight: "800", color: "#1C2828", marginBottom: 4 }}>Milestone Dukungan</Text>
          <Text style={{ fontSize: 13, color: "#7A9A9A", marginBottom: 16, lineHeight: 19 }}>
            Quran Pesat adalah aplikasi gratis tanpa iklan yang dibuat dengan penuh cinta
          </Text>

          {/* Progress bar */}
          <View style={{ backgroundColor: "#F0EDE8", borderRadius: 8, padding: 14, borderWidth: 1, borderColor: "#E0DAD0", marginBottom: 10 }}>
            <Text style={{ fontSize: 14, color: "#1C2828", marginBottom: 10 }}>
              Bayar server dan akomodasi
            </Text>
            <View style={{ height: 10, backgroundColor: "#E8E3DA", borderRadius: 5, overflow: "hidden", marginBottom: 8 }}>
              <View style={{ width: `${progress * 100}%`, height: "100%", backgroundColor: "#4A7070", borderRadius: 5 }} />
            </View>
            <Text style={{ fontSize: 13, color: "#4A5A5A" }}>
              {formatRp(totalTerkumpul)} / {formatRp(TARGET)}
            </Text>
          </View>
        </View>

        {/* ── Section Saweria ── */}
        <Text style={{ paddingHorizontal: 16, fontSize: 11, fontWeight: "700", color: "#9AACAC", letterSpacing: 1, marginBottom: 10 }}>
          DUKUNGAN VIA SAWERIA
        </Text>

        <View style={{ marginHorizontal: 16, backgroundColor: "#fff", borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 2, marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "800", color: "#1C2828", marginBottom: 4 }}>Scan QR atau buka Saweria</Text>
          <Text style={{ fontSize: 13, color: "#7A9A9A", marginBottom: 16 }}>
            Semua dukungan akan masuk langsung ke halaman Saweria.
          </Text>

          {/* QR Code */}
          <View style={{ alignItems: "center", marginBottom: 16 }}>
            <Image
              source={require("../assets/images/sawer.png")}
              style={{ width: 220, height: 220, resizeMode: "contain", borderRadius: 12 }}
            />
          </View>

          {/* Tombol Buka Saweria */}
          <TouchableOpacity
            onPress={() => Linking.openURL(SAWERIA_URL)}
            style={{ backgroundColor: "#4A7070", borderRadius: 12, paddingVertical: 15, alignItems: "center", flexDirection: "row", justifyContent: "center" }}
          >
            <ExternalLink size={16} color="#fff" strokeWidth={2} style={{ marginRight: 8 }} />
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>Buka Saweria</Text>
          </TouchableOpacity>
        </View>

        {/* ── Catatan ── */}
        <View style={{ marginHorizontal: 16, backgroundColor: "#fff", borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 2, marginBottom: 16 }}>
          <Text style={{ fontSize: 15, fontWeight: "800", color: "#1C2828", marginBottom: 10 }}>Catatan Development & Transparansi</Text>
          {[
            "Ini dukungan untuk developer, bukan penggalangan donasi lembaga.",
            "Penyaluran ke pihak lain sepenuhnya keputusan pribadi developer.",
          ].map((t, i) => (
            <Text key={i} style={{ fontSize: 13, color: "#5A6A6A", lineHeight: 20, marginBottom: 4 }}>
              {i + 1}. {t}
            </Text>
          ))}
        </View>

        {/* ── Leaderboard ── */}
        <View style={{ marginHorizontal: 16, backgroundColor: "#fff", borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Trophy size={18} color="#FFD700" strokeWidth={2} style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 15, fontWeight: "800", color: "#1C2828" }}>Leaderboard Dukungan</Text>
            </View>
            {/* Tombol tambah donasi manual */}
            <TouchableOpacity
              onPress={() => setShowModal(true)}
              style={{ backgroundColor: "#EEF4F4", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 }}
            >
              <Text style={{ fontSize: 12, color: "#4A7070", fontWeight: "700" }}>+ Catat</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 13, color: "#7A9A9A", marginBottom: 16 }}>
            Terima kasih untuk para pendukung teratas.
          </Text>

          {leaderboard.length === 0 ? (
  <View style={{ alignItems: "center", paddingVertical: 24 }}>
    <Heart size={32} color="#D4CFC7" strokeWidth={1.5} />
    <Text style={{ color: "#9AACAC", marginTop: 10, fontSize: 13 }}>Belum ada donatur. Jadilah yang pertama!</Text>
    <TouchableOpacity
      onPress={() => setShowModal(true)}
      style={{ marginTop: 14, backgroundColor: "#4A7070", borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 }}
    >
      <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>Dukung Sekarang</Text>
    </TouchableOpacity>
  </View>
            ) : (
            leaderboard.map((d, i) => (
                <View key={i} style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                borderBottomWidth: i < leaderboard.length - 1 ? 0.5 : 0,
                borderBottomColor: "#F0EDE8",
                }}>
                {/* Rank badge */}
                <View style={{
                    width: 36, height: 36, borderRadius: 18,
                    backgroundColor: i === 0 ? "#FFF8E1" : i === 1 ? "#F5F5F5" : i === 2 ? "#FBE9E7" : "#F2EDE4",
                    alignItems: "center", justifyContent: "center", marginRight: 12,
                }}>
                    <Text style={{ fontSize: 16 }}>
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}`}
                    </Text>
                </View>

                {/* Nama + pesan + tanggal */}
                <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: "700", color: "#1C2828" }}>{d.nama}</Text>
                    {!!d.pesan && (
                    <Text style={{ fontSize: 11, color: "#9AACAC", fontStyle: "italic", marginTop: 2 }} numberOfLines={1}>
                        "{d.pesan}"
                    </Text>
                    )}
                    <Text style={{ fontSize: 11, color: "#C0BEBE", marginTop: 2 }}>{formatTgl(d.tanggal)}</Text>
                </View>

                {/* Nominal */}
                <View style={{ alignItems: "flex-end" }}>
                    <Text style={{ fontSize: 14, fontWeight: "800", color: "#4A7070" }}>{formatRp(d.nominal)}</Text>
                </View>
                </View>
            ))
            )}
        </View>

      </ScrollView>

      {/* ── Modal Catat Donasi ── */}
      <Modal visible={showModal} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}>
          <View style={{ backgroundColor: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 }}>
            <Text style={{ fontSize: 18, fontWeight: "800", color: "#1C2828", marginBottom: 4 }}>Catat Dukunganmu</Text>
            <Text style={{ fontSize: 13, color: "#9AACAC", marginBottom: 20 }}>
              Sudah transfer via Saweria? Catat namamu di leaderboard!
            </Text>

            <Text style={{ fontSize: 13, fontWeight: "600", color: "#4A5A5A", marginBottom: 6 }}>Nama</Text>
            <TextInput
              value={formNama}
              onChangeText={setFormNama}
              placeholder="Nama kamu"
              placeholderTextColor="#C0CCCC"
              style={{ backgroundColor: "#F2EDE4", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: "#1C2828", marginBottom: 14 }}
            />

            <Text style={{ fontSize: 13, fontWeight: "600", color: "#4A5A5A", marginBottom: 6 }}>Nominal (Rp)</Text>
            <TextInput
              value={formNominal}
              onChangeText={setFormNominal}
              placeholder="Contoh: 50000"
              placeholderTextColor="#C0CCCC"
              keyboardType="numeric"
              style={{ backgroundColor: "#F2EDE4", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: "#1C2828", marginBottom: 14 }}
            />

            <Text style={{ fontSize: 13, fontWeight: "600", color: "#4A5A5A", marginBottom: 6 }}>Pesan (opsional)</Text>
            <TextInput
              value={formPesan}
              onChangeText={setFormPesan}
              placeholder="Pesan untuk developer..."
              placeholderTextColor="#C0CCCC"
              style={{ backgroundColor: "#F2EDE4", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: "#1C2828", marginBottom: 20 }}
            />

            <TouchableOpacity
              onPress={simpanDonasi}
              style={{ backgroundColor: "#4A7070", borderRadius: 12, paddingVertical: 15, alignItems: "center", marginBottom: 10 }}
            >
              <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>Simpan ke Leaderboard</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowModal(false)} style={{ alignItems: "center", paddingVertical: 10 }}>
              <Text style={{ color: "#9AACAC", fontSize: 14 }}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}