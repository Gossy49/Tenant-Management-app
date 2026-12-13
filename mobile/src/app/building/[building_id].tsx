import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { tenants } from "../../data/tenants";

export default function BuildingScreen() {
  const { building_id } = useLocalSearchParams();
  const list = tenants.filter((t) => t.building === Number(building_id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Building {building_id} Tenants</Text>
      <FlatList
        data={list}
        keyExtractor={(t) => t.id}
        ListEmptyComponent={<Text>No tenants found for this building yet.</Text>}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/tenant/${item.id}`)} style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Apartment {item.apartment_number}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  card: { padding: 16, borderRadius: 10, backgroundColor: "#eef2f7", marginBottom: 12 },
  name: { fontSize: 17, fontWeight: "600" },
});