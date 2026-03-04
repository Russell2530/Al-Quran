import { View, Text, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ChevronLeft, Settings, BookOpen, MessageCircle, Heart,
  BookMarked, Navigation, Gift, Calendar, Calculator, PlayCircle, ChevronRight,
} from "lucide-react-native";

// ─── Data ────────────────────────────────────────────────
const menuItems = [
  { icon: BookOpen,      label: "Al-Quran",     route: "/(tabs)/alquran" },
  { icon: MessageCircle, label: "Doa Harian",   route: "/doaharian"     },
  { icon: Heart,         label: "Dzikir Duha",  route: "/dzikir"         },
  { icon: BookMarked,    label: "Hadits",        route: "/hadits"         },
  { icon: Navigation,    label: "Arah Kiblat",  route: "/arahkiblat"         },
  { icon: Gift,          label: "Donasi",        route: "/donasi"         },
  { icon: BookOpen,      label: "Asmaul Husna", route: "/asmaulhusna"   },
];

const lainnyaItems = [
  {
    icon: Calendar,
    label: "Kalender Hijriah",
    desc: "Tanggal hijriah hari ini dan info singkat",
    route: "/kalenderhijriah",
  },
  {
    icon: Calculator,
    label: "Zakat Calculator",
    desc: "Hitung zakat mal dengan cepat",
    route: "zakat",
  },
  {
    icon: PlayCircle,
    label: "Kajian Online",
    desc: "Akses kajian dari berbagai sumber",
    route: "kajian",
  },
];

const C = {
  bg:      "#F2EDE4",
  teal:    "#5B8A8A",
  menuBg:  "#DFE9E8",
  white:   "#FFFFFF",
  textDk:  "#1C2828",
  subtext: "#7A9A9A",
};

// ─── Main Screen ─────────────────────────────────────────
export default function lainnya() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Lainnya</Text>
        <TouchableOpacity onPress={() => router.push("/pengaturan")}>
          <Settings size={22} color={C.teal} strokeWidth={1.8} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* ── Grid Menu Utama ── */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 12, paddingTop: 20, justifyContent: "flex-start" }}>
          {menuItems.map(({ icon: Icon, label, route }) => (
            <TouchableOpacity
              key={label}
              onPress={() => router.push(route as any)}
              style={{ width: "25%", alignItems: "center", marginBottom: 18 }}
            >
              <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.menuBg, alignItems: "center", justifyContent: "center", marginBottom: 6 }}>
                <Icon size={22} color={C.teal} strokeWidth={1.6} />
              </View>
              <Text style={{ fontSize: 11, color: C.textDk, textAlign: "center" }}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Section Lainnya ── */}
        <Text style={{ paddingHorizontal: 16, fontSize: 11, fontWeight: "700", color: "#9AACAC", letterSpacing: 1, marginTop: 8, marginBottom: 12 }}>
          LAINNYA
        </Text>

        <View style={{ paddingHorizontal: 16 }}>
          {lainnyaItems.map(({ icon: Icon, label, desc, route }, i) => (
            <TouchableOpacity
              key={label}
              onPress={() => router.push(route as any)}
              style={{
                backgroundColor: C.white,
                borderRadius: 16,
                padding: 16,
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 10,
                shadowColor: "#000",
                shadowOpacity: 0.04,
                shadowRadius: 6,
                elevation: 1,
              }}
            >
              {/* Icon circle */}
              <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: C.menuBg, alignItems: "center", justifyContent: "center", marginRight: 14 }}>
                <Icon size={22} color={C.teal} strokeWidth={1.6} />
              </View>

              {/* Teks */}
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: "700", color: C.textDk }}>{label}</Text>
                <Text style={{ fontSize: 12, color: C.subtext, marginTop: 2 }}>{desc}</Text>
              </View>

              {/* Arrow */}
              <ChevronRight size={18} color="#C0CCCC" strokeWidth={2} />
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}