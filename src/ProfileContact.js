import React from 'react';

import {
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useStorage } from './StorageContext';

function DetailRow({ icon, title, value }) {
  return (
    <View style={styles.detailRow}>
      <MaterialCommunityIcons
        name={icon}
        size={24}
        color="#222222"
      />

      <View style={styles.detailText}>
        <Text style={styles.detailTitle}>{title}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function ProfileContact({ route }) {
  const { contact } = route.params;

  const {
    toggleFavorite,
    isFavorite,
  } = useStorage();

  const favorite = isFavorite(contact.id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: contact.avatar }}
          style={styles.avatar}
        />

        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.headerPhone}>
          ☎ {contact.phone}
        </Text>
      </View>

      <View style={styles.details}>
        <DetailRow
          icon="email"
          title="Email"
          value={contact.email}
        />

        <DetailRow
          icon="phone"
          title="Work"
          value={contact.phone}
        />

        <DetailRow
          icon="cellphone"
          title="Personal"
          value={contact.cell}
        />

        <View style={styles.favoriteContainer}>
          <IconButton
            icon={favorite ? 'star' : 'star-outline'}
            iconColor={favorite ? '#f4b400' : '#333333'}
            size={34}
            onPress={() => toggleFavorite(contact.id)}
          />

          <Text style={styles.favoriteText}>
            {favorite
              ? 'Đã thêm vào Favorites'
              : 'Thêm vào Favorites'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  header: {
    flex: 1,
    minHeight: 260,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1515e8',
    padding: 20,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#ffffff',
  },

  name: {
    marginTop: 18,
    fontSize: 23,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  headerPhone: {
    marginTop: 7,
    fontSize: 16,
    color: '#ffffff',
  },

  details: {
    flex: 1.15,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
  },

  detailRow: {
    minHeight: 78,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
  },

  detailText: {
    flex: 1,
    marginLeft: 18,
  },

  detailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  detailValue: {
    marginTop: 4,
    fontSize: 14,
    color: '#4657b8',
  },

  favoriteContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },

  favoriteText: {
    marginTop: -7,
    color: '#555555',
  },
});