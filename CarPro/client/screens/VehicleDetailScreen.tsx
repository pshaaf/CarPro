import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

type Props = NativeStackScreenProps<RootStackParamList, "VehicleDetail">;

const vehicleImages = {
  main: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
  interior1: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
  interior2: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
  interior3: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
  rear: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
  pickup: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
  delivery: require("../../attached_assets/generated_images/volvo_xc60_silver_suv.png"),
};

const featureCards = [
  {
    title: "Capable & efficient AWD",
    description:
      "Provides confident all-weather capability and responsive performance through its 2.0L turbocharged I4 B5 mild hybrid engine, 8-speed Geartronic...",
  },
  {
    title: "Panoramic moonroof",
    description:
      "Brightens the cabin with an open, airy feel through its front and rear glass panels...",
  },
];

const faqQuestions = [
  "What safety features come standard on this XC60 B5 Core?",
  "How does the dark theme trim enhance this vehicle's style?",
  "Does this XC60 offer wireless smartphone integration?",
  "How does the cargo space compare to similar SUVs?",
];

export default function VehicleDetailScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const [isFavorite, setIsFavorite] = useState(route.params?.isFavorite || false);
  const [selectedTab, setSelectedTab] = useState("Exterior");

  const vehicle = route.params;
  const formatPrice = (value: number) => `$${value.toLocaleString()}`;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroImageContainer}>
          <Image
            source={vehicleImages.main}
            style={styles.heroImage}
            resizeMode="contain"
          />
          <View style={[styles.hotspot, { top: "25%", left: "35%" }]}>
            <View style={styles.hotspotInner} />
          </View>
          <View style={[styles.hotspot, { top: "45%", right: "15%" }]}>
            <View style={styles.hotspotInner} />
          </View>
          <View style={[styles.hotspot, { top: "55%", left: "20%" }]}>
            <View style={styles.hotspotInner} />
          </View>
        </View>

        <View style={styles.tabContainer}>
          {["Exterior", "Interior", "Key features"].map((tab) => (
            <Pressable
              key={tab}
              style={[
                styles.tabPill,
                selectedTab === tab && styles.tabPillActive,
              ]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text
                style={[
                  styles.tabPillText,
                  selectedTab === tab && styles.tabPillTextActive,
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
          <Pressable style={styles.moreButton}>
            <Feather name="more-vertical" size={20} color={Colors.light.text} />
          </Pressable>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.greatDealBadge}>
            <Text style={styles.greatDealText}>Great Deal</Text>
          </View>

          <Text style={styles.vehicleTitle}>
            {vehicle.year} {vehicle.make} {vehicle.model}
          </Text>
          <Text style={styles.vehicleSubtitle}>
            {vehicle.trim} Sport Utility 4D · 20,445 miles
          </Text>

          <Text style={styles.vehiclePrice}>{formatPrice(vehicle.price)}</Text>

          <Text style={styles.shippingInfo}>
            Free shipping · Get it Thursday
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.thumbnailScroll}
          contentContainerStyle={styles.thumbnailContainer}
        >
          {[vehicleImages.interior1, vehicleImages.interior2, vehicleImages.interior3].map(
            (img, index) => (
              <View key={index} style={styles.thumbnail}>
                <Image source={img} style={styles.thumbnailImage} resizeMode="cover" />
              </View>
            )
          )}
        </ScrollView>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionDivider} />
          <Text style={styles.sectionTitle}>Why You'll Love This XC60</Text>
          <Text style={styles.sectionDescription}>
            As the entry point to the XC60 lineup, the B5 Core Dark Theme
            focuses on modern essentials with a crisp 12.3-inch digital driver
            display, seamless Apple CarPlay and Android Auto integration, and
            LED headlights with adaptive bending and automatic high beam for
            confident night driving.
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.featureCardsScroll}
            contentContainerStyle={styles.featureCardsContainer}
          >
            {featureCards.map((feature, index) => (
              <View key={index} style={styles.featureCard}>
                <Text style={styles.featureCardTitle}>{feature.title}</Text>
                <Text style={styles.featureCardDescription}>
                  {feature.description}
                </Text>
                <Pressable>
                  <Text style={styles.showMoreLink}>Show more</Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>

          <View style={styles.paginationDots}>
            {[0, 1, 2, 3].map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === 0 && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.rearImageContainer}>
          <Image
            source={vehicleImages.rear}
            style={styles.rearImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.questionSection}>
            <View style={styles.questionHeader}>
              <Feather name="compass" size={24} color={Colors.light.text} />
              <Text style={styles.questionTitle}>
                Looking for specific vehicle info?
              </Text>
            </View>

            {faqQuestions.map((question, index) => (
              <Pressable key={index} style={styles.faqItem}>
                <Text style={styles.faqText}>{question}</Text>
              </Pressable>
            ))}

            <Pressable style={styles.askButton}>
              <Text style={styles.askButtonText}>Ask something else</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.lightSection}>
          <View style={styles.sectionDivider} />
          <Text style={styles.sectionTitle}>About the Price</Text>

          <View style={styles.priceCard}>
            <View style={styles.greatDealBadge}>
              <Text style={styles.greatDealText}>Great Deal</Text>
            </View>
            <Text style={styles.priceCardDescription}>
              This vehicle is priced $2,464 lower than the Kelley Blue Book
              Typical Listing Price.
            </Text>

            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Kelley Blue Book®</Text>
              <Text style={styles.priceValue}>$35,054</Text>
            </View>

            <View style={[styles.priceRow, styles.priceRowHighlight]}>
              <View style={styles.carvanaLabel}>
                <View style={styles.carvanaIcon}>
                  <Feather name="truck" size={14} color={Colors.light.white} />
                </View>
                <Text style={styles.carvanaBrandText}>Carvana</Text>
              </View>
              <Text style={styles.carvanaPrice}>{formatPrice(vehicle.price)}</Text>
            </View>

            <Text style={styles.disclaimer}>
              Savings amount based on the difference between Kelley Blue Book®
              Typical Listing Price and current Carvana listing price, not
              including tax, title, registration or delivery costs. Savings
              amounts are updated daily.
            </Text>
          </View>
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionDivider} />
          <Text style={styles.sectionTitle}>Pickup and Delivery</Text>

          <View style={styles.deliveryOptions}>
            <View style={styles.deliveryCard}>
              <Image
                source={vehicleImages.pickup}
                style={styles.deliveryImage}
                resizeMode="cover"
              />
              <Text style={styles.deliveryTitle}>Pickup Thursday</Text>
              <Text style={styles.deliveryDescription}>
                Pick it up from our Westminster location
              </Text>
              <Text style={styles.deliveryLink}>Westminster, CA</Text>
            </View>

            <Text style={styles.orText}>or</Text>

            <View style={styles.deliveryCard}>
              <Image
                source={vehicleImages.delivery}
                style={styles.deliveryImage}
                resizeMode="cover"
              />
              <Text style={styles.deliveryTitle}>Delivery Thursday</Text>
              <Text style={styles.deliveryDescription}>
                Delivered to you within 2 days
              </Text>
              <Text style={styles.deliveryLink}>Santa Monica, CA</Text>
            </View>
          </View>
        </View>

        <View style={styles.lightSection}>
          <View style={styles.sectionDivider} />
          <Text style={styles.sectionTitle}>More to Love</Text>
          <Text style={styles.highlightsTitle}>Highlights</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.md }]}>
        <Pressable
          style={({ pressed }) => [
            styles.continueButton,
            pressed && styles.continueButtonPressed,
          ]}
        >
          <Text style={styles.continueButtonText}>Continue purchase</Text>
        </Pressable>
      </View>

      <Pressable
        style={[styles.chatButton, { bottom: insets.bottom + 90 }]}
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
  scrollView: {
    flex: 1,
  },
  heroImageContainer: {
    width: SCREEN_WIDTH,
    height: 280,
    backgroundColor: Colors.light.backgroundDefault,
    justifyContent: "center",
    alignItems: "center",
  },
  heroImage: {
    width: "90%",
    height: "90%",
  },
  hotspot: {
    position: "absolute",
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(74, 144, 226, 0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  hotspotInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.light.blueGradientStart,
  },
  tabContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  tabPill: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.light.backgroundDefault,
  },
  tabPillActive: {
    backgroundColor: Colors.light.blueGradientStart,
  },
  tabPillText: {
    fontSize: 13,
    fontWeight: "500",
    color: Colors.light.text,
  },
  tabPillTextActive: {
    color: Colors.light.white,
  },
  moreButton: {
    marginLeft: "auto",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.backgroundDefault,
    justifyContent: "center",
    alignItems: "center",
  },
  infoSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  greatDealBadge: {
    backgroundColor: "#2C7A3B",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    alignSelf: "flex-start",
    marginBottom: Spacing.sm,
  },
  greatDealText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.light.white,
  },
  vehicleTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  vehicleSubtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
  },
  vehiclePrice: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: Spacing.sm,
  },
  shippingInfo: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.turquoise,
  },
  thumbnailScroll: {
    marginTop: Spacing.xl,
  },
  thumbnailContainer: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  thumbnail: {
    width: 120,
    height: 90,
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
    backgroundColor: Colors.light.backgroundDefault,
    marginRight: Spacing.md,
  },
  thumbnailImage: {
    width: "100%",
    height: "100%",
  },
  sectionContainer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  sectionDivider: {
    width: 32,
    height: 4,
    backgroundColor: "#F5A623",
    alignSelf: "center",
    marginBottom: Spacing.md,
    borderRadius: 2,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.text,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  sectionDescription: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.light.textSecondary,
    textAlign: "left",
    marginBottom: Spacing.xl,
  },
  featureCardsScroll: {
    marginHorizontal: -Spacing.xl,
  },
  featureCardsContainer: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  featureCard: {
    width: SCREEN_WIDTH * 0.65,
    backgroundColor: Colors.light.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginRight: Spacing.md,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featureCardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: Spacing.sm,
  },
  featureCardDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.sm,
  },
  showMoreLink: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.light.text,
    textDecorationLine: "underline",
  },
  paginationDots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
    marginTop: Spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.backgroundSecondary,
  },
  dotActive: {
    backgroundColor: Colors.light.blueGradientStart,
  },
  rearImageContainer: {
    width: SCREEN_WIDTH,
    height: 200,
    backgroundColor: Colors.light.backgroundDefault,
    marginTop: Spacing.xl,
    justifyContent: "center",
    alignItems: "center",
  },
  rearImage: {
    width: "80%",
    height: "100%",
  },
  questionSection: {
    paddingTop: Spacing.md,
  },
  questionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  questionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    flex: 1,
  },
  faqItem: {
    backgroundColor: Colors.light.backgroundDefault,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    marginBottom: Spacing.md,
  },
  faqText: {
    fontSize: 14,
    color: Colors.light.turquoise,
    lineHeight: 20,
  },
  askButton: {
    backgroundColor: Colors.light.blueGradientStart,
    borderRadius: BorderRadius.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    alignSelf: "flex-start",
    marginTop: Spacing.sm,
  },
  askButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.white,
  },
  lightSection: {
    backgroundColor: "#E8F4F8",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
    marginTop: Spacing.xl,
  },
  priceCard: {
    backgroundColor: Colors.light.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  priceCardDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.light.text,
    marginBottom: Spacing.lg,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.backgroundDefault,
  },
  priceRowHighlight: {
    backgroundColor: Colors.light.backgroundDefault,
    marginHorizontal: -Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 0,
    marginTop: Spacing.sm,
  },
  priceLabel: {
    fontSize: 15,
    color: Colors.light.text,
  },
  priceValue: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.light.text,
  },
  carvanaLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  carvanaIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.light.blueGradientStart,
    justifyContent: "center",
    alignItems: "center",
  },
  carvanaBrandText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.text,
  },
  carvanaPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.light.text,
  },
  disclaimer: {
    fontSize: 12,
    lineHeight: 18,
    color: Colors.light.textTertiary,
    marginTop: Spacing.lg,
  },
  deliveryOptions: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
  },
  deliveryCard: {
    flex: 1,
    backgroundColor: Colors.light.white,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  deliveryImage: {
    width: "100%",
    height: 100,
    backgroundColor: Colors.light.backgroundDefault,
  },
  deliveryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  deliveryDescription: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    lineHeight: 18,
  },
  deliveryLink: {
    fontSize: 12,
    color: Colors.light.turquoise,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.md,
    textDecorationLine: "underline",
  },
  orText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    paddingTop: 60,
  },
  highlightsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginTop: Spacing.md,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.light.white,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.tabBarBorder,
  },
  continueButton: {
    backgroundColor: "#2C7A3B",
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.lg,
    alignItems: "center",
  },
  continueButtonPressed: {
    opacity: 0.9,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.white,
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
});
