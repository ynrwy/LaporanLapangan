import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  ambilSemuaLaporan,
  hapusLaporan,
  initDatabase,
  LaporanLapangan,
  tambahLaporan,
  updateLaporan,
} from "../../database"; // sesuaikan path jika perlu

const OPSI_KONDISI: Array<"Aman" | "Perlu Perbaikan" | "Bahaya"> = [
  "Aman",
  "Perlu Perbaikan",
  "Bahaya",
];

export default function LaporanScreen() {
  const [daftarLaporan, setDaftarLaporan] = useState<LaporanLapangan[]>([]);
  const [lokasi, setLokasi] = useState("");
  const [kondisi, setKondisi] = useState<"Aman" | "Perlu Perbaikan" | "Bahaya">(
    "Aman",
  );
  const [deskripsi, setDeskripsi] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    const setup = async () => {
      await initDatabase();
      await muatData();
    };
    setup();
  }, []);

  const muatData = async () => {
    const data = await ambilSemuaLaporan();
    setDaftarLaporan(data);
  };

  const resetForm = () => {
    setLokasi("");
    setKondisi("Aman");
    setDeskripsi("");
    setEditId(null);
  };

  const handleSimpan = async () => {
    if (!lokasi.trim()) {
      Alert.alert("Validasi", "Nama lokasi wajib diisi.");
      return;
    }
    if (editId !== null) {
      await updateLaporan(editId, lokasi, kondisi, deskripsi);
      Alert.alert("Sukses", "Laporan berhasil diperbarui.");
    } else {
      await tambahLaporan(lokasi, kondisi, deskripsi);
      Alert.alert("Sukses", "Laporan baru berhasil disimpan.");
    }
    resetForm();
    await muatData();
  };

  const handleEdit = (item: LaporanLapangan) => {
    setEditId(item.id);
    setLokasi(item.lokasi);
    setKondisi(item.kondisi);
    setDeskripsi(item.deskripsi);
  };

  const handleHapus = (id: number) => {
    Alert.alert("Konfirmasi", "Hapus laporan kondisi ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          await hapusLaporan(id);
          await muatData();
        },
      },
    ]);
  };

  const getBadgeColor = (status: string) => {
    switch (status) {
      case "Aman":
        return "#2e7d32";
      case "Perlu Perbaikan":
        return "#ed6c02";
      case "Bahaya":
        return "#d32f2f";
      default:
        return "#555";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Laporan Kondisi Lapangan</Text>

      {/* FORM INPUT */}
      <View style={styles.formCard}>
        <Text style={styles.label}>Lokasi / Titik Pantau</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Gudang Sektor B / Tiang Listrik #12"
          value={lokasi}
          onChangeText={setLokasi}
        />

        <Text style={styles.label}>Status Kondisi</Text>
        <View style={styles.statusContainer}>
          {OPSI_KONDISI.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.statusButton,
                kondisi === item && {
                  backgroundColor: getBadgeColor(item),
                  borderColor: getBadgeColor(item),
                },
              ]}
              onPress={() => setKondisi(item)}
            >
              <Text
                style={[
                  styles.statusText,
                  kondisi === item && { color: "#fff" },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Catatan / Deskripsi</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Detail temuan di lapangan..."
          value={deskripsi}
          onChangeText={setDeskripsi}
          multiline
        />

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.btnSimpan} onPress={handleSimpan}>
            <Text style={styles.btnText}>
              {editId !== null ? "Update Laporan" : "Simpan Laporan"}
            </Text>
          </TouchableOpacity>
          {editId !== null && (
            <TouchableOpacity style={styles.btnBatal} onPress={resetForm}>
              <Text style={styles.btnText}>Batal</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* DAFTAR LAPORAN */}
      <FlatList
        data={daftarLaporan}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Belum ada data laporan lapangan.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.lokasi}</Text>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: getBadgeColor(item.kondisi) },
                ]}
              >
                <Text style={styles.badgeText}>{item.kondisi}</Text>
              </View>
            </View>
            <Text style={styles.cardDate}>{item.tanggal}</Text>
            {item.deskripsi ? (
              <Text style={styles.cardDesc}>{item.deskripsi}</Text>
            ) : null}
            <View style={styles.cardActions}>
              <TouchableOpacity onPress={() => handleEdit(item)}>
                <Text style={styles.linkEdit}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleHapus(item.id)}>
                <Text style={styles.linkHapus}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f6f8", padding: 16 },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1a1a1a",
  },
  formCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    elevation: 2,
  },
  label: { fontSize: 13, fontWeight: "600", color: "#444", marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#fafafa",
  },
  textArea: { height: 70, textAlignVertical: "top" },
  statusContainer: { flexDirection: "row", gap: 8, marginBottom: 12 },
  statusButton: {
    flex: 1,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    alignItems: "center",
  },
  statusText: { fontSize: 12, fontWeight: "600", color: "#333" },
  actionRow: { flexDirection: "row", gap: 10 },
  btnSimpan: {
    flex: 1,
    backgroundColor: "#0284c7",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btnBatal: {
    backgroundColor: "#64748b",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "bold" },
  emptyText: { textAlign: "center", color: "#888", marginTop: 20 },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: "#222", flex: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "bold" },
  cardDate: { fontSize: 11, color: "#888", marginTop: 2, marginBottom: 6 },
  cardDesc: { fontSize: 14, color: "#444", marginBottom: 10 },
  cardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 8,
  },
  linkEdit: { color: "#0284c7", fontWeight: "600" },
  linkHapus: { color: "#d32f2f", fontWeight: "600" },
});
