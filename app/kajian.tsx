import { View, Text, ScrollView, TouchableOpacity, StatusBar, Linking, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, PlayCircle, Youtube, Music2, BookOpen, ChevronRight, ExternalLink } from "lucide-react-native";

const C = { bg: "#F2EDE4", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#7A9A9A", cream: "#EDE8DF" };

const KAJIAN_SOURCES = [
  {
    icon: Youtube,
    label: "Kajian di YouTube",
    desc: "Cari kajian terbaru dari berbagai ustadz",
    color: "#FF0000",
    bgColor: "#FFF0F0",
    url: "https://www.youtube.com/results?search_query=kajian+islam+terbaru",
    appUrl: "vnd.youtube://results?search_query=kajian+islam+terbaru",
  },
  {
    icon: Music2,
    label: "Podcast Islami",
    desc: "Dengarkan kajian audio kapan saja",
    color: "#1DB954",
    bgColor: "#F0FBF3",
    url: "https://open.spotify.com/search/kajian%20islam/podcasts",
    appUrl: "spotify://search/kajian islam",
  },
  {
    icon: BookOpen,
    label: "Artikel Kajian",
    desc: "Bacaan kajian dari situs Islami",
    color: "#4A7070",
    bgColor: "#EEF4F4",
    url: "https://muslim.or.id",
    appUrl: null,
  },
];

// Ustadz populer di YouTube
const USTADZ_LIST = [
  { nama: "Ust. Adi Hidayat",  url: "https://www.youtube.com/@AdiHidayatOfficial" },
  { nama: "Ust. Khalid Basalamah", url: "https://www.youtube.com/@KhalidBasalamah" },
  { nama: "Ust. Hanan Attaki", url: "https://www.youtube.com/@pemudahijrah" },
  { nama: "Ust. Felix Siauw",  url: "https://www.youtube.com/@FelixSiauw" },
  { nama: "Ust. Subhan Bawazier", url: "https://www.youtube.com/results?search_query=ustadz+subhan+bawazier" },
];

// Situs artikel Islam
const ARTIKEL_LIST = [
  { nama: "Muslim.or.id",    url: "https://muslim.or.id" },
  { nama: "Muslimah.or.id",  url: "https://muslimah.or.id" },
  { nama: "Rumaysho.com",    url: "https://rumaysho.com" },
  { nama: "Konsultasisyariah.com", url: "https://konsultasisyariah.com" },
];

async function openUrl(appUrl: string | null, webUrl: string) {
  if (appUrl) {
    const canOpen = await Linking.canOpenURL(appUrl);
    if (canOpen) { Linking.openURL(appUrl); return; }
  }
  Linking.openURL(webUrl);
}

export default function kajian() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Kajian Online</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>

        {/* ── Card Pilih Sumber ── */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, marginBottom: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          {/* Header card */}
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 18 }}>
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: C.cream, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
              <PlayCircle size={22} color={C.teal} strokeWidth={1.6} />
            </View>
            <View>
              <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk }}>Pilih Sumber Kajian</Text>
              <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>Semua link dibuka di browser internal.</Text>
            </View>
          </View>

          {/* 3 Tombol sumber */}
          {KAJIAN_SOURCES.map(({ icon: Icon, label, desc, color, bgColor, url, appUrl }, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => openUrl(appUrl, url)}
              style={{ backgroundColor: C.cream, borderRadius: 12, padding: 14, marginBottom: 10, flexDirection: "row", alignItems: "center" }}
            >
              <View style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: bgColor, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
                <Icon size={20} color={color} strokeWidth={1.8} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: "700", color: C.textDk }}>{label}</Text>
                <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>{desc}</Text>
              </View>
              <ExternalLink size={16} color={C.sub} strokeWidth={1.8} />
            </TouchableOpacity>
          ))}

          <Text style={{ fontSize: 12, color: C.sub, marginTop: 4 }}>
            Ingin tambah sumber kajian favorit? Hubungi admin untuk update.
          </Text>
        </View>

        {/* ── Ustadz Populer ── */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, marginBottom: 14, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk, marginBottom: 14 }}>Ustadz Populer</Text>
          {USTADZ_LIST.map(({ nama, url }, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => Linking.openURL(url)}
              style={{ flexDirection: "row", alignItems: "center", paddingVertical: 12, borderBottomWidth: i < USTADZ_LIST.length - 1 ? 0.5 : 0, borderBottomColor: "#F0EDE8" }}
            >
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#FFF0F0", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
                <Youtube size={18} color="#FF0000" strokeWidth={1.8} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: C.textDk }}>{nama}</Text>
              <ChevronRight size={16} color="#C0CCCC" strokeWidth={2} />
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Situs Artikel ── */}
        <View style={{ backgroundColor: C.white, borderRadius: 16, padding: 18, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: "800", color: C.textDk, marginBottom: 14 }}>Situs Artikel Islam</Text>
          {ARTIKEL_LIST.map(({ nama, url }, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => Linking.openURL(url)}
              style={{ flexDirection: "row", alignItems: "center", paddingVertical: 12, borderBottomWidth: i < ARTIKEL_LIST.length - 1 ? 0.5 : 0, borderBottomColor: "#F0EDE8" }}
            >
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#EEF4F4", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
                <BookOpen size={18} color={C.teal} strokeWidth={1.8} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: C.textDk }}>{nama}</Text>
              <ChevronRight size={16} color="#C0CCCC" strokeWidth={2} />
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}