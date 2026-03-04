import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Switch,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import {
  ChevronLeft,
  BookOpen,
  Volume2,
  Heart,
  ChevronRight,
} from "lucide-react-native";

// ─── Reusable Row ────────────────────────────────────────
function SettingRow({
  icon: Icon,
  label,
  desc,
  type = "toggle",
  value,
  onChange,
  onPress,
  isLast = false,
}: {
  icon: any;
  label: string;
  desc?: string;
  type?: "toggle" | "arrow";
  value?: boolean;
  onChange?: (v: boolean) => void;
  onPress?: () => void;
  isLast?: boolean;
}) {
  return (
    <TouchableOpacity
      activeOpacity={type === "toggle" ? 1 : 0.6}
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: isLast ? 0 : 0.5,
        borderBottomColor: "#D4CFC7",
      }}
    >
      {/* Icon circle */}
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 19,
          backgroundColor: "#D0DADC",
          alignItems: "center",
          justifyContent: "center",
          marginRight: 14,
        }}
      >
        <Icon size={18} color="#4A7070" strokeWidth={1.6} />
      </View>

      {/* Label + desc */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 15, fontWeight: "600", color: "#1C2828" }}>{label}</Text>
        {!!desc && (
          <Text style={{ fontSize: 12, color: "#8AACAC", marginTop: 2 }}>{desc}</Text>
        )}
      </View>

      {/* Right */}
      {type === "toggle" ? (
        <Switch
          value={value}
          onValueChange={onChange}
          trackColor={{ false: "#C8D0D0", true: "#4A7070" }}
          thumbColor="#fff"
        />
      ) : (
        <ChevronRight size={16} color="#9AACAC" />
      )}
    </TouchableOpacity>
  );
}

// ─── Section Card ─────────────────────────────────────────
function SectionCard({ children }: { children: React.ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: "#E8E3DA",
        borderRadius: 16,
        marginHorizontal: 16,
        marginBottom: 8,
        overflow: "hidden",
      }}
    >
      {children}
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────
export default function pengaturanalquran() {
  const router = useRouter();

  const [modeQuran, setModeQuran]   = useState(false);
  const [warnaTajwid, setWarnaTajwid] = useState(false);
  const [suaraAktif, setSuaraAktif]  = useState(true);
  const [autoPlay, setAutoPlay]      = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

      {/* ── Header ── */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: 14,
          borderBottomWidth: 0.5,
          borderBottomColor: "#D4CFC7",
          marginBottom: 20,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 10 }}>
          <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "800", color: "#1C2828" }}>
          Pengaturan Al-Qur'an
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* ── TAMPILAN ── */}
        <Text style={{ fontSize: 11, fontWeight: "700", color: "#8AACAC", letterSpacing: 1, marginLeft: 16, marginBottom: 8 }}>
          TAMPILAN
        </Text>
        <SectionCard>
          <SettingRow
            icon={BookOpen}
            label="Mode Al-Qur'an"
            desc="Sembunyikan latin & arti di halaman surah"
            value={modeQuran}
            onChange={setModeQuran}
          />
          <SettingRow
            icon={BookOpen}
            label="Warna Tajwid"
            desc="Tandai tajwid dengan warna (unduh sekali)"
            value={warnaTajwid}
            onChange={setWarnaTajwid}
            isLast
          />
        </SectionCard>

        {/* ── AUDIO ── */}
        <Text style={{ fontSize: 11, fontWeight: "700", color: "#8AACAC", letterSpacing: 1, marginLeft: 16, marginBottom: 8, marginTop: 16 }}>
          AUDIO
        </Text>
        <SectionCard>
          <SettingRow
            icon={Volume2}
            label="Suara Aktif"
            desc="Aktifkan efek suara"
            value={suaraAktif}
            onChange={setSuaraAktif}
          />
          <SettingRow
            icon={BookOpen}
            label="Auto Play Audio"
            desc="Putar audio otomatis saat buka surah"
            value={autoPlay}
            onChange={setAutoPlay}
            isLast
          />
        </SectionCard>

        {/* ── LAINNYA ── */}
        <Text style={{ fontSize: 11, fontWeight: "700", color: "#8AACAC", letterSpacing: 1, marginLeft: 16, marginBottom: 8, marginTop: 16 }}>
          LAINNYA
        </Text>
        <SectionCard>
          <SettingRow
            icon={Heart}
            label="Bookmark"
            desc="Lihat ayat yang disimpan"
            type="arrow"
            onPress={() => Alert.alert("Bookmark", "Fitur segera hadir")}
            isLast
          />
        </SectionCard>

      </ScrollView>
    </SafeAreaView>
  );
}