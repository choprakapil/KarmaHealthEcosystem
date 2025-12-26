import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import 'prescription_detail_screen.dart';

class PatientHomeScreen extends StatefulWidget {
  const PatientHomeScreen({super.key});

  @override
  State<PatientHomeScreen> createState() => _PatientHomeScreenState();
}

class _PatientHomeScreenState extends State<PatientHomeScreen> {
  int _currentIndex = 0;

  final List<Widget> _tabs = [
    const PatientDashboard(),
    const MedicalRecordsScreen(),
    const DoctorChatScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _tabs[_currentIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        onTap: (index) => setState(() => _currentIndex = index),
        selectedItemColor: AppTheme.goldPrimary,
        unselectedItemColor: Colors.grey,
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.dashboard_outlined), label: "Dashboard"),
          BottomNavigationBarItem(icon: Icon(Icons.folder_open_outlined), label: "Records"),
          BottomNavigationBarItem(icon: Icon(Icons.chat_bubble_outline), label: "Dr. Chat"),
        ],
      ),
    );
  }
}

class PatientDashboard extends StatelessWidget {
  const PatientDashboard({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("KarmaHealth+")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _buildWelcomeCard(),
            const SizedBox(height: 24),
            const Text("Medicine Tracker", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 12),
            _buildMedicineItem("Ashwagandha", "1 Tablet", "Night", true),
            _buildMedicineItem("Triphala", "1 tsp", "Morning", false),
            const SizedBox(height: 24),
            const Text("Treatment Plan", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 12),
            _buildTreatmentCard("Detox", "Day 3 of 7"),
          ],
        ),
      ),
    );
  }

  Widget _buildWelcomeCard() {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        gradient: const LinearGradient(colors: [AppTheme.goldPrimary, AppTheme.goldDark]),
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(color: AppTheme.goldPrimary.withOpacity(0.3), blurRadius: 10, offset: const Offset(0, 5))
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: const [
          Text("Namaste, Priya", style: TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.bold)),
          SizedBox(height: 8),
          Text("Your premium health journey is active.", style: TextStyle(color: Colors.white70)),
        ],
      ),
    );
  }

  Widget _buildMedicineItem(String name, String dose, String time, bool taken) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: taken ? Colors.green[100] : Colors.orange[100],
          child: Icon(taken ? Icons.check : Icons.access_time, color: taken ? Colors.green : Colors.orange),
        ),
        title: Text(name, style: TextStyle(decoration: taken ? TextDecoration.lineThrough : null)),
        subtitle: Text("$dose • $time"),
        trailing: Checkbox(value: taken, onChanged: (v) {}, activeColor: AppTheme.goldPrimary),
      ),
    );
  }

  Widget _buildTreatmentCard(String title, String status) {
    return Card(
      child: ListTile(
        leading: const Icon(Icons.spa, color: AppTheme.goldPrimary, size: 32),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(status),
        trailing: const Icon(Icons.arrow_forward_ios, size: 16),
      ),
    );
  }
}

class MedicalRecordsScreen extends StatelessWidget {
  const MedicalRecordsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Medical Records")),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          _buildRecordItem(context, "Blood Test Report", "2 days ago", "PDF"),
          _buildRecordItem(context, "Prescription #492", "1 week ago", "Rx"),
          _buildRecordItem(context, "Diet Chart v2", "1 month ago", "IMG"),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        backgroundColor: AppTheme.goldPrimary,
        child: const Icon(Icons.upload_file),
      ),
    );
  }

  Widget _buildRecordItem(BuildContext context, String title, String date, String type) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: ListTile(
        onTap: () {
          if (type == "Rx") {
            Navigator.push(context, MaterialPageRoute(builder: (_) => 
              const PrescriptionDetailScreen(date: "24 Dec 2025", doctorName: "Sharma", diagnosis: "Viral Fever")
            ));
          }
        },
        leading: Container(
          padding: const EdgeInsets.all(8),
          decoration: BoxDecoration(color: Colors.blue[50], borderRadius: BorderRadius.circular(8)),
          child: Text(type, style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.blue)),
        ),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600)),
        subtitle: Text(date),
        trailing: const Icon(Icons.arrow_forward_ios, size: 16),
      ),
    );
  }
}

class DoctorChatScreen extends StatelessWidget {
  const DoctorChatScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Dr. Sharma")),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                _buildMessage("Namaste! How is the new diet working for you?", false),
                _buildMessage("It's good, but I feel a bit sleepy after lunch.", true),
                _buildMessage("That's normal for Kapha types. Try warm water.", false),
              ],
            ),
          ),
          Container(
            padding: const EdgeInsets.all(12),
            color: Colors.white,
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    decoration: InputDecoration(
                      hintText: "Type a message...",
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(30)),
                      contentPadding: const EdgeInsets.symmetric(horizontal: 20),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                CircleAvatar(
                  backgroundColor: AppTheme.goldPrimary,
                  child: const Icon(Icons.send, color: Colors.white),
                )
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildMessage(String text, bool isMe) {
    return Align(
      alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        margin: const EdgeInsets.only(bottom: 12),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        decoration: BoxDecoration(
          color: isMe ? AppTheme.goldPrimary : Colors.white,
          borderRadius: BorderRadius.circular(20),
          boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 4)],
        ),
        child: Text(
          text,
          style: TextStyle(color: isMe ? Colors.white : Colors.black87),
        ),
      ),
    );
  }
}
