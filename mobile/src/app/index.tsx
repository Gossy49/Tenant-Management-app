import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

const buildings = [
  { id: "1", name: "Building 1", address: "Kujawska 10" },
  { id: "2", name: "Building 2", address: "Zamenhofa 13" },
];

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Buildings</Text>
      <FlatList
        data={buildings}
        keyExtractor={(b) => b.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/building/${item.id}`)}>
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.address}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 16 },
  card: { padding: 16, borderRadius: 10, backgroundColor: "#eef2f7", marginBottom: 12 },
  name: { fontSize: 18, fontWeight: "600" },
});