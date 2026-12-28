# Targeted Scaling in a Monolith: Isolating a High-Traffic Reporting Module

## 1. The Interview Question

> Your monolithic application has 10 modules, but only the **reporting module** experiences heavy traffic. How would you scale it without immediately splitting the entire application?
{: .interview-question }

!!! info "What the Interviewer Is Looking For"
    Interviewers want to see **progressive, low-risk engineering**: isolating the compute, database, and thread-pool blast radius of the hot reporting module *before* paying the full distributed-systems tax of a microservices rewrite. Naming patterns like the **Bulkhead Pattern** (Levers 1, 2, and 4) and the **Strangler Fig Pattern** (Lever 5) signals strong architectural intuition.

---

## 2. Two Core Patterns to Know (Beginner-Friendly)

Before diving into the five scaling levers, two classic architecture patterns explain *why* these techniques work so well:

### The Bulkhead Pattern (Fault & Resource Isolation)

- **Real-World Analogy:** Large ships divide their hull into **watertight compartments (bulkheads)**. If a rock punctures one compartment, water floods *only* that section—the rest of the ship stays afloat.
- **In Software:** You partition shared resources—**server pods, thread pools, and database connection pools**—into isolated groups per workload. If the reporting module gets hit with a massive traffic spike, it fills up *only* its own compartment while checkout, login, and payments keep sailing smoothly.
- **Where We Use It Below:**
    - **Lever 1 (Compute Bulkhead):** Separate Core Pool vs. Reporting Pool pods.
    - **Lever 2 (Database Bulkhead):** Separate read-only DB connection pool (`Pool B`) + dedicated Read Replica.
    - **Lever 4 (Thread Bulkhead):** Offloading 30-second exports to a separate background worker pool so web threads never clog up.

### The Strangler Fig Pattern (Safe, Gradual Replacement)

- **Real-World Analogy:** Named after the tropical **strangler fig tree**, which sprouts around an existing host tree, slowly grows its own roots and canopy, and eventually replaces the old tree—without ever knocking the forest down all at once.
- **In Software:** Instead of a risky "big-bang rewrite" where you rewrite the whole monolith and pray on launch day, you put a **routing layer (API Gateway / Load Balancer)** in front of the monolith. You build *one* new service alongside it (just Reporting), gradually shift traffic (`0% → 25% → 50% → 100%`) with instant rollback if anything looks wrong, and only delete the old reporting code once the new service handles 100% cleanly.
- **Where We Use It Below:**
    - **Lever 5:** Extracting *only* the reporting module behind the API Gateway while the other 9 modules stay untouched in the modular monolith.

---

## 3. Five Progressive Scaling Levers (Interactive Diagrams)

### Lever 1: Role-Based Deployment Pools *(Compute Bulkhead)*

Deploy the **exact same monolith binary/container** into two separate compute pools and route traffic by URL path at the Load Balancer / Ingress:

- **Core Pool:** Handles Modules 1–9 (`/orders/*`, `/users/*`, `/payments/*`) with predictable, compact scaling (e.g., 2–4 pods).
- **Reporting Pool:** Handles `/reports/*` with higher CPU/memory limits and an independent Horizontal Pod Autoscaler (HPA).

<iframe class="interactive-viz-frame" src="../../assets/interactive/lever_1_deployment_pools.html" height="530" loading="lazy" title="Interactive Diagram: Role-Based Deployment Pools"></iframe>

- **Why it works:** Applies the **Bulkhead Pattern** at the compute layer with zero code rewrite—reporting CPU spikes can never starve core transactional endpoints.
- **Guardrail:** Disable background cron jobs on the Reporting Pool (via environment flags) so scheduled tasks do not run twice.

---

### Lever 2: Read Replica & Connection Pool Isolation *(Database Bulkhead)*

Scaling application pods alone will crash the primary database if reporting runs heavy multi-table `SELECT` joins. Isolate the data path next:

- Configure a **dedicated read-only DataSource and connection pool** (`Pool B`) exclusively for reporting queries.
- Point `Pool B` at a **Read Replica** (or analytical replica) updated asynchronously from the Primary OLTP database.
- Enforce a strict **statement timeout** (for example, `15s`) on `Pool B` so runaway ad-hoc queries are canceled automatically.

<iframe class="interactive-viz-frame" src="../../assets/interactive/lever_2_read_replicas.html" height="500" loading="lazy" title="Interactive Diagram: Read Replica and Connection Pool Isolation"></iframe>

- **Why it works:** Applies the **Bulkhead Pattern** at the database layer—protecting the primary database's buffer cache and write locks so checkout P99 latency stays flat (~42 ms) even during peak reporting hours.
- **Trade-off:** Reporting tolerates seconds of replication lag; confirm with stakeholders that near-real-time consistency is acceptable.

---

### Lever 3: Caching & Pre-Computed Materialized Views

Most reporting traffic repeats the same date ranges, executive dashboards, and rollups. Eliminate redundant computation before touching raw OLTP tables:

- **Redis / Edge Cache:** Cache serialized report payloads keyed by `(tenant_id, report_type, date_range, filters)` with a short TTL (e.g., 5–15 minutes).
- **Materialized Views / Summary Tables:** Pre-aggregate expensive multi-table joins into daily or hourly rollup tables refreshed on a schedule or incrementally.

<iframe class="interactive-viz-frame" src="../../assets/interactive/lever_3_cache_materialized_views.html" height="515" loading="lazy" title="Interactive Diagram: Caching and Materialized Views"></iframe>

- **Why it works:** Moving from raw 3,200 ms table scans to an 80% Redis hit rate (~5 ms) plus 45 ms materialized view fallbacks drops average latency to ~13 ms and offloads 80% of database queries.

---

### Lever 4: Asynchronous Report Queue & Dedicated Workers *(Thread-Pool Bulkhead)*

Large CSV, Excel, or PDF exports can take 15–45 seconds to generate. Running them synchronously holds web threads open, exhausts the thread pool, and causes HTTP `504` timeouts across the entire monolith.

- **Decouple request from execution:** `POST /reports/export` enqueues a job into a **Message Queue** (SQS, Kafka, or RabbitMQ) and immediately returns `202 Accepted` (~38 ms).
- **Dedicated Worker Pool:** Background workers (running the same monolith codebase in worker mode) pull jobs at a controlled concurrency, query the Read Replica, write the finished file to **Object Storage (S3)**, and notify the user with a signed download URL.

<iframe class="interactive-viz-frame" src="../../assets/interactive/lever_4_async_report_queue.html" height="505" loading="lazy" title="Interactive Diagram: Asynchronous Report Queue and Dedicated Workers"></iframe>

- **Why it works:** Acts as a **Thread-Pool Bulkhead**—absorbing 80–200 concurrent export spikes with 0% HTTP `504` errors while keeping web server threads free for core user traffic.

---

### Lever 5: Targeted Strangler Fig Extraction *(Strangler Fig Pattern)*

Only if the reporting module still outgrows shared release cycles, needs a specialized **OLAP engine** (such as ClickHouse, BigQuery, or Snowflake), or requires a separate data-engineering stack should you extract **just the reporting module**—leaving the other 9 modules intact in the modular monolith.

- Route `/reports/*` through an **API Gateway** traffic splitter.
- Sync operational changes from the monolith database via **Change Data Capture (CDC)** or domain events into the new reporting service's OLAP store.
- Shift traffic gradually (`0% → 25% Canary → 50% Dual-Run → 100% Extracted`) with instant rollback at the gateway, then retire the legacy reporting code from the monolith.

<iframe class="interactive-viz-frame" src="../../assets/interactive/lever_5_strangler_fig_extraction.html" height="525" loading="lazy" title="Interactive Diagram: Targeted Strangler Fig Extraction"></iframe>

---

## 4. Decision Matrix: When to Apply Each Lever

| Lever | Underlying Pattern | Code Change | Bottleneck Solved | Trigger Signal |
| :--- | :--- | :--- | :--- | :--- |
| **1. Deployment Pools** | Compute Bulkhead | None (Infra/LB) | App CPU / Memory contention | Reporting bursts spike CPU on core endpoints |
| **2. Read Replica + Pool Split** | Database Bulkhead | Small (Config/DataSource) | Primary DB CPU, I/O & locks | Heavy `SELECT` scans slow down OLTP writes |
| **3. Cache + Materialized Views** | Read-Through / CQRS-Lite | Medium (SQL + TTL) | Redundant joins & high QPS | Same dashboards/rollups queried repeatedly |
| **4. Async Queue + Workers** | Thread-Pool Bulkhead | Medium (Job + S3 flow) | Web thread exhaustion & 504s | Long-running CSV/PDF exports (>5 seconds) |
| **5. Targeted Extraction** | Strangler Fig Pattern | High (New Service + CDC) | Release coupling / OLAP stack | Independent team cadence or columnar DB needed |

---

## 5. Common Interview Mistakes

??? warning "Click to review the 3 most common pitfalls"
    1. **Jumping straight to a 10-service rewrite:** Splitting all 10 modules when only 1 is hot introduces distributed transactions, network latency, and deployment overhead across 9 healthy modules for zero benefit.
    2. **Scaling app pods without isolating the database:** Adding 10 reporting pods that all hammer the Primary OLTP database simply accelerates a database connection storm and worsens checkout latency.
    3. **Keeping heavy file exports synchronous:** Even with a read replica, 30-second synchronous HTTP requests tie up web server worker threads and load balancer connections.

---

## 6. Key Takeaway

Scale the **workload**, not the **org chart**. Use the **Bulkhead Pattern** first (separate pod pools, read replicas, isolated DB pools, and async worker pools) along with caching and materialized views—solving 90% of monolith hotspot bottlenecks with minimal risk. Reserve the **Strangler Fig Pattern** strictly for the single hot module once independent deployment cadence or an OLAP storage engine becomes a hard requirement.
