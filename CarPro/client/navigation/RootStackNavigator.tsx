import React from "react";
import { Pressable, View, Text, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import MainTabNavigator from "@/navigation/MainTabNavigator";
import VehicleDetailScreen from "@/screens/VehicleDetailScreen";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { ImageSourcePropType } from "react-native";

export type VehicleParams = {
  id: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  price: number;
  image: ImageSourcePropType;
  isFavorite: boolean;
};

export type RootStackParamList = {
  Main: undefined;
  VehicleDetail: VehicleParams;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VehicleDetail"
        component={VehicleDetailScreen}
        options={({ route, navigation }) => ({
          headerTitle: () => (
            <Text style={styles.headerTitle}>
              {route.params.year} {route.params.make} {route.params.model}
            </Text>
          ),
          headerStyle: {
            backgroundColor: Colors.light.blueGradientStart,
          },
          headerTintColor: Colors.light.white,
          headerBackTitleVisible: false,
          headerRight: () => (
            <View style={styles.headerRight}>
              <Pressable style={styles.headerButton}>
                <Feather name="share" size={22} color={Colors.light.white} />
              </Pressable>
              <Pressable style={styles.headerButton}>
                <Feather name="heart" size={22} color={Colors.light.white} />
              </Pressable>
            </View>
          ),
        })}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.light.white,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  headerButton: {
    padding: Spacing.xs,
  },
});
