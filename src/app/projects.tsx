import { SymbolView } from 'expo-symbols';
import { Linking, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ProjectItemProps {
  title: string;
  subtitle?: string;
  tags: string[];
  bulletPoints: string[];
  githubUrl?: string;
  playStoreUrl?: string;
  liveUrl?: string;
  liveNote?: string;
}

function ProjectCard({ title, subtitle, tags, bulletPoints, githubUrl, playStoreUrl, liveUrl, liveNote }: ProjectItemProps) {
  const theme = useTheme();

  return (
    <ThemedView type="backgroundElement" style={styles.projectCard} {...({ className: 'glass-card' } as any)}>
      <View style={styles.projectHeader}>
        <View style={styles.headerLeft}>
          <ThemedText type="subtitle" style={styles.projectTitle}>{title}</ThemedText>
          {subtitle && (
            <ThemedText type="small" themeColor="textSecondary" style={styles.projectSubtitle}>
              {subtitle}
            </ThemedText>
          )}
        </View>
        
        <View style={styles.actionButtons}>
          {githubUrl && (
            <Pressable 
              style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
              onPress={() => Linking.openURL(githubUrl).catch((err) => console.error('Failed to open link:', err))}
            >
              <ThemedView type="backgroundSelected" style={styles.linkButtonInner} {...({ className: 'premium-btn' } as any)}>
                <SymbolView tintColor={theme.text} name={{ ios: 'chevron.left.forwardslash.chevron.right', android: 'code', web: 'code' }} size={14} />
                <ThemedText type="smallBold" style={styles.linkButtonText}>GitHub</ThemedText>
              </ThemedView>
            </Pressable>
          )}

          {playStoreUrl && (
            <Pressable 
              style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
              onPress={() => Linking.openURL(playStoreUrl).catch((err) => console.error('Failed to open link:', err))}
            >
              <ThemedView type="backgroundSelected" style={styles.linkButtonInner} {...({ className: 'premium-btn-green' } as any)}>
                <SymbolView tintColor="#10b981" name={{ ios: 'play.square.fill', android: 'play_arrow', web: 'play_arrow' }} size={14} />
                <ThemedText type="smallBold" style={[styles.linkButtonText, { color: '#10b981' }]}>Play Store</ThemedText>
              </ThemedView>
            </Pressable>
          )}

          {liveUrl && (
            <Pressable 
              style={({ pressed }) => [styles.linkButton, pressed && styles.pressed]}
              onPress={() => Linking.openURL(liveUrl).catch((err) => console.error('Failed to open link:', err))}
            >
              <ThemedView type="backgroundSelected" style={styles.linkButtonInner} {...({ className: 'premium-btn-blue' } as any)}>
                <SymbolView tintColor="#c084fc" name={{ ios: 'arrow.up.right.square', android: 'open_in_new', web: 'launch' }} size={14} />
                <ThemedText type="smallBold" style={[styles.linkButtonText, { color: '#c084fc' }]}>Live App</ThemedText>
              </ThemedView>
            </Pressable>
          )}
        </View>
      </View>

      <View style={styles.tagsContainer}>
        {tags.map((tag, index) => (
          <ThemedView key={index} type="backgroundSelected" style={styles.tagPill} {...({ className: 'premium-badge' } as any)}>
            <ThemedText type="code" style={styles.tagText}>{tag}</ThemedText>
          </ThemedView>
        ))}
      </View>

      {liveNote && (
        <View style={styles.noteContainer}>
          <SymbolView tintColor="#10b981" name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }} size={14} />
          <ThemedText type="small" style={styles.noteText}>{liveNote}</ThemedText>
        </View>
      )}

      <View style={styles.bulletList}>
        {bulletPoints.map((point, index) => (
          <View key={index} style={styles.bulletItem}>
            <View style={[styles.bulletDot, { backgroundColor: '#c084fc' }]} />
            <ThemedText type="small" themeColor="textSecondary" style={styles.bulletText}>
              {point}
            </ThemedText>
          </View>
        ))}
      </View>
    </ThemedView>
  );
}

export default function ProjectsScreen() {
  const theme = useTheme();

  const productionProjects: ProjectItemProps[] = [
    {
      title: 'Equal Plus',
      subtitle: 'Billing and business systems (Production App)',
      tags: ['Flutter', 'Dart', 'REST API'],
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.eqsoftonline.equalplus&pcampaignid=web_share', 
      bulletPoints: [
        'Implemented CGST/SGST tax calculation and consolidation logic for business systems.',
        'Focused on bug fixing, REST API integration, and performance optimization in production code.',
      ]
    },
    {
      title: 'Beauty Sync',
      subtitle: 'Business management application (Production App)',
      tags: ['Flutter', 'Dart', 'State Management'],
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.eqsoftonline.beautysync&pcampaignid=web_share', 
      bulletPoints: [
        'Developed cross-platform mobile application features for business synchronization.',
        'Maintained clean architecture and Git-based development practices.',
      ]
    },
    {
      title: 'Soomuch.ai',
      subtitle: 'Education-focused mobile platform (Production App)',
      tags: ['Flutter', 'Node.js', 'REST API', 'Firebase'],
      playStoreUrl: 'https://play.google.com/store/apps/details?id=ai.soomuch.app&pcampaignid=web_share', 
      bulletPoints: [
        'Developed School ERP/LMS modules including authentication, dashboards, and messaging.',
        'Collaborated with designers and backend developers to build responsive UIs and optimized performance.',
      ]
    }
  ];

  const personalProjects: ProjectItemProps[] = [
    {
      title: 'Construction Management App',
      subtitle: 'Full-stack builder helper system',
      tags: ['Flutter', 'Node.js', 'MongoDB', 'BLoC State Management', 'Express', 'Google ML Kit', 'Cloudinary'],
      githubUrl: 'https://github.com/Sreejesh75',
      bulletPoints: [
        'Developed a full-stack cross-platform application to manage construction projects, track material inventory, sales, and purchases.',
        'Designed RESTful APIs using Node.js and Express with MongoDB; managed complex frontend state using the BLoC pattern.',
        'Built modules for labor tracking (contractors & daily wages), construction progress monitoring, and automated tax/discount calculations.',
        'Integrated Google ML Kit for document scanning, Cloudinary for invoice storage, and Firebase Google Sign-In.'
      ]
    },
    {
      title: 'Found You AI',
      subtitle: 'AI-powered face detection attendance manager',
      tags: ['Flutter', 'Node.js', 'MongoDB', 'BLoC', 'Google ML Kit', 'JWT Auth', 'Real-time Analytics'],
      githubUrl: 'https://github.com/Sreejesh75',
      bulletPoints: [
        'Implemented AI-based face detection using Google ML Kit for automated and accurate attendance tracking.',
        'Built a real-time dashboard with analytics to monitor attendance trends and worker activity.',
        'Developed a scalable backend using Node.js, Express, and MongoDB with secure JWT authentication.',
        'Designed admin features including worker management, attendance logs, and payout tracking.'
      ]
    },
    {
      title: 'Recipe App',
      subtitle: 'Meal finder and category catalog',
      tags: ['Flutter', 'REST API', 'Provider', 'Lottie Animations', 'Responsive UI'],
      githubUrl: 'https://github.com/Sreejesh75',
      bulletPoints: [
        'Integrated TheMealDB API for real-time meal searches and category exploration.',
        'Managed application state cleanly using the Provider package.',
        'Implemented smooth, responsive UIs with Lottie micro-animations for key actions.'
      ]
    }
  ];

  return (
    <View style={[styles.mainWrapper, { backgroundColor: theme.background }]} {...({ className: 'body-glow-container' } as any)}>
      {Platform.OS === 'web' && <View {...({ className: 'glowing-orb' } as any)} />}
      {Platform.OS === 'web' && <View {...({ className: 'glowing-orb-bottom' } as any)} />}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Title */}
          <View style={styles.titleContainer}>
            <ThemedText type="subtitle" style={styles.mainTitle}>Projects Showcase</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.subTitle}>
              Detailed review of full-stack mobile applications, AI systems, and API integrations
            </ThemedText>
          </View>

          {/* Global Production Apps Note Banner */}
          <ThemedView type="backgroundElement" style={styles.productionBanner} {...({ className: 'glass-card' } as any)}>
            <SymbolView tintColor="#c084fc" name={{ ios: 'info.circle.fill', android: 'info', web: 'info' }} size={20} />
            <View style={styles.bannerTextContainer}>
              <ThemedText type="smallBold" style={styles.bannerTitle}>Production Apps Note</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.bannerText}>
                In addition to my open-source work, I have contributed to 3 live production applications deployed on mobile app stores.
              </ThemedText>
            </View>
          </ThemedView>

          {/* Section 1: Production & Live Apps */}
          <View style={styles.sectionHeader}>
            <SymbolView tintColor="#10b981" name={{ ios: 'square.grid.3x1.below.line.grid.1x2', android: 'layers', web: 'layers' }} size={18} />
            <ThemedText type="subtitle" style={styles.sectionTitle}>Production & Live Apps</ThemedText>
          </View>
          <View style={styles.projectsList}>
            {productionProjects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                subtitle={project.subtitle}
                tags={project.tags}
                bulletPoints={project.bulletPoints}
                githubUrl={project.githubUrl}
                playStoreUrl={project.playStoreUrl}
                liveUrl={project.liveUrl}
              />
            ))}
          </View>

          {/* Section 2: Personal Projects */}
          <View style={[styles.sectionHeader, { marginTop: Spacing.four }]}>
            <SymbolView tintColor="#c084fc" name={{ ios: 'folder.fill', android: 'folder', web: 'folder' }} size={18} />
            <ThemedText type="subtitle" style={styles.sectionTitle}>Personal Projects</ThemedText>
          </View>
          <View style={styles.projectsList}>
            {personalProjects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                subtitle={project.subtitle}
                tags={project.tags}
                bulletPoints={project.bulletPoints}
                githubUrl={project.githubUrl}
              />
            ))}
          </View>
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
  titleContainer: {
    width: '100%',
    paddingVertical: Spacing.four,
    alignItems: 'flex-start',
    gap: Spacing.one,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    ...Platform.select({
      web: {
        backgroundImage: 'linear-gradient(135deg, #ffffff 10%, #c084fc 60%, #818cf8 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      } as any
    })
  },
  subTitle: {
    fontSize: 15,
  },
  productionBanner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.2)',
  },
  bannerTextContainer: {
    flex: 1,
    gap: Spacing.half,
  },
  bannerTitle: {
    fontSize: 15,
    color: '#c084fc',
  },
  bannerText: {
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    paddingBottom: Spacing.two,
    marginTop: Spacing.two,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  projectsList: {
    width: '100%',
    gap: Spacing.four,
  },
  projectCard: {
    width: '100%',
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    gap: Spacing.two,
  },
  headerLeft: {
    flex: 1,
    gap: Spacing.half,
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
  },
  projectSubtitle: {
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.two,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  linkButton: {
    borderRadius: Spacing.two,
    overflow: 'hidden',
  },
  linkButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  linkButtonText: {
    fontSize: 12,
  },
  pressed: {
    opacity: 0.8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    width: '100%',
  },
  tagPill: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Spacing.two,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#c084fc',
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.one,
  },
  noteText: {
    color: '#10b981',
    fontWeight: '600',
    fontSize: 13,
  },
  bulletList: {
    gap: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    paddingTop: Spacing.three,
    marginTop: Spacing.one,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});
