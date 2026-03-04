  import { useEffect, useState } from "react";
  import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
  } from "react-native";
  import { useRouter } from "expo-router";
  import { SafeAreaView } from "react-native-safe-area-context";
  import { ChevronLeft, Bookmark } from "lucide-react-native";

  // ─── Types ───────────────────────────────────────────────
  type Dzikir = {
    type: "pagi" | "sore" | "solat";
    arab: string;
    indo: string;
    ulang: string;
  };

  const FILTERS = ["Semua", "Pagi", "Sore", "Solat"];

  // ─── Card Dzikir ─────────────────────────────────────────
  function DzikirCard({ item, index, onPress }: { item: Dzikir; index: number; onPress: () => void; }) {
    const typeLabel = item.type.charAt(0).toUpperCase() + item.type.slice(1);

    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
      >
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
        {/* Header: nomor + type + ulang */}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={{ fontSize: 12, color: "#9AACAC", marginRight: 8 }}>Dzikir #{index + 1}</Text>
            <View style={{ backgroundColor: "#EEF4F4", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 }}>
              <Text style={{ fontSize: 11, color: "#4A7070", fontWeight: "600" }}>{typeLabel}</Text>
            </View>
          </View>
          <Text style={{ fontSize: 12, color: "#9AACAC", fontWeight: "600" }}>
            x-{item.ulang.replace("x", "").trim()}
          </Text>
        </View>

        {/* Teks Arab */}
        <Text style={{ textAlign: "right", fontSize: 22, color: "#1C2828", lineHeight: 38, fontFamily: "serif", marginBottom: 14 }}>
          {item.arab}
        </Text>


        {/* Tombol Simpan */}
        <View style={{ alignItems: "flex-end" }}>
          <TouchableOpacity
           onPress={(e) => e.stopPropagation()}
            style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#EEF4F4"}}
          >
            <Bookmark size={14} color="#4A7070" strokeWidth={1.8} style={{ marginRight: 6 }} />
            <Text style={{ fontSize: 12, color: "#4A7070", fontWeight: "600" }}>Simpan</Text>
          </TouchableOpacity>
        </View>
      </View>
      </TouchableOpacity>
    );
  }

  // ─── Main Screen ─────────────────────────────────────────
  export default function dzikir() {
    const router = useRouter();

    const [allData, setAllData] = useState<Dzikir[]>([]);
    const [filtered, setFiltered] = useState<Dzikir[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(0);
    const [activeFilter, setActiveFilter] = useState("Semua");

    useEffect(() => {
      fetch("https://muslim-api-three.vercel.app/v1/dzikir")
        .then((r) => r.json())
        .then((res) => {
          const data: Dzikir[] = res.data ?? [];
          setAllData(data);
          setFiltered(data);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }, []);

    function handleFilter(filter: string) {
      setActiveFilter(filter);
      setFiltered(filter === "Semua" ? allData : allData.filter((d) => d.type === filter.toLowerCase()));
    }

    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
        <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

        {/* Header */}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: "800", color: "#1C2828" }}>Dzikir</Text>
          <TouchableOpacity>
            <Bookmark size={20} color="#4A7070" strokeWidth={1.8} />
          </TouchableOpacity>
        </View>

        {/* Tab Dzikir Harian / Dzikir Duha */}
        <View style={{ flexDirection: "row", borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
          {["Dzikir Harian", "Dzikir Duha"].map((tab, i) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(i)}
              style={{
                flex: 1, paddingVertical: 14, alignItems: "center",
                borderBottomWidth: activeTab === i ? 2 : 0,
                borderBottomColor: "#4A7070",
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: activeTab === i ? "700" : "400", color: activeTab === i ? "#4A7070" : "#9AACAC" }}>
                {tab}
              </Text>
              {i === 1 && (
                <View style={{ marginTop: 3, borderWidth: 1, borderColor: "#C8A040", borderRadius: 4, paddingHorizontal: 6, paddingVertical: 1 }}>
                  <Text style={{ fontSize: 9, color: "#C8A040", fontWeight: "700", letterSpacing: 0.5 }}>DEVELOP</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 0 ? (
          <>
            {/* Filter pill */}
            <View style={{ backgroundColor: "#fbfbfbff", borderRadius: 12, flexDirection: "row", marginHorizontal: 16, marginTop: 14, marginBottom: 14, padding: 4 }}>
              {FILTERS.map((f) => (
                <TouchableOpacity
                  key={f}
                  onPress={() => handleFilter(f)}
                  style={{ flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: "center", backgroundColor: activeFilter === f ? "#4A7070" : "transparent" }}
                >
                  <Text style={{ fontSize: 13, fontWeight: activeFilter === f ? "700" : "400", color: activeFilter === f ? "#fff" : "#7A9A9A" }}>
                    {f}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {loading ? (
              <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#4A7070" />
                <Text style={{ color: "#7A8A8A", marginTop: 12 }}>Memuat dzikir...</Text>
              </View>
            ) : (
              <FlatList
                data={filtered}
                keyExtractor={(_, i) => String(i)}
                renderItem={({ item, index }) => (
                <DzikirCard
                  item={item}
                  index={index}
                  onPress={() => router.push(`/dzikir-detail?index=${index}&data=${encodeURIComponent(JSON.stringify(item))}`)}
                />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingTop: 4, paddingBottom: 40 }}
              />
            )}
          </>
        ) : (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontSize: 40, marginBottom: 12 }}>🌅</Text>
            <Text style={{ fontSize: 16, fontWeight: "700", color: "#1C2828" }}>Dzikir Duha</Text>
            <Text style={{ fontSize: 13, color: "#9AACAC", marginTop: 6 }}>Segera hadir</Text>
          </View>
        )}
      </SafeAreaView>
    );
  }