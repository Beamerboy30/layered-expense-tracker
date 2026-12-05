# ADR 001 — Layered architecture
Status: Implemented in source
Context: Changes should not spread across the application.
Options: Single module or separated UI, service and repository.
Decision: Separate layers and inject the service into the UI.
Consequences: Independent testing and localized changes; more modules to maintain.
