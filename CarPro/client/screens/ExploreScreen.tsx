import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import VehicleCard from "@/components/VehicleCard";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type ExploreNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const vehicleImages = {
  landCruiser: require("../../attached_assets/generated_images/toyota_land_cruiser_suv.png"),
  volvoSilver: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
  volvoWhite: require("../../attached_assets/generated_images/volvo_xc60_white_suv.png"),
};

const mockVehicles = [
  {
    id: "1",
    year: 2025,
    make: "Toyota",
    model: "Land Cruiser",
    trim: "1958",
    price: 60990,
    image: vehicleImages.landCruiser,
    isFavorite: true,
    purchaseInProgress: true,
  },
  {
    id: "2",
    year: 2024,
    make: "Volvo",
    model: "XC60",
    trim: "B5 Core Dark Theme",
    price: 32590,
    image: vehicleImages.volvoSilver,
    isFavorite: false,
    purchaseInProgress: false,
  },
  {
    id: "3",
    year: 2023,
    make: "Volvo",
    model: "XC60",
    trim: "T8 Recharge Core",
    price: 36590,
    image: vehicleImages.volvoWhite,
    isFavorite: true,
    purchaseInProgress: false,
  },
];

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<ExploreNavigationProp>();
  const [searchText, setSearchText] = useState("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    "1": true,
    "3": true,
  });

  const handleVehiclePress = (vehicle: (typeof mockVehicles)[0]) => {
    navigation.navigate("VehicleDetail", {
      id: vehicle.id,
      year: vehicle.year,
      make: vehicle.make,
      model: vehicle.model,
      trim: vehicle.trim,
      price: vehicle.price,
      image: vehicle.image,
      isFavorite: favorites[vehicle.id] || false,
    });
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.light.blueGradientStart, Colors.light.blueGradientEnd]}
        style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}
      >
        <Text style={styles.greeting}>WELCOME BACK,</Text>
        <Text style={styles.greetingName}>PAUL</Text>

        <View style={styles.searchContainer}>
          <View style={styles.searchInputWrapper}>
            <Feather
              name="search"
              size={20}
              color={Colors.light.textTertiary}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Make, Model, or Keyword"
              placeholderTextColor={Colors.light.textTertiary}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.goButton,
              pressed && styles.goButtonPressed,
            ]}
          >
            <Text style={styles.goButtonText}>GO</Text>
          </Pressable>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: tabBarHeight + Spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Recently Viewed</Text>

        {mockVehicles.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            year={vehicle.year}
            make={vehicle.make}
            model={vehicle.model}
            trim={vehicle.trim}
            price={vehicle.price}
            image={vehicle.image}
            isFavorite={favorites[vehicle.id] || false}
            purchaseInProgress={vehicle.purchaseInProgress}
            onPress={() => handleVehiclePress(vehicle)}
            onFavoritePress={() => toggleFavorite(vehicle.id)}
          />
        ))}

        <Text style={[styles.sectionTitle, { marginTop: Spacing.xl }]}>
          Saved Searches
        </Text>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [
          styles.chatButton,
          { bottom: tabBarHeight + Spacing.xl },
          pressed && styles.chatButtonPressed,
        ]}
      >
        <Feather name="message-circle" size={24} color={Colors.light.white} />
      </Pressable>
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
  },
  greeting: {
    ...Typography.greeting,
    color: Colors.light.white,
    textAlign: "center",
  },
  greetingName: {
    ...Typography.greeting,
    color: Colors.light.white,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.md,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.white,
    borderTopLeftRadius: BorderRadius.sm,
    borderBottomLeftRadius: BorderRadius.sm,
    height: Spacing.inputHeight,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.searchPlaceholder,
    color: Colors.light.text,
    height: "100%",
  },
  goButton: {
    backgroundColor: Colors.light.turquoise,
    height: Spacing.inputHeight,
    paddingHorizontal: Spacing.xl,
    justifyContent: "center",
    alignItems: "center",
    borderTopRightRadius: BorderRadius.sm,
    borderBottomRightRadius: BorderRadius.sm,
  },
  goButtonPressed: {
    opacity: 0.8,
  },
  goButtonText: {
    ...Typography.sectionHeader,
    color: Colors.light.white,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.sectionHeader,
    color: Colors.light.text,
    marginBottom: Spacing.lg,
  },
  chatButton: {
    position: "absolute",
    right: Spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1E3A5F",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  chatButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.95 }],
  },
});
