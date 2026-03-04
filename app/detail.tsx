import { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ChevronLeft, Play, Pause, Bookmark, Volume2, StopCircle } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Audio } from "expo-av";
import { BookmarkStore } from "./quranbookmark";

// ─── Types ───────────────────────────────────────────────
type Ayat = {
  id: number;
  surah: number;
  nomor: number;
  ar: string;
  tr: string;
  idn: string;
};

type DetailSurah = {
  nomor: number;
  nama: string;
  nama_latin: string;
  jumlah_ayat: number;
  tempat_turun: string;
  arti: string;
  deskripsi: string;
  audio: string;
  ayat: Ayat[];
};

// ─── Helper ──────────────────────────────────────────────
function stripHtml(str: string): string {
  return str ? str.replace(/<[^>]*>/g, "") : "";
}

// ─── Ayat Item ───────────────────────────────────────────
function AyatItem({
  ayat,
  isPlaying,
  onPlay,
  isBookmarked,
  onBookmark,
}: {
  ayat: Ayat;
  isPlaying: boolean;
  onPlay: () => void;
  isBookmarked: boolean;
  onBookmark: () => void;
}) {
  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingVertical: 18,
        borderBottomWidth: 0.5,
        borderBottomColor: "#D8D0C0",
        backgroundColor: isPlaying ? "rgba(74,112,112,0.07)" : "transparent",
      }}
    >
      {/* Nomor + play + bookmark */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: "#4A7070", alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: "#fff", fontSize: 13, fontWeight: "700" }}>{ayat.nomor}</Text>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={onPlay} style={{ marginRight: 18 }}>
            {isPlaying
              ? <Pause size={18} color="#4A7070" strokeWidth={2} />
              : <Play size={18} color="#7A9A9A" strokeWidth={1.6} />
            }
          </TouchableOpacity>
          <TouchableOpacity onPress={onBookmark}>
          <Bookmark
            size={18}
            color={isBookmarked ? "#4A7070" : "#7A9A9A"}
            strokeWidth={1.6}
            fill={isBookmarked ? "#4A7070" : "transparent"}
          />
        </TouchableOpacity>
        </View>
      </View>

      {/* Teks Arab */}
      <Text style={{ textAlign: "right", fontSize: 26, color: "#1C2828", lineHeight: 44, fontFamily: "serif", marginBottom: 14 }}>
        {ayat.ar}
      </Text>

      {/* Transliterasi */}
      {!!ayat.tr && (
        <Text style={{ fontSize: 13, color: "#4A7070", fontStyle: "italic", marginBottom: 6, lineHeight: 20 }}>
          {stripHtml(ayat.tr)}
        </Text>
      )}

      {/* Terjemahan */}
      {!!ayat.idn && (
        <Text style={{ fontSize: 13, color: "#4A5A5A", lineHeight: 20 }}>
          {stripHtml(ayat.idn)}
        </Text>
      )}
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function detail() {
  const router = useRouter();
  const { nomor } = useLocalSearchParams<{ nomor: string }>();

  const [surahDetail, setSurahDetail] = useState<DetailSurah | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Audio
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [playingAyat, setPlayingAyat] = useState<number | null>(null);
  const [bookmarkedAyat, setBookmarkedAyat] = useState<number[]>([]);

  // ── Fetch data surah ──
  useEffect(() => {
    if (!nomor) return;
    setLoading(true);
    setError(null);
    fetch(`https://quran-api.santrikoding.com/api/surah/${nomor}`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((data) => {
        const s = data?.data ?? data;
        setSurahDetail(s);
        // Load bookmark yang sudah ada
        const saved = (s.ayat ?? [])
          .filter((a: Ayat) => BookmarkStore.isBookmarked(s.nomor, a.nomor))
          .map((a: Ayat) => a.nomor);
        setBookmarkedAyat(saved);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [nomor]);

  // ── Setup audio mode ──
  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      staysActiveInBackground: false,
    });
    // Cleanup saat unmount
    return () => { stopAudio(); };
  }, []);

  // ── Stop semua audio yang sedang main ──
  async function stopAudio() {
    try {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    } catch (_) {}
    setIsPlayingFull(false);
    setPlayingAyat(null);
  }

  // ── Putar full surah (dari API santrikoding) ──
  async function handlePlayFull() {
    if (!surahDetail?.audio) return;

    if (isPlayingFull) {
      await stopAudio();
      return;
    }

    await stopAudio();
    setIsLoadingAudio(true);

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: surahDetail.audio },
        { shouldPlay: true },
        (status) => {
          if (status.isLoaded && status.didJustFinish) {
            setIsPlayingFull(false);
            soundRef.current = null;
          }
        }
      );
      soundRef.current = sound;
      setIsPlayingFull(true);
    } catch (e) {
      console.error("Audio full error:", e);
    } finally {
      setIsLoadingAudio(false);
    }
  }

  // ── Putar per ayat (CDN everyayah - Abdul Basit) ──
  async function handlePlayAyat(ayatNomor: number) {
    if (!surahDetail) return;

    // Kalau ayat ini sedang main → stop
    if (playingAyat === ayatNomor) {
      await stopAudio();
      return;
    }

    

    await stopAudio();
    setIsLoadingAudio(true);

    // Format URL: {surah 3 digit}{ayat 3 digit}.mp3
    const surahPad = String(surahDetail.nomor).padStart(3, "0");
    const ayatPad  = String(ayatNomor).padStart(3, "0");
    const audioUrl = `https://everyayah.com/data/Abdul_Basit_Murattal_64kbps/${surahPad}${ayatPad}.mp3`;

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true },
        (status) => {
          if (status.isLoaded && status.didJustFinish) {
            setPlayingAyat(null);
            soundRef.current = null;
          }
        }
      );
      soundRef.current = sound;
      setPlayingAyat(ayatNomor);
    } catch (e) {
      console.error("Audio ayat error:", e);
    } finally {
      setIsLoadingAudio(false);
    }
  }
  function toggleBookmark(ayat: Ayat) {
      if (!surahDetail) return;
      if (BookmarkStore.isBookmarked(surahDetail.nomor, ayat.nomor)) {
        BookmarkStore.remove(surahDetail.nomor, ayat.nomor);
        setBookmarkedAyat(prev => prev.filter(n => n !== ayat.nomor));
      } else {
        BookmarkStore.add({
          surahNomor: surahDetail.nomor,
          surahNama: surahDetail.nama_latin,
          ayatNomor: ayat.nomor,
          arab: ayat.ar,
          terjemah: ayat.idn,
        });
        setBookmarkedAyat(prev => [...prev, ayat.nomor]);
      }
    }

  // ── Loading ──
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF", alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#4A7070" />
        <Text style={{ color: "#7A8A8A", marginTop: 12 }}>Memuat surah...</Text>
      </SafeAreaView>
    );
  }

  // ── Error ──
  if (error || !surahDetail) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF", alignItems: "center", justifyContent: "center", paddingHorizontal: 24 }}>
        <Text style={{ color: "#7A8A8A", textAlign: "center" }}>{error ?? "Data tidak ditemukan."}</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
          <Text style={{ color: "#4A7070", fontWeight: "700" }}>← Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

      {/* ── Header ── */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, borderBottomWidth: 0.5, borderBottomColor: "#D8D0C0" }}>
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <TouchableOpacity
            onPress={() => { stopAudio(); router.back(); }}
            style={{ marginRight: 10 }}
          >
            <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
          </TouchableOpacity>
          <View>
            <Text style={{ fontSize: 18, fontWeight: "800", color: "#1C2828" }}>{surahDetail.nama_latin}</Text>
            <Text style={{ fontSize: 12, color: "#7A8A8A", marginTop: 1 }}>
              {surahDetail.arti} • {surahDetail.jumlah_ayat} Ayat • {surahDetail.tempat_turun}
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ fontSize: 20, color: "#4A7070", fontFamily: "serif", marginRight: 12 }}>{surahDetail.nama}</Text>
          <TouchableOpacity onPress={() => router.push("/quranbookmark")}>
            <Bookmark size={20} color="#4A7070" strokeWidth={1.8} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Tombol Putar Full Surah ── */}
      <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 4 }}>
        <TouchableOpacity
          onPress={handlePlayFull}
          disabled={isLoadingAudio}
          style={{
            backgroundColor: isPlayingFull ? "#2E5050" : "#4A7070",
            borderRadius: 12,
            paddingVertical: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {isLoadingAudio && playingAyat === null ? (
            <ActivityIndicator size="small" color="#fff" style={{ marginRight: 8 }} />
          ) : isPlayingFull ? (
            <StopCircle size={18} color="#fff" strokeWidth={1.8} style={{ marginRight: 8 }} />
          ) : (
            <Volume2 size={18} color="#fff" strokeWidth={1.8} style={{ marginRight: 8 }} />
          )}
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>
            {isLoadingAudio && playingAyat === null
              ? "Memuat audio..."
              : isPlayingFull
              ? "Stop Surah"
              : "Putar Full Surah"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── List Ayat ── */}
      <FlatList
        data={surahDetail.ayat}
        keyExtractor={(item) => String(item.nomor)}
        renderItem={({ item }) => (
          <AyatItem
            ayat={item}
            isPlaying={playingAyat === item.nomor}
            onPlay={() => handlePlayAyat(item.nomor)}
            isBookmarked={bookmarkedAyat.includes(item.nomor)}
            onBookmark={() => toggleBookmark(item)}
          />
        )}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "#EDE8DF" }}
        ListEmptyComponent={
          <View style={{ padding: 32, alignItems: "center" }}>
            <Text style={{ color: "#9AACAC" }}>Tidak ada ayat ditemukan.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}