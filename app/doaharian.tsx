import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, RefreshCw, Search, Star } from "lucide-react-native";

// ─── Types ───────────────────────────────────────────────
type Doa = {
  id: number;
  judul: string;
  arab: string;
  latin: string;
  terjemah: string;
};

// ─── Card Doa ────────────────────────────────────────────
function DoaCard({
  doa,
  index,
  isFavorit,
  onToggleFavorit,
  onPress,
}: {
  doa: Doa;
  index: number;
  isFavorit: boolean;
  onToggleFavorit: () => void;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginHorizontal: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 6,
        elevation: 1,
      }}
    >
      {/* Baris atas: judul + bintang + nomor */}
      <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 15, fontWeight: "800", color: "#1C2828", flex: 1, marginRight: 8 }}>
          {doa.judul}
        </Text>
        <View style={{ alignItems: "center" }}>
          <TouchableOpacity
            onPress={onToggleFavorit}
            style={{
              width: 34, height: 34, borderRadius: 17,
              backgroundColor: isFavorit ? "#FFF8E1" : "#F2EDE4",
              alignItems: "center", justifyContent: "center",
              marginBottom: 6,
            }}
          >
            <Star
              size={16}
              color={isFavorit ? "#FFD700" : "#9AACAC"}
              strokeWidth={isFavorit ? 0 : 1.8}
              fill={isFavorit ? "#FFD700" : "transparent"}
            />
          </TouchableOpacity>
          <View style={{ width: 34, height: 26, borderRadius: 8, backgroundColor: "#F2EDE4", alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontSize: 11, fontWeight: "700", color: "#7A9A9A" }}>#{index + 1}</Text>
          </View>
        </View>
      </View>

      {/* Teks Arab */}
      {/* Teks Arab */}
        <Text
        style={{
            textAlign: "right",
            fontSize: 18,
            color: "#1C2828",
            lineHeight: 34,
            fontFamily: "serif",
            marginTop: 12,
            marginBottom: 10,
        }}
        >
        {doa.arab}
        </Text>

        {/* Latin */}
        {!!doa.latin && (
        <Text style={{ fontSize: 13, color: "#4A7070", fontStyle: "italic", lineHeight: 20, marginBottom: 8 }}>
            {doa.latin}
        </Text>
        )}

        {/* Arti */}
        <Text style={{ fontSize: 13, color: "#5A6A6A", lineHeight: 20 }}>
        {doa.terjemah}
        </Text>
    </View>
    </TouchableOpacity>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function DoaHarianScreen() {
  const router = useRouter();

  const [allDoa, setAllDoa] = useState<Doa[]>([]);
  const [filtered, setFiltered] = useState<Doa[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"semua" | "favorit">("semua");
  const [favorit, setFavorit] = useState<number[]>([]);

  useEffect(() => {
    fetchDoa();
  }, []);

  useEffect(() => {
    applyFilter(search, activeTab);
  }, [search, activeTab, allDoa, favorit]);

  async function fetchDoa() {
    setLoading(true);
    try {
      const res = await fetch("https://open-api.my.id/api/doa");
      const json = await res.json();
      // API bisa return array langsung atau { data: [...] }
      const data: Doa[] = Array.isArray(json) ? json : json.data ?? [];
      setAllDoa(data);
      setFiltered(data);
    } catch (e) {
      console.error("Fetch doa error:", e);
    } finally {
      setLoading(false);
    }
  }

  function applyFilter(q: string, tab: "semua" | "favorit") {
    let base = tab === "favorit" ? allDoa.filter((d) => favorit.includes(d.id)) : allDoa;
    if (q.trim()) {
      const lower = q.toLowerCase();
      base = base.filter(
        (d) =>
            d.judul.toLowerCase().includes(lower) ||
            d.terjemah.toLowerCase().includes(lower) ||
            d.latin.toLowerCase().includes(lower)
        );
    }
    setFiltered(base);
  }

  function toggleFavorit(id: number) {
    setFavorit((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F2EDE4" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2EDE4" />

      {/* ── Header ── */}
      <View
        style={{
          flexDirection: "row", alignItems: "center", justifyContent: "space-between",
          paddingHorizontal: 16, paddingVertical: 14,
          borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7",
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: "#1C2828" }}>Doa Harian</Text>
        <TouchableOpacity onPress={fetchDoa}>
          <RefreshCw size={20} color="#4A7070" strokeWidth={1.8} />
        </TouchableOpacity>
      </View>

      {/* ── Search bar ── */}
      <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10 }}>
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 50,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
            paddingVertical: 11,
            borderWidth: 1,
            borderColor: "#E8E3DA",
          }}
        >
          <Search size={16} color="#9AACAC" strokeWidth={1.8} style={{ marginRight: 8 }} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Cari judul, arti, latin..."
            placeholderTextColor="#9AACAC"
            style={{ flex: 1, fontSize: 14, color: "#1C2828", padding: 0 }}
          />
        </View>
      </View>

      {/* ── Tab Semua / Favorit ── */}
      <View style={{ flexDirection: "row", paddingHorizontal: 16, marginBottom: 14, gap: 8 }}>
        <TouchableOpacity
          onPress={() => setActiveTab("semua")}
          style={{
            backgroundColor: activeTab === "semua" ? "#4A7070" : "#fff",
            borderRadius: 50,
            paddingHorizontal: 20,
            paddingVertical: 9,
            borderWidth: 1,
            borderColor: activeTab === "semua" ? "#4A7070" : "#D4CFC7",
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "600", color: activeTab === "semua" ? "#fff" : "#4A7070" }}>
            Semua
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab("favorit")}
          style={{
            backgroundColor: activeTab === "favorit" ? "#4A7070" : "#fff",
            borderRadius: 50,
            paddingHorizontal: 20,
            paddingVertical: 9,
            borderWidth: 1,
            borderColor: activeTab === "favorit" ? "#4A7070" : "#D4CFC7",
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "600", color: activeTab === "favorit" ? "#fff" : "#4A7070" }}>
            Favorit ({favorit.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── List ── */}
      {loading ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#4A7070" />
          <Text style={{ color: "#7A8A8A", marginTop: 12 }}>Memuat doa...</Text>
        </View>
      ) : filtered.length === 0 ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Star size={36} color="#D4CFC7" strokeWidth={1.5} />
          <Text style={{ color: "#9AACAC", marginTop: 12, fontSize: 14 }}>
            {activeTab === "favorit" ? "Belum ada doa favorit" : "Doa tidak ditemukan"}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item, index }) => (
            <DoaCard
              doa={item}
              index={index}
              isFavorit={favorit.includes(item.id)}
              onToggleFavorit={() => toggleFavorit(item.id)}
              onPress={() => router.push(`/doa-detail?id=${item.id}`)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 4, paddingBottom: 40 }}
        />
      )}
    </SafeAreaView>
  );
}