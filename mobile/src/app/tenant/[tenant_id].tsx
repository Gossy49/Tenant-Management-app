import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { tenants } from "../../data/tenants";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export default function TenantScreen() {
  const { tenant_id } = useLocalSearchParams();
  const tenant = tenants.find((t) => t.id === tenant_id);

  if (!tenant) return <Text style={{ padding: 60 }}>Tenant not found.</Text>;

  const paid = tenant.payments.reduce((sum, p) => sum + p.amount, 0);
  const balance = Math.max(tenant.rent_amount - paid, 0);
  const naira = (n: number) => `₦${n.toLocaleString()}`;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{tenant.name}</Text>

      <Text style={styles.section}>Tenant Info</Text>
      <Row label="Email" value={tenant.email} />
      <Row label="Building" value={`Building ${tenant.building}`} />
      <Row label="Apartment" value={`${tenant.apartment_number} (${tenant.apartment_type})`} />
      <Row label="Due date" value={tenant.due_date} />

      <Text style={styles.section}>Rent</Text>
      <Row label="Annual rent" value={naira(tenant.rent_amount)} />
      <Row label="Total paid" value={naira(paid)} />
      <Row label="Balance" value={naira(balance)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  section: { fontSize: 16, fontWeight: "700", marginTop: 20, marginBottom: 8, color: "#2563eb" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderColor: "#e5e7eb" },
  label: { color: "#6b7280" },
  value: { fontWeight: "600" },
});