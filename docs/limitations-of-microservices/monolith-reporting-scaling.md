# Scaling a Heavy Reporting Module in a Monolith

**Question:** Your monolithic application has 10 modules, but only the reporting module experiences heavy traffic. How would you scale it without immediately splitting the entire application?
{: .question-text }

## Short Answer

**Isolate the reporting workload at the deployment, routing, and data layers—not in the codebase.** Run the exact same monolith binary as two separate fleets, route `/reports/*` to a dedicated reporting pool, and offload heavy queries and exports to read replicas, caches, and async workers without rewriting the other 9 modules into microservices.

```mermaid
flowchart LR
    C["Users / Clients"] --> LB["L7 Load Balancer<br/>(Path Routing)"]
    LB -->|"/reports/*"| RP["Reporting Pool<br/>(Same Monolith Binary, Scaled Up)"]
    LB -->|"All other paths"| MP["Core App Pool<br/>(Normal Size)"]
    RP --> Cache["Cache / Pre-Aggregated Tables"]
    RP --> RR[("Read Replica /<br/>Analytics DB")]
    RP --> Q["Queue + Worker Pool<br/>(Heavy Exports)"]
    MP --> Primary[("Primary OLTP DB")]
```

## 1. Deployment-Level Isolation (Zero Code Split)

- **Run a dedicated reporting pool:** Deploy the same monolith artifact in two separate autoscaling groups or Kubernetes deployments—one for core traffic (the other 9 modules) and one exclusively for reporting.
- **Route by path at the L7 load balancer:** Forward `/reports/*` (and report APIs) to the reporting pool and everything else to the core pool so reporting spikes cannot exhaust threads, CPU, or memory needed by checkout, auth, or core workflows.
- **Tune each pool independently:** Give the reporting pool larger CPU/memory limits, tighter request timeouts, and its own Horizontal Pod Autoscaler (HPA) rules. Optionally disable unnecessary background jobs via environment flags so reporting instances boot leaner.

## 2. Protect the Database

- **Point reporting to a read replica:** Route reporting queries to a dedicated PostgreSQL/MySQL read replica so heavy `JOIN`s, `GROUP BY`s, and full-table scans stop starving transactional writes on the primary DB.
- **Separate connection pools and timeouts:** Give reporting its own DB connection pool ceiling and stricter `statement_timeout` so one runaway report cannot exhaust connections for the whole platform.
- **Add read-optimized storage:** For repeated analytical queries, introduce materialized views, pre-aggregated summary tables, or an OLAP store (ClickHouse, BigQuery, Redshift) fed asynchronously via CDC or scheduled jobs.

## 3. Caching & Asynchronous Execution

- **Cache hot and repeated reports:** Cache common date-range/filter combinations in Redis or a CDN with appropriate TTLs, using request coalescing so concurrent requests for the same report hit the DB only once.
- **Move heavy exports off the request thread:** For large CSV/PDF exports or slow custom queries, return `202 Accepted`, enqueue the job (SQS/Kafka/Redis queue), generate it in a background worker pool, write the output to object storage (S3/GCS), and notify the user with a download link.
- **Apply backpressure:** Rate-limit expensive report endpoints per user/tenant and enforce pagination or max date-range caps.

## 4. When to Extract Reporting Later

If reporting still requires an independent release cadence, a specialized language/runtime (such as Python/Spark), or strict team ownership after these steps, it is already **operationally isolated**—making a future service extraction (the **strangler fig** pattern) straightforward and low-risk without incurring premature microservices overhead.

## Approach Comparison

| Approach | Code Changes | Protects Core App? | Protects Primary DB? | Best As |
| :--- | :--- | :--- | :--- | :--- |
| **Dedicated reporting pool + L7 routing** | None / minimal | Yes (CPU/RAM/threads) | No | First immediate step |
| **Read replica + separate DB pool** | Small (connection routing) | Partially | Yes | Mandatory pairing with pool split |
| **Caching & materialized views** | Moderate | Yes | Yes | High repeat-read workloads |
| **Async queue + worker exports** | Moderate | Yes | Yes | Slow CSV/PDF or heavy ad-hoc reports |
| **Extract reporting microservice** | High | Yes | Yes | Long-term, only if org/runtime diverges |
