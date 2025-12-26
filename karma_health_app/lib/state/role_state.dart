import 'package:flutter/material.dart';

enum UserRole {
  FITNESS_USER,
  PATIENT,
  DOCTOR,
  ADMIN
}

class RoleState extends ChangeNotifier {
  UserRole _currentRole = UserRole.FITNESS_USER;

  UserRole get currentRole => _currentRole;

  void setRole(UserRole role) {
    _currentRole = role;
    notifyListeners();
  }
}
