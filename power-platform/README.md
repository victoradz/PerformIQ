# Power Platform reference patterns
These generic examples illustrate the original architectural approach without reproducing internal code or configuration. They are not a complete `.msapp` or importable Power Automate solution. Use a separate sandbox and authorized account. Provision storage with explicit access controls before adding any data. Never use a demo identity selector as authorization.

- `schema.json`: simplified generic logical SharePoint lists, including future historical measurements.
- `formulas.powerfx.txt`: illustrative Power Fx expressions for validated calculation and review context; not deployed or runtime tested.
- `workflow-spec.json`: orchestration specification, not an importable flow.

Production requires tenant-specific connection references, identity authorization, validated rule configurations, durable transition processing and direct storage access tests. The reference edition itself requires none of these services.
