# Kubernetes Scale-Up Crashing the Database

**Question:** Your application scales from 5 to 50 Kubernetes pods during a traffic spike, but database connections increase dramatically and the database becomes unavailable. How would you redesign the scaling strategy?
{: .question-text }

<div class="sim-card" data-sim="k8s-db-sim"></div>

## Root Cause

Scaling stateless pods from 5 to 50 multiplies open database connections by 10×—for example, 20 connections per pod jumps from **100 to 1,000 connections** in seconds, exhausting database memory, CPU, and `max_connections`.

```mermaid
flowchart LR
    P["50 K8s Pods<br/>(HPA Capped)"] --> Pool["Connection Pooler<br/>(Fixed DB Pool)"]
    Pool -->|Writes| Primary[("Primary DB")]
    Pool -->|Reads| Replicas[("Read Replicas")]
```

## Redesign Strategy

### 1. Decouple Pods from Database Connections
- **Insert a connection pooler proxy:** Place **PgBouncer**, **Amazon RDS Proxy**, or **ProxySQL** between Kubernetes and the database in **transaction pooling** mode so 50 pods share a fixed ceiling of 50–100 real DB connections.
- **Shrink per-pod pools:** Cap each pod's local pool (e.g., 5–10 connections with short idle timeouts) so `maxReplicas × poolSize` always fits inside your proxy ceiling.

### 2. Align Autoscaling with Downstream Capacity
- **Cap `maxReplicas`:** Never scale pods past what the database tier can sustain.
- **Rate-limit scale-up:** Configure `behavior.scaleUp` policies (e.g., max 20–25% pod growth per minute) to prevent a thundering herd of simultaneous TLS handshakes and pool warmups.
- **Scale on meaningful signals:** Combine CPU with request concurrency or queue-depth metrics rather than scaling blindly on CPU alone.

### 3. Offload Reads & Smooth Write Spikes
- **Cache hot reads:** Put Redis, Memcached, or a CDN in front of repetitive read queries with stampede protection (request coalescing and jittered TTLs).
- **Use read replicas:** Keep the primary DB focused on writes and strongly consistent reads.
- **Buffer writes asynchronously:** Route non-critical writes (analytics, audit logs, emails, webhooks) through Kafka or SQS drained by a fixed-concurrency worker pool.

### 4. Protect the Database with Backpressure
- Reject excess traffic at the API gateway/ingress (`429 Too Many Requests` / `503`).
- Enforce strict query and connection timeouts, circuit breakers, and exponential backoff with jitter.
