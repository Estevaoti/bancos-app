import { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchBanks } from '../services/api';
import BankCard from '../components/BankCard';
import StateMessage from '../components/StateMessage';

function friendlyError(code) {
  if (code === 'TIMEOUT') return 'A conexão demorou demais. Tente novamente.';
  if (code === 'NETWORK') return 'Não foi possível conectar. Verifique sua internet.';
  if (code.startsWith('HTTP_')) return 'O serviço está indisponível no momento. Tente mais tarde.';
  return 'Recebemos uma resposta inesperada do servidor.';
}

export default function HomeScreen() {
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const inFlight = useRef(false); // impede requisições simultâneas
  const controller = useRef(null);

  const load = useCallback(async (isRefresh = false) => {
    if (inFlight.current) return;
    inFlight.current = true;
    controller.current = new AbortController();
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);

    try {
      setBanks(await fetchBanks(controller.current.signal));
    } catch (e) {
      if (e.message === 'CANCELLED') return;
      setError(friendlyError(e.message));
    } finally {
      inFlight.current = false;
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
    return () => controller.current?.abort();
  }, [load]);

  const renderBody = () => {
    if (loading) return <StateMessage loading message="Carregando bancos..." />;
    if (error && banks.length === 0)
      return <StateMessage title="Ops!" message={error} onRetry={() => load()} />;
    return (
      <FlatList
        data={banks}
        keyExtractor={(item, index) => `${item.ispb}-${index}`}
        renderItem={({ item }) => <BankCard bank={item} />}
        contentContainerStyle={banks.length === 0 ? styles.emptyList : styles.list}
        ListHeaderComponent={error ? <Text style={styles.inlineError}>{error}</Text> : null}
        ListEmptyComponent={
          <StateMessage title="Nenhum dado disponível" message="A API não retornou nenhum banco." />
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} />}
      />
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Bancos do Brasil</Text>
        <TouchableOpacity
          style={[styles.refresh, (loading || refreshing) && styles.disabled]}
          onPress={() => load(true)}
          disabled={loading || refreshing}
        >
          <Text style={styles.refreshText}>Atualizar</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.body}>{renderBody()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1b4b8f' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  refresh: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  refreshText: { color: '#fff', fontWeight: '600' },
  disabled: { opacity: 0.5 },
  body: { flex: 1, backgroundColor: '#f2f5fa' },
  list: { paddingVertical: 16 },
  emptyList: { flexGrow: 1 },
  inlineError: { color: '#b00020', textAlign: 'center', marginHorizontal: 16, marginBottom: 12 },
});
