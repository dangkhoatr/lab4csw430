import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@lab4_favorites';

const StorageContext = createContext(null);

const mapContact = (contact) => ({
  id: contact.login.uuid,
  name: `${contact.name.first} ${contact.name.last}`,
  avatar: contact.picture.large,
  phone: contact.phone,
  cell: contact.cell,
  email: contact.email,
});

export function StorageProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    try {
      const savedData = await AsyncStorage.getItem(FAVORITES_KEY);

      if (savedData) {
        setFavoriteIds(JSON.parse(savedData));
      }
    } catch (error) {
      console.log('Không đọc được Favorites:', error);
    }
  };

  const fetchContacts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        'https://randomuser.me/api/?results=50&seed=lab4'
      );

      if (!response.ok) {
        throw new Error('Không thể tải danh bạ');
      }

      const data = await response.json();
      setContacts(data.results.map(mapContact));
    } catch (error) {
      console.log('Lỗi tải contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
    fetchContacts();
  }, []);

  const toggleFavorite = useCallback(async (contactId) => {
    try {
      setFavoriteIds((currentIds) => {
        const exists = currentIds.includes(contactId);

        const newIds = exists
          ? currentIds.filter((id) => id !== contactId)
          : [...currentIds, contactId];

        AsyncStorage.setItem(
          FAVORITES_KEY,
          JSON.stringify(newIds)
        ).catch((error) => {
          console.log('Không lưu được Favorites:', error);
        });

        return newIds;
      });
    } catch (error) {
      console.log('Lỗi cập nhật Favorites:', error);
    }
  }, []);

  const isFavorite = useCallback(
    (contactId) => favoriteIds.includes(contactId),
    [favoriteIds]
  );

  const favorites = contacts.filter((contact) =>
    favoriteIds.includes(contact.id)
  );

  return (
    <StorageContext.Provider
      value={{
        contacts,
        favorites,
        loading,
        fetchContacts,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </StorageContext.Provider>
  );
}

export function useStorage() {
  const context = useContext(StorageContext);

  if (!context) {
    throw new Error('useStorage phải nằm trong StorageProvider');
  }

  return context;
}