import React from 'react';
import { Platform, View, Text, StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface WebBridgeProps {
  className?: string;
  style?: any;
  children?: React.ReactNode;
  [key: string]: any;
}

export function WebView({ className, style, children, ...props }: WebBridgeProps) {
  if (Platform.OS === 'web') {
    const flatStyle = StyleSheet.flatten(style);
    return React.createElement('div', { className, style: flatStyle, ...props }, children);
  }
  return <View style={style} {...props}>{children}</View>;
}

export function WebThemedView({ className, style, children, type, ...props }: WebBridgeProps & { type?: string }) {
  if (Platform.OS === 'web') {
    const flatStyle = StyleSheet.flatten(style);
    return React.createElement('div', { className, style: flatStyle, ...props }, children);
  }
  return <ThemedView style={style} type={type as any} {...props}>{children}</ThemedView>;
}

export function WebText({ className, style, children, type, themeColor, tag = 'span', ...props }: WebBridgeProps & { type?: string; themeColor?: string; tag?: string }) {
  if (Platform.OS === 'web') {
    const flatStyle = StyleSheet.flatten(style);
    return React.createElement(tag, { className, style: flatStyle, ...props }, children);
  }
  return <ThemedText style={style} type={type as any} themeColor={themeColor as any} {...props}>{children}</ThemedText>;
}
