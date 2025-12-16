import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { Colors, Typography } from "@/constants/theme";
import ExploreScreen from "@/screens/ExploreScreen";
import SellTradeScreen from "@/screens/SellTradeScreen";
import FinanceScreen from "@/screens/FinanceScreen";
import FavoritesScreen from "@/screens/FavoritesScreen";
import AccountScreen from "@/screens/AccountScreen";

export type MainTabParamList = {
  Explore: undefined;
  SellTrade: undefined;
  Finance: undefined;
  Favorites: undefined;
  Account: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Explore"
      screenOptions={{
        tabBarActiveTintColor: Colors.light.blueGradientStart,
        tabBarInactiveTintColor: Colors.light.textTertiary,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          title: "EXPLORE",
          tabBarIcon: ({ color, size }) => (
            <Feather name="search" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="SellTrade"
        component={SellTradeScreen}
        options={{
          title: "SELL/TRADE",
          tabBarIcon: ({ color, size }) => (
            <Feather name="tag" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Finance"
        component={FinanceScreen}
        options={{
          title: "FINANCE",
          tabBarIcon: ({ color, size }) => (
            <View style={styles.financeIconContainer}>
              <Feather name="home" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: "FAVORITES",
          tabBarIcon: ({ color, size }) => (
            <Feather name="heart" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          title: "ACCOUNT",
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.light.white,
    borderTopWidth: 1,
    borderTopColor: Colors.light.tabBarBorder,
    paddingTop: 8,
    height: 85,
  },
  tabBarLabel: {
    ...Typography.tabLabel,
    marginTop: 4,
  },
  financeIconContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
});
