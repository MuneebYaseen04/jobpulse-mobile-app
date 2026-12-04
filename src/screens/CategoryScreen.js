import React, { useEffect, useState } from 'react';
import { FlatList, RefreshControl, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import JobCard from '../components/JobCard';
import Loading from '../components/Loading';
import { getJobs } from '../services/jobService';

export default function CategoryScreen({ route, navigation }) {
  const type = route.params?.type || 'Job';
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setError('');
    try { setJobs(await getJobs(type)); }
    catch (err) { setError(err?.message || 'Could not load this category.'); }
    finally { setLoading(false); setRefreshing(false); }
  };

  useEffect(() => { load(); }, [type]);
  if (loading) return <SafeAreaView style={styles.safe}><Loading /></SafeAreaView>;

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<View style={styles.heading}><Text style={styles.title}>{type === 'Job' ? 'Jobs' : 'Internships'}</Text><Text style={styles.subtitle}>Browse the latest {type.toLowerCase()} postings.</Text></View>}
        renderItem={({ item }) => <JobCard job={item} onPress={() => navigation.navigate('JobDetails', { job: item })} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
        ListEmptyComponent={<Text style={styles.empty}>{error || 'No postings in this category yet.'}</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#F5F7FB' }, list: { padding: 18, paddingBottom: 30 }, heading: { paddingVertical: 12 }, title: { color: '#101828', fontSize: 25, fontWeight: '900' }, subtitle: { color: '#667085', fontSize: 13, marginTop: 5 }, empty: { color: '#667085', textAlign: 'center', padding: 25 } });
