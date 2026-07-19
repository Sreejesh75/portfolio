import React from 'react';
import { Platform, StyleSheet, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface TimelineItemProps {
  role: string;
  company: string;
  location: string;
  duration: string;
  bulletPoints: string[];
  isLast?: boolean;
}

function TimelineItem({ role, company, location, duration, bulletPoints, isLast = false }: TimelineItemProps) {
  const theme = useTheme();

  return (
    <View style={styles.timelineRow}>
      {/* Timeline Node & Line */}
      <View style={styles.timelineIndicators}>
        <View style={[styles.timelineNode, { borderColor: '#c084fc' }]} />
        {!isLast && <View style={[styles.timelineLine, { backgroundColor: theme.backgroundSelected }]} />}
      </View>

      {/* Timeline Content */}
      <ThemedView type="backgroundElement" style={styles.timelineCard} {...({ className: 'timeline-card-hover glass-card' } as any)}>
        <View style={styles.timelineHeader}>
          <View>
            <ThemedText type="smallBold" style={styles.companyText}>{company}</ThemedText>
            <ThemedText type="default" style={styles.roleText}>{role}</ThemedText>
          </View>
          <View style={styles.timelineMeta}>
            <ThemedText type="code" style={styles.durationText}>{duration}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.locationText}>{location}</ThemedText>
          </View>
        </View>
        
        <View style={styles.bulletList}>
          {bulletPoints.map((point, index) => (
            <View key={index} style={styles.bulletItem}>
              <View style={[styles.bulletDot, { backgroundColor: theme.textSecondary }]} />
              <ThemedText type="small" themeColor="textSecondary" style={styles.bulletText}>
                {point}
              </ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>
    </View>
  );
}

export default function ExperienceScreen() {
  const theme = useTheme();

  const experiences = [
    {
      role: 'Flutter Developer',
      company: 'Soomuch.ai Solutions',
      location: 'Hyderabad',
      duration: 'April 2026 – Present',
      bulletPoints: [
        'Contributed to education-focused mobile applications for school management and communication.',
        'Developed School ERP/LMS modules, including authentication, dashboards, and messaging.',
        'Collaborated with designers and backend developers to build responsive UIs.',
        'Fixed bugs, optimized performance, and enhanced app features.',
        'Followed clean architecture and Git-based development practices.',
        'Participated in testing, code reviews, and deployment activities.'
      ]
    },
    {
      role: 'Flutter Developer',
      company: 'EQsoft Business Solutions',
      location: 'Thrissur',
      duration: 'December 2025 – March 2026',
      bulletPoints: [
        'Flutter and Dart development for billing and business systems.',
        'Implemented CGST/SGST tax calculation and consolidation logic.',
        'REST API integration and data binding.',
        'Bug fixing and performance optimization in production code.'
      ]
    },
    {
      role: 'Junior Flutter Developer',
      company: 'Skill Park',
      location: 'Kochi',
      duration: 'March 2025 – November 2025',
      bulletPoints: [
        'Developed and maintained Flutter applications for business use cases.',
        'Implemented state management using Provider, Riverpod, and BLoC.',
        'Integrated REST APIs and handled JSON parsing.',
        'Worked with Firebase Authentication, Firestore, and Realtime DB.',
        'Built reusable UI components following Material Design guidelines.',
        'Used Git and GitHub for version control and code reviews.'
      ]
    }
  ];

  const skillCategories = [
    {
      title: 'Programming & SDKs',
      skills: ['Dart', 'Flutter SDK', 'JavaScript/TypeScript', 'Node.js']
    },
    {
      title: 'State Management',
      skills: ['BLoC', 'Riverpod', 'Provider', 'GetX']
    },
    {
      title: 'Backend & DBs',
      skills: ['RESTful APIs', 'Express', 'Firebase Auth', 'Firestore', 'Realtime DB', 'MongoDB']
    },
    {
      title: 'Tools & Practices',
      skills: ['Git & GitHub', 'Clean Architecture', 'MVVM', 'JSON Parsing', 'Responsive/Adaptive UI']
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
            <ThemedText type="subtitle" style={styles.mainTitle}>Professional Journey</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.subTitle}>
              Chronology of my software development experience and academic path
            </ThemedText>
          </View>

          {/* Timeline */}
          <View style={styles.timelineContainer}>
            {experiences.map((exp, index) => (
              <TimelineItem
                key={index}
                role={exp.role}
                company={exp.company}
                location={exp.location}
                duration={exp.duration}
                bulletPoints={exp.bulletPoints}
                isLast={index === experiences.length - 1}
              />
            ))}
          </View>

          {/* Skills Section */}
          <View style={styles.skillsSection}>
            <ThemedText type="subtitle" style={styles.skillsTitle}>Technical Skills</ThemedText>
            <View style={styles.skillsGrid}>
              {skillCategories.map((category, index) => (
                <ThemedView key={index} type="backgroundElement" style={styles.skillCategoryCard} {...({ className: 'premium-grid-card' } as any)}>
                  <ThemedText type="smallBold" style={styles.categoryTitle}>{category.title}</ThemedText>
                  <View style={styles.skillsList}>
                    {category.skills.map((skill, sIdx) => (
                      <ThemedView key={sIdx} type="backgroundSelected" style={styles.skillPill} {...({ className: 'premium-badge' } as any)}>
                        <ThemedText type="code" style={styles.skillText}>{skill}</ThemedText>
                      </ThemedView>
                    ))}
                  </View>
                </ThemedView>
              ))}
            </View>
          </View>

          {/* Education & Languages Row */}
          <View style={styles.bottomGrid}>
            {/* Education Card */}
            <ThemedView type="backgroundElement" style={styles.bottomCard} {...({ className: 'glass-card' } as any)}>
              <View style={styles.bottomCardHeader}>
                <SymbolView tintColor="#c084fc" name={{ ios: 'book.fill', android: 'school', web: 'school' }} size={20} />
                <ThemedText type="smallBold" style={styles.bottomCardTitle}>Education</ThemedText>
              </View>
              <View style={styles.educationContent}>
                <ThemedText type="default" style={styles.degreeText}>Bachelor of Science in Physics</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">University of Calicut</ThemedText>
                <ThemedText type="code" style={styles.yearText}>2019 – 2022</ThemedText>
              </View>
            </ThemedView>

            {/* Languages Card */}
            <ThemedView type="backgroundElement" style={styles.bottomCard} {...({ className: 'glass-card' } as any)}>
              <View style={styles.bottomCardHeader}>
                <SymbolView tintColor="#10b981" name={{ ios: 'globe', android: 'translate', web: 'translate' }} size={20} />
                <ThemedText type="smallBold" style={styles.bottomCardTitle}>Languages</ThemedText>
              </View>
              <View style={styles.languagesContent}>
                <View style={styles.languageItem}>
                  <ThemedText type="smallBold">English</ThemedText>
                  <View style={[styles.langBar, { width: '85%', backgroundColor: '#10b981' }]} />
                </View>
                <View style={styles.languageItem}>
                  <ThemedText type="smallBold">Malayalam</ThemedText>
                  <View style={[styles.langBar, { width: '100%', backgroundColor: '#c084fc' }]} />
                </View>
                <View style={styles.languageItem}>
                  <ThemedText type="smallBold">Tamil</ThemedText>
                  <View style={[styles.langBar, { width: '60%', backgroundColor: '#f59e0b' }]} />
                </View>
              </View>
            </ThemedView>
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
  timelineContainer: {
    width: '100%',
    paddingLeft: Spacing.two,
  },
  timelineRow: {
    flexDirection: 'row',
    width: '100%',
    position: 'relative',
    marginBottom: Spacing.three,
  },
  timelineIndicators: {
    width: 32,
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
  },
  timelineNode: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
    backgroundColor: '#090d16',
    marginTop: 22,
    zIndex: 2,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 22,
    zIndex: 1,
  },
  timelineCard: {
    flex: 1,
    marginLeft: 32,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  timelineHeader: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
    paddingBottom: Spacing.two,
    marginBottom: Spacing.two,
    gap: Spacing.one,
  },
  companyText: {
    fontSize: 16,
    color: '#c084fc',
  },
  roleText: {
    fontSize: 18,
    fontWeight: '700',
  },
  timelineMeta: {
    alignItems: Platform.OS === 'web' ? 'flex-end' : 'flex-start',
  },
  durationText: {
    fontSize: 12,
    color: '#f8fafc',
  },
  locationText: {
    fontSize: 12,
  },
  bulletList: {
    gap: Spacing.two,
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
  skillsSection: {
    width: '100%',
    gap: Spacing.three,
    marginTop: Spacing.three,
  },
  skillsTitle: {
    fontSize: 22,
    fontWeight: '700',
    paddingHorizontal: Spacing.one,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
    width: '100%',
  },
  skillCategoryCard: {
    flex: Platform.OS === 'web' ? 1 : undefined,
    minWidth: Platform.OS === 'web' ? '45%' : '100%',
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#c084fc',
    marginBottom: Spacing.one,
  },
  skillsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  skillPill: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    borderRadius: Spacing.two,
  },
  skillText: {
    fontSize: 11,
    fontWeight: '600',
  },
  bottomGrid: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    gap: Spacing.three,
    width: '100%',
    marginTop: Spacing.three,
  },
  bottomCard: {
    flex: 1,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  bottomCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
    paddingBottom: Spacing.two,
  },
  bottomCardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  educationContent: {
    gap: Spacing.half,
  },
  degreeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  yearText: {
    fontSize: 12,
    color: '#c084fc',
    marginTop: Spacing.one,
  },
  languagesContent: {
    gap: Spacing.two,
  },
  languageItem: {
    gap: Spacing.half,
  },
  langBar: {
    height: 4,
    borderRadius: 2,
  },
});
