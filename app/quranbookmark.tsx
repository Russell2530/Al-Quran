import { View, Text, TouchableOpacity, StatusBar, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, BookmarkX, BookOpen } from "lucide-react-native";
import React, { useState, useEffect } from "react";

const C = { bg: "#F2EDE4", teal: "#4A7070", white: "#fff", textDk: "#1C2828", sub: "#9AACAC" };

// ─── Type bookmark ───────────────────────────────────────
export type BookmarkItem = {
  surahNomor: number;
  surahNama: string;
  ayatNomor: number;
  arab: string;
  terjemah: string;
};

// ─── Global bookmark store (in-memory, bisa diganti AsyncStorage) ─────────────
let _bookmarks: BookmarkItem[] = [];
let _listeners: (() => void)[] = [];

export const BookmarkStore = {
  getAll: () => _bookmarks,
  add: (item: BookmarkItem) => {
    const exists = _bookmarks.find(
      (b) => b.surahNomor === item.surahNomor && b.ayatNomor === item.ayatNomor
    );
    if (!exists) {
      _bookmarks = [item, ..._bookmarks];
      _listeners.forEach((l) => l());
    }
  },
  remove: (surahNomor: number, ayatNomor: number) => {
    _bookmarks = _bookmarks.filter(
      (b) => !(b.surahNomor === surahNomor && b.ayatNomor === ayatNomor)
    );
    _listeners.forEach((l) => l());
  },
  isBookmarked: (surahNomor: number, ayatNomor: number) =>
    _bookmarks.some((b) => b.surahNomor === surahNomor && b.ayatNomor === ayatNomor),
  subscribe: (fn: () => void) => {
    _listeners.push(fn);
    return () => { _listeners = _listeners.filter((l) => l !== fn); };
  },
};

// ─── Main Screen ─────────────────────────────────────────
export default function QuranbookmarkScreen() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(BookmarkStore.getAll());

    useEffect(() => {
    const unsub = BookmarkStore.subscribe(() =>
        setBookmarks([...BookmarkStore.getAll()])
    );
    return unsub;
    }, []);

  require("react").useEffect(() => {
    const unsub = BookmarkStore.subscribe(() => setBookmarks([...BookmarkStore.getAll()]));
    return unsub;
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "#D4CFC7" }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 12 }}>
          <ChevronLeft size={24} color={C.teal} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: C.textDk }}>Bookmark</Text>
      </View>

      {bookmarks.length === 0 ? (
        /* ── Empty state ── */
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32 }}>
          <BookmarkX size={64} color="#B0BCBC" strokeWidth={1.2} style={{ marginBottom: 16 }} />
          <Text style={{ fontSize: 16, fontWeight: "700", color: "#7A8A8A", marginBottom: 8 }}>
            Belum ada bookmark
          </Text>
          <Text style={{ fontSize: 13, color: C.sub, textAlign: "center", lineHeight: 20 }}>
            Tap icon bookmark pada ayat untuk menyimpan
          </Text>
        </View>
      ) : (
        /* ── List bookmark ── */
        <FlatList
          data={bookmarks}
          keyExtractor={(item) => `${item.surahNomor}-${item.ayatNomor}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push(`/detail?nomor=${item.surahNomor}`)}
              style={{
                backgroundColor: C.white, borderRadius: 16, padding: 16,
                marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
              }}
            >
              {/* Header: nama surah + nomor ayat */}
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: "#EEF4F4", alignItems: "center", justifyContent: "center", marginRight: 10 }}>
                    <BookOpen size={16} color={C.teal} strokeWidth={1.8} />
                  </View>
                  <Text style={{ fontSize: 14, fontWeight: "700", color: C.textDk }}>{item.surahNama}</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Text style={{ fontSize: 12, color: C.sub, marginRight: 8 }}>Ayat {item.ayatNomor}</Text>
                  <TouchableOpacity
                    onPress={() => BookmarkStore.remove(item.surahNomor, item.ayatNomor)}
                    style={{ backgroundColor: "#FFF0F0", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 }}
                  >
                    <Text style={{ fontSize: 11, color: "#E53935", fontWeight: "700" }}>Hapus</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Teks Arab */}
              <Text style={{ textAlign: "right", fontSize: 18, color: C.textDk, lineHeight: 34, fontFamily: "serif", marginBottom: 8 }} numberOfLines={2}>
                {item.arab}
              </Text>

              {/* Terjemah */}
              <Text style={{ fontSize: 12, color: C.sub, lineHeight: 18 }} numberOfLines={2}>
                {item.terjemah}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}