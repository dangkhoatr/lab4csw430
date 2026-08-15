import React from 'react';

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ContactListItem from './ContactListItem';
import { useStorage } from './StorageContext';

export default function Contacts({ navigation }) {
  const {
    contacts,
    loading,
    fetchContacts,
    isFavorite,
  } = useStorage();

  if (loading && contacts.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>
          Đang tải danh bạ...
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={contacts}
      keyExtractor={(item) => item.id}
      refreshing={loading}
      onRefresh={fetchContacts}
      renderItem={({ item }) => (
        <ContactListItem
          contact={item}
          favorite={isFavorite(item.id)}
          onPress={() =>
            navigation.navigate('ProfileContact', {
              contact: item,
            })
          }
        />
      )}
      ListEmptyComponent={
        <View style={styles.center}>
          <Text>Không có contact nào.</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
});