# ADR 002 — Common asynchronous repository contract
Status: Implemented in source
Context: Swap browser storage without changing UI or business logic.
Options: Direct storage calls or common adapter contract.
Decision: Inject a repository exposing async list, put and remove; select adapter in main.js.
Consequences: Storage details are isolated; adapters must preserve equivalent semantics. Records are not automatically migrated.
