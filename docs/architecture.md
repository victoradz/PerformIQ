# Architecture

The enterprise design separates presentation, authorization, workflow, measurement, reporting and storage. The local edition implements only pure calculations, state-transition policy functions, sample data and read-only views. No backend, identity provider or scheduler is deployed here.

```mermaid
flowchart TD
 A[Operational source systems] --> B[Validated measurement ingestion]
 B --> C[Versioned KPI rule engine]
 C --> D[Historical measurements]
 D --> E[Periodic reporting and goal feedback]
 D --> F[Annual review workspace]
 F --> G[Workflow and authorization service]
 G --> H[Finalized snapshots and decision records]
 G --> I[Notification outbox]
```

## Logical entities
Organization, employee identity, assignment, role template, KPI definition, measurement-rule version, reporting period, observation, review, contribution, assessment, goal, acknowledgment, transition request, audit event, notification outbox, released snapshot, finalized snapshot and executive decision. A stable identifier joins each entity; a review belongs to exactly one organization and one employee. Each KPI assessment key combines review and KPI identifiers. Store source provenance and versions; never use display names as identity keys. Unique constraints and transactional updates or compensating actions prevent duplicates and partially applied workflow transitions.

## Enterprise deployment target
Canvas app for task-based workspaces; SharePoint lists and libraries for restricted data and snapshots; Power Automate for validated transitions, scheduled reminders and notifications; Entra for identity. For commercial multi-tenant scale, evaluate a server API and relational database with enforced tenant isolation, background job queue and durable outbox. No platform choice or licensing is implied to be final.

## Design decisions
Separate employee contributions from manager drafts; separate released views from restricted internal recommendations; preserve final review snapshots apart from later decisions; validate version on updates; fail closed on unknown role or missing data. Measure rules must be approved before production. Keep confidential data out of routine alerts. See workflow and security documents.
