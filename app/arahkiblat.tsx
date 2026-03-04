import { View, Text, TouchableOpacity, StatusBar, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, MoreVertical } from "lucide-react-native";
import { WebView } from "react-native-webview";
import { useState } from "react";

export default function arahkiblat() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#E8EAF0" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#E8EAF0" />

      {/* Header */}
      <View style={{
        flexDirection: "row", alignItems: "center", justifyContent: "space-between",
        paddingHorizontal: 16, paddingVertical: 14,
        borderBottomWidth: 0.5, borderBottomColor: "#D0D4DC",
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "800", color: "#1C2828" }}>Arah Kiblat</Text>
        <TouchableOpacity>
          <MoreVertical size={22} color="#4A7070" strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {/* WebView Google Qibla Finder */}
      <View style={{ flex: 1 }}>
        {loading && (
          <View style={{
            position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
            alignItems: "center", justifyContent: "center",
            backgroundColor: "#E8EAF0", zIndex: 10,
          }}>
            <ActivityIndicator size="large" color="#4A7070" />
            <Text style={{ color: "#7A9A9A", marginTop: 12 }}>Memuat Qibla Finder...</Text>
          </View>
        )}
        <WebView
          source={{ uri: "https://qiblafinder.withgoogle.com/intl/id/intro" }}
          style={{ flex: 1 }}
          onLoadEnd={() => setLoading(false)}
          geolocationEnabled={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
        />
      </View>
    </SafeAreaView>
  );
}