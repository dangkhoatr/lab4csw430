import React from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ContactThumbnail from './ContactThumbnail';
import { useStorage } from './StorageContext';

export default function Favorites({ navigation }) {
  const { favorites } = useStorage();

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => item.id}
      numColumns={3}
      contentContainerStyle={
        favorites.length === 0
          ? styles.emptyContainer
          : styles.list
      }
      renderItem={({ item }) => (
        <ContactThumbnail
          contact={item}
          onPress={() =>
            navigation.navigate('ProfileContact', {
              contact: item,
            })
          }
        />
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.star}>☆</Text>

          <Text style={styles.emptyTitle}>
            Chưa có Favorites
          </Text>

          <Text style={styles.emptyText}>
            Mở một contact rồi nhấn biểu tượng ngôi sao.
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 10,
  },

  emptyContainer: {
    flexGrow: 1,
  },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  star: {
    fontSize: 70,
    color: '#777777',
  },

  emptyTitle: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: 'bold',
  },

  emptyText: {
    marginTop: 8,
    textAlign: 'center',
    color: '#666666',
  },
});