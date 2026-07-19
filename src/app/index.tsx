import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, ScrollView, View, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();
  const [showEmail, setShowEmail] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch((err) => console.error('Failed to open link:', err));
  };

  return (
    <View style={[styles.mainWrapper, { backgroundColor: theme.background }]} {...({ className: 'body-glow-container' } as any)}>
      {Platform.OS === 'web' && <View {...({ className: 'glowing-orb' } as any)} />}
      {Platform.OS === 'web' && <View {...({ className: 'glowing-orb-bottom' } as any)} />}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Hero Section */}
          <ThemedView style={styles.heroSection}>
            <View style={styles.badgeContainer}>
              <ThemedView type="backgroundSelected" style={styles.badge} {...({ className: 'premium-badge' } as any)}>
                <ThemedText type="code" style={styles.badgeText}>FLUTTER & NODE.JS DEVELOPER</ThemedText>
              </ThemedView>
            </View>
            
            <ThemedText type="title" style={styles.heroTitle}>
              SREEJESH O S
            </ThemedText>
            
            <ThemedText style={styles.heroSubtitle} themeColor="textSecondary">
              Building high-performance, responsive cross-platform mobile apps & scalable backend architectures.
            </ThemedText>

            <View style={styles.socialRow}>
              <Pressable 
                style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}
                onPress={() => handleOpenLink('https://github.com/Sreejesh75')}
              >
                <ThemedView type="backgroundElement" style={styles.socialButtonInner} {...({ className: 'premium-btn' } as any)}>
                  <SymbolView tintColor={theme.text} name={{ ios: 'chevron.left.forwardslash.chevron.right', android: 'code', web: 'code' }} size={16} />
                  <ThemedText type="smallBold">GitHub</ThemedText>
                </ThemedView>
              </Pressable>

              <Pressable 
                style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}
                onPress={() => handleOpenLink('https://www.linkedin.com/in/sreejesh-os-71a490259')}
              >
                <ThemedView type="backgroundElement" style={styles.socialButtonInner} {...({ className: 'premium-btn' } as any)}>
                  <SymbolView tintColor={theme.text} name={{ ios: 'person.2', android: 'person', web: 'person' }} size={16} />
                  <ThemedText type="smallBold">LinkedIn</ThemedText>
                </ThemedView>
              </Pressable>
            </View>
          </ThemedView>

          {/* Professional Summary */}
          <ThemedView type="backgroundElement" style={styles.card} {...({ className: 'glass-card' } as any)}>
            <ThemedText type="subtitle" style={styles.cardTitle}>Professional Summary</ThemedText>
            <ThemedText style={styles.cardText} themeColor="textSecondary">
              Highly motivated Flutter Developer with professional experience in building and deploying full-stack mobile applications. Skilled in Dart and cross-platform mobile app development using Flutter, Firebase, and REST APIs. Proficient in implementing Clean Architecture and MVVM design patterns for scalable, maintainable codebases. Successfully developed and published production-ready apps with state management, with a passion for delivering user-focused, high-performance mobile solutions.
            </ThemedText>
          </ThemedView>

          {/* What I Offer Section */}
          <View style={styles.sectionContainer}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>What I Offer</ThemedText>
            <View style={styles.grid}>
              <ThemedView type="backgroundElement" style={styles.gridCard} {...({ className: 'premium-grid-card' } as any)}>
                <View style={styles.gridCardHeader}>
                  <SymbolView tintColor="#0ea5e9" name={{ ios: 'iphone', android: 'phone_iphone', web: 'smartphone' }} size={24} />
                  <ThemedText type="smallBold" style={styles.gridCardTitle}>Mobile App Dev</ThemedText>
                </View>
                <ThemedText type="small" themeColor="textSecondary" style={styles.gridCardText}>
                  Crafting robust, native-performing iOS and Android applications utilizing Flutter & Dart. Clean structure guaranteed.
                </ThemedText>
              </ThemedView>

              <ThemedView type="backgroundElement" style={styles.gridCard} {...({ className: 'premium-grid-card' } as any)}>
                <View style={styles.gridCardHeader}>
                  <SymbolView tintColor="#10b981" name={{ ios: 'server.rack', android: 'dns', web: 'dns' }} size={24} />
                  <ThemedText type="smallBold" style={styles.gridCardTitle}>Backend Solutions</ThemedText>
                </View>
                <ThemedText type="small" themeColor="textSecondary" style={styles.gridCardText}>
                  Developing secure, scalable RESTful APIs and server architectures using Node.js, Express, and MongoDB databases.
                </ThemedText>
              </ThemedView>

              <ThemedView type="backgroundElement" style={styles.gridCard} {...({ className: 'premium-grid-card' } as any)}>
                <View style={styles.gridCardHeader}>
                  <SymbolView tintColor="#f59e0b" name={{ ios: 'circle.grid.3x3.fill', android: 'widgets', web: 'widgets' }} size={24} />
                  <ThemedText type="smallBold" style={styles.gridCardTitle}>State Management</ThemedText>
                </View>
                <ThemedText type="small" themeColor="textSecondary" style={styles.gridCardText}>
                  Implementing scalable app states via BLoC, Riverpod, and Provider for smooth reactive UI performance.
                </ThemedText>
              </ThemedView>
            </View>
          </View>

          {/* Contact Section */}
          <ThemedView type="backgroundElement" style={styles.card} {...({ className: 'glass-card' } as any)}>
            <ThemedText type="subtitle" style={styles.cardTitle}>Let's Connect</ThemedText>
            <ThemedText style={styles.cardText} themeColor="textSecondary">
              Feel free to reach out for project discussions, job opportunities, or collaborations!
            </ThemedText>

            <View style={styles.contactRow}>
              {/* Email Contact Card */}
              <ThemedView type="backgroundSelected" style={styles.contactItem} {...({ className: 'premium-grid-card' } as any)}>
                <SymbolView tintColor={theme.text} name={{ ios: 'envelope.fill', android: 'mail', web: 'mail' }} size={20} />
                <View style={styles.contactInfo}>
                  <ThemedText type="smallBold">Email Address</ThemedText>
                  <Pressable onPress={() => handleOpenLink('mailto:Sreejeshos750@gmail.com')}>
                    <ThemedText type="linkPrimary" style={styles.revealableText}>
                      Sreejeshos750@gmail.com
                    </ThemedText>
                  </Pressable>
                </View>
              </ThemedView>
            </View>
          </ThemedView>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    width: '100%',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.five,
    paddingTop: Platform.OS === 'web' ? 80 : Spacing.four,
    paddingBottom: BottomTabInset + Spacing.five,
    maxWidth: MaxContentWidth,
    width: '100%',
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.six,
    gap: Spacing.three,
    width: '100%',
  },
  badgeContainer: {
    marginBottom: Spacing.two,
  },
  badge: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  badgeText: {
    fontSize: 11,
    letterSpacing: 1.5,
    color: '#c084fc',
  },
  heroTitle: {
    textAlign: 'center',
    fontWeight: '800',
    letterSpacing: -1,
    ...Platform.select({
      web: {
        backgroundImage: 'linear-gradient(135deg, #ffffff 10%, #c084fc 60%, #818cf8 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      } as any
    })
  },
  heroSubtitle: {
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 28,
    maxWidth: 600,
    marginTop: Spacing.one,
  },
  socialRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    marginTop: Spacing.three,
  },
  socialButton: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  socialButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  pressed: {
    opacity: 0.8,
  },
  card: {
    width: '100%',
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  cardText: {
    fontSize: 15,
    lineHeight: 24,
  },
  sectionContainer: {
    width: '100%',
    gap: Spacing.three,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    paddingHorizontal: Spacing.one,
  },
  grid: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    gap: Spacing.three,
    width: '100%',
  },
  gridCard: {
    flex: 1,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  gridCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.one,
  },
  gridCardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  gridCardText: {
    fontSize: 14,
    lineHeight: 20,
  },
  contactRow: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    gap: Spacing.three,
    width: '100%',
    marginTop: Spacing.two,
  },
  contactItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  contactInfo: {
    gap: Spacing.half,
  },
  revealableText: {
    fontSize: 14,
    fontWeight: '600',
  },
  revealButton: {
    paddingVertical: Spacing.half,
  },
  revealButtonText: {
    color: '#c084fc',
    fontSize: 13,
    fontWeight: '600',
  },
});
