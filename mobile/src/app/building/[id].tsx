import { View, Text, FlatList, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

const tenants = [
  { name: "John Ade", building: 1, apartment_number: 1, rent_amount: 400000, payments: [{ amount: 100000 }, { amount: 200000 }] },
  { name: "Mary Obi", building: 1, apartment_number: 2, rent_amount: 350000, payments: [{ amount: 350000 }] },
  { name: "Tunde Bello", building: 2, apartment_number: 1, rent_amount: 500000, payments: [] },
];

export default function BuildingScreen() {
  const { id } = useLocalSearchParams();
  const list = tenants.filter((t) => t.building === Number(id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Building {id} Tenants</Text>
      <FlatList
        data={list}
        keyExtractor={(t) => t.name}
        ListEmptyComponent={<Text>No tenants found for this building yet.</Text>}
        renderItem={({ item }) => {
          const paid = item.payments.reduce((sum, p) => sum + p.amount, 0);
          const balance = Math.max(item.rent_amount - paid, 0);
          return (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name} · Apt {item.apartment_number}</Text>
              <Text>Paid: ₦{paid.toLocaleString()}</Text>
              <Text>Balance: ₦{balance.toLocaleString()}</Text>
            </View>
          );
        }}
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