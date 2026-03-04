import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Image,
  ScrollView,
  Linking,

} from "react-native";
import { BookOpen, ExternalLink } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ─── Types ───────────────────────────────────────────────
type Artikel = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  thumbnail: string;
  author: string;
  categories: string[];
};

// ─── Kategori filter ─────────────────────────────────────
const KATEGORI = ["Semua", "Islam", "Ramadhan", "Ibadah", "Kisah Nabi", "Tafsir"];

// ─── Format tanggal ──────────────────────────────────────
function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return dateStr;
  }
}

// ─── Strip HTML ──────────────────────────────────────────
function stripHtml(str: string): string {
  return str ? str.replace(/<[^>]*>/g, "").trim() : "";
}

// ─── Ekstrak URL gambar dari string HTML ─────────────────
function extractImage(html: string): string {
  if (!html) return "";
  // coba ambil dari tag <img src="...">
  const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch?.[1]) return imgMatch[1];
  // coba ambil dari enclosure atau media:content url
  const mediaMatch = html.match(/url=["']([^"']+\.(jpg|jpeg|png|webp))["']/i);
  if (mediaMatch?.[1]) return mediaMatch[1];
  return "";
}

// ─── Card Artikel ────────────────────────────────────────
function ArtikelCard({ item }: { item: Artikel }) {
  const kategori = item.categories?.[0] ?? "Islam";
  const desc = stripHtml(item.description).slice(0, 130) + "...";

  return (
    <View
      style={{
        marginHorizontal: 16,
        marginBottom: 24,
        backgroundColor: "#EDE8DF",
      }}
    >
      {/* Gambar */}
      <View
        style={{
          width: "100%",
          height: 200,
          borderRadius: 14,
          backgroundColor: "#D8D0C0",
          overflow: "hidden",
          marginBottom: 2,
        }}
      >
        {!!item.thumbnail ? (
          <Image
            source={{ uri: item.thumbnail }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        ) : (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontSize: 32 }}>🕌</Text>
          </View>
        )}
      </View>

      {/* Kategori + tanggal */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 12,
          marginBottom: 6,
        }}
      >
        <View
          style={{
            backgroundColor: "#E4DED3",
            borderRadius: 6,
            paddingHorizontal: 10,
            paddingVertical: 4,
          }}
        >
          <Text style={{ fontSize: 12, color: "#4A5A5A", fontWeight: "600" }}>
            {kategori}
          </Text>
        </View>
        <Text style={{ fontSize: 12, color: "#9AACAC" }}>
          {formatDate(item.pubDate)}
        </Text>
      </View>

      {/* Judul */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: "800",
          color: "#1C2828",
          lineHeight: 23,
          marginBottom: 6,
        }}
      >
        {item.title}
      </Text>

      {/* Deskripsi */}
      <Text
        style={{
          fontSize: 13,
          color: "#5A6A6A",
          lineHeight: 20,
          marginBottom: 10,
        }}
      >
        {desc}
      </Text>

      {/* Author + Baca Selengkapnya */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 12, color: "#9AACAC" }}>{item.author}</Text>
        <TouchableOpacity
          onPress={() => Linking.openURL(item.link)}
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <Text style={{ fontSize: 12, color: "#4A7070", fontWeight: "600", marginRight: 4 }}>
            Baca Selengkapnya
          </Text>
          <ExternalLink size={12} color="#4A7070" />
        </TouchableOpacity>
      </View>

      {/* Divider */}
      <View style={{ height: 0.5, backgroundColor: "#D8D0C0", marginTop: 16 }} />
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function artikel() {
  const [artikelList, setArtikelList] = useState<Artikel[]>([]);
  const [filtered, setFiltered] = useState<Artikel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeKat, setActiveKat] = useState("Semua");

  useEffect(() => {
    fetch(
      "https://api.rss2json.com/v1/api.json?rss_url=https://republika.co.id/rss/khazanah"
    )
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        const items: Artikel[] = (data.items ?? []).map((item: any) => ({
          title: item.title ?? "",
          link: item.link ?? "",
          pubDate: item.pubDate ?? "",
          description: item.description ?? item.content ?? "",
          thumbnail:
            item.thumbnail ||
            item.enclosure?.link ||
            extractImage(item.description ?? "") ||
            extractImage(item.content ?? "") ||
            "",
          author: item.author ?? "Republika",
          categories: item.categories?.length
            ? item.categories
            : ["Islam"],
        }));
        setArtikelList(items);
        setFiltered(items);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  function handleKategori(kat: string) {
    setActiveKat(kat);
    if (kat === "Semua") {
      setFiltered(artikelList);
    } else {
      setFiltered(
        artikelList.filter((a) =>
          a.categories.some((c) =>
            c.toLowerCase().includes(kat.toLowerCase())
          )
        )
      );
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

      {/* ── Header ── */}
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 }}>
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
          <BookOpen size={22} color="#4A7070" strokeWidth={2} />
          <Text style={{ fontSize: 22, fontWeight: "800", color: "#1C2828", marginLeft: 8 }}>
            Artikel
          </Text>
        </View>
        <Text style={{ fontSize: 13, color: "#7A8A8A" }}>
          Berita dan artikel Islami terkini
        </Text>
      </View>

      {/* ── Filter Kategori ── */}
      <View style={{ borderBottomWidth: 0.5, borderBottomColor: "#D8D0C0", marginTop: 10 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 10 }}
        >
          {KATEGORI.map((kat) => (
            <TouchableOpacity
              key={kat}
              onPress={() => handleKategori(kat)}
              style={{ marginRight: 18, flexDirection: "row", alignItems: "center" }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: activeKat === kat ? "700" : "400",
                  color: activeKat === kat ? "#4A7070" : "#9AACAC",
                }}
              >
                {kat}
              </Text>
              {/* titik pemisah */}
              {kat !== KATEGORI[KATEGORI.length - 1] && (
                <Text style={{ color: "#C8D0D0", marginLeft: 18, fontSize: 12 }}>•</Text>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Konten ── */}
      {loading ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#4A7070" />
          <Text style={{ color: "#7A8A8A", marginTop: 12 }}>Memuat artikel...</Text>
        </View>
      ) : error ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24 }}>
          <Text style={{ color: "#7A8A8A", textAlign: "center" }}>
            Gagal memuat artikel.{"\n"}{error}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item, i) => `${item.link}-${i}`}
          renderItem={({ item }) => <ArtikelCard item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 40 }}
          ListEmptyComponent={
            <View style={{ padding: 32, alignItems: "center" }}>
              <Text style={{ color: "#9AACAC" }}>Tidak ada artikel untuk kategori ini.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}