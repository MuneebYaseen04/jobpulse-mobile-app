import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, RefreshControl, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import JobCard from '../components/JobCard';
import JobHeader from '../components/JobHeader';
import Loading from '../components/Loading';
import { getJobs } from '../services/jobService';

const FILTERS = ['All', 'Job', 'Internship'];

export default function HomeScreen({ navigation }) {
  const [filter, setFilter] = useState('All');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadJobs = useCallback(async (showLoader = true) => {
    if (showLoader) setLoading(true);
    setError('');
    try {
      const result = await getJobs(filter);
      setJobs(result);
    } catch (err) {
      setError(err?.message || 'Could not load jobs. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [filter]);

  useEffect(() => { loadJobs(true); }, [loadJobs]);

  const onRefresh = () => {
    setRefreshing(true);
    loadJobs(false);
  };

  const renderHeader = () => (
    <>
      <JobHeader />
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Latest opportunities</Text>
        <Text style={styles.count}>{jobs.length} found</Text>
      </View>
      <View style={styles.filters}>
        {FILTERS.map((item) => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.activeFilter]}>
            <Text style={[styles.filterText, filter === item && styles.activeFilterText]}>{item === 'All' ? 'All' : item === 'Job' ? 'Jobs' : 'Internships'}</Text>
          </Pressable>
        ))}
      </View>
    </>
  );

  if (loading) return <SafeAreaView style={styles.safe}><Loading /></SafeAreaView>;

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => <JobCard job={item} onPress={() => navigation.navigate('JobDetails', { job: item })} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#155EEF" />}
        ListEmptyComponent={
          <View style={styles.messageBox}>
            <Text style={styles.messageTitle}>{error ? 'Unable to load jobs' : 'No jobs available yet'}</Text>
            <Text style={styles.message}>{error || 'New opportunities will appear here when an admin publishes them.'}</Text>
            {error ? <Pressable onPress={() => loadJobs(true)} style={styles.retry}><Text style={styles.retryText}>Try again</Text></Pressable> : null}
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F7FB' },
  list: { paddingHorizontal: 18, paddingBottom: 28 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: '#182230', fontSize: 17, fontWeight: '900' },
  count: { color: '#8993A4', fontSize: 12 },
  filters: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  filter: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 22, backgroundColor: '#EAEFF6' },
  activeFilter: { backgroundColor: '#155EEF' },
  filterText: { color: '#475467', fontSize: 12, fontWeight: '700' },
  activeFilterText: { color: '#FFFFFF' },
  messageBox: { padding: 24, alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, marginTop: 10 },
  messageTitle: { color: '#182230', fontSize: 16, fontWeight: '800', textAlign: 'center' },
  message: { color: '#667085', fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 8 },
  retry: { marginTop: 14, backgroundColor: '#155EEF', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 10 },
  retryText: { color: '#FFFFFF', fontWeight: '800' }
});
