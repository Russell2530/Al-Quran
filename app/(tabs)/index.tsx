import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ImageBackground,
  Image,
  Dimensions,
} from "react-native";
import {
  BookOpen,
  MessageCircle,
  Heart,
  BookMarked,
  Navigation,
  Gift,
  LayoutGrid,
  Bell,
  MapPin,
  Search,
  Share2,
  Sunrise,
  Sun,
  CloudSun,
  Sunset,
  Moon,
} from "lucide-react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

// ===================== DATA =====================
const menuItems = [
  { icon: BookOpen,      label: "Al-Quran",     route: "/(tabs)/alquran"  },
  { icon: MessageCircle, label: "Doa Harian",   route: "/doaharian"      },
  { icon: Heart,         label: "Dzikir Duha",  route: "/dzikir"          },
  { icon: BookMarked,    label: "Hadits",        route: "/hadits"          },
  { icon: Navigation,    label: "Arah Kiblat",  route: "/arahkiblat"          },
  { icon: Gift,          label: "Donasi",        route: "/donasi"          },
  { icon: BookOpen,      label: "Asmaul Husna", route: "/asmaulhusna"    },
  { icon: LayoutGrid,    label: "Lainnya",       route: "/lainnya"         },
];

const prayerTimes = [
  { name: "Subuh",   time: "04:43", icon: Sunrise  },
  { name: "Dzuhur",  time: "12:09", icon: Sun      },
  { name: "Ashar",   time: "15:12", icon: CloudSun },
  { name: "Maghrib", time: "18:15", icon: Sunset   },
  { name: "Isya",    time: "19:24", icon: Moon     },
];

const doaCards = [
  {
    name: "Ahmad Fauzi",
    time: "2 jam yang lalu",
    title: "Doa untuk Kesembuhan Ibu",
    desc: "Mohon doanya untuk kesembuhan ibu saya yang sedang sakit. Semoga Allah memberikan kesembuhan yang sem...",
    aamiin: 128,
  },
  {
    name: "Fatimah Zahro",
    time: "5 jam yang lalu",
    title: "Doa Kelancaran Ujian",
    desc: "Mohon doanya untuk kelancaran ujian nasional. Semoga kemudahan dan kelulusan...",
    aamiin: 89,
  },
  {
    name: "Budi Santoso",
    time: "8 jam yang lalu",
    title: "Doa Rezeki Halal",
    desc: "Mohon doanya agar diberikan rezeki yang halal dan berkah untuk keluarga kami...",
    aamiin: 214,
  },
  {
    name: "Siti Rahayu",
    time: "10 jam yang lalu",
    title: "Doa Perlindungan Keluarga",
    desc: "Semoga Allah senantiasa melindungi keluarga kami dari segala mara bahaya...",
    aamiin: 176,
  },
];

// ===================== WARNA =====================
const C = {
  bg:       "#F2EDE4",
  teal:     "#5B8A8A",
  tealDark: "#3D6464",
  menuBg:   "#DFE9E8",
  cardBg:   "#E8E3D8",
  white:    "#FFFFFF",
  textDark: "#1C2E2E",
  subtext:  "#999",
};

// ===================== KOMPONEN =====================
export default function BerandaScreen() {
  const router = useRouter();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");

 const nowSec = time.getHours() * 3600 + time.getMinutes() * 60 + time.getSeconds();

const prayerSeconds = [
  { name: "Subuh",   sec: 4 * 3600 + 43 * 60  },
  { name: "Dzuhur",  sec: 12 * 3600 + 9 * 60   },
  { name: "Ashar",   sec: 15 * 3600 + 12 * 60  },
  { name: "Maghrib", sec: 18 * 3600 + 15 * 60  },
  { name: "Isya",    sec: 19 * 3600 + 24 * 60  },
];
const nextPrayer = prayerSeconds.find((p) => p.sec > nowSec) ?? prayerSeconds[0];
let diff = nextPrayer.sec - nowSec;
if (diff < 0) diff += 86400;
const cdH = String(Math.floor(diff / 3600)).padStart(2, "0");
const cdM = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
const cdS = String(diff % 60).padStart(2, "0");

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >

        {/* ══════════════ HEADER ══════════════ */}
        {/*
          Trik: ImageBackground untuk gambar masjid,
          lalu di bawahnya ada View dengan warna bg (krem)
          yang punya borderTopRadius tinggi → efek menyatu
        */}
        <View>
          <ImageBackground
            source={require("../../assets/images/element.png")}
            style={{ width: "100%", paddingTop: 80, paddingBottom: 40, borderBottomLeftRadius : 20, borderBottomRightRadius : 20, overflow : 'hidden' }}
            imageStyle={{ resizeMode: "cover" }}
          >
            {/* overlay gelap */}
            <View
              style={{
                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: "rgba(20, 45, 45, 0.42)",
              }}
            />

            {/* Tanggal hijriyah + bell */}
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", paddingHorizontal: 20 }}>
              <View>
                <Text style={{ color: C.white, fontSize: 15, fontWeight: "700" }}>
                  12 Ramadan 1447 H
                </Text>
                <View style={{ flexDirection: "row", alignItems: "center", marginTop: 3 }}>
                  <MapPin size={11} color="#B0CECE" />
                  <Text style={{ color: "#B0CECE", fontSize: 12, marginLeft: 4 }}>
                    Bogor, Indonesia
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                onPress={() => router.push("/notifikasi")}
                style={{
                  width: 36, height: 36, borderRadius: 18,
                  backgroundColor: "rgba(255,255,255,0.18)",
                  alignItems: "center", justifyContent: "center",
                }}
              >
                <Bell size={17} color={C.white} />
              </TouchableOpacity>
            </View>

            {/* Jam besar + countdown */}
            <View style={{ alignItems: "center", marginTop: 30, marginBottom: 6 }}>
              <Text style={{ color: C.white, fontSize: 64, fontWeight: "800", letterSpacing: -2, lineHeight: 72 }}>
                {hh}.{mm}
              </Text>
              <Text style={{ color: "#A8CCCC", fontSize: 13, marginTop: 2 }}>
                {nextPrayer.name} dalam{"   "}{cdH}:{cdM}:{cdS}
              </Text>
            </View>

            {/* Jadwal sholat */}
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 30, paddingHorizontal: 25 }}>
              {prayerTimes.map(({ name, time: t, icon: Icon }) => (
                <View key={name} style={{ alignItems: "center" }}>
                  <Text style={{ color: "#A8CCCC", fontSize: 11, marginBottom: 5 }}>{name}</Text>
                  <Icon size={18} color={C.white} strokeWidth={1.5} />
                  <Text style={{ color: C.white, fontSize: 12, fontWeight: "600", marginTop: 5 }}>{t}</Text>
                </View>
              ))}
            </View>
          </ImageBackground>
        </View>

        {/* ══════════════ SEARCH BAR ══════════════ */}
        <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
          <View
            style={{
              backgroundColor: C.white,
              borderRadius: 50,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 14,
              paddingVertical: 12,
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <Search size={16} color="#9AACAC" />
            <Text style={{ color: "#9AACAC", fontSize: 14, marginLeft: 10 }}>
              Cari surat, doa, artikel, hadits ...
            </Text>
          </View>
        </View>

        {/* ══════════════ MENU GRID ══════════════ */}
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            paddingHorizontal: 12,
            paddingTop: 18,
            justifyContent: "space-between",
          }}
        >
          {menuItems.map(({ icon: Icon, label, route }) => (
            <TouchableOpacity
              key={label}
              onPress={() => router.push(route)}
              style={{ width: "23%", alignItems: "center", marginBottom: 14 }}
            >
              <View
                style={{
                  width: 56, height: 56, borderRadius: 28,
                  backgroundColor: C.menuBg,
                  alignItems: "center", justifyContent: "center",
                  marginBottom: 6,
                }}
              >
                <Icon size={22} color={C.teal} strokeWidth={1.6} />
              </View>
              <Text style={{ fontSize: 11, color: C.textDark, textAlign: "center" }}>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ══════════════ CARD RAMADAN ══════════════ */}
        <View style={{ paddingHorizontal: 16, paddingTop: 2 }}>
          <View
            style={{
              backgroundColor: C.tealDark,
              borderRadius: 18,
              padding: 18,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 34, marginRight: 14 }}>🌙</Text>
            <View>
              <Text style={{ color: C.white, fontWeight: "700", fontSize: 16 }}>
                Ramadhan Mubarak!
              </Text>
              <Text style={{ color: "#A8CCCC", fontSize: 13, marginTop: 3 }}>
                Selamat menjalankan ibadah puasa
              </Text>
            </View>
          </View>
        </View>

        {/* ══════════════ SECTION DOA ══════════════ */}
        <View style={{ paddingTop: 20 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 16,
              marginBottom: 12,
            }}
          >
            <Text style={{ fontWeight: "700", fontSize: 15, color: C.textDark }}>
              Aminkan doa saudaramu
            </Text>
            <TouchableOpacity>
              <Text style={{ color: C.teal, fontSize: 13 }}>Buat doa +</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {doaCards.map((card, i) => (
              <View
                key={i}
                style={{
                  width: 210,
                  backgroundColor: C.cardBg,
                  borderRadius: 16,
                  padding: 14,
                  marginRight: 12,
                }}
              >
                {/* Avatar logo + nama */}
                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
                  <View
                    style={{
                      width: 34, height: 34, borderRadius: 17,
                      alignItems: "center", justifyContent: "center",
                      marginRight: 8,
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      source={require("../../assets/images/logo.png")}
                      style={{ width: 26, height: 26, resizeMode: "contain" }}
                    />
                  </View>
                  <View>
                    <Text style={{ fontWeight: "700", fontSize: 12, color: C.textDark }}>
                      {card.name}
                    </Text>
                    <Text style={{ fontSize: 10, color: C.subtext }}>{card.time}</Text>
                  </View>
                </View>

                <Text style={{ fontWeight: "700", fontSize: 13, color: C.textDark, marginBottom: 6 }}>
                  {card.title}
                </Text>
                <Text style={{ fontSize: 11, color: "#6A7A7A", lineHeight: 17, marginBottom: 10 }}>
                  {card.desc}
                </Text>

                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Heart size={13} color={C.teal} />
                    <Text style={{ fontSize: 12, color: C.teal, fontWeight: "600", marginLeft: 4 }}>
                      Aamiin ({card.aamiin})
                    </Text>
                  </View>
                  <Share2 size={14} color="#9AACAC" />
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ══════════════ FOOTER NOTE ══════════════ */}
        <View style={{ paddingHorizontal: 20, paddingTop: 24, alignItems: "center" }}>
          <Text style={{ fontSize: 11, color: C.subtext, textAlign: "center", lineHeight: 18 }}>
            Semua operasional aplikasi ini di develop dengan individu{"\n"}
            bukan kelompok atau organisasi masyarakat
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}