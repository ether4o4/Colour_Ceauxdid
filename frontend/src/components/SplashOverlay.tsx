import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, AGENT_COLORS } from '../utils/theme';

// Split-second "NeverSoft Services" boot splash. Fully self-contained: it
// mounts on top of everything, holds briefly, fades out, then removes itself
// so it can never block or trap the app. Uses only core RN primitives.
export default function SplashOverlay() {
  const [visible, setVisible] = React.useState(true);
  const opacity = React.useRef(new Animated.Value(1)).current;
  const bar = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(bar, {
      toValue: 1,
      duration: 800,
      useNativeDriver: false,
    }).start();

    const t = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }, 900);

    return () => clearTimeout(t);
  }, [opacity, bar]);

  if (!visible) return null;

  const barWidth = bar.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>N</Text>
      </View>
      <Text style={styles.wordmark}>NeverSoft Services</Text>
      <View style={styles.dots}>
        <View style={[styles.dot, { backgroundColor: AGENT_COLORS.red }]} />
        <View style={[styles.dot, { backgroundColor: AGENT_COLORS.blue }]} />
        <View style={[styles.dot, { backgroundColor: AGENT_COLORS.green }]} />
        <View style={[styles.dot, { backgroundColor: AGENT_COLORS.yellow }]} />
        <View style={[styles.dot, { backgroundColor: AGENT_COLORS.purple }]} />
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width: barWidth }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.darkBg,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  badge: {
    width: 68,
    height: 68,
    borderRadius: 18,
    backgroundColor: COLORS.purple,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  badgeText: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: '800',
  },
  wordmark: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  dots: {
    flexDirection: 'row',
    marginTop: 14,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginHorizontal: 3,
  },
  track: {
    width: 140,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.surfaceElevated,
    overflow: 'hidden',
    marginTop: 22,
  },
  fill: {
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.highlight,
  },
});
