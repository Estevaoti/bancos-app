import { View, Text, StyleSheet } from 'react-native';

// Campos da BrasilAPI: ispb (string), name, code e fullName (podem vir nulos).
export default function BankCard({ bank }) {
  const title = bank.name || bank.fullName || 'Instituição sem nome informado';
  const showFullName = bank.fullName && bank.fullName !== title;

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{title}</Text>
      {showFullName ? <Text style={styles.full}>{bank.fullName}</Text> : null}
      <View style={styles.row}>
        <Text style={styles.tag}>Código: {bank.code ?? '—'}</Text>
        <Text style={styles.tag}>ISPB: {bank.ispb}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  name: { fontSize: 16, fontWeight: '700', color: '#1b2a41' },
  full: { fontSize: 13, color: '#5c6b80', marginTop: 4 },
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  tag: {
    fontSize: 12,
    color: '#1b4b8f',
    backgroundColor: '#e6eefb',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
});
