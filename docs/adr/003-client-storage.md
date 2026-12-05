# ADR 003 — Client-side storage
Status: Implemented in source
Context: Static deployment without custom backend.
Options: Browser persistence or remote backend.
Decision: Implement localStorage and IndexedDB; no accounts or server.
Consequences: Simple deployment and local persistence; clearing browser data can remove records; no cross-device synchronization.
