import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import { ChevronLeft, Bell, BookOpen, Clock, Sun, Moon } from "lucide-react-native";

// ─── Types ───────────────────────────────────────────────
type NotifItem = {
  icon: any;
  title: string;
  desc: string;
  time: string;
  isNew?: boolean;
};

// ─── Data notifikasi terbaru ─────────────────────────────
const notifList: NotifItem[] = [
  {
    icon: Sun,
    title: "Waktu Dzuhur",
    desc: "Waktu sholat Dzuhur telah tiba. Jangan lupa untuk menunaikan sholat.",
    time: "12:05",
    isNew: true,
  },
  {
    icon: BookOpen,
    title: "Ayat Hari Ini",
    desc: '"Dan bersabarlah, sesungguhnya Allah beserta orang-orang yang sabar." - QS. Al-Anfal: 46',
    time: "06:00",
    isNew: true,
  },
  {
    icon: Moon,
    title: "Waktu Subuh",
    desc: "Waktu sholat Subuh telah tiba. Bangun dan raih keberkahan pagi.",
    time: "04:30",
    isNew: false,
  },
  {
    icon: Clock,
    title: "Pengingat Tadarus",
    desc: "Sudahkah kamu membaca Al-Quran hari ini? Yuk lanjutkan bacaanmu.",
    time: "20:00",
    isNew: false,
  },
  {
    icon: Moon,
    title: "Waktu Maghrib",
    desc: "Waktu sholat Maghrib telah tiba. Segera tunaikan sholat.",
    time: "17:55",
    isNew: false,
  },
];

// ─── Main Screen ─────────────────────────────────────────
export default function notifikasi() {
  const router = useRouter();
  const [waktuSholat, setWaktuSholat] = useState(true);
  const [ayatHarian, setAyatHarian] = useState(true);
  const [tadarus, setTadarus] = useState(false);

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
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 10 }}>
          <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "800", color: "#1C2828" }}>
          Notifikasi
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* ── Card Pengaturan Notifikasi ── */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 16,
            marginHorizontal: 16,
            marginTop: 20,
            marginBottom: 24,
            paddingHorizontal: 16,
            paddingTop: 14,
            paddingBottom: 4,
          }}
        >
          <Text style={{ fontSize: 15, fontWeight: "700", color: "#1C2828", marginBottom: 12 }}>
            Pengaturan Notifikasi
          </Text>

          {/* Waktu Sholat */}
          {[
            { label: "Waktu Sholat", icon: Bell, value: waktuSholat, onChange: setWaktuSholat },
            { label: "Ayat Harian", icon: BookOpen, value: ayatHarian, onChange: setAyatHarian },
            { label: "Pengingat Tadarus", icon: Clock, value: tadarus, onChange: setTadarus },
          ].map(({ label, icon: Icon, value, onChange }, i, arr) => (
            <View
              key={label}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 14,
                borderBottomWidth: i < arr.length - 1 ? 0.5 : 0,
                borderBottomColor: "#E8E3DA",
              }}
            >
              <Icon size={18} color="#4A7070" strokeWidth={1.6} style={{ marginRight: 14 }} />
              <Text style={{ flex: 1, fontSize: 15, color: "#1C2828" }}>{label}</Text>
              <Switch
                value={value}
                onValueChange={onChange}
                trackColor={{ false: "#C8D0D0", true: "#4A7070" }}
                thumbColor="#e0e0e0ff"
              />
            </View>
          ))}
        </View>

        {/* ── Notifikasi Terbaru ── */}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: "#1C2828",
            marginHorizontal: 16,
            marginBottom: 14,
          }}
        >
          Notifikasi Terbaru
        </Text>

        {notifList.map((item, i) => {
          const Icon = item.icon;
          return (
            <View
              key={i}
              style={{
                backgroundColor: "#E8E3DA",
                borderRadius: 14,
                marginHorizontal: 16,
                marginBottom: 10,
                padding: 14,
                flexDirection: "row",
                alignItems: "flex-start",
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
                  marginRight: 12,
                  marginTop: 2,
                }}
              >
                <Icon size={18} color="#4A7070" strokeWidth={1.5} />
              </View>

              {/* Konten */}
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 4 }}>
                  <Text style={{ fontSize: 14, fontWeight: "700", color: "#1C2828" }}>
                    {item.title}
                  </Text>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={{ fontSize: 12, color: "#9AACAC", marginRight: 6 }}>
                      {item.time}
                    </Text>
                    {item.isNew && (
                      <View
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: "#4A7070",
                        }}
                      />
                    )}
                  </View>
                </View>
                <Text style={{ fontSize: 13, color: "#5A6A6A", lineHeight: 19 }}>
                  {item.desc}
                </Text>
              </View>
            </View>
          );
        })}

      </ScrollView>
    </SafeAreaView>
  );
}