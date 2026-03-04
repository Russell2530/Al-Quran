import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Share,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Star, Share2, BookOpen } from "lucide-react-native";

type DoaDetail = {
  id: number;
  doa: string;
  arab: string;
  latin: string;
  terjemah: string;
};

export default function DoaDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [detail, setDetail] = useState<DoaDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorit, setIsFavorit] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`https://open-api.my.id/api/doa/${id}`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((json) => {
        const data: DoaDetail = Array.isArray(json) ? json[0] : json?.data ?? json;
        setDetail(data);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleShare() {
    if (!detail) return;
    await Share.share({
      message: `${detail.doa}\n\n${detail.arab}\n\n${detail.latin}\n\nArtinya:\n${detail.terjemah}\n\n— Quran Pesat`,
    });
  }

  // Loading
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F2EDE4", alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#4A7070" />
        <Text style={{ color: "#7A8A8A", marginTop: 12 }}>Memuat doa...</Text>
      </SafeAreaView>
    );
  }

  // Error
  if (error || !detail) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F2EDE4", alignItems: "center", justifyContent: "center", paddingHorizontal: 24 }}>
        <Text style={{ color: "#7A8A8A", textAlign: "center" }}>{error ?? "Data tidak ditemukan."}</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
          <Text style={{ color: "#4A7070", fontWeight: "700" }}>← Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2EDE4" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2EDE4" />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: "800", color: "#1C2828", flex: 1, textAlign: "center", marginHorizontal: 8 }} numberOfLines={1}>
          {detail.doa}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={() => setIsFavorit(!isFavorit)} style={{ marginRight: 12 }}>
            <Star
              size={20}
              color={isFavorit ? "#FFD700" : "#9AACAC"}
              strokeWidth={isFavorit ? 0 : 1.8}
              fill={isFavorit ? "#FFD700" : "transparent"}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare}>
            <Share2 size={20} color="#4A7070" strokeWidth={1.8} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 40 }}>

        {/* Badge judul */}
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
          <View style={{ backgroundColor: "#4A7070", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, flexDirection: "row", alignItems: "center" }}>
            <BookOpen size={14} color="#fff" strokeWidth={1.8} style={{ marginRight: 6 }} />
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>{detail.doa}</Text>
          </View>
        </View>

        {/* Card Arab */}
        <View style={{ backgroundColor: "#fff", borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: "#9AACAC", letterSpacing: 1, marginBottom: 14 }}>LAFAZ</Text>
          <Text style={{ textAlign: "right", fontSize: 26, color: "#1C2828", lineHeight: 46, fontFamily: "serif" }}>
            {detail.arab}
          </Text>
        </View>

        {/* Card Latin */}
        <View style={{ backgroundColor: "#fff", borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: "#9AACAC", letterSpacing: 1, marginBottom: 10 }}>LATIN</Text>
          <Text style={{ fontSize: 15, color: "#4A7070", fontStyle: "italic", lineHeight: 26 }}>
            {detail.latin}
          </Text>
        </View>

        {/* Card Arti */}
        <View style={{ backgroundColor: "#fff", borderRadius: 16, padding: 20, marginBottom: 24, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: "#9AACAC", letterSpacing: 1, marginBottom: 10 }}>ARTINYA</Text>
          <Text style={{ fontSize: 14, color: "#3A4A4A", lineHeight: 24 }}>
            {detail.terjemah    }
          </Text>
        </View>

        {/* Tombol bagikan */}
        <TouchableOpacity
          onPress={handleShare}
          style={{ backgroundColor: "#4A7070", borderRadius: 14, paddingVertical: 15, alignItems: "center", flexDirection: "row", justifyContent: "center" }}
        >
          <Share2 size={16} color="#fff" strokeWidth={2} style={{ marginRight: 8 }} />
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>Bagikan Doa</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}