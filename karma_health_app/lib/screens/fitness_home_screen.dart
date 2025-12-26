import 'package:flutter/material.dart';
import '../widgets/paywall_dialog.dart';
import '../theme/app_theme.dart';

class FitnessHomeScreen extends StatelessWidget {
  const FitnessHomeScreen({super.key});

  void _showPaywall(BuildContext context) {
    showDialog(
      context: context,
      builder: (context) => const PremiumPaywallDialog(),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text("My Routine"),
        actions: [
          IconButton(
            icon: const Icon(Icons.shopping_bag_outlined),
            onPressed: () {}, // Shop generic
          )
        ],
      ),
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _buildTimelineSection(),
              const SizedBox(height: 24),
              _buildDietSection(),
              const SizedBox(height: 24),
              _buildLockedSection(context, "Medical Records", Icons.folder_shared),
              const SizedBox(height: 12),
              _buildLockedSection(context, "Chat with Doctor", Icons.chat_bubble),
            ],
          ),
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        backgroundColor: AppTheme.emeraldPrimary,
        child: const Icon(Icons.add),
      ),
    );
  }

  Widget _buildTimelineSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          "Today's Timeline",
          style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            boxShadow: [
              BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 10, offset: const Offset(0, 4))
            ],
          ),
          child: Row(
            children: [
              const Icon(Icons.directions_run, color: AppTheme.emeraldPrimary),
              const SizedBox(width: 16),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: const [
                  Text("Morning Jog", style: TextStyle(fontWeight: FontWeight.bold)),
                  Text("7:00 AM - 30 mins", style: TextStyle(color: Colors.grey, fontSize: 12)),
                ],
              )
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildDietSection() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          "Ayurvedic Diet (Read-Only)",
          style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 12),
        SizedBox(
          height: 140,
          child: ListView(
            scrollDirection: Axis.horizontal,
            children: [
              _buildDietCard("Vata", "Warm, moist, oily foods", Colors.orange[50]!),
              _buildDietCard("Pitta", "Sweet, bitter, cool foods", Colors.blue[50]!),
              _buildDietCard("Kapha", "Pungent, bitter, astringent", Colors.green[50]!),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildDietCard(String title, String desc, Color color) {
    return Container(
      width: 140,
      margin: const EdgeInsets.only(right: 12),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          const SizedBox(height: 8),
          Text(desc, textAlign: TextAlign.center, style: const TextStyle(fontSize: 12, color: Colors.black54)),
        ],
      ),
    );
  }

  Widget _buildLockedSection(BuildContext context, String title, IconData icon) {
    return GestureDetector(
      onTap: () => _showPaywall(context),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.grey.withOpacity(0.2)),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              children: [
                Icon(icon, color: Colors.grey),
                const SizedBox(width: 16),
                Text(title, style: const TextStyle(fontWeight: FontWeight.w600, color: Colors.black87)),
              ],
            ),
            const Icon(Icons.lock, color: Colors.orange, size: 20),
          ],
        ),
      ),
    );
  }
}
