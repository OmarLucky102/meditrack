# MediTrack — Project Context

## 1. Project Overview

MediTrack is a web-based Patient Management and Medical Services Tracking System.

The system is designed to manage patient profiles, hospital visits, medical services, service costs, and patient-specific cashback amounts.

Its main purpose is to provide a centralized platform where Data Entry employees can register patients, record their medical visits and services, and generate structured Excel financial reports.

**Important:** This document describes the business requirements and system context. It is intended to help the AI agent understand the product, its workflows, and business rules. It is NOT an implementation request.

---

## 2. User Roles

The system has two main user roles:

### Admin

Responsible for managing the system, including:

- Managing user accounts.
- Managing hospitals.
- Managing the medical services catalog.
- Accessing patient records.
- Viewing reports and financial statistics.
- Exporting Excel reports.

### Data Entry

Responsible for entering and maintaining operational data:

- Creating patient profiles.
- Updating patient information.
- Recording hospital visits.
- Adding medical services to visits.
- Entering service costs and cashback amounts.
- Viewing patient history.

**Important:** Data Entry users can save records directly. There is no approval or review workflow required from the Admin.

---

## 3. Core System Modules

### A. Dashboard

Provides an overview of the system, including:

- Total registered patients.
- Total hospitals.
- Total recorded visits.
- Total medical services.
- Financial summaries.
- Cashback summaries.

### B. Patient Management

Each patient has an individual profile.

Patient profiles contain basic information such as:

- Unique Patient ID.
- Full Name.
- Phone Number.
- National ID (if required).
- Date of Birth.
- Gender.
- Additional Notes.

Each patient profile should provide access to their complete medical service and hospital visit history.

A patient can visit multiple hospitals and can visit the same hospital multiple times.

### C. Hospital Management

The system maintains a centralized list of hospitals.

Hospital information may include:

- Hospital Name.
- Address.
- Contact Information.
- Active/Inactive Status.

Each hospital can be associated with multiple patients and visits.

### D. Medical Services Catalog

The system maintains a reusable catalog of medical services.

Examples:

- Medical Consultation.
- X-Ray.
- MRI.
- Blood Tests.
- Medical Examinations.
- Other Medical Procedures.

Each service may contain:

- Service Name.
- Default Cost.
- Description.
- Active/Inactive Status.

Users can select an existing service or enter a custom service when recording a patient's visit.

Changing a catalog service must not automatically modify previously recorded service costs.

### E. Patient Visits

A patient can have multiple visits, including multiple visits to the same hospital.

Each visit contains:

- Patient.
- Hospital.
- Visit Date.
- Optional Notes.
- Associated Medical Services.

A single visit can contain multiple medical services.

The visit date is the date used for all services associated with that visit. Individual service dates are not required.

### F. Visit Medical Services

Each medical service recorded during a visit must have its own financial information.

Each service record includes:

- Service Name.
- Original Service Cost.
- Patient-Specific Cashback Amount.

**Important Business Rules:**

- Cashback is a fixed monetary amount, NOT a percentage.
- Cashback is determined separately for each patient and each service.
- Different patients can have different cashback amounts for the same medical service.
- Each service has its own original cost.
- Cashback is calculated and tracked per service only.
- There is no additional visit-level cashback.

The original service cost and cashback must be stored as historical values in the visit service record to preserve financial accuracy if the service catalog changes later.

---

## 4. Main Feature: Excel Reporting & Export

Excel generation is one of the system's primary features.

The system must support exporting reports for:

- A single patient.
- Multiple patients based on selected filters.

### A. Normal Excel Report

Contains the original financial amounts without additional adjustments.

### B. Adjusted Excel Report

Contains the same service information, but the original cost of each service is increased by 20%.

Calculation:

Adjusted Cost = Original Cost × 1.20

The adjustment is calculated individually for each service.

**Important:**

- The original cost must never be modified.
- The 20% adjustment is only applied during report generation.
- Cashback remains a separate financial value.
- The adjusted cost is calculated before considering cashback.
- The adjusted amount must not overwrite the original amount in the database.

### C. Cashback Excel Report

A dedicated report for cashback information.

It should include relevant information such as:

- Patient Information.
- Hospital.
- Visit Date.
- Medical Service.
- Original Service Cost.
- Cashback Amount.

Cashback should appear only in the designated cashback report, not necessarily in every financial export.

### D. Export Filters

The Reports module should support filtering by:

- Date Range (From / To).
- Patient.
- Hospital.
- Medical Service.

Users should be able to generate reports for one patient or multiple patients.

### E. Excel Requirements

Generated Excel files should be professionally formatted and include:

- Clear column headers.
- Appropriate column widths.
- Proper monetary formatting.
- Readable data organization.
- Relevant totals where applicable.
- Consistent formatting across reports.

The export process must preserve the original database records.

---

## 5. Core Business Rules

1. Every patient has an individual profile.
2. A patient can visit multiple hospitals.
3. A patient can visit the same hospital multiple times.
4. Each visit belongs to one patient and one hospital.
5. A visit can contain multiple medical services.
6. Each medical service has its own original cost.
7. Each medical service has its own patient-specific cashback amount.
8. Cashback is a fixed amount, not a percentage.
9. Cashback is recorded per service, not per visit.
10. The visit date applies to all services within that visit.
11. Services can be selected from the catalog or entered manually.
12. Historical service costs and cashback amounts must remain unchanged when catalog defaults are updated.
13. Data Entry users can save records directly without Admin approval.
14. Excel exports can include one patient or multiple patients.
15. The adjusted report applies an additional 20% to each service's original cost.
16. Financial adjustments must never modify the original stored amounts.
17. Cashback calculations must remain independent of the 20% adjustment.

---

## 6. Suggested Technical Direction

The following technologies are suggested for the project:

### Backend

- Node.js.
- NestJS.
- TypeScript.
- PostgreSQL.
- Prisma ORM.
- JWT Authentication.
- Role-Based Access Control (RBAC).

### Frontend

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- shadcn/ui.

### Excel Generation

- ExcelJS.

### Additional Considerations

- Proper validation for all financial inputs.
- Decimal data types for monetary values instead of floating-point types.
- Secure authentication and role-based permissions.
- Audit logging for important patient and financial record changes.
- Clean and maintainable project architecture.

These are architectural preferences, not instructions to start implementation.

---

## 7. Important Product Considerations

- Patient information is sensitive and must be protected.
- The system should avoid duplicate patient records where possible.
- Financial records must remain accurate and traceable.
- Historical records should not be affected by changes to default catalog values.
- The interface should be simple and efficient because Data Entry employees will use it frequently.
- Excel reports should be reliable and consistent with the actual database records.
- The system should support future expansion without making the initial architecture unnecessarily complicated.

---

## 8. AI Agent Instructions

When working with this repository:

1. Understand the business requirements described in this document before making architectural or development decisions.
2. Treat this document as the primary business context for MediTrack.
3. Do not confuse this project with other patient management, insurance, or hospital systems.
4. Do not introduce unrequested workflows such as medical approvals, insurance claims, or complex hospital management.
5. Preserve the distinction between original service costs, adjusted costs, and cashback.
6. Do not assume that cashback is calculated as a percentage.
7. Do not modify original financial values when generating adjusted reports.
8. Keep patient visits and individual service records logically separate.
9. Prefer simple, maintainable solutions that match the actual business requirements.
10. Ask for clarification before making assumptions about unclear business rules.

**Current Task:**

Understand and retain the complete MediTrack project context.

Do not implement features, create files, modify the repository, or start coding unless explicitly instructed.

Wait for the next development instruction.
