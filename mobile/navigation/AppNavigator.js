import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/Home/HomeScreen';
import TripDetailsScreen from '../screens/Trip/TripDetailsScreen';
import ChatScreen from '../screens/Chat/ChatScreen';
import ExpensesScreen from '../screens/Expenses/ExpensesScreen';
import AddExpenseScreen from '../screens/Expenses/AddExpenseScreen';
import ExpenseSummaryScreen from '../screens/Expenses/ExpenseSummaryScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';
import SettingsScreen from '../screens/Profile/SettingsScreen';
import InviteMemberScreen from '../screens/Trip/InviteMemberScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="HomeMain" 
      component={HomeScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const TripStack = ({ route }) => (
  <Stack.Navigator>
    <Stack.Screen 
      name="TripMain" 
      component={TripDetailsScreen}
      options={{ headerShown: false }}
      initialParams={route.params}
    />
    <Stack.Screen 
      name="InviteMember" 
      component={InviteMemberScreen}
      options={{ 
        title: 'Invite Member',
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
      }}
    />
  </Stack.Navigator>
);

const ChatStack = ({ route }) => (
  <Stack.Navigator>
    <Stack.Screen 
      name="ChatMain" 
      component={ChatScreen}
      options={{ headerShown: false }}
      initialParams={route.params}
    />
  </Stack.Navigator>
);

const ExpensesStack = ({ route }) => (
  <Stack.Navigator>
    <Stack.Screen 
      name="ExpensesMain" 
      component={ExpensesScreen}
      options={{ headerShown: false }}
      initialParams={route.params}
    />
    <Stack.Screen 
      name="AddExpense" 
      component={AddExpenseScreen}
      options={{ 
        title: 'Add Expense',
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
      }}
    />
    <Stack.Screen 
      name="ExpenseSummary" 
      component={ExpenseSummaryScreen}
      options={{ 
        title: 'Expense Summary',
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
      }}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="ProfileMain" 
      component={ProfileScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen 
      name="EditProfile" 
      component={EditProfileScreen}
      options={{ 
        title: 'Edit Profile',
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
      }}
    />
    <Stack.Screen 
      name="Settings" 
      component={SettingsScreen}
      options={{ 
        title: 'Settings',
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
      }}
    />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Trip') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Expenses') {
            iconName = focused ? 'receipt' : 'receipt-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Trip" component={TripStack} />
      <Tab.Screen name="Chat" component={ChatStack} />
      <Tab.Screen name="Expenses" component={ExpensesStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default AppNavigator;
