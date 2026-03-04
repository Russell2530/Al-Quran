import { useEffect, useState } from "react";
import {
  View, Text, FlatList, TouchableOpacity,
  StatusBar, ActivityIndicator, TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Search, Bookmark } from "lucide-react-native";

// ─── Types ───────────────────────────────────────────────
type Hadits = {
  id?: number;
  judul?: string;
  title?: string;
  arab: string;
  indo?: string;
  id_text?: string;
};

const C = {
  bg: "#F2EDE4", teal: "#4A7070", white: "#fff",
  textDk: "#1C2828", sub: "#7A9A9A", cream: "#EDE8DF",
};

// ─── Card Hadits ─────────────────────────────────────────
function HaditsCard({
  item, index, isSaved, onToggleSave, onPress
}: {
  onPress: () => void;
  item: Hadits; index: number; isSaved: boolean; onToggleSave: () => void;
}) {
  const judul = item.judul ?? item.title ?? `Hadits #${index + 1}`;
  const indo  = item.indo ?? item.id_text ?? "";

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
    >
    <View style={{
      backgroundColor: C.white, borderRadius: 16, padding: 16,
      marginHorizontal: 16, marginBottom: 12,
      shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
    }}>
      {/* Baris judul + nomor */}
      <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
        <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk, flex: 1, marginRight: 8 }}>
          {judul}
        </Text>
        <View style={{ backgroundColor: C.cream, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
          <Text style={{ fontSize: 12, fontWeight: "700", color: C.sub }}>#{index + 1}</Text>
        </View>
      </View>

      {/* Teks Arab */}
      <Text style={{
        textAlign: "right", fontSize: 18, color: C.textDk,
        lineHeight: 34, fontFamily: "serif", marginBottom: 10,
      }} numberOfLines={3}>
        {item.arab}
      </Text>


      {/* Tombol Simpan */}
      <View style={{ alignItems: "flex-end" }}>
        <TouchableOpacity
          onPress={onToggleSave}
          style={{
            flexDirection: "row", alignItems: "center",
            backgroundColor: isSaved ? "#EEF4F4" : C.cream,
            borderRadius: 8, paddingHorizontal: 12, paddingVertical: 7,
            borderWidth: isSaved ? 1 : 0,
            borderColor: isSaved ? C.teal : "transparent",
          }}
        >
          <Bookmark
            size={14} color={C.teal} strokeWidth={1.8}
            fill={isSaved ? C.teal : "transparent"}
            style={{ marginRight: 6 }}
          />
          <Text style={{ fontSize: 12, color: C.teal, fontWeight: "600" }}>
            {isSaved ? "Tersimpan" : "Simpan"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
    </TouchableOpacity>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function hadits() {
  const router = useRouter();

  const [allData, setAllData]   = useState<Hadits[]>([]);
  const [filtered, setFiltered] = useState<Hadits[]>([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState("");
  const [saved, setSaved]       = useState<number[]>([]);

  useEffect(() => { fetchHadits(); }, []);

  useEffect(() => {
    if (!search.trim()) { setFiltered(allData); return; }
    const q = search.toLowerCase();
    setFiltered(allData.filter((h) => {
      const judul = (h.judul ?? h.title ?? "").toLowerCase();
      const indo  = (h.indo ?? h.id_text ?? "").toLowerCase();
      return judul.includes(q) || indo.includes(q);
    }));
  }, [search, allData]);

  async function fetchHadits() {
    setLoading(true);
    try {
      const res  = await fetch("https://muslim-api-three.vercel.app/v1/hadits");
      const json = await res.json();
      const data: Hadits[] = Array.isArray(json) ? json : json.data ?? [];
      // Tambah id index kalau belum ada
      const withId = data.map((d, i) => ({ ...d, id: d.id ?? i }));
      setAllData(withId);
      setFiltered(withId);
      if (withId.length > 0) console.log("Sample hadits:", JSON.stringify(withId[0]));
    } catch (e) {
      console.error("Fetch hadits error:", e);
    } finally {
      setLoading(false);
    }
  }

  function toggleSave(id: number) {
    setSaved((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{
        flexDirection: "row", alignItems: "center", justifyContent: "space-between",
        paddingHorizontal: 16, paddingVertical: 14,
        borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7",
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Hadits</Text>
        <TouchableOpacity>
          <Bookmark size={20} color={C.teal} strokeWidth={1.8} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 12 }}>
        <View style={{
          backgroundColor: C.white, borderRadius: 50,
          flexDirection: "row", alignItems: "center",
          paddingHorizontal: 14, paddingVertical: 11,
          borderWidth: 1, borderColor: "#E8E3DA",
        }}>
          <Search size={16} color={C.sub} strokeWidth={1.8} style={{ marginRight: 8 }} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Cari judul hadits..."
            placeholderTextColor={C.sub}
            style={{ flex: 1, fontSize: 14, color: C.textDk, padding: 0 }}
          />
        </View>
      </View>

      {/* List */}
      {loading ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color={C.teal} />
          <Text style={{ color: C.sub, marginTop: 12 }}>Memuat hadits...</Text>
        </View>
      ) : filtered.length === 0 ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: C.sub, fontSize: 14 }}>Hadits tidak ditemukan</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item, index }) => (
            <HaditsCard
              item={item}
              index={index}
              isSaved={saved.includes(item.id ?? index)}
              onToggleSave={() => toggleSave(item.id ?? index)}
              onPress={() => router.push(`/hadits-detail?index=${index}&data=${encodeURIComponent(JSON.stringify(item))}`)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 4, paddingBottom: 40 }}
        />
      )}
    </SafeAreaView>
  );
}