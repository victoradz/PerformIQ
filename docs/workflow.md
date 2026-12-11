# Review workflow and access

```mermaid
flowchart TD
 A[HR initiates] --> B[Employee contribution]
 B --> C[Manager assessment]
 C --> D[HR quality review]
 D -->|Employee correction| B
 D -->|Manager correction| C
 D -->|Release| E[Discussion]
 E --> F[Employee acknowledgment]
 F --> G[HR finalization]
 G --> H[Executive decision]
```

| Stage | Actor | Handoff |
|---|---|---|
| Initiation | HR | Employee action notice; manager information notice |
| Contribution | Employee | Manager assessment task |
| Assessment | Assigned manager | HR quality review task |
| Correction | Responsible participant | Resubmit; manager revalidates affected metrics after employee correction |
| Release | HR | Employee receives secure review link; manager receives discussion task |
| Discussion | Manager | Employee acknowledgment request |
| Acknowledgment | Employee | HR finalization task; agreement and disagreement both recorded |
| Finalization | HR, independent of subject | Employee and manager confirmation; executive task |
| Management decision | Executive | Separate comments and decision record; HR notified |

The reference engine enforces an illustrative transition map and optimistic version checks in memory. A production service must derive actor identity from authenticated claims, load trusted assignments and group membership, validate required data server-side, and implement idempotency and outbox delivery. Do not trust `checks.complete` from a client; it is a local test fixture. Do not rely on frontend visibility to secure records.

## Record permissions
Employee edits own contribution only before submission or during targeted correction; sees released outcome, acknowledges own review. Manager edits assigned assessment only in authorized stages and reads submitted contributions. HR reviews authorized records; independent approver required for HR's own review. Executives read finalized authorized scope and add separate decision. Technical operators should have restricted operational access, not routine assessment content. Company boundaries apply to every role. Privileged access exceptions require approval and audit.

## Notification delivery
Use recipient and template identifiers from trusted assignments. Deduplicate by review, transition version, event, recipient and template version. Track pending, sent, failed and retry states; reconcile incomplete handoffs. Emails contain secure links and due dates, not sensitive scores. Reminders follow approved business calendars and time zones. Do not advance a review solely because an email was delivered.
