# Capacity Estimation Model

Reliable capacity planning translates product growth forecasts directly into compute, database, memory, and network numbers. Recalculate these four equations quarterly using observed production telemetry.

## Core Formulas

### 1. Peak Queries Per Second (QPS)

```text
Peak QPS ≈ (DAU × Requests_per_Day ÷ 86,400) × Peak_Multiplier
```

With `20` requests per DAU per day and a `3×` peak-to-average burst factor:

- **10K users (2K DAU):** `(2,000 × 20 ÷ 86,400) × 3 ≈ 12 req/s`
- **100K users (20K DAU):** `≈ 120 req/s`
- **1M users (200K DAU):** `≈ 1,200 req/s`
- **10M users (2M DAU):** `≈ 12,000 req/s`
- **100M users (20M DAU):** `≈ 120,000 req/s`

### 2. Read vs. Write Split

```text
Read QPS  = 0.80 × Peak QPS
Write QPS = 0.20 × Peak QPS
```

Separating reads from writes clarifies when caching and read replicas deliver 10× headroom versus when horizontal write sharding becomes mandatory.

### 3. Annual Persisted Storage

```text
Storage_yr = DAU × 25 KB × 365 × Replication_Factor
```

Using a `2×` replication and index overhead multiplier (primary + standby replica):

- **10K users:** `~36 GB/yr`
- **100K users:** `~365 GB/yr`
- **1M users:** `~3.6 TB/yr`
- **10M users:** `~36 TB/yr`
- **100M users:** `~365 TB/yr`

### 4. Safe Kubernetes Pod Ceiling

```text
maxReplicas ≤ (DB_max_connections × 0.70) ÷ Pool_size_per_pod
```

!!! warning "Avoid Connection Storms"
    Never scale stateless pods past what your database connection limit can sustain. Before deploying a transaction-mode connection pooler (PgBouncer / RDS Proxy), enforce this hard cap in your HPA configuration.

## Bottleneck Progression

```mermaid
flowchart LR
    S1["10K Users<br/>~12 QPS<br/>Monolith + DB"] --> S2["100K Users<br/>~120 QPS<br/>Add Cache + Replica"]
    S2 --> S3["1M Users<br/>~1.2K QPS<br/>Add Pooler + Queue"]
    S3 --> S4["10M Users<br/>~12K QPS<br/>Shard DB + Services"]
    S4 --> S5["100M Users<br/>~120K QPS<br/>Multi-Region Cells"]
```
