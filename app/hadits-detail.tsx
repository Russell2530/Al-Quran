import { useEffect, useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  StatusBar, ActivityIndicator, Share,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Bookmark, Share2, BookMarked } from "lucide-react-native";

type HaditsDetail = {
  id?: number;
  judul?: string;
  title?: string;
  arab: string;
  indo?: string;
  id_text?: string;
};

const C = { bg: "#F2EDE4", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#7A9A9A", cream: "#EDE8DF" };

export default function HaditsDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ index: string; data: string }>();

  const [detail, setDetail] = useState<HaditsDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Data dikirim via params sebagai JSON string
    if (params.data) {
      try {
        setDetail(JSON.parse(decodeURIComponent(params.data)));
      } catch {}
    }
    setLoading(false);
  }, []);

  async function handleShare() {
    if (!detail) return;
    const judul = detail.judul ?? detail.title ?? "Hadits";
    const indo  = detail.indo ?? detail.id_text ?? "";
    await Share.share({
      message: `${judul}\n\n${detail.arab}\n\nArtinya:\n${indo}\n\n— Quran Pesat`,
    });
  }

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={C.teal} />
      </SafeAreaView>
    );
  }

  if (!detail) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: C.sub }}>Data tidak ditemukan.</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
          <Text style={{ color: C.teal, fontWeight: "700" }}>← Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const judul = detail.judul ?? detail.title ?? `Hadits #${params.index}`;
  const indo  = detail.indo ?? detail.id_text ?? "";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: "800", color: C.textDk, flex: 1, textAlign: "center", marginHorizontal: 8 }} numberOfLines={1}>
          {judul}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={() => setIsSaved(!isSaved)} style={{ marginRight: 12 }}>
            <Bookmark size={20} color={C.teal} strokeWidth={1.8} fill={isSaved ? C.teal : "transparent"} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare}>
            <Share2 size={20} color={C.teal} strokeWidth={1.8} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 40 }}>

        {/* Badge judul */}
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          <View style={{ backgroundColor: C.teal, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, flexDirection: "row", alignItems: "center" }}>
            <BookMarked size={14} color="#fff" strokeWidth={1.8} style={{ marginRight: 6 }} />
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>{judul}</Text>
          </View>
        </View>

        {/* Card Arab */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 20, marginBottom: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: C.sub, letterSpacing: 1, marginBottom: 14 }}>MATAN HADITS</Text>
          <Text style={{ textAlign: "right", fontSize: 22, color: C.textDk, lineHeight: 42, fontFamily: "serif" }}>
            {detail.arab}
          </Text>
        </View>

        {/* Card Terjemahan */}
        {!!indo && (
          <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
            <Text style={{ fontSize: 11, fontWeight: "700", color: C.sub, letterSpacing: 1, marginBottom: 10 }}>TERJEMAHAN</Text>
            <Text style={{ fontSize: 14, color: "#3A4A4A", lineHeight: 24 }}>{indo}</Text>
          </View>
        )}

        {/* Tombol Bagikan */}
        <TouchableOpacity
          onPress={handleShare}
          style={{ backgroundColor: C.teal, borderRadius: 14, paddingVertical: 15, alignItems: "center", flexDirection: "row", justifyContent: "center" }}
        >
          <Share2 size={16} color="#fff" strokeWidth={2} style={{ marginRight: 8 }} />
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>Bagikan Hadits</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}