# Why Kubernetes Uses Pods for Applications

**Question:** Why are Kubernetes Pods used for applications?
{: .question-text }

<iframe class="diagram-frame" src="../../assets/diagrams/k8s-pods-explained.html" title="How Kubernetes Pods Work" style="display:block;width:100%;height:450px;border:0;border-radius:20px;overflow:hidden;margin:0.75rem 0 0.25rem;" loading="lazy"></iframe>

## Short Answer

A **Pod** is Kubernetes' smallest deployable unit—a consistent wrapper around one or more containers that provides shared networking, shared storage, scaling, and automatic recovery.

## Why Teams Run Apps as Pods (Instead of Directly on Servers)

- **Fast horizontal scaling:** Scale from 5 to 50 identical copies in seconds during traffic spikes, then scale back down to save cost.
- **Self-healing:** If an app crashes or a worker node fails, Kubernetes detects failed health checks and automatically starts a replacement Pod on a healthy machine.
- **Zero-downtime updates:** Rolling updates swap old Pods for new versions gradually and pause automatically if health checks fail.
- **Consistent environments:** Each Pod bundles the app with exact dependencies and CPU/memory limits across dev, staging, and production.

## Why a Pod Wrapper (Instead of a Bare Container)

- **Shared networking & storage:** An app container and optional **sidecar containers** (log shippers, metrics agents, TLS proxies) share one IP address (`localhost`) and shared storage volumes.
- **Unified lifecycle:** Tightly coupled containers are scheduled onto the same node, started together, and scaled as one atomic unit.
- **Runtime independence:** Scheduling Pods abstracts away Docker-specific details, supporting runtimes like `containerd` and `CRI-O`.
