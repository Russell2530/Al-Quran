import { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { ChevronLeft, Trash2, Sparkles, Send } from "lucide-react-native";

// ── Konfigurasi API ───────────────────────────────────────
const TOGETHER_API_KEY = "tgp_v1_vDjlv1dhu0ls34rsWmxNOGm36_eMCmdEWc723uYn9RU";
const TOGETHER_MODEL   = "meta-llama/Llama-3.3-70B-Instruct-Turbo";

const SYSTEM_PROMPT = `Kamu adalah Asisten Islami AI yang fokus menjawab pertanyaan seputar Islam.
Kamu hanya menjawab pertanyaan yang berkaitan dengan:
- Al-Quran dan tafsirnya
- Hadits dan sunnah Nabi
- Fiqih dan hukum Islam
- Doa dan dzikir
- Sejarah Islam
- Akhlak dan ibadah

Jawab dalam Bahasa Indonesia yang sopan, jelas, dan sesuai dengan ajaran Islam yang benar.
Jika ditanya di luar topik Islam, tolak dengan sopan dan arahkan kembali ke topik Islam.`;

const CONTOH_PERTANYAAN = [
  "Apa amalan terbaik setelah shalat wajib?",
  "Jelaskan perbedaan zakat fitrah dan zakat maal",
  "Doa ketika merasa gelisah",
];

// ── Types ─────────────────────────────────────────────────
type Message = {
  role: "user" | "assistant";
  content: string;
};

// ── Bubble chat ───────────────────────────────────────────
function ChatBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <View
      style={{
        marginBottom: 12,
        alignItems: isUser ? "flex-end" : "flex-start",
        paddingHorizontal: 16,
      }}
    >
      {/* Label AI */}
      {!isUser && (
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
          <View
            style={{
              width: 28, height: 28, borderRadius: 14,
              backgroundColor: "#4A7070",
              alignItems: "center", justifyContent: "center",
              marginRight: 8,
            }}
          >
            <Sparkles size={14} color="#fff" strokeWidth={1.8} />
          </View>
          <Text style={{ fontSize: 13, fontWeight: "700", color: "#4A7070" }}>Asisten AI</Text>
        </View>
      )}

      {/* Bubble */}
      <View
        style={{
          maxWidth: "85%",
          backgroundColor: isUser ? "#4A7070" : "#fff",
          borderRadius: 16,
          borderBottomRightRadius: isUser ? 4 : 16,
          borderBottomLeftRadius: isUser ? 16 : 4,
          padding: 14,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 1,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            color: isUser ? "#fff" : "#1C2828",
            lineHeight: 21,
          }}
        >
          {msg.content}
        </Text>
      </View>
    </View>
  );
}

// ── Main Screen ───────────────────────────────────────────
export default function ai() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Assalamualaikum! Saya siap bantu pertanyaan seputar Islam: Al-Quran, hadits, fiqih, doa, dan sejarah Islam.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto scroll ke bawah
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages]);

  // ── Kirim pesan ──────────────────────────────────────────
  async function handleSend(text?: string) {
    const userText = (text ?? input).trim();
    if (!userText || loading) return;

    const userMsg: Message = { role: "user", content: userText };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("https://api.together.xyz/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${TOGETHER_API_KEY}`,
        },
        body: JSON.stringify({
          model: TOGETHER_MODEL,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...newMessages.map((m) => ({ role: m.role, content: m.content })),
          ],
          max_tokens: 1024,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const aiText = data.choices?.[0]?.message?.content ?? "Maaf, tidak ada respons dari AI.";

      setMessages((prev) => [...prev, { role: "assistant", content: aiText }]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Maaf, terjadi kesalahan saat menghubungi AI. Coba lagi.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // ── Hapus chat ───────────────────────────────────────────
  function handleClear() {
    Alert.alert("Hapus Chat", "Yakin ingin menghapus semua percakapan?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () =>
          setMessages([
            {
              role: "assistant",
              content: "Assalamualaikum! Saya siap bantu pertanyaan seputar Islam: Al-Quran, hadits, fiqih, doa, dan sejarah Islam.",
            },
          ]),
      },
    ]);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EDE8DF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE8DF" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {/* ── Header ── */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingTop: 8,
            paddingBottom: 12,
            borderBottomWidth: 0.5,
            borderBottomColor: "#D4CFC7",
          }}
        >
          <TouchableOpacity onPress={() => router.push('/(tabs)')} style={{ marginRight: 10 }}>
            <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
          </TouchableOpacity>

          {/* Avatar AI */}
          <View
            style={{
              width: 42, height: 42, borderRadius: 21,
              backgroundColor: "#4A7070",
              alignItems: "center", justifyContent: "center",
              marginRight: 12,
            }}
          >
            <Sparkles size={20} color="#fff" strokeWidth={1.8} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "800", color: "#1C2828" }}>
              Asisten Islami AI
            </Text>
            <Text style={{ fontSize: 12, color: "#7A9A9A" }}>
              Fokus tanya jawab seputar Islam
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleClear}
            style={{
              width: 38, height: 38, borderRadius: 19,
              backgroundColor: "#E8E3DA",
              alignItems: "center", justifyContent: "center",
            }}
          >
            <Trash2 size={16} color="#7A9A9A" strokeWidth={1.8} />
          </TouchableOpacity>
        </View>

        {/* ── Contoh pertanyaan (tampil hanya saat chat masih awal) ── */}
        {messages.length <= 1 && (
          <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 4 }}>
            <Text style={{ fontSize: 13, fontWeight: "700", color: "#4A6060", marginBottom: 10 }}>
              Contoh pertanyaan:
            </Text>
            {CONTOH_PERTANYAAN.map((q, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => handleSend(q)}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 13,
                  marginBottom: 8,
                  shadowColor: "#000",
                  shadowOpacity: 0.04,
                  shadowRadius: 4,
                  elevation: 1,
                }}
              >
                <Text style={{ fontSize: 14, color: "#1C2828" }}>{q}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ── Chat list ── */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => <ChatBubble msg={item} />}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />

        {/* Loading indicator */}
        {loading && (
          <View style={{ paddingHorizontal: 16, paddingBottom: 8, flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: "#4A7070", alignItems: "center", justifyContent: "center", marginRight: 8 }}>
              <Sparkles size={14} color="#fff" strokeWidth={1.8} />
            </View>
            <View style={{ backgroundColor: "#fff", borderRadius: 12, padding: 12 }}>
              <ActivityIndicator size="small" color="#4A7070" />
            </View>
          </View>
        )}

        {/* ── Input box ── */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 0.5,
            borderTopColor: "#D4CFC7",
            backgroundColor: "#EDE8DF",
          }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "#fff",
              borderRadius: 50,
              paddingHorizontal: 16,
              paddingVertical: 11,
              marginRight: 10,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Tanyakan seputar Islam..."
              placeholderTextColor="#9AACAC"
              style={{ fontSize: 14, color: "#1C2828", padding: 0 }}
              multiline
              onSubmitEditing={() => handleSend()}
              returnKeyType="send"
              editable={!loading}
            />
          </View>

          <TouchableOpacity
            onPress={() => handleSend()}
            disabled={!input.trim() || loading}
            style={{
              width: 44, height: 44, borderRadius: 22,
              backgroundColor: input.trim() && !loading ? "#4A7070" : "#C8D8D8",
              alignItems: "center", justifyContent: "center",
            }}
          >
            <Send size={18} color="#fff" strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}