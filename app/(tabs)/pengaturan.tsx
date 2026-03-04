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
  Share,
  Linking,
} from "react-native";
import {
  User,
  Bell,
  Moon,
  Palette,
  HeartHandshake,
  Star,
  Share2,
  Mail,
  Info,
  Shield,
  HelpCircle,
  ChevronRight,
  LogIn,
} from "lucide-react-native";
import { router } from "expo-router";

// ─── Types ───────────────────────────────────────────────
type SettingItem = {
  icon: any;
  label: string;
  desc?: string;
  type?: "arrow" | "toggle" | "none";
  onPress?: () => void;
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
};

type SettingSection = {
  title?: string;
  items: SettingItem[];
};

// ─── Row Item ────────────────────────────────────────────
function SettingRow({
  icon: Icon,
  label,
  desc,
  type = "arrow",
  onPress,
  toggleValue,
  onToggle,
  isLast = false,
}: SettingItem & { isLast?: boolean }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={type === "toggle" ? 1 : 0.6}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 10,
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
          backgroundColor: "#D8E0E0",
          alignItems: "center",
          justifyContent: "center",
          marginRight: 14,
        }}
      >
        <Icon size={18} color="#4A7070" strokeWidth={1.6} />
      </View>

      {/* Label + desc */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 15, fontWeight: "600", color: "#1C2828" }}>
          {label}
        </Text>
        {!!desc && (
          <Text style={{ fontSize: 12, color: "#8AACAC", marginTop: 2 }}>
            {desc}
          </Text>
        )}
      </View>

      {/* Right: toggle atau chevron */}
      {type === "toggle" ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: "#C8D0D0", true: "#4A7070" }}
          thumbColor="#fff"
          style={{ marginTop : 20}}
        />
      ) : type === "arrow" ? (
        <ChevronRight size={16} color="#9AACAC" />
      ) : null}
    </TouchableOpacity>
  );
}

// ─── Section Card ────────────────────────────────────────
function SettingCard({ items }: { items: SettingItem[] }) {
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
      {items.map((item, i) => (
        <SettingRow key={item.label} {...item} isLast={i === items.length - 1} />
      ))}
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function PengaturanScreen() {
  const [darkMode, setDarkMode] = useState(false);

  const sections: SettingSection[] = [
    {
      title: "NOTIFIKASI",
      items: [
        {
          icon: Bell,
          label: "Pengaturan Notifikasi",
          desc: "Waktu sholat, ayat harian",
          type: "arrow",
          onPress: () => router.push('/notifikasi'),
        },
      ],
    },
    {
      title: "TAMPILAN",
      items: [
        {
          icon: Moon,
          label: "Mode Gelap",
          desc: "Tampilan lebih nyaman di malam hari",
          type: "toggle",
          toggleValue: darkMode,
          onToggle: setDarkMode,
        },
        {
          icon: Palette,
          label: "Ukuran Font Arab",
          desc: "Sedang",
          type: "arrow",
          onPress: () => Alert.alert("Font Arab", "Fitur segera hadir"),
        },
      ],
    },
    {
      title: "DUKUNGAN",
      items: [
        {
          icon: HeartHandshake,
          label: "Dukung Developer",
          desc: "Kontribusi untuk biaya maintenance & fitur baru",
          type: "arrow",
          onPress: () => router.push('/donasi'),
        },
        {
          icon: Star,
          label: "Beri Rating",
          desc: "Bantu kami dengan memberikan rating",
          type: "arrow",
          onPress: () => Alert.alert("Rating", "Fitur segera hadir"),
        },
        {
          icon: Share2,
          label: "Bagikan Aplikasi",
          desc: "Ajak teman menggunakan aplikasi ini",
          type: "arrow",
          onPress: async () => {
            try {
              await Share.share({ message: "Coba aplikasi Quran Pesat - Al-Quran digital terbaik!" });
            } catch {}
          },
        },
        {
          icon: Mail,
          label: "Kirim Feedback",
          desc: "Sampaikan saran dan masukan",
          type: "arrow",
          onPress: () =>  Linking.openURL("mailto:support@itxpro.id?subject=Bantuan%20Quran%20Pesat"),
        },
      ],
    },
    {
      title: "TENTANG",
      items: [
        {
          icon: Info,
          label: "Tentang Aplikasi",
          desc: "Versi 1.0.0",
          type: "arrow",
          onPress: () => Alert.alert("Tentang", "Quran Pesat v1.0.0\nDibuat dengan ❤️ untuk Muslim"),
        },
        {
          icon: Shield,
          label: "Kebijakan Privasi",
          type: "arrow",
          onPress: () => router.push('/privasi'),
        },
        {
          icon: HelpCircle,
          label: "Bantuan & FAQ",
          type: "arrow",
          onPress: () => router.push('/faq'),
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* ── Header ── */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingTop: 12,
            paddingBottom: 16,
            borderBottomWidth: 0.5,
            borderBottomColor: "#D4CFC7",
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 26, fontWeight: "800", color: "#1C2828" }}>
            Pengaturan
          </Text>
        </View>

        {/* ── Card Masuk Akun ── */}
        <View
          style={{
            backgroundColor: "#E8E3DA",
            borderRadius: 16,
            marginHorizontal: 16,
            marginBottom: 20,
            padding: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          {/* Avatar */}
          <View
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              backgroundColor: "#D0CBBE",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 14,
            }}
          >
            <User size={26} color="#7A8A8A" strokeWidth={1.5} />
          </View>

          {/* Info */}
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: "#1C2828" }}>
              Masuk Akun
            </Text>
            <Text style={{ fontSize: 12, color: "#8AACAC", marginTop: 2 }}>
              Sync bookmark & progress
            </Text>
            <View
              style={{
                marginTop: 6,
                alignSelf: "flex-start",
                borderWidth: 1,
                borderColor: "#7a715bff",
                borderRadius: 4,
                paddingHorizontal: 8,
                paddingVertical: 2,
              }}
            >
              <Text style={{ fontSize: 10, color: "#C8A040", fontWeight: "700", letterSpacing: 1 }}>
                DEVELOP
              </Text>
            </View>
          </View>

          {/* Tombol Masuk */}
          <TouchableOpacity
            style={{
              backgroundColor: "#3D6464",
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 10,
              flexDirection: "row",
              alignItems: "center",
            }}
            onPress={() => Alert.alert("Masuk Akun", "Fitur login akun segera hadir. Dengan login, kami bisa sync bookmark dan progress bacaan.")}
          >
            <LogIn size={14} color="#fff" strokeWidth={2} style={{ marginRight: 6 }} />
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>Masuk</Text>
          </TouchableOpacity>
        </View>

        {/* ── Sections ── */}
        {sections.map((section) => (
          <View key={section.title} style={{ marginBottom: 20 }}>
            {!!section.title && (
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "700",
                  color: "#8AACAC",
                  letterSpacing: 1,
                  marginLeft: 16,
                  marginBottom: 8,
                }}
              >
                {section.title}
              </Text>
            )}
            <SettingCard items={section.items} />
          </View>
        ))}

        {/* ── Footer ── */}
        <View style={{ alignItems: "center", marginTop: 8 }}>
          <Text style={{ fontSize: 13, color: "#9AACAC" }}>Quran Pesat v1.0.0</Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
            <Text style={{ fontSize: 12, color: "#9AACAC" }}>Made with </Text>
            <Text style={{ fontSize: 12 }}>❤️</Text>
            <Text style={{ fontSize: 12, color: "#9AACAC" }}> for Muslims</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}