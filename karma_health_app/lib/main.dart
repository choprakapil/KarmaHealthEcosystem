import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'theme/app_theme.dart';
import 'state/role_state.dart';
import 'screens/patient_home_screen.dart';

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => RoleState(),
      child: const KarmaHealthApp(),
    ),
  );
}

class KarmaHealthApp extends StatelessWidget {
  const KarmaHealthApp({super.key});

  @override
  Widget build(BuildContext context) {
    final roleState = Provider.of<RoleState>(context);

    // Dynamic Theme Logic
    ThemeData theme = AppTheme.fitnessTheme;
    if (roleState.currentRole == UserRole.PATIENT) {
      theme = AppTheme.patientTheme;
    }
    // Add logic for Doctor/Admin if needed

    return MaterialApp(
      title: 'KarmaHealth',
      theme: theme,
      home: _getHomeForRole(roleState.currentRole),
      debugShowCheckedModeBanner: false,
    );
  }

  Widget _getHomeForRole(UserRole role) {
    switch (role) {
      case UserRole.FITNESS_USER:
        return const FitnessHomeScreen();
      case UserRole.PATIENT:
        return const PatientHomeScreen();
      case UserRole.DOCTOR:
        return const Scaffold(body: Center(child: Text("Doctor Home (Work in Progress)")));
      case UserRole.ADMIN:
        return const Scaffold(body: Center(child: Text("Admin App (Use Web Dashboard)")));
      default:
        return const FitnessHomeScreen();
    }
  }
}
