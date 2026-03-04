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
import { ChevronLeft, Search, RefreshCw } from "lucide-react-native";

// ─── Types ───────────────────────────────────────────────
type Asma = {
  urutan: number;
  latin: string;
  arab: string;
  arti: string;
};

// ─── Card Item ───────────────────────────────────────────
function AsmaCard({ item }: { item: Asma }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 14,
        padding: 12,
        margin: 5,
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 1,
        minHeight: 140,
      }}
    >
      {/* Nomor urut */}
      <Text style={{ fontSize: 12, color: "#9AACAC", marginBottom: 6 }}>
        {item.urutan}
      </Text>

      {/* Teks Arab */}
      <Text
        style={{
          textAlign: "right",
          fontSize: 22,
          color: "#1C2828",
          fontFamily: "serif",
          lineHeight: 34,
          marginBottom: 10,
        }}
      >
        {item.arab}
      </Text>

      {/* Nama Latin */}
      <Text style={{ fontSize: 13, fontWeight: "700", color: "#1C2828", marginBottom: 4 }}>
        {item.latin}
      </Text>

      {/* Arti - max 2 baris */}
      <Text
        style={{ fontSize: 12, color: "#7A8A8A", lineHeight: 17 }}
        numberOfLines={3}
      >
        {item.arti}
      </Text>
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function asmaulhusna() {
  const router = useRouter();

  const [allData, setAllData] = useState<Asma[]>([]);
  const [filtered, setFiltered] = useState<Asma[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  function fetchData() {
    setLoading(true);
    fetch("https://asmaul-husna-api.vercel.app/api/all")
      .then((r) => r.json())
      .then((res) => {
        const data: Asma[] = res.data ?? [];
        setAllData(data);
        setFiltered(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { fetchData(); }, []);

  function handleSearch(text: string) {
    setSearch(text);
    if (!text.trim()) {
      setFiltered(allData);
      return;
    }
    const q = text.toLowerCase();
    setFiltered(
      allData.filter(
        (a) =>
          a.latin.toLowerCase().includes(q) ||
          a.arab.includes(text) ||
          a.arti.toLowerCase().includes(q)
      )
    );
  }

  // Render 3 kolom dengan FlatList numColumns
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

      {/* ── Header ── */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 12,
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>

        <Text style={{ fontSize: 18, fontWeight: "800", color: "#1C2828" }}>
          Asmaul Husna
        </Text>

        <TouchableOpacity onPress={fetchData}>
          <RefreshCw size={20} color="#4A7070" strokeWidth={1.8} />
        </TouchableOpacity>
      </View>

      {/* ── Search Bar ── */}
      <View style={{ paddingHorizontal: 16, marginBottom: 14 }}>
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 50,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
            paddingVertical: 11,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 6,
            elevation: 2,
          }}
        >
          <Search size={16} color="#9AACAC" style={{ marginRight: 10 }} />
          <TextInput
            value={search}
            onChangeText={handleSearch}
            placeholder="Cari arab, latin, arti..."
            placeholderTextColor="#9AACAC"
            style={{ flex: 1, fontSize: 14, color: "#1C2828", padding: 0 }}
          />
        </View>
      </View>

      {/* ── Grid ── */}
      {loading ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#4A7070" />
          <Text style={{ color: "#7A8A8A", marginTop: 12 }}>Memuat Asmaul Husna...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.urutan)}
          numColumns={3}
          renderItem={({ item }) => <AsmaCard item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 11, paddingBottom: 40 }}
          ListEmptyComponent={
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 60 }}>
              <Text style={{ fontSize: 36, marginBottom: 12 }}>🔍</Text>
              <Text style={{ color: "#9AACAC", fontSize: 14 }}>Tidak ditemukan</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}