import 'package:flutter/material.dart';

class AppTheme {
  // Emerald Theme (Fitness User)
  static const Color emeraldPrimary = Color(0xFF10B981); // Emerald 500
  static const Color emeraldDark = Color(0xFF047857); // Emerald 700
  static const Color emeraldLight = Color(0xFFD1FAE5); // Emerald 100

  // Gold Theme (Patient - Luxury)
  static const Color goldPrimary = Color(0xFFD4AF37); // Metallic Gold
  static const Color goldDark = Color(0xFFAA8C2C);
  static const Color creamBackground = Color(0xFFFAFAFA); // Cream/White

  static final ThemeData fitnessTheme = ThemeData(
    useMaterial3: true,
    primaryColor: emeraldPrimary,
    colorScheme: ColorScheme.fromSeed(
      seedColor: emeraldPrimary,
      primary: emeraldPrimary,
      secondary: emeraldDark,
      surface: Colors.white,
    ),
    scaffoldBackgroundColor: const Color(0xFFF3F4F6), // Cool Grey
    appBarTheme: const AppBarTheme(
      backgroundColor: emeraldPrimary,
      foregroundColor: Colors.white,
      elevation: 0,
    ),
    cardTheme: CardTheme(
      elevation: 2,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      color: Colors.white,
    ),
  );

  static final ThemeData patientTheme = ThemeData(
    useMaterial3: true,
    primaryColor: goldPrimary,
    colorScheme: ColorScheme.fromSeed(
      seedColor: goldPrimary,
      primary: goldPrimary,
      secondary: goldDark,
      surface: creamBackground,
    ),
    scaffoldBackgroundColor: const Color(0xFFFFFDF5), // Warm Cream
    appBarTheme: const AppBarTheme(
      backgroundColor: goldPrimary,
      foregroundColor: Colors.black87,
      elevation: 0,
    ),
    cardTheme: CardTheme(
      elevation: 4,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      color: Colors.white,
      shadowColor: goldPrimary.withOpacity(0.2),
    ),
  );
}
