import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';

// Usado para os estados de carregamento, erro e lista vazia.
export default function StateMessage({ loading, title, message, onRetry }) {
  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" color="#1b4b8f" /> : null}
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {onRetry ? (
        <TouchableOpacity style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>Tentar novamente</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 18, fontWeight: '700', color: '#1b2a41', marginTop: 12, textAlign: 'center' },
  message: { fontSize: 14, color: '#5c6b80', marginTop: 6, textAlign: 'center' },
  button: { marginTop: 16, backgroundColor: '#1b4b8f', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '600' },
});
