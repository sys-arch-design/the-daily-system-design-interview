# Load Balancer Traffic Imbalance

**Question:** You have four application instances behind a load balancer, but one instance consistently receives more traffic. How would you investigate and fix the imbalance?
{: .question-text }

<iframe class="diagram-frame" src="../../assets/diagrams/load-balancer-imbalance.html" title="Load Balancer Traffic Imbalance Simulator" style="display:block;width:100%;height:480px;border:0;border-radius:20px;overflow:hidden;margin:0.75rem 0 0.25rem;" loading="lazy"></iframe>

## First Check

Compare the **load balancer's per-target metrics** against each **instance's local access logs**. That single check tells you whether the load balancer is routing traffic unevenly or whether clients are bypassing the load balancer altogether.

## Step-by-Step Investigation

1. **Define the skew:** Determine whether the hot instance gets more **requests per second (RPS)**, more **active TCP connections**, or simply **heavier requests** (same RPS, higher CPU/latency). Check if the *same* instance stays hot after a restart (config/topology) or if a *different* instance becomes hot (client pinning / long-lived connections).
2. **Rule out LB bypass:** If the instance logs requests missing from the load balancer metrics, an internal job, probe, or hardcoded client is hitting its IP directly.
3. **Inspect LB settings:** Review the routing algorithm, per-target weights, session affinity (stickiness), and whether **cross-zone load balancing** is enabled.
4. **Check target health:** Review health-check transitions across all four nodes—if the other three flap unhealthy, traffic drains onto the lone healthy node.
5. **Inspect client distribution & protocols:** Look for a dominant source IP (such as a corporate NAT gateway) and persistent protocols like HTTP/2, gRPC, or WebSockets.

## Common Root Causes & Fixes

| Cause | Diagnostic Clue | Fix |
| :--- | :--- | :--- |
| **Sticky sessions & whale clients** | A few session IDs or one proxy/NAT IP dominate logs | Move session state to Redis/Memcached and disable stickiness (or shorten cookie TTL) |
| **Long-lived connections on L4** | Equal TCP connections, but skewed RPS (HTTP/2, gRPC) | Switch from an L4 to an L7 load balancer, or set a max connection age so clients reconnect |
| **Uneven AZ distribution** | 1 node alone in AZ-A, 3 in AZ-B (AZ-A gets 50%) | Enable cross-zone load balancing or balance instance counts evenly across AZs |
| **Algorithm or weight skew** | Target weights differ or IP-hash skews | Normalize weights; switch to **least outstanding requests** or **least connections** |
| **Health check flapping / cold start** | Other nodes flap unhealthy, or fresh node gets flooded | Fix failing health checks and enable **slow-start mode** |
| **Direct IP traffic (LB bypass)** | Access logs show requests missing from LB logs | Restrict security groups/firewalls to accept traffic only from the LB |

## Verifying the Fix

Monitor **per-instance RPS, active connections, and p95 latency** over at least one full connection-lifecycle or session-TTL window. Existing persistent connections will not rebalance until clients reconnect or you drain the hot node.
