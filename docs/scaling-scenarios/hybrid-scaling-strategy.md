# Combining Vertical, Horizontal & Capacity Planning

**Question:** Your system experiences predictable traffic peaks during business hours and unpredictable spikes during promotions. How would you combine vertical scaling, horizontal autoscaling, and capacity planning?
{: .question-text }

<iframe class="diagram-frame" src="../../assets/diagrams/scaling-strategy-planner.html" title="24-Hour Live Scaling Simulator" style="display:block;width:100%;height:520px;border:0;border-radius:20px;overflow:hidden;margin:0.75rem 0 0.25rem;" loading="lazy"></iframe>

## Layered Defense Summary

| Lever | Primary Role | Cadence | Best Applied To |
| :--- | :--- | :--- | :--- |
| **Capacity Planning** | Set baselines, cost commitments, and hard ceilings | Monthly / pre-promo | Whole stack, cloud quotas, DB & cache limits |
| **Vertical Scaling** | Right-size per-unit efficiency and headroom | Planned / offline | Pod CPU/RAM sizing, instance families, primary DB |
| **Horizontal Autoscaling** | Match live demand without paying for idle capacity | Scheduled + seconds/minutes | Stateless K8s pods, worker pools, read replicas |

## 1. Capacity Planning: Baseline & Guardrails
- Cover the steady off-peak baseline with **Reserved Instances / Savings Plans**, leaving peaks to on-demand or spot capacity.
- Load-test end-to-end ceilings to set Kubernetes HPA `maxReplicas`.
- Run pre-promo checks for cloud vCPU quotas, subnet IPs, CDN caching, and DB connection ceilings.

## 2. Vertical Scaling: Unit Size & Stateful Tiers
- Run **VPA in recommendation mode** (`Off`) to right-size pod CPU/RAM requests—never let VPA and HPA both actively control the same CPU metric.
- Scale stateful databases and write-heavy caches vertically during planned maintenance windows, paired with connection pooling and read replicas.

## 3. Horizontal Autoscaling: Scheduled + Reactive
- **Pre-scale for business hours:** Use cron scalers (e.g., KEDA) to raise `minReplicas` 15–30 minutes before peak hours so caches stay warm.
- **Absorb unpredictable promos:** Set conservative HPA targets (55–65% CPU or RPS/queue depth) plus low-priority cluster over-provisioning pods so new pods schedule in seconds.
- **Scale up fast, scale down slowly:** Rate-limit scale-up to protect the DB and set a 5–15 minute scale-down stabilization window to prevent thrashing.
- **Protect the ceiling:** Pair `maxReplicas` with edge rate limiting, CDN caching, and async write queues.
