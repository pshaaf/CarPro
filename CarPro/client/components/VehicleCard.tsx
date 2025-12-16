import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ImageSourcePropType,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";

interface VehicleCardProps {
  year: number;
  make: string;
  model: string;
  trim: string;
  price: number;
  image: ImageSourcePropType;
  isFavorite: boolean;
  purchaseInProgress?: boolean;
  onPress: () => void;
  onFavoritePress: () => void;
}

export default function VehicleCard({
  year,
  make,
  model,
  trim,
  price,
  image,
  isFavorite,
  purchaseInProgress = false,
  onPress,
  onFavoritePress,
}: VehicleCardProps) {
  const formatPrice = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image source={image} style={styles.image} resizeMode="cover" />
        <Pressable
          style={({ pressed }) => [
            styles.favoriteButton,
            pressed && styles.favoriteButtonPressed,
          ]}
          onPress={onFavoritePress}
          hitSlop={8}
        >
          <Feather
            name="heart"
            size={20}
            color={isFavorite ? Colors.light.turquoise : Colors.light.white}
            style={isFavorite ? styles.favoriteIconFilled : undefined}
          />
        </Pressable>
      </View>

      <View style={styles.details}>
        {purchaseInProgress ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Purchase in Progress</Text>
          </View>
        ) : null}
        <Text style={styles.title} numberOfLines={1}>
          {year} {make} {model}...
        </Text>
        <Text style={styles.trim} numberOfLines={1}>
          {trim}
        </Text>
        <Text style={styles.price}>{formatPrice(price)}</Text>
      </View>

      <View style={styles.chevronContainer}>
        <Feather name="chevron-right" size={20} color={Colors.light.turquoise} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  imageContainer: {
    width: Spacing.cardImageSize,
    height: Spacing.cardImageSize,
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
    backgroundColor: Colors.light.backgroundDefault,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  favoriteButton: {
    position: "absolute",
    top: Spacing.sm,
    left: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  favoriteButtonPressed: {
    opacity: 0.8,
  },
  favoriteIconFilled: {
    textShadowColor: Colors.light.turquoise,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 2,
  },
  details: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  badge: {
    backgroundColor: Colors.light.badgeRed,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    alignSelf: "flex-start",
    marginBottom: Spacing.xs,
  },
  badgeText: {
    ...Typography.badge,
    color: Colors.light.white,
  },
  title: {
    ...Typography.vehiclePrimary,
    color: Colors.light.text,
  },
  trim: {
    ...Typography.vehicleSecondary,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  price: {
    ...Typography.price,
    color: Colors.light.text,
    marginTop: Spacing.sm,
  },
  chevronContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingLeft: Spacing.sm,
  },
});
