# Stage 1 · 10K Users (Modular Monolith)

| Metric | Value |
| :--- | :--- |
| **Registered Users** | 10,000 |
| **DAU (20%)** | 2,000 |
| **Peak QPS (3×)** | ~12 req/s (10 reads / 2 writes) |
| **Annual Storage (2× Rep)** | ~36 GB |
| **Target Footprint** | 2 stateless app instances + 1 managed Multi-AZ DB |

## Topology & Compute

Run **2 small stateless app instances** behind a managed Load Balancer for zero-downtime deployments and basic high availability, backed by a single managed relational database (PostgreSQL or MySQL) with automated daily backups and a Multi-AZ standby.

```mermaid
flowchart LR
    U["Users (10K)"] --> LB["Load Balancer"]
    LB --> A1["App Pod 1"]
    LB --> A2["App Pod 2"]
    A1 --> DB[("Managed Primary DB<br/>+ Multi-AZ Standby")]
    A2 --> DB
```

## Design Rules

- **Stateless from Day 1:** Store sessions in JWTs or the database, never local memory. Send user uploads straight to object storage (S3 / GCS).
- **Modular seams:** Organize code into clear internal domain modules with explicit table ownership so future service extraction stays clean.

## Failure Mode Solved

Eliminates single-server deployment downtime and hardware failure without paying distributed-system operational overhead.

## Deliberately Deferred

- Microservices and service meshes
- Event streaming (Kafka)
- Database sharding or read replicas

!!! success "Exit Trigger to Stage 2 (100K Users)"
    Move to Stage 2 when primary DB read CPU sustains **> 65%** during peak hours, p95 API latency exceeds **150 ms**, or identical read queries repeat heavily across requests.
