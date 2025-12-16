import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Typography } from "@/constants/theme";

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.light.blueGradientStart, Colors.light.blueGradientEnd]}
        style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}
      >
        <Text style={styles.headerTitle}>FAVORITES</Text>
      </LinearGradient>

      <View
        style={[styles.content, { paddingBottom: tabBarHeight + Spacing.xl }]}
      >
        <Text style={styles.placeholderText}>
          Your favorited vehicles will appear here
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.backgroundRoot,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    alignItems: "center",
  },
  headerTitle: {
    ...Typography.greeting,
    color: Colors.light.white,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  placeholderText: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    textAlign: "center",
  },
});
