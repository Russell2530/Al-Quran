import { useEffect, useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  StatusBar, Share,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Bookmark, Share2, RefreshCw } from "lucide-react-native";

type DzikirDetail = {
  type: string;
  arab: string;
  indo: string;
  ulang: string;
};

const C = { bg: "#EDE8DF", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#7A9A9A", cream: "#E8E3DA" };

function typeLabel(type: string): string {
  if (type === "pagi") return "Dzikir Pagi";
  if (type === "sore") return "Dzikir Sore";
  if (type === "solat") return "Dzikir Setelah Sholat";
  return type.charAt(0).toUpperCase() + type.slice(1);
}

function typeColor(type: string): string {
  if (type === "pagi") return "#E87722";
  if (type === "sore") return "#4A7070";
  if (type === "solat") return "#5B8A8A";
  return "#4A7070";
}

export default function DzikirDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ index: string; data: string }>();

  const [detail, setDetail] = useState<DzikirDetail | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (params.data) {
      try { setDetail(JSON.parse(decodeURIComponent(params.data))); } catch {}
    }
  }, []);

  async function handleShare() {
    if (!detail) return;
    await Share.share({
      message: `${typeLabel(detail.type)}\n\n${detail.arab}\n\nArtinya:\n${detail.indo}\n\nDibaca: ${detail.ulang}\n\n— Quran Pesat`,
    });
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

  const maxCount = parseInt(detail.ulang.replace(/\D/g, ""), 100) || 100;
  const selesai  = counter >= maxCount;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: "800", color: C.textDk }}>{typeLabel(detail.type)}</Text>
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

        {/* Badge type */}
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          <View style={{ backgroundColor: typeColor(detail.type), borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 }}>
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>{typeLabel(detail.type)}</Text>
          </View>
          <View style={{ backgroundColor: C.white, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, marginLeft: 8, flexDirection: "row", alignItems: "center" }}>
            <RefreshCw size={12} color={C.teal} strokeWidth={2} style={{ marginRight: 4 }} />
            <Text style={{ color: C.teal, fontWeight: "700", fontSize: 13 }}>Dibaca {detail.ulang}</Text>
          </View>
        </View>

        {/* Card Arab */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 20, marginBottom: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: C.sub, letterSpacing: 1, marginBottom: 14 }}>LAFAZ</Text>
          <Text style={{ textAlign: "right", fontSize: 24, color: C.textDk, lineHeight: 44, fontFamily: "serif" }}>
            {detail.arab}
          </Text>
        </View>

        {/* Card Terjemahan */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: C.sub, letterSpacing: 1, marginBottom: 10 }}>ARTINYA</Text>
          <Text style={{ fontSize: 14, color: "#3A4A4A", lineHeight: 24 }}>{detail.indo}</Text>
        </View>

        {/* Counter dzikir */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1, alignItems: "center" }}>
          <Text style={{ fontSize: 11, fontWeight: "700", color: C.sub, letterSpacing: 1, marginBottom: 16 }}>PENGHITUNG DZIKIR</Text>

          {/* Lingkaran counter */}
          <TouchableOpacity
            onPress={() => !selesai && setCounter(c => c + 1)}
            activeOpacity={0.8}
            style={{
              width: 120, height: 120, borderRadius: 60,
              backgroundColor: selesai ? C.teal : C.cream,
              alignItems: "center", justifyContent: "center",
              marginBottom: 16,
              borderWidth: 3,
              borderColor: selesai ? C.teal : "#D4CFC7",
            }}
          >
            <Text style={{ fontSize: 36, fontWeight: "800", color: selesai ? "#fff" : C.teal }}>{counter}</Text>
            <Text style={{ fontSize: 12, color: selesai ? "#fff" : C.sub }}>/ {maxCount}</Text>
          </TouchableOpacity>

          <Text style={{ fontSize: 13, color: selesai ? C.teal : C.sub, fontWeight: selesai ? "700" : "400", marginBottom: 12 }}>
            {selesai ? "Alhamdulillah, dzikir selesai! ✓" : "Ketuk untuk menghitung"}
          </Text>

          <TouchableOpacity
            onPress={() => setCounter(0)}
            style={{ backgroundColor: C.cream, borderRadius: 10, paddingHorizontal: 20, paddingVertical: 8 }}
          >
            <Text style={{ color: C.teal, fontWeight: "700", fontSize: 13 }}>Reset</Text>
          </TouchableOpacity>
        </View>

        {/* Tombol Bagikan */}
        <TouchableOpacity
          onPress={handleShare}
          style={{ backgroundColor: C.teal, borderRadius: 14, paddingVertical: 15, alignItems: "center", flexDirection: "row", justifyContent: "center" }}
        >
          <Share2 size={16} color="#fff" strokeWidth={2} style={{ marginRight: 8 }} />
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>Bagikan Dzikir</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}