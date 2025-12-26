import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class PrescriptionDetailScreen extends StatelessWidget {
  final String date;
  final String doctorName;
  final String diagnosis;

  const PrescriptionDetailScreen({
    super.key,
    required this.date,
    required this.doctorName,
    required this.diagnosis,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(title: const Text("Prescription")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Container(
          width: double.infinity,
          decoration: BoxDecoration(
            border: Border.all(color: Colors.black12),
          ),
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text("KarmaHealth", style: TextStyle(
                        fontSize: 24, fontWeight: FontWeight.bold, color: AppTheme.emeraldPrimary
                      )),
                      Text("Date: $date", style: const TextStyle(color: Colors.grey)),
                    ],
                  ),
                  const Icon(Icons.medical_services, size: 40, color: AppTheme.emeraldPrimary),
                ],
              ),
              const Divider(height: 48, thickness: 2),

              // Doctor Info
              Text("Dr. $doctorName", style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const Text("General Physician • License #12345"),
              const SizedBox(height: 24),

              // Diagnosis
              const Text("Diagnosis", style: TextStyle(fontWeight: FontWeight.bold, decoration: TextDecoration.underline)),
              const SizedBox(height: 8),
              Text(diagnosis, style: const TextStyle(fontSize: 16)),
              const SizedBox(height: 24),

              // Medicines Table
              const Text("Rx", style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, fontStyle: FontStyle.italic)),
              const SizedBox(height: 16),
              Table(
                border: TableBorder.all(color: Colors.black12),
                columnWidths: const {
                  0: FlexColumnWidth(3),
                  1: FlexColumnWidth(1),
                  2: FlexColumnWidth(1),
                },
                children: const [
                  TableRow(children: [
                    Padding(padding: EdgeInsets.all(8), child: Text("Medicine", style: TextStyle(fontWeight: FontWeight.bold))),
                    Padding(padding: EdgeInsets.all(8), child: Text("Dosage", style: TextStyle(fontWeight: FontWeight.bold))),
                    Padding(padding: EdgeInsets.all(8), child: Text("Freq", style: TextStyle(fontWeight: FontWeight.bold))),
                  ]),
                  TableRow(children: [
                    Padding(padding: EdgeInsets.all(8), child: Text("Paracetamol 500mg")),
                    Padding(padding: EdgeInsets.all(8), child: Text("1 tab")),
                    Padding(padding: EdgeInsets.all(8), child: Text("1-0-1")),
                  ]),
                   TableRow(children: [
                    Padding(padding: EdgeInsets.all(8), child: Text("Vitamin C")),
                    Padding(padding: EdgeInsets.all(8), child: Text("1 tab")),
                    Padding(padding: EdgeInsets.all(8), child: Text("0-1-0")),
                  ]),
                ],
              ),
              
              const SizedBox(height: 48),
              // Footer
              Center(
                child: Column(
                  children: [
                    Container(height: 1, width: 200, color: Colors.black),
                    const SizedBox(height: 8),
                    const Text("Doctor's Signature"),
                  ],
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}
