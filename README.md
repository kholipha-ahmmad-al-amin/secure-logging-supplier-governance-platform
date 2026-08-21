# Secure Logging Supplier Governance Platform

## The Problem
Supplier events can become unreliable evidence when log categories, approval, ingestion constraints, and retirement processes are handled outside a governed service.

## The Solution
This service governs secure supplier logging. Logging engineers define categories, governors approve active policies, runtime components ingest bounded events, and policy retirement preserves a clear accountability trail.

## Live Demo & Tech Stack
The LAN health endpoint is available at `http://0.0.0.0:28400/health`. The implementation uses Node.js, Express, Vitest, GitHub Actions, and secure logging governance.

## Local Setup & Run Instructions
```bash
npm install
npm test
npm start
curl http://127.0.0.1:28400/health
```

## System Documentation (Mermaid.js)
### System Architecture Diagram
```mermaid
flowchart LR
  Engineer[Logging Engineer] --> Service[Secure Logging Governance Service]
  Governor[Logging Governor] --> Service
  Runtime[Logging Runtime] --> Service
  Service --> Registry[Policy Registry]
```
### Entity-Relationship Diagram (ERD)
```mermaid
erDiagram
  LOGGING_POLICY ||--o{ LOG_EVENT : receives
  LOGGING_POLICY ||--o{ AUDIT_EVENT : produces
  LOGGING_POLICY { string id string supplier string category string state }
  LOG_EVENT { string type string message }
  AUDIT_EVENT { string id string action string actor }
```
### Data Flow Diagram
```mermaid
flowchart TD
  Define[Define Policy] --> Approve[Approve Policy]
  Approve --> Ingest[Ingest Log Event]
  Ingest --> Audit[Record Event]
```
### Use Case Diagram
```mermaid
flowchart LR
  Engineer[Logging Engineer] --> Define[Define Policy]
  Governor[Logging Governor] --> Approve[Approve Policy]
  Runtime[Logging Runtime] --> Ingest[Ingest Event]
  Governor --> Retire[Retire Policy]
```
### Sequence Diagram
```mermaid
sequenceDiagram
  participant R as Logging Runtime
  participant S as Governance Service
  participant P as Policy Registry
  R->>S: Ingest supplier log event
  S->>P: Load active logging policy
  P-->>S: Return policy category
  S-->>R: Return accepted event
```

## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.

