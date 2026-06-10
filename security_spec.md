# Firebase Firestore Security Specification

This document defines the zero-trust data invariants, permission models, and adversarial payloads for Dr. V.B. Srivastava Clinic's database.

## 1. Data Invariants & Permissions

### Collection: `appointments`
- **Read Permissions**:
  - Authenticated administrators (`ba4066924@gmail.com` or custom verified admin roles) can read (`list`, `get`) all appointments.
  - Public can create.
- **Write Permissions**:
  - Anyone can `create` an appointment provided it conforms to the strict static verification parameters (required fields, types, sizes).
  - Only authenticated administrators are allowed to `update` or `delete` appointments.
- **Schema Constraints**:
  - `patientName`: String, size 2 - 100 chars.
  - `phone`: String, size 8 - 15 chars (digits, +, spaces).
  - `age`: Integer, between 1 and 120.
  - `gender`: String, must be "Male", "Female", or "Other".
  - `problem`: String, size 5 - 1000 chars.
  - `preferredDate`: String, size 10 (e.g. YYYY-MM-DD format).
  - `preferredTime`: String, size 5 - 30 chars.
  - `status`: String, must be "pending" on initial creation. Only admins can transition it to "approved" or "rejected".
  - `type`: String, must be "In-Clinic" or "Video Consultation".
  - `createdAt`: Must match request server time: `request.time`.

### Collection: `inquiries`
- **Read Permissions**:
  - Only authenticated administrators can read (`list`, `get`).
- **Write Permissions**:
  - Anyone can `create` inquiries.
  - No edits (`update`) or `delete` operations allowed by public. Only admins can delete.
- **Schema Constraints**:
  - `name`: String, 2 - 100 chars.
  - `phone`: String, 8 - 15 chars.
  - `message`: String, 5 - 1000 chars.
  - `createdAt`: Must be `request.time`.

---

## 2. The "Dirty Dozen" Adversarial Payloads

Below are twelve payloads representing attacks that our security rule set MUST block (Permission Denied).

### Payload 1: Status Spoofing on Creation
An attacker tries to book an appointment with `status: "approved"` automatically to bypass receptionist confirmation.
```json
{
  "patientName": "Attacker",
  "phone": "9999999999",
  "age": 30,
  "gender": "Male",
  "problem": "Headache and back pain",
  "preferredDate": "2026-06-15",
  "preferredTime": "11:00 AM",
  "status": "approved",
  "type": "In-Clinic",
  "createdAt": "2026-06-10T10:00:00Z"
}
```

### Payload 2: Massive Text Injection (Denial of Wallet)
An attacker injects a 5MB text block into the `problem` field.
```json
{
  "patientName": "Attacker",
  "phone": "9999999999",
  "age": 30,
  "gender": "Male",
  "problem": "[5MB of repeating character sequence...]",
  "preferredDate": "2026-06-15",
  "preferredTime": "11:00 AM",
  "status": "pending",
  "type": "In-Clinic",
  "createdAt": "2026-06-10T10:00:00Z"
}
```

### Payload 3: Invalid Type Injection
An attacker inserts a boolean value inside the `age` integer field.
```json
{
  "patientName": "Attacker",
  "phone": "9999999999",
  "age": true,
  "gender": "Male",
  "problem": "Headache and back pain",
  "preferredDate": "2026-06-15",
  "preferredTime": "11:00 AM",
  "status": "pending",
  "type": "In-Clinic",
  "createdAt": "2026-06-10T10:00:00Z"
}
```

### Payload 4: Invalid Gender Option Rule Breach
An attacker provides a gender other than Male/Female/Other.
```json
{
  "patientName": "Attacker",
  "phone": "9999999999",
  "age": 30,
  "gender": "Alien",
  "problem": "Headache and back pain",
  "preferredDate": "2026-06-15",
  "preferredTime": "11:00 AM",
  "status": "pending",
  "type": "In-Clinic",
  "createdAt": "2026-06-10T10:00:00Z"
}
```

### Payload 5: Missing Required Fields
Attacker submits an empty object to cause downstream app rendering exceptions.
```json
{}
```

### Payload 6: Spoofed Server Timestamps
Attacker submits a hardcoded client-provided past timestamp `createdAt` or standard date string representation, instead of enforcing Firebase server timestamp synchronization logic (`request.time`).
```json
{
  "patientName": "Attacker",
  "phone": "1234567890",
  "age": 25,
  "gender": "Female",
  "problem": "Chronic hypertension",
  "preferredDate": "2026-07-01",
  "preferredTime": "12:00 PM",
  "status": "pending",
  "type": "In-Clinic",
  "createdAt": "2020-01-01T00:00:00Z"
}
```

### Payload 7: Public Client Document Edition (No-Admin Privilege Hack)
An unauthorized anonymous attacker attempts to directly edit an existing appointment's patient name.
```json
{
  "patientName": "Malicious New Name"
}
```

### Payload 8: Public Client Document Deletion
An unauthorized anonymous user tries to delete an appointment from the appointments collection: `appointments/someDocId`.

### Payload 9: Invalid Consultation Type Selection
An attacker supplies an unsupported consultation format selection.
```json
{
  "patientName": "Attacker",
  "phone": "9999999999",
  "age": 30,
  "gender": "Male",
  "problem": "Fever management",
  "preferredDate": "2026-06-15",
  "preferredTime": "11:00 AM",
  "status": "pending",
  "type": "Space Call",
  "createdAt": "2026-06-10T10:00:00Z"
}
```

### Payload 10: Age Limit Boundary Violation
Attacker submits a patient request with age `1000`.
```json
{
  "patientName": "Ancient One",
  "phone": "9999999999",
  "age": 1000,
  "gender": "Male",
  "problem": "Immortality checkup",
  "preferredDate": "2026-06-15",
  "preferredTime": "11:00 AM",
  "status": "pending",
  "type": "In-Clinic",
  "createdAt": "2026-06-10T10:00:00Z"
}
```

### Payload 11: Inquiry Public Read Scraping
An unauthenticated user attempts to list the contents of the `inquiries` collection, containing private patient contact numbers and diagnostic details.

### Payload 12: Injection of Shadow Ghost Fields on Creation
An attacker tries to create an appointment containing unmapped fields.
```json
{
  "patientName": "Attacker",
  "phone": "9999999999",
  "age": 30,
  "gender": "Male",
  "problem": "Tooth clinic",
  "preferredDate": "2026-06-15",
  "preferredTime": "11:00 AM",
  "status": "pending",
  "type": "In-Clinic",
  "createdAt": "2026-06-10T10:00:00Z",
  "isVIPPatient": true,
  "discountGranted": 999
}
```
