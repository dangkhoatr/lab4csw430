import React from 'react';

import {
  Image,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';

export default function ContactThumbnail({
  contact,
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

      <Text style={styles.name} numberOfLines={1}>
        {contact.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginVertical: 14,
    paddingHorizontal: 5,
  },

  pressed: {
    opacity: 0.6,
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: '#ffffff',
  },

  name: {
    marginTop: 8,
    maxWidth: 105,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
});