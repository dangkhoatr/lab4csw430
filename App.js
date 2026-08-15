import 'react-native-gesture-handler';

import React from 'react';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PaperProvider } from 'react-native-paper';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createDrawerNavigator,
} from '@react-navigation/drawer';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import Contacts from './src/Contacts';
import Favorites from './src/Favorites';
import ProfileContact from './src/ProfileContact';
import { StorageProvider } from './src/StorageContext';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function ContactsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ContactsList"
        component={Contacts}
        options={({ navigation }) => ({
          title: 'Contacts',
          headerLeft: () => (
            <MaterialCommunityIcons
              name="menu"
              size={28}
              color="#222222"
              onPress={() =>
                navigation.getParent()?.openDrawer()
              }
              style={{ marginRight: 18 }}
            />
          ),
        })}
      />

      <Stack.Screen
        name="ProfileContact"
        component={ProfileContact}
        options={{
          title: 'Profile contact',
        }}
      />
    </Stack.Navigator>
  );
}

function FavoritesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="FavoritesList"
        component={Favorites}
        options={({ navigation }) => ({
          title: 'Favorites',
          headerLeft: () => (
            <MaterialCommunityIcons
              name="menu"
              size={28}
              color="#222222"
              onPress={() =>
                navigation.getParent()?.openDrawer()
              }
              style={{ marginRight: 18 }}
            />
          ),
        })}
      />

      <Stack.Screen
        name="ProfileContact"
        component={ProfileContact}
        options={{
          title: 'Profile contact',
        }}
      />
    </Stack.Navigator>
  );
}

function DrawerNavigation() {
  return (
    <Drawer.Navigator
      initialRouteName="Contacts"
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#1515e8',
      }}
    >
      <Drawer.Screen
        name="Contacts"
        component={ContactsStack}
        options={{
          drawerIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="format-list-bulleted"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Drawer.Screen
        name="Favorites"
        component={FavoritesStack}
        options={{
          drawerIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="star"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider>
      <StorageProvider>
        <NavigationContainer>
          <DrawerNavigation />
        </NavigationContainer>
      </StorageProvider>
    </PaperProvider>
  );
}