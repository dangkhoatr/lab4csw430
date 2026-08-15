import React from 'react';

import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ContactListItem({
  contact,
  favorite,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={{ uri: contact.avatar }}
        style={styles.avatar}
      />

      <View style={styles.information}>
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.phone}>{contact.phone}</Text>
      </View>

      {favorite && (
        <MaterialCommunityIcons
          name="star"
          size={23}
          color="#f4b400"
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 82,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#dddddd',
    backgroundColor: '#ffffff',
  },

  pressed: {
    opacity: 0.65,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },

  information: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222222',
  },

  phone: {
    marginTop: 5,
    fontSize: 14,
    color: '#4657b8',
  },
});