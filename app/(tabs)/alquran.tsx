import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ActivityIndicator,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { BookOpen, Bookmark, Settings } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";


// ─── Types ───────────────────────────────────────────────
type Surah = {
  nomor: number;
  nama: string;
  nama_latin: string;
  jumlah_ayat: number;
  tempat_turun: string;
  arti: string;
};

// ─── Nomor badge pakai image ayat.png ────────────────────
function SurahBadge({ nomor }: { nomor: number }) {
  return (
    <View style={{ width: 48, height: 48, alignItems: "center", justifyContent: "center" }}>
      {/* Gambar logo masjid emas sebagai background badge */}
      <Image
        source={require("../../assets/images/ayat.png")}
        style={{
          position: "absolute",
          width: 60,
          height: 60,
          resizeMode: "contain",
        }}
      />
      {/* Nomor surah di tengah */}
      <Text
        style={{
          fontSize: 12,
          fontWeight: "800",
          color: "#20717aff",
          marginTop: 1 // sedikit turun agar pas di area kubah
        }}
      >
        {nomor}
      </Text>
    </View>
  );
}

// ─── Row item surah ──────────────────────────────────────
function SurahItem({ item, onPress }: { item: Surah; onPress: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 0.5,
        borderBottomColor: "#D8D0C0",
      }}
    >
      {/* Badge nomor */}
      <SurahBadge nomor={item.nomor} />

      {/* Info kiri */}
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={{ fontSize: 15, fontWeight: "700", color: "#1C2828" }}>
          {item.nama_latin}
        </Text>
        <Text style={{ fontSize: 12, color: "#7A8A8A", marginTop: 2 }}>
          {item.arti} • {item.jumlah_ayat} Ayat
        </Text>
      </View>

      {/* Info kanan: nama Arab + tempat turun */}
      <View style={{ alignItems: "flex-end" }}>
        <Text style={{ fontSize: 16, color: "#4A7070", fontFamily: "serif" }}>
          {item.nama}
        </Text>
        <Text style={{ fontSize: 11, color: "#9AACAC", marginTop: 3 }}>
          {item.tempat_turun}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function alquran() {
  const router = useRouter();
  const [surahList, setSurahList] = useState<Surah[]>([]);
  const [filtered, setFiltered] = useState<Surah[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://quran-api.santrikoding.com/api/surah")
      .then((r) => r.json())
      .then((data: Surah[]) => {
        setSurahList(data);
        setFiltered(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function handleSearch(text: string) {
    setQuery(text);
    const q = text.toLowerCase();
    setFiltered(
      surahList.filter(
        (s) =>
          s.nama_latin.toLowerCase().includes(q) ||
          s.arti.toLowerCase().includes(q) ||
          String(s.nomor).includes(q)
      )
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: 10,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 5 }}>
          <BookOpen size={22} color="#4A7070" strokeWidth={2} />
          <Text style={{ fontSize: 22, fontWeight: "800", color: "#1C2828", marginLeft: 8 }}>
            Al-Quran
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 7 }}>
          <TouchableOpacity onPress={() => router.push("/quranbookmark")} style={{ marginRight: 14 }}>
            <Bookmark size={20} color="#4A7070" strokeWidth={1.8} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/pengaturanalquran")}>
            <Settings size={20} color="#4A7070" strokeWidth={1.8} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 50,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 11,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 6,
            elevation: 2,
            marginTop: 5,
          }}
        >
          <Text style={{ color: "#9AACAC", marginRight: 8, fontSize: 15 }}>🔍</Text>
          <TextInput
            value={query}
            onChangeText={handleSearch}
            placeholder="Cari surah..."
            placeholderTextColor="#9AACAC"
            style={{ flex: 1, fontSize: 14, color: "#1C2828", padding: 0 }}
          />
        </View>
      </View>

      {/* List */}
      {loading ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#4A7070" />
          <Text style={{ color: "#7A8A8A", marginTop: 12 }}>Memuat data surah...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.nomor)}
          renderItem={({ item }) => (
            <SurahItem
              item={item}
              onPress={() =>
                router.push({
                  pathname: "/detail",
                  params: { nomor: item.nomor },
                })
              }
            />
          )}
          showsVerticalScrollIndicator={false}
          style={{ backgroundColor: "#EDE8DF" }}
        />
      )}
    </SafeAreaView>
  );
}