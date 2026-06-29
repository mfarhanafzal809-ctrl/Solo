/* ================================================================
   SOLO CLOUD DEVOPS ARCHITECT ACADEMY — MAIN JS
   All event listeners bound ONCE in DOMContentLoaded
   Sidebar: left:0 + transform:translateX(-100%)
   ================================================================ */

// ────────────────────────────────────────────────────────────────
// PHASE DATA — 14 Phases
// ────────────────────────────────────────────────────────────────
const PHASES = [
  {
    id:1,icon:'🖥️',shortTitle:'Bare-Metal Linux & Systems',tag:'Linux Engineering',color:'#00e676',
    title:'Bare-Metal Linux & Systems Engineering',
    goal:'Master the raw operating system that powers over 90% of global cloud infrastructure. Manage system mechanics, kernels, and automated shell scripts without ever touching a GUI.',
    topics:[
      {number:'1',title:'Kernel Architecture, Process Lifecycles & System Diagnostics',
       desc:'Deep-dive into how the Linux kernel manages memory, processes, and system resources in production environments.',
       bullets:['<strong>Kernel Architecture & Memory Management:</strong> User Space vs. Kernel Space, Monolithic Kernels, System Calls (syscalls), Virtual Memory allocation, Swap space mechanics, and HugePages configuration.',
                '<strong>Process Lifecycles & Signaling:</strong> Process states (Running, Sleeping, Zombie), Parent-Child relationships (fork/exec), Daemons, and managing signals (SIGTERM, SIGKILL, SIGHUP) using kill and pkill.',
                '<strong>System Diagnostics & Performance Auditing:</strong> Parsing bottlenecks using top, htop, strace (system call tracing), lsof, vmstat, iostat, and /proc filesystem analysis.'],
       courseUrl:'https://www.youtube.com/watch?v=ROjZy1WbCIA',courseName:'freeCodeCamp: Linux OS Full Crash Course'},
      {number:'2',title:'Filesystem Internals, SSH Deep Dive & Access Control',
       desc:'Master the filesystem hierarchy and build enterprise-grade SSH security configurations.',
       bullets:['<strong>Filesystem Internals & Access Control:</strong> VFS (Virtual File System), Inodes, hard vs. soft links, storage quotas, POSIX permissions (chmod/chown), and advanced POSIX ACLs.',
                '<strong>The FHS & Initialization Systems:</strong> Mastery of /etc, /var, /opt, /sys. Transitioning from SysV init to systemd — creating custom unit files, managing targets, analyzing boot time via systemd-analyze.',
                '<strong>Secure Shell (SSH) Deep Dive:</strong> Asymmetric cryptography in authentication, host keys, hardening /etc/ssh/sshd_config, SSH tunneling (local, remote, dynamic proxying), and multiplexing.'],
       courseUrl:'https://www.youtube.com/playlist?list=PLIhvC56v63IJIujb5cyE13oLuyORZpdkL',courseName:'NetworkChuck: Linux for Hackers and Systems Engineers'},
      {number:'3',title:'Shell Scripting Pipeline Automation',
       desc:'Build production-grade automation scripts used in real enterprise Linux infrastructure.',
       bullets:['<strong>POSIX-Compliant Bash Syntax:</strong> Environment vs. local variables, conditional logic, loops (for, while), arrays, and string manipulation.',
                '<strong>Error Handling & Stream Redirection:</strong> set -e, set -o pipefail, stdin/stdout/stderr redirection, and advanced text processing filters (grep, sed, awk).',
                '<strong>Automation Pipelines:</strong> Building cron-scheduled maintenance scripts, log parsers, and system health monitoring daemons as systemd services.'],
       courseUrl:'https://www.youtube.com/watch?v=7qd5sqazD7k',courseName:'Learn Linux TV: Bash Scripting Full Tutorial'},
    ],
    projects:[
      {type:'foundation',title:'System Health Telemetry Daemon',
       what:'A highly optimized Bash script configured as a background systemd service.',
       desc:'Polls the /proc filesystem every 10 seconds to collect CPU load averages, memory fragmentation, disk I/O wait states, and network socket counts. Formats data into structured JSON logs, manages its own log rotation, and fires alerts if thresholds are breached.',
       stack:'Pure Bash, systemd, awk, sed, Linux Kernel /proc'},
      {type:'capstone',title:'Automated Infrastructure Hardening Engine',
       what:'A zero-dependency script to provision raw enterprise Linux nodes to production security standards.',
       desc:'Programmatically alters kernel behavior via /etc/sysctl.conf to prevent SYN flood attacks, disables unneeded kernel modules, provisions dedicated admin users, enforces SSH key-only access, configures a stateful UFW/iptables firewall, and builds automated system patching workflows via cron.',
       stack:'Advanced Bash, Sysctl Kernel Tuning, Iptables/UFW, Cron'}
    ]
  },
  {
    id:2,icon:'🌐',shortTitle:'Advanced Networking & Protocols',tag:'Network Engineering',color:'#38bdf8',
    title:'Advanced Networking & Protocol Mechanics',
    goal:'Master the routing, switching, and packet transmission protocols that form the nervous system of the internet and global cloud networks.',
    topics:[
      {number:'1',title:'OSI Model, TCP/IP Mechanics & IP Routing',
       desc:'Understand every layer of network communication from physical frames to application payloads.',
       bullets:['<strong>OSI & TCP/IP Layer Breakdown:</strong> Encapsulation and decapsulation of frames, packets, segments across Layers 2–7.',
                '<strong>Transport Layer Mechanics:</strong> TCP connection states (3-way handshake, 4-way termination), flow control (sliding window), congestion avoidance algorithms, and UDP stateless mechanics.',
                '<strong>IP Routing, Subnetting & CIDR Math:</strong> Binary masking, VLSM, CIDR computation, RFC 1918 private addressing, and routing table lookups.'],
       courseUrl:'https://www.youtube.com/@NetworkDirection',courseName:'Network Direction: Networking Fundamentals for Cloud Engineers'},
      {number:'2',title:'DNS Deep Dive, NAT, BGP & Application Proxies',
       desc:'Master the protocols that power name resolution, gateway translation, and enterprise proxying.',
       bullets:['<strong>Edge & Internal Gateways:</strong> NAT, Port Address Translation (PAT), static vs. dynamic routing protocols (BGP, OSPF).',
                '<strong>DNS Architecture:</strong> Hierarchical structure (Root → TLD → Authoritative), recursive vs. iterative queries, caching, record types (A, AAAA, CNAME, MX, TXT, SRV, PTR), and DNSSEC validation.',
                '<strong>Application Layer & Proxies:</strong> HTTP/1.1 vs HTTP/2 vs HTTP/3 mechanics, TLS/SSL cryptographic handshakes, certificate authority chains, forward vs. reverse proxies.'],
       courseUrl:'https://www.youtube.com/@hnasr',courseName:'Hussein Nasser: DNS and HTTP Protocol Internals'},
      {number:'3',title:'Load Balancing Algorithms & NGINX Reverse Proxy',
       desc:'Design and implement enterprise-grade traffic distribution and edge proxy architectures.',
       bullets:['<strong>Load Balancing Algorithms:</strong> Layer 4 (TCP-based) vs. Layer 7 (HTTP-based) distribution, Least-Connections, Round-Robin, IP Hash, and session persistence tracking.',
                '<strong>NGINX Configuration Mastery:</strong> SSL termination, rate-limiting rules, header modification, upstream pools, and health probe patterns.',
                '<strong>High-Availability Patterns:</strong> Active-passive and active-active load balancer configurations with health-check failover.'],
       courseUrl:'https://www.youtube.com/watch?v=7VAI73roXaY',courseName:'Edureka: NGINX High Performance Reverse Proxy Masterclass'},
    ],
    projects:[
      {type:'foundation',title:'Enterprise L7 NGINX Reverse Proxy',
       what:'A multi-node environment where a single NGINX edge container acts as an SSL-terminating reverse proxy.',
       desc:'Intercepts client traffic, validates certificates (Let\'s Encrypt or self-signed), applies rate-limiting rules, modifies request headers, and distributes incoming traffic using Least-Connections routing across multiple backend targets.',
       stack:'NGINX, OpenSSL, HTTP/2, Linux VMs'},
      {type:'capstone',title:'Multi-Tier Zero-Trust Network Simulation',
       what:'A software-defined network emulating a real corporate datacenter with zero-trust segmentation.',
       desc:'Segregates public-facing DMZ from private subnets using strict IP routing rules. Configures NAT gateways allowing internal database nodes to fetch patches without accepting any inbound external connections. Implements iptables rules enforcing zero-trust between every tier.',
       stack:'Linux Advanced Routing (iproute2), Iptables, Private Subnet Enclaves'}
    ]
  },
  {
    id:3,icon:'🐍',shortTitle:'Infrastructure Programming & Git',tag:'DevOps Programming',color:'#a78bfa',
    title:'Infrastructure Programming & Version Control',
    goal:'Transition from interactive scripting to software development paradigms. Build enterprise-grade automation tools and handle collaborative source code safely.',
    topics:[
      {number:'1',title:'Python OOP & Functional Programming for Automation',
       desc:'Write production-grade Python automation tools for infrastructure management.',
       bullets:['<strong>OOP & Functional Python:</strong> Advanced data structures (dicts, sets, lists), list comprehensions, exception handling, decorators, and context managers for file/stream access.',
                '<strong>Structured Data Parsing:</strong> Parsing, validating, and writing data payloads using JSON, YAML, and XML formats — the backbone of all IaC and API interactions.',
                '<strong>REST API Programmatic Consumption:</strong> Cloud endpoints via requests library, managing auth headers, parsing responses, handling pagination, and building backoff/retry algorithms for rate limits.'],
       courseUrl:'https://www.youtube.com/@TechWorldwithNana',courseName:'TechWorld with Nana: Python for DevOps & Automation Masterclass'},
      {number:'2',title:'Git Internal Mechanics & Collaborative Strategies',
       desc:'Master Git at the plumbing level to architect safe collaborative development workflows.',
       bullets:['<strong>Git Internal Mechanics:</strong> Directed Acyclic Graphs (DAGs), blob storage objects, trees, commits, references, and the mechanics of .git/index.',
                '<strong>Collaborative Git Strategies:</strong> Advanced branching models (GitFlow, Trunk-Based Development), interactive rebasing (git rebase -i), cherry-picking, reflogs, and structural conflict resolution.',
                '<strong>Server-Side Git Hooks:</strong> pre-receive hooks for enforcing commit standards, branch naming conventions, code linting, and automated policy enforcement before code reaches the repository.'],
       courseUrl:'https://www.youtube.com/watch?v=RGOj5yH7evk',courseName:'freeCodeCamp: Git & GitHub Advanced Course'},
      {number:'3',title:'API Client Engineering & Cloud SDK Automation',
       desc:'Build robust API clients that automate cloud infrastructure operations programmatically.',
       bullets:['<strong>Authentication Patterns:</strong> OAuth2 flows, API key management via environment variables, service account tokens, and credential rotation without code changes.',
                '<strong>Pagination & Rate Limiting:</strong> Building resilient clients with exponential backoff, retry logic, and efficient cursor-based pagination across large API datasets.',
                '<strong>Cloud SDK Automation:</strong> Using boto3 (AWS), google-cloud-python, or Azure SDK to programmatically manage cloud resources without manual console access.'],
       courseUrl:'https://www.youtube.com/@TechWorldwithNana',courseName:'TechWorld with Nana: Python for DevOps & Automation Masterclass'},
    ],
    projects:[
      {type:'foundation',title:'Cloud Provider API Configuration Engine',
       what:'A Python CLI utility that queries a public cloud REST API and generates compliance reports.',
       desc:'Authenticates via environment variables, fetches a raw JSON array of running server instances, processes and filters instances missing a "Production" lifecycle tag, and formats output into a markdown compliance report.',
       stack:'Python 3, HTTP Client Libraries, JSON processing'},
      {type:'capstone',title:'Git Hook Code Quality Guard',
       what:'A distributed Git architecture using server-side pre-receive hooks for automated quality enforcement.',
       desc:'Intercepts the commit graph on every push, checks author branch naming conventions, runs code linting on changed files, verifies no secrets are committed using pattern matching, and safely rejects the entire push operation if any security rules or syntax guidelines are breached.',
       stack:'Git Internals, Bash Hooks, Python Linting Scripts'}
    ]
  },
  {
    id:4,icon:'☁️',shortTitle:'Core Cloud Architecture',tag:'Cloud Architecture',color:'#fb923c',
    title:'Core Cloud Architecture (AWS / GCP Focus)',
    goal:'Master the architectural blueprints of cloud scale providers, establishing reliable computing boundaries and globally resilient cloud systems.',
    topics:[
      {number:'1',title:'IAM, Compute Primitives & Object Storage',
       desc:'Establish secure cloud identity foundations and master the core compute and storage primitives.',
       bullets:['<strong>Cloud Identity Infrastructure (IAM):</strong> Principles of Least Privilege, granular IAM JSON policies, assuming execution roles, identity federation (SAML/OIDC), and multi-factor authentication parameters.',
                '<strong>Elastic Virtual Compute:</strong> Core instance architecture, machine images (AMIs/GCE Images), EBS performance optimization (IOPS configurations), and cloud-init bootstrap scripts.',
                '<strong>Object Storage Topologies:</strong> S3/GCS architectures, bucket access control policies, KMS encryption at rest, object versioning lifecycle rules, and cold archival storage transitions.'],
       courseUrl:'https://www.youtube.com/watch?v=Ia-UEYYR44s',courseName:'freeCodeCamp: AWS Certified Solutions Architect Associate'},
      {number:'2',title:'VPC Engineering & Network Architecture',
       desc:'Design secure, isolated virtual private cloud networks that mirror enterprise datacenter topologies.',
       bullets:['<strong>Virtual Private Cloud Engineering:</strong> Custom network layouts, public/private subnets, internet routing architectures, Network ACLs vs. stateful Security Groups.',
                '<strong>Private Connectivity Patterns:</strong> VPC Peering, Transit Gateway/VPC Network Peering, PrivateLink endpoints for secure service access without public internet traversal.',
                '<strong>Egress Control & NAT:</strong> NAT Gateways for outbound-only private subnet internet access, Egress-only Internet Gateways, and VPN/Direct Connect for hybrid cloud connectivity.'],
       courseUrl:'https://www.youtube.com/watch?v=jpno8FSqpc8',courseName:'freeCodeCamp: Google Cloud Associate Engineer Certification'},
      {number:'3',title:'Cloud Resiliency Design & Disaster Recovery',
       desc:'Architect highly available, self-healing cloud systems with quantified recovery objectives.',
       bullets:['<strong>Auto-Scaling Groups:</strong> Target tracking, step scaling, scheduled scaling, and lifecycle hooks for graceful instance replacement without downtime.',
                '<strong>Cross-Zone Load Balancing:</strong> ALB/NLB routing rules, health probes, weighted routing, and cross-AZ failover mechanics.',
                '<strong>DR Metrics & Multi-Region:</strong> Defining RTO (Recovery Time Objective) and RPO (Recovery Point Objective), multi-region database replication, active-passive vs. active-active failover patterns.'],
       courseUrl:'https://www.youtube.com/watch?v=Ia-UEYYR44s',courseName:'freeCodeCamp: AWS Certified Solutions Architect Associate'},
    ],
    projects:[
      {type:'foundation',title:'Secured Object Distribution Architecture',
       what:'A locked-down S3/GCS bucket architecture routing content exclusively through a global CDN.',
       desc:'Public access entirely blocked. Content distributed only through CloudFront/Cloud CDN using signed URLs and origin access identities. Objects cannot be directly accessed outside the web layer. KMS encryption applied at rest.',
       stack:'Cloud Storage Buckets, Cloud KMS, Global CDN, Signed Access Identifiers'},
      {type:'capstone',title:'Highly Available Enterprise Multi-AZ Infrastructure',
       what:'A highly available multi-tier web application spanning three separate availability zones.',
       desc:'Public-facing load balancer routes to auto-scaling clusters of application instances in private subnets, which write to a clustered relational database backing up data synchronously across AZs. Full RTO/RPO documentation included.',
       stack:'Cloud VPC, Multi-AZ Compute, Auto-Scaling Groups, Managed DB Clustering'}
    ]
  },
  {
    id:5,icon:'🐋',shortTitle:'Containerization & Docker',tag:'Container Engineering',color:'#2dd4bf',
    title:'Containerization & Immutability (Docker)',
    goal:'Abstract applications from the underlying host OS, packaging them into standardized runtime environments that execute identically across any infrastructure.',
    topics:[
      {number:'1',title:'Container Runtime Foundations & Linux Primitives',
       desc:'Understand the kernel-level mechanisms that make containers work — not just how to use them.',
       bullets:['<strong>Linux Kernel Namespace Isolation:</strong> PID, NET, IPC, MNT, UTS namespaces that create isolated process environments without full virtualization overhead.',
                '<strong>Control Groups (cgroups):</strong> CPU, memory, disk I/O, and network resource throttling — preventing noisy neighbor problems in multi-container deployments.',
                '<strong>Union File System (OverlayFS):</strong> Layer-based copy-on-write storage that enables efficient image sharing and container immutability at the filesystem level.'],
       courseUrl:'https://www.youtube.com/watch?v=3c-iBn73dDE',courseName:'TechWorld with Nana: Docker Course for Beginners & Intermediate Engineers'},
      {number:'2',title:'Dockerfile Engineering, Layer Optimization & Registries',
       desc:'Build minimal, secure, production-grade container images with optimal layer caching.',
       bullets:['<strong>Dockerfile Engineering:</strong> Declarative image manifests, build cache optimization strategies, multi-stage builds that strip dev dependencies from production artifacts.',
                '<strong>Security Best Practices:</strong> Non-root user contexts, read-only root filesystems, minimal base images (Alpine/Distroless), and secret injection without ENV variables.',
                '<strong>Image Registry Distribution:</strong> Authenticating push/pull, content trust validation (Notary), image tagging strategies (semantic versioning), and private registry setups.'],
       courseUrl:'https://www.youtube.com/@KunalKushwaha',courseName:'Kunal Kushwaha: Advanced Docker Deep Dive'},
      {number:'3',title:'Docker Compose, Overlay Networks & Volume Persistence',
       desc:'Orchestrate multi-container application stacks with deterministic networking and persistent storage.',
       bullets:['<strong>Multi-Container Composition:</strong> Writing Docker Compose manifests, creating isolated overlay networks, defining volume mount locations, and environment variable injection.',
                '<strong>Service Dependencies & Health Checks:</strong> depends_on with condition: service_healthy, custom healthcheck commands, and startup ordering to prevent race conditions.',
                '<strong>Storage Volume Persistence:</strong> Named vs. anonymous volumes, bind mounts, volume drivers for distributed storage, and file lock constraints across concurrent filesystems.'],
       courseUrl:'https://www.youtube.com/watch?v=3c-iBn73dDE',courseName:'TechWorld with Nana: Docker Course for Beginners & Intermediate Engineers'},
    ],
    projects:[
      {type:'foundation',title:'Multi-Stage High-Security Polyglot Image',
       what:'A containerized production image using multi-stage builds to minimize attack surface.',
       desc:'Stage 1 compiles the binary using a heavyweight image loaded with developer compilers. Stage 2 strips all build dependencies and copies only the raw compiled binary into a scratch or Alpine runtime, dropping privileges to a non-root custom user ID.',
       stack:'Docker Multi-Stage, Alpine/Distroless, Non-Root Linux Profiles'},
      {type:'capstone',title:'Enterprise Microservices Stack Compose Environment',
       what:'A deterministic local development stack with strict service isolation and health-based startup ordering.',
       desc:'Contains a UI service, backend API router, distributed Redis cache cluster, and PostgreSQL database. Network configs ensure the DB only accepts connections from the API container. Healthchecks delay downstream startups until storage layers are ready. Named volumes maintain persistent state.',
       stack:'Docker Compose, Overlay Networking, Volume Mounts, Service Dependency Checkers'}
    ]
  },
  {
    id:6,icon:'🏗️',shortTitle:'Infrastructure as Code (IaC)',tag:'IaC & Automation',color:'#f472b6',
    title:'Infrastructure as Code (IaC) & Configuration Management',
    goal:'Completely eliminate manual infrastructure provisioning. Treat cloud datacenters as declarative source code with clear drift validation and state tracking.',
    topics:[
      {number:'1',title:'Terraform Internals, State Lifecycle & Remote Backends',
       desc:'Master Terraform at the engine level — not just syntax but how state, locking, and drift detection work.',
       bullets:['<strong>Terraform State Engine:</strong> terraform.tfstate mechanics, remote state storage with S3/GCS + DynamoDB/Cloud Spanner distributed locking, resource graph tracking, and dependency calculation.',
                '<strong>Declarative vs Imperative:</strong> Understanding the fundamental divergence between declarative infrastructure (Terraform) and imperative configuration (Ansible) — and when to use each.',
                '<strong>State Surgery Commands:</strong> terraform state mv, rm, import, and taint operations for managing real-world drift between declared and actual infrastructure.'],
       courseUrl:'https://www.youtube.com/watch?v=SLB_c_ayRMo',courseName:'freeCodeCamp: Terraform Masterclass from Zero to Certified'},
      {number:'2',title:'Modular Terraform Architecture & Multi-Environment Workspaces',
       desc:'Build reusable, DRY Terraform module libraries that scale across dev, staging, and production.',
       bullets:['<strong>Modular Infrastructure:</strong> Authoring DRY Terraform code patterns, configuring module inputs/outputs, parameterizing reusable components, and publishing to Terraform Registry.',
                '<strong>Workspace Profiles:</strong> Orchestrating Dev, Staging, and Prod environments from a single codebase using workspace-based variable overrides and conditional resource creation.',
                '<strong>Terraform Cloud/Enterprise:</strong> Remote plan/apply workflows, policy-as-code with Sentinel, team access controls, and audit logging for compliance.'],
       courseUrl:'https://www.youtube.com/watch?v=SLB_c_ayRMo',courseName:'freeCodeCamp: Terraform Masterclass from Zero to Certified'},
      {number:'3',title:'Ansible Architecture, Playbooks & Jinja2 Configuration Templates',
       desc:'Master agentless server orchestration over SSH for configuration management at fleet scale.',
       bullets:['<strong>Ansible Architecture:</strong> Agentless SSH orchestration, constructing static and dynamic cloud inventories, variable precedence structures, and idempotent execution tracks.',
                '<strong>Playbook & Role Structure:</strong> Authoring structured task playbooks, utilizing roles for structural grouping, implementing Jinja2 templates for configuration file injection.',
                '<strong>Ansible Vault & Security:</strong> Encrypting sensitive variables with Vault, protecting secrets at rest, and integrating with HashiCorp Vault for dynamic secret injection.'],
       courseUrl:'https://www.youtube.com/playlist?list=PL2_OBreMn7FqZkvMYt6ATmgC0KAGGJNAN',courseName:'Jeff Geerling: Ansible 101 Automation Series'},
    ],
    projects:[
      {type:'foundation',title:'Idempotent Cluster Server Configuration Role',
       what:'An Ansible role targeting raw server fleets for fully automated, repeatable provisioning.',
       desc:'Installs software runtimes, updates system packages, generates tailored operational configuration files using Jinja2 templates mapped to target hardware profiles, and updates system firewalls without breaking existing configurations on subsequent re-runs.',
       stack:'Ansible Engine, YAML Playbooks, Jinja2 Templating, SSH Security'},
      {type:'capstone',title:'Multi-Region Automated Cloud Ecosystem',
       what:'A structured Terraform repository deploying identical cross-region web infrastructure.',
       desc:'Maintains state in encrypted remote storage with DynamoDB row-level locking. Custom modules spin up VPCs, route tables, and compute systems. Immediately after provisioning, an Ansible configuration track completes application delivery — a fully automated infrastructure-to-application pipeline.',
       stack:'Terraform, Ansible, S3 & DynamoDB Remote State Backend, Cloud VPC Networks'}
    ]
  },
  {
    id:7,icon:'🚢',shortTitle:'Kubernetes & Orchestration',tag:'Container Orchestration',color:'#00e676',
    title:'Kubernetes & Enterprise Container Orchestration',
    goal:'Master the cloud-native operating system. Manage thousands of production containers, orchestrate automated scaling, and handle traffic routing globally.',
    topics:[
      {number:'1',title:'Kubernetes Control Plane Architecture & Core Workloads',
       desc:'Understand Kubernetes internals at the component level — not just kubectl commands.',
       bullets:['<strong>Control Plane Architecture:</strong> API Server (the brain), etcd (distributed state engine), Controller Manager (reconciliation loops), Scheduler (placement decisions), and worker node daemons (kubelet, kube-proxy).',
                '<strong>Core API Resources:</strong> Pod execution patterns, Declarative Deployments with rollout strategies, ReplicaSets for replica management, StatefulSets for database workloads, and DaemonSets for node-level services.',
                '<strong>RBAC & Security Contexts:</strong> Role-Based Access Control, service account permissions, Pod Security Standards, and network policy enforcement within namespaces.'],
       courseUrl:'https://www.youtube.com/watch?v=X48VuDVv0do',courseName:'TechWorld with Nana: Kubernetes Comprehensive Master Course'},
      {number:'2',title:'Internal Pod Networking, Service Mesh & Storage Abstractions',
       desc:'Architect internal Kubernetes networking and persistent storage for stateful workloads.',
       bullets:['<strong>Service Networking:</strong> ClusterIP internal abstraction, NodePort perimeter access, LoadBalancer external integration, and Ingress controllers handling Layer 7 routing rules.',
                '<strong>Storage Abstraction Models:</strong> Persistent Volumes (PV), Persistent Volume Claims (PVC), dynamic StorageClass provisioners, and Container Storage Interface (CSI) drivers for cloud volumes.',
                '<strong>ConfigMaps & Secrets:</strong> Decoupling configuration from container images, secret encryption at rest, and external secret management integration with Vault.'],
       courseUrl:'https://www.youtube.com/@KunalKushwaha',courseName:'Kunal Kushwaha: Kubernetes Advanced Bootcamp (CKA/CKAD Level)'},
      {number:'3',title:'HPA Auto-Scaling, Metrics Server & Helm Package Management',
       desc:'Build self-scaling clusters with professional Helm-based application packaging.',
       bullets:['<strong>Horizontal Pod Autoscaler (HPA):</strong> Metrics Server telemetry binding, HPA computing capacity adjustments against custom resource targets, and Node Auto-scaling (Cluster Autoscaler) for infrastructure-level scaling.',
                '<strong>Helm Package Management:</strong> Building structured Helm charts, parameterizing values files, template rendering, release version rollbacks, and distributed chart repositories.',
                '<strong>Monitoring Integration:</strong> Exposing custom metrics via Prometheus Adapter for HPA scaling on business metrics (RPS, queue depth) beyond just CPU/memory.'],
       courseUrl:'https://www.youtube.com/watch?v=X48VuDVv0do',courseName:'TechWorld with Nana: Kubernetes Comprehensive Master Course'},
    ],
    projects:[
      {type:'foundation',title:'Zero-Downtime Rolling Update Workflow',
       what:'A multi-replica Kubernetes Deployment with precise readiness/liveness probes and controlled update strategy.',
       desc:'Defines exact readiness and liveness probes querying application health endpoints during updates. Enforces maxSurge/maxUnavailable strategies guaranteeing old pods are never terminated until new instances pass health checks — achieving true zero-downtime rolling updates.',
       stack:'Core Kubernetes Manifests, Health Probes, Deployment Rolling Update Engines'},
      {type:'capstone',title:'Production-Grade Microservices Helm Ecosystem',
       what:'A multi-tier microservices suite packaged as a production Helm chart with automated TLS and HPA.',
       desc:'Provisions a production Ingress controller powered by cert-manager pulling real TLS certificates from Let\'s Encrypt. Isolates workload namespaces, configures HPA scaling based on memory demands, and secures database workloads via CSI dynamic cloud storage attachments.',
       stack:'Kubernetes (EKS/GKE), Helm Charts, NGINX Ingress, cert-manager, CSI Storage Driver, HPA'}
    ]
  },
  {
    id:8,icon:'🚀',shortTitle:'CI/CD, GitOps & Automation',tag:'Continuous Delivery',color:'#38bdf8',
    title:'CI/CD, GitOps & Automation Pipelines',
    goal:'Construct automated delivery pipelines that compile, test, verify, and ship incoming application updates to production with zero human contact.',
    topics:[
      {number:'1',title:'Continuous Integration Engineering & Artifact Management',
       desc:'Build fast, reliable CI pipelines that catch bugs, vulnerabilities, and quality issues before they reach production.',
       bullets:['<strong>CI Pipeline Architecture:</strong> Setting up GitHub Actions/GitLab CI runners, managing pipeline lifecycle hooks, running tests in ephemeral environments, and performing automated security code scanning.',
                '<strong>Artifact Asset Management:</strong> Compiling binary artifacts, building container images, signing with unique commit SHA tags, and pushing packages to secure container registries with content trust.',
                '<strong>Quality Gates:</strong> Code format linters (ESLint, Black, gofmt), unit/integration test runners, code coverage thresholds, and SAST (Trivy, Snyk) vulnerability blocking policies.'],
       courseUrl:'https://www.youtube.com/@TechWorldwithNana',courseName:'TechWorld with Nana: GitHub Actions and GitLab CI Production Pipeline Mastery'},
      {number:'2',title:'Advanced Deployment Patterns: Blue/Green & Canary',
       desc:'Design zero-risk deployment strategies that allow progressive rollouts with instant rollback capability.',
       bullets:['<strong>Blue/Green Deployments:</strong> Maintaining two identical environments, switching total production traffic instantaneously at the load balancer level — enabling instant zero-downtime rollbacks.',
                '<strong>Canary Rollouts:</strong> Routing 5% → 20% → 50% → 100% of production traffic to the new version while watching error rates and latency metrics before full commitment.',
                '<strong>Feature Flags:</strong> Decoupling deployment from feature release using runtime toggles, enabling dark launches, A/B testing, and targeted rollouts to specific user segments.'],
       courseUrl:'https://www.youtube.com/@TechWorldwithNana',courseName:'TechWorld with Nana: GitHub Actions and GitLab CI Production Pipeline Mastery'},
      {number:'3',title:'GitOps Continuous Delivery with ArgoCD & FluxCD',
       desc:'Implement the pull-based reconciliation model where Git is the single source of truth for cluster state.',
       bullets:['<strong>GitOps Philosophy:</strong> Moving from push-based deployments to pull reconciliation. The Git repository serves as the definitive state declaration — any drift from Git is automatically corrected.',
                '<strong>ArgoCD Implementation:</strong> Connecting application and infrastructure repositories, configuring sync policies, preventing out-of-band cluster changes, and automated rollback via Git revert.',
                '<strong>Application Sets & Multi-Cluster:</strong> Deploying the same application across multiple clusters from a single ArgoCD ApplicationSet resource with cluster-specific value overrides.'],
       courseUrl:'https://www.youtube.com/@DevOpsToolkit',courseName:'DevOps Toolkit: GitOps & ArgoCD Masterclass on Kubernetes Clusters'},
    ],
    projects:[
      {type:'foundation',title:'Automated Secure Code Validation Pipeline',
       what:'A complete CI pipeline in GitHub Actions/GitLab CI triggered on every pull request.',
       desc:'Fires ephemeral environments, checks code format, executes unit test groups, scans images against CVE databases (Trivy), builds an optimized container layer using multi-stage Docker builds, and outputs a quality summary directly into the developer\'s pull request as a comment.',
       stack:'GitHub Actions / GitLab CI, Linters, Trivy Security Scanner, Docker Registry'},
      {type:'capstone',title:'Enterprise GitOps ArgoCD Continuous Delivery Lifecycle',
       what:'A true enterprise GitOps lifecycle with separate application and infrastructure manifest repositories.',
       desc:'When developer merges code, CI pipeline builds and pushes the image, then a script updates the manifest repository image tag. ArgoCD detects the change and deploys to the production Kubernetes cluster with zero downtime rolling update — fully automated from commit to live.',
       stack:'ArgoCD, GitOps Architecture, Kubernetes, Kustomize/Helm'}
    ]
  },
  {
    id:9,icon:'📊',shortTitle:'Observability, SRE & Telemetry',tag:'Site Reliability',color:'#a78bfa',
    title:'Observability, SRE & Telemetry Engineering',
    goal:'Gain deep visibility into complex distributed systems — collect metrics, aggregate logs, and capture distributed traces to maximize platform reliability.',
    topics:[
      {number:'1',title:'The Three Pillars: Metrics via Prometheus & PromQL',
       desc:'Build the metrics infrastructure foundation for quantifying every system behaviour.',
       bullets:['<strong>Three Pillars of Observability:</strong> Metrics (numerical aggregation of system state over time), Logs (structured text event contexts), and Traces (distributed request path tracking across services).',
                '<strong>Prometheus Architecture:</strong> Time-series database processing engine, pull-based scraping model, managing target discovery via service discovery, computing analytics with PromQL, and application-level exporters (Node Exporter, Blackbox, custom).',
                '<strong>PromQL Mastery:</strong> Writing rate(), irate(), histogram_quantile(), and aggregation operators to compute SLI metrics like request error rates, latency percentiles, and availability.'],
       courseUrl:'https://www.youtube.com/@AntonPutra',courseName:'Anton Putra: Prometheus & Grafana In-Depth Monitoring Course'},
      {number:'2',title:'Log Aggregation, Grafana Dashboards & Distributed Tracing',
       desc:'Centralize multi-service logs and build executive-level visibility dashboards.',
       bullets:['<strong>Central Log Aggregation:</strong> Collecting multi-node logs using FluentBit/Promtail agents, streaming to Elasticsearch or Grafana Loki, and building fast log query searches across petabytes.',
                '<strong>Grafana Dashboard Engineering:</strong> Designing business dashboards, configuring dynamic variables, multi-source data panels, and mapping system telemetry to business impact signals.',
                '<strong>Distributed Tracing (OpenTelemetry):</strong> Instrumenting services with trace context propagation, collecting spans across service boundaries, and visualizing end-to-end request flows in Jaeger/Tempo.'],
       courseUrl:'https://www.youtube.com/@TechWorldwithNana',courseName:'TechWorld with Nana: Distributed Tracing with OpenTelemetry'},
      {number:'3',title:'SLIs, SLOs, Error Budgets & Alertmanager',
       desc:'Implement the SRE operational model with quantified reliability targets and intelligent alerting.',
       bullets:['<strong>SRE Reliability Framework:</strong> Defining Service Level Indicators (SLIs — what to measure), Service Level Objectives (SLOs — target thresholds), and Error Budgets (permitted unreliability within the SLO window).',
                '<strong>Alertmanager Architecture:</strong> Routing alerts via severity labels to Slack, PagerDuty, and OpsGenie. Grouping, inhibition rules, and silence management to prevent alert fatigue.',
                '<strong>Self-Healing Automation:</strong> Connecting Alertmanager webhooks to automated runbooks that trigger Kubernetes rollbacks, scale operations, or circuit breakers without human intervention.'],
       courseUrl:'https://www.youtube.com/@AntonPutra',courseName:'Anton Putra: Prometheus & Grafana In-Depth Monitoring Course'},
    ],
    projects:[
      {type:'foundation',title:'Single-Node Comprehensive Monitoring Control Center',
       what:'A unified monitoring stack on a target host with real-time host and application dashboards.',
       desc:'Prometheus discovery rules collect host compute statistics via Node Exporter and application logs via Promtail. Pre-configured Grafana dashboards display real-time host performance analytics, application error rates under load, and latency percentile histograms.',
       stack:'Prometheus, Grafana, Node Exporter, Promtail, Loki'},
      {type:'capstone',title:'Self-Healing Clustered Alerting Topology',
       what:'An automated observability framework in Kubernetes that triggers rollbacks on error spikes.',
       desc:'Prometheus monitoring hooks into application pods capturing HTTP request rates and error counts. If 500-level error rates exceed 1% over a 2-minute window, Alertmanager catches the event, alerts the on-call Slack channel, and triggers a Kubernetes rollout rollback script automatically.',
       stack:'Prometheus Operator, Alertmanager, Grafana Dashboards, Kubernetes Webhooks, Slack API'}
    ]
  },
  {
    id:10,icon:'🔒',shortTitle:'DevSecOps & Cloud Security',tag:'DevSecOps',color:'#fb923c',
    title:'Advanced Cloud Architecture & DevSecOps',
    goal:'Implement comprehensive security guardrails at every layer of the infrastructure lifecycle. Eliminate hardcoded credentials, build secure networks, and enforce shift-left security.',
    topics:[
      {number:'1',title:'HashiCorp Vault & Dynamic Secret Lifecycle Management',
       desc:'Eliminate static credentials from your infrastructure permanently using dynamic secret generation.',
       bullets:['<strong>Dynamic Secret Generation:</strong> Vault creates short-lived database credentials, cloud IAM tokens, and PKI certificates on-demand — automatically expiring after a configurable TTL.',
                '<strong>Vault Architecture:</strong> Seal/unseal mechanics, storage backends (Consul, Integrated Raft), auth methods (Kubernetes service accounts, AWS IAM, AppRole), and audit logging.',
                '<strong>Secrets Engine Integration:</strong> AWS secrets engine for temporary IAM credentials, Database secrets engine for rotated PostgreSQL/MySQL credentials, and PKI secrets engine for automated certificate lifecycle.'],
       courseUrl:'https://www.youtube.com/watch?v=VYfl-DpZ5wM',courseName:'Zeal Vora: HashiCorp Vault Complete Professional Blueprint'},
      {number:'2',title:'Static IaC Analysis, Container Scanning & Runtime Security',
       desc:'Implement shift-left security scanning at every stage from code commit to runtime execution.',
       bullets:['<strong>Static Infrastructure Code Analysis:</strong> Scanning Terraform/CloudFormation for misconfigurations using Checkov, Terrascan, and tfsec before deployment — catching exposed S3 buckets and open security groups.',
                '<strong>Container Vulnerability Scanning:</strong> Trivy scanning Docker images for known CVEs, OS package vulnerabilities, and secret leaks before images reach the registry.',
                '<strong>Runtime Threat Detection (Falco):</strong> Kernel-level container runtime threat diagnostics — detecting unexpected shells, file writes, outbound network connections, and privilege escalation in live pods.'],
       courseUrl:'https://www.youtube.com/watch?v=F5KJVuii0Yw',courseName:'freeCodeCamp: DevSecOps Implementation — Shift-Left Security'},
      {number:'3',title:'Kubernetes Network Policies, RBAC Hardening & FinOps',
       desc:'Lock down intra-cluster communication and optimize cloud spend with operational discipline.',
       bullets:['<strong>Kubernetes Network Policies:</strong> Declarative pod-to-pod communication restrictions — default-deny-all baseline with explicit ingress/egress allow rules per namespace and workload.',
                '<strong>RBAC Hardening:</strong> Principle of Least Privilege for service accounts, audit logging of all API server calls, and automated RBAC misconfiguration detection.',
                '<strong>FinOps Cost Optimization:</strong> Analyzing cloud bills, mapping resource tags, configuring automated deletion of unallocated resources, rightsizing instances, and leveraging spot/preemptible instances to reduce costs 60-80%.'],
       courseUrl:'https://www.youtube.com/watch?v=F5KJVuii0Yw',courseName:'freeCodeCamp: DevSecOps Implementation — Shift-Left Security'},
    ],
    projects:[
      {type:'foundation',title:'Dynamic Decryption Key Rotation Profile',
       what:'A HashiCorp Vault cluster that generates temporary database credentials on demand.',
       desc:'Applications request access tokens via secure Vault APIs. Vault creates short-lived database access permissions that automatically self-destruct after one hour. Zero permanent credentials exist in application code, environment files, or configuration management.',
       stack:'HashiCorp Vault, PostgreSQL, Python Token Consumers'},
      {type:'capstone',title:'Automated DevSecOps Governance Pipeline',
       what:'An enterprise deployment pipeline with integrated multi-layer security scanning at every stage.',
       desc:'Scans Terraform code for network exposure misconfigurations (Checkov), verifies Docker base layers are free of high-severity CVEs (Trivy), blocks deployment if security scores drop below thresholds, and runs real-time exploit monitoring (Falco) in the cluster to detect unauthorized shell access.',
       stack:'Checkov, Trivy Scanner, Falco Daemon, Kubernetes Network Policies, CI Runners'}
    ]
  },
  {
    id:11,icon:'🧠',shortTitle:'MLOps & AI Infrastructure',tag:'MLOps Engineering',color:'#2dd4bf',
    title:'MLOps & AI Infrastructure Architecture',
    goal:'Bridge machine learning and reliable cloud operations. Build highly scalable infrastructure tailored to run Large Language Models and process AI workloads at enterprise scale.',
    topics:[
      {number:'1',title:'GPU Compute Provisioning & Distributed Model Inference Serving',
       desc:'Configure GPU-accelerated Kubernetes clusters for high-throughput AI model serving.',
       bullets:['<strong>GPU Compute Provisioning:</strong> Mapping physical GPU hardware accelerators into VMs, configuring Linux kernel NVIDIA drivers, and managing shared cluster access using NVIDIA Device Plugins inside Kubernetes.',
                '<strong>High-Performance Inference Runtimes:</strong> Setting up vLLM (continuous batching for LLMs), KServe (standardized model serving), and Triton Inference Server (multi-framework GPU inference) with optimal memory configuration.',
                '<strong>Token Stream Caching:</strong> KV-cache management for LLM inference, prefix caching for repeated prompt prefixes, and speculative decoding to increase throughput without quality loss.'],
       courseUrl:'https://github.com/DataTalksClub/mlops-zoomcamp',courseName:'DataTalksClub: MLOps Engineering Complete Zoomcamp'},
      {number:'2',title:'Vector Storage Infrastructure & RAG Pipeline Architecture',
       desc:'Provision high-throughput vector databases that power enterprise Retrieval-Augmented Generation systems.',
       bullets:['<strong>Vector Database Infrastructure:</strong> Provisioning Milvus, Qdrant, Pinecone, or pgvector for sub-millisecond similarity search across billions of high-dimensional embeddings.',
                '<strong>RAG Infrastructure Patterns:</strong> Document ingestion pipelines, chunking strategies, embedding model serving, hybrid search (BM25 + dense vectors), and re-ranking layer provisioning.',
                '<strong>Scaling Vector Workloads:</strong> Horizontal sharding, read replica configurations, HNSW index tuning parameters, and caching layers to handle millions of concurrent vector queries.'],
       courseUrl:'https://www.youtube.com/@cncf',courseName:'CNCF Showcase: Serving LLMs and AI Models in Production at Scale'},
      {number:'3',title:'Model Pipeline Automation & MLflow Registry',
       desc:'Build automated model training pipelines with version tracking and registry-driven deployment.',
       bullets:['<strong>Model Training Pipelines:</strong> Automated workflow orchestration for data preprocessing, distributed training jobs, hyperparameter tuning, and evaluation metric tracking.',
                '<strong>MLflow Model Registry:</strong> Versioned model storage, stage transitions (Staging → Production), model lineage tracking, and experiment comparison across training runs.',
                '<strong>Registry-Driven Deployment:</strong> CI/CD triggers on model registration — automatically building inference containers, running evaluation benchmarks, and deploying to serving infrastructure on registry promotion.'],
       courseUrl:'https://github.com/DataTalksClub/mlops-zoomcamp',courseName:'DataTalksClub: MLOps Engineering Complete Zoomcamp'},
    ],
    projects:[
      {type:'foundation',title:'High-Performance Vector Indexing Topology',
       what:'An isolated, highly available vector storage cluster optimized for AI embedding workloads.',
       desc:'Strict read/write scaling profiles with Redis caching layer to accelerate vector lookups. Optimized HNSW indexing configurations handle millions of high-dimensional text embeddings with sub-millisecond query response times. Load tested at 10k QPS.',
       stack:'Milvus/Qdrant, Redis Cache Tier, Private Cloud Compute, Embedding APIs'},
      {type:'capstone',title:'Enterprise Autonomous LLM Inference Pipeline',
       what:'A production-ready AI inference platform on GPU-accelerated Kubernetes with auto-scaling.',
       desc:'Data scientists register new model weights in MLflow registry. The system triggers a rolling update spinning up vLLM serving pods, applies HPA rules based on real-time GPU concurrency metrics, and mounts shared storage to cache frequently requested model outputs. Full Prometheus/Grafana GPU monitoring included.',
       stack:'Kubernetes GPU Cluster, vLLM, MLflow Registry, Object Storage, Prometheus AI Exporters'}
    ]
  },
  {
    id:12,icon:'🏢',shortTitle:'Platform Engineering & IDPs',tag:'Platform Engineering',color:'#a78bfa',
    title:'Platform Engineering & Internal Developer Platforms',
    goal:'Shift from building one-off infrastructure pipelines to designing productized Internal Developer Platforms (IDPs) — self-service portals for developers to safely provision their own infrastructure.',
    topics:[
      {number:'1',title:'Platform Productization Principles & Golden Paths',
       desc:'Design infrastructure as a product — reducing cognitive load while maintaining security and compliance.',
       bullets:['<strong>Platform as a Product:</strong> Designing infrastructure services with developer experience as the primary KPI. Establishing Golden Paths — opinionated, pre-approved routes that eliminate friction while maintaining security guardrails.',
                '<strong>Cognitive Load Reduction:</strong> Measuring and minimizing the mental overhead developers face when deploying applications. Every platform interaction should require fewer decisions, not more.',
                '<strong>Platform Team Topology:</strong> How Platform Engineering teams operate as internal product teams with SLAs, roadmaps, and customer feedback loops — not traditional Ops gatekeepers.'],
       courseUrl:'https://www.youtube.com/@TechWorldwithNana',courseName:'TechWorld with Nana: Platform Engineering vs DevOps Explained'},
      {number:'2',title:'Spotify Backstage Enterprise Service Portal',
       desc:'Deploy Backstage to provide a unified software catalog and self-service developer portal.',
       bullets:['<strong>Backstage Architecture:</strong> Deploying the Backstage portal, configuring the software catalog with entity descriptors, and integrating with GitHub, GitLab, and cloud providers.',
                '<strong>Software Templates:</strong> Writing Backstage scaffolder templates that provision Git repositories, CI/CD pipelines, cloud infrastructure, and monitoring dashboards in a single click.',
                '<strong>Plugin Ecosystem:</strong> Building and integrating Backstage plugins for Kubernetes cluster visibility, cost reporting (Backstage Cost Insights), and TechDocs automated documentation generation.'],
       courseUrl:'https://www.youtube.com/@rawkode',courseName:'Rawkode Academy: Spotify Backstage Architecture and Deployment'},
      {number:'3',title:'Crossplane — Cloud Infrastructure via Kubernetes API',
       desc:'Replace static Terraform with Kubernetes-native cloud resource provisioning using Crossplane.',
       bullets:['<strong>Crossplane Architecture:</strong> Extending the Kubernetes API with cloud provider CRDs, enabling developers to provision RDS databases, S3 buckets, and GKE clusters using standard kubectl commands.',
                '<strong>Composite Resources (XRs):</strong> Building abstract resource definitions that map developer intent (e.g., "give me a database") to complex cloud resource compositions without exposing implementation details.',
                '<strong>Composition Functions:</strong> Using Go or Python functions for dynamic resource composition — enabling policy enforcement, naming conventions, and security standards at the platform layer.'],
       courseUrl:'https://www.youtube.com/@DevOpsToolkit',courseName:'Viktor Farcic: Crossplane Masterclass — Cloud Infrastructure via Kubernetes API'},
    ],
    projects:[
      {type:'foundation',title:'Custom Cloud Infrastructure Resource Blueprint',
       what:'A Crossplane orchestration layer enabling developers to provision databases via Kubernetes manifests.',
       desc:'Deploys custom Crossplane CRDs mapping to underlying cloud RDS/Cloud SQL databases. Non-infrastructure developers safely provision production databases by writing standard Kubernetes YAML — completely bypassing manual infrastructure intervention and maintaining security compliance.',
       stack:'Kubernetes API, Crossplane Engine, Cloud Provider Providers'},
      {type:'capstone',title:'Enterprise Golden Path Self-Service UI Portal',
       what:'A comprehensive Internal Developer Platform using Backstage that provisions full application environments in under 2 minutes.',
       desc:'Developers access the web catalog, fill a configuration form, and click deploy. The platform automatically creates a secure Git repository with branch protection, attaches a standardized CI/CD pipeline, provisions cloud infrastructure via Crossplane, syncs ArgoCD, and returns a live URL.',
       stack:'Spotify Backstage, NodeJS, Crossplane, Git Provider APIs, ArgoCD'}
    ]
  },
  {
    id:13,icon:'⚡',shortTitle:'eBPF & Chaos Engineering',tag:'Advanced Infrastructure',color:'#f472b6',
    title:'eBPF & Chaos Engineering',
    goal:'Operate directly within the Linux kernel for unmatched networking performance and observability. Intentionally inject failures into production systems to guarantee high resilience.',
    topics:[
      {number:'1',title:'Linux Kernel eBPF Execution Primitives',
       desc:'Run sandboxed bytecode programs directly inside the Linux kernel without modifying source code.',
       bullets:['<strong>eBPF Architecture:</strong> Running sandboxed bytecode programs inside the Linux kernel space without modifying kernel source code or restarting the host. The verifier ensures safety before loading.',
                '<strong>eBPF Program Types:</strong> XDP (eXpress Data Path) for pre-network-stack packet processing, TC hooks for traffic control, kprobes/tracepoints for kernel function instrumentation, and socket filters.',
                '<strong>eBPF Maps & Toolchain:</strong> Kernel-userspace data sharing via eBPF maps (hash, array, ring buffer), compiling C eBPF programs with clang/LLVM, and Python/Go userspace wrappers using libbpf or bcc.'],
       courseUrl:'https://isovalent.com/learning/',courseName:'Isovalent: eBPF Fundamentals and Cilium Cloud-Native Networking'},
      {number:'2',title:'Cilium — Kernel-Level Network Acceleration in Kubernetes',
       desc:'Replace legacy Kubernetes networking with eBPF-powered Cilium for unmatched performance and security.',
       bullets:['<strong>Cilium Architecture:</strong> Replacing kube-proxy and legacy iptables chains with eBPF-powered networking — bypassing the kernel\'s slow netfilter subsystem for direct socket-level routing.',
                '<strong>Network Policy Enforcement:</strong> Cilium enforces Layer 3/4/7 network policies (including HTTP path and method filtering) at kernel speed — zero overhead vs. iptables-based alternatives.',
                '<strong>Hubble Observability:</strong> eBPF-based network flow visibility — mapping every TCP connection, DNS query, and HTTP request between pods without application instrumentation.'],
       courseUrl:'https://isovalent.com/learning/',courseName:'Isovalent: eBPF Fundamentals and Cilium Cloud-Native Networking'},
      {number:'3',title:'Chaos Engineering Methodology & Resilience Injection',
       desc:'Proactively expose system weaknesses by scientifically injecting failures into production-grade environments.',
       bullets:['<strong>Chaos Engineering Principles:</strong> Defining a steady-state hypothesis, designing controlled experiments, running in production (or production-like staging), and using blast radius minimization techniques.',
                '<strong>Chaos Mesh & LitmusChaos:</strong> Injecting network latency, simulating AZ outages, triggering unexpected pod evictions, filling storage drives, and causing CPU/memory pressure — verifying Kubernetes self-healing.',
                '<strong>Resilience Verification:</strong> Combining chaos experiments with Prometheus telemetry and Grafana dashboards to measure and prove that SLOs remain unviolated during intentional failure injection.'],
       courseUrl:'https://www.youtube.com/@cncf',courseName:'CNCF Showcase: Chaos Engineering Tutorial & System Resilience Practices'},
    ],
    projects:[
      {type:'foundation',title:'Kernel-Level Network Security Monitor',
       what:'An eBPF instrumentation script embedded into cluster network interfaces to monitor kernel-level activity.',
       desc:'Monitors low-level network activity inside the kernel, captures raw system calls from web server processes, and sends structured telemetry to a monitoring dashboard whenever unexpected outbound connections bypass network rules — all without any application code changes.',
       stack:'C/eBPF Bytecode, Linux Kernel Hooks, Telemetry Parsers'},
      {type:'capstone',title:'Automated Production Chaos Suite',
       what:'A continuous chaos injection pipeline in production staging that verifies system resilience under real failures.',
       desc:'While running heavy traffic simulations, schedules random chaos events: dropping network connections, simulating AZ zone outages, filling storage drives. Verifies Kubernetes self-heals, Prometheus alerts fire correctly, and client traffic remains unaffected with SLOs maintained.',
       stack:'Chaos Mesh, Traffic Simulator, Prometheus Telemetry, Kubernetes Orchestration'}
    ]
  },
  {
    id:14,icon:'📐',shortTitle:'System Design & HA Architecture',tag:'Principal Architecture',color:'#fb923c',
    title:'System Design & High-Availability Architecture',
    goal:'Tie all engineering skills together to design globally distributed, zero-downtime infrastructure capable of handling millions of requests per second.',
    topics:[
      {number:'1',title:'Horizontal Scaling, CDN Optimization & Database Topology',
       desc:'Architect globally distributed systems that remain performant under any traffic condition.',
       bullets:['<strong>Horizontal vs. Vertical Scaling:</strong> Stateless application layer design enabling unlimited horizontal scale-out. Consistent hashing for stateful service distribution. Database read replica fan-out for query scaling.',
                '<strong>Global CDN Optimization:</strong> Edge caching strategies, dynamic routing rules, cache invalidation lifecycle management, and absorbing DDoS traffic surges at the network perimeter before origin servers.',
                '<strong>Distributed Database Topology:</strong> Read/write splitting (primary-replica), active-active multi-region replication, sharding strategies (range, hash, geographic), and CAP theorem tradeoffs in partition scenarios.'],
       courseUrl:'https://www.youtube.com/@ByteByteGo',courseName:'ByteByteGo: System Design Fundamentals & Enterprise Scalability Blueprints'},
      {number:'2',title:'Event-Driven Infrastructure with Kafka & RabbitMQ',
       desc:'Decouple heavy processing tasks from synchronous request loops using high-throughput message streaming.',
       bullets:['<strong>Apache Kafka Architecture:</strong> Topics, partitions, consumer groups, offset management, exactly-once semantics, and log compaction for event sourcing patterns.',
                '<strong>Streaming vs. Queuing:</strong> When to use Kafka (high-throughput append-only log streaming) vs. RabbitMQ (task queue with routing, priorities, and dead letter handling).',
                '<strong>Event-Driven Patterns:</strong> CQRS (Command Query Responsibility Segregation), Saga pattern for distributed transactions, event sourcing, and outbox pattern for guaranteed message delivery.'],
       courseUrl:'https://www.youtube.com/@hnasr',courseName:'Hussein Nasser: Distributed Systems Architecture & Decoupled State Design'},
      {number:'3',title:'Disaster Recovery, Multi-Region Active-Active & RTO/RPO',
       desc:'Design business-continuity architectures that survive entire cloud region failures.',
       bullets:['<strong>Disaster Recovery Blueprints:</strong> Multi-region hot-standby, warm-standby, and pilot-light architectures. Quantifying and meeting RTO (how fast we recover) and RPO (how much data we can lose) targets.',
                '<strong>Active-Active Multi-Region:</strong> Geo-DNS routing via Anycast, globally distributed databases (CockroachDB, Spanner, DynamoDB Global Tables), and conflict resolution in multi-master write scenarios.',
                '<strong>Chaos-Validated DR:</strong> Regularly executing DR drills using chaos engineering tools to verify that failover processes actually meet stated RTO/RPO targets — not just on paper.'],
       courseUrl:'https://www.youtube.com/@ByteByteGo',courseName:'ByteByteGo: System Design Fundamentals & Enterprise Scalability Blueprints'},
    ],
    projects:[
      {type:'foundation',title:'Real-Time High-Throughput Message Broker Fabric',
       what:'A highly available clustered Kafka message streaming cluster with partition and replication strategies.',
       desc:'Sets up proper partition strategies across independent processing nodes, defines explicit replication factors to prevent data loss during single-node outages, optimizes JVM heap settings, and benchmarks sustained throughput under 100k messages/second — with latency monitoring.',
       stack:'Apache Kafka / RabbitMQ, Linux Cluster Nodes, Prometheus Metric Exporters'},
      {type:'capstone',title:'Globally Distributed Multi-Region Active-Active Architecture',
       what:'Connects separate cloud regions into a single highly available production platform using Anycast DNS and global databases.',
       desc:'Global traffic routes via intelligent Anycast DNS based on user location and health. Application layers run in multiple Kubernetes environments synchronizing state with globally distributed databases. Business continuity maintained if an entire cloud region goes offline — verified via chaos-engineered DR drills.',
       stack:'Geo-DNS Routing, Cloud Global Load Balancers, Multi-Cluster Kubernetes, Distributed NoSQL/SQL Databases'}
    ]
  }
];

// ────────────────────────────────────────────────────────────────
// MASTER INTEGRATION DATA
// ────────────────────────────────────────────────────────────────
const MASTER_INTEGRATION = {
  stages:[
    {id:'dev',icon:'👨‍💻',title:'Developer Workspace',phase:'Ph 1 · Ph 3 · Ph 12',
     color:'#00e676',colorRgb:'0,230,118',
     activities:['Code written in standardised Linux terminal','Backstage IDP template selected','Semantic Git tag applied to commit','Pre-receive hook validation triggers'],
     desc:'A developer accesses the Internal Developer Platform (Backstage, Phase 12) and selects an approved software template. Code is developed in a standardized Linux environment (Phase 1) and committed with semantic versioning to Git (Phase 3) where a server-side pre-receive hook validates branch naming and syntax before accepting the push.'},
    {id:'git',icon:'🔀',title:'Git Infrastructure',phase:'Ph 3 · Ph 8',
     color:'#38bdf8',colorRgb:'56,189,248',
     activities:['Pre-receive hooks validate branch naming','Code linting enforced on diff','Secret scanning intercepts credentials','Push accepted → CI pipeline triggered'],
     desc:'The validated push enters the Git infrastructure layer. Server-side hooks run final validation checks and then simultaneously trigger the CI pipeline runner (Phase 8) AND notify the Terraform state engine (Phase 6) of any infrastructure-as-code changes. Two parallel tracks begin execution.'},
    {id:'parallel',type:'split',
     left:{icon:'🏗️',title:'CI Engine Runners',phase:'Ph 5 · Ph 8 · Ph 10',color:'#a78bfa',colorRgb:'167,139,250',
           activities:['Code format linting (ESLint, Black)','Unit & integration test execution','Trivy CVE vulnerability scan on image','Multi-stage Docker build → minimal image','Image signed with commit SHA → Registry push']},
     right:{icon:'🌍',title:'Terraform Remote State',phase:'Ph 4 · Ph 6',color:'#fb923c',colorRgb:'251,146,60',
            activities:['Computes resource dependency graph','Acquires DynamoDB distributed state lock','Compares declared vs live infrastructure','Reconciles VPC, subnet, and SG drift','Provisions missing cloud resources']}},
    {id:'merge',icon:'🐋',title:'Encrypted Container Registry + Secure VPC Platform',phase:'Ph 4 · Ph 5',
     color:'#2dd4bf',colorRgb:'45,212,191',
     activities:['Signed container image stored in registry','Content-trust validation on pull','VPC network topology fully provisioned','IAM roles and Security Groups applied','Private subnets and NAT gateways active'],
     desc:'The CI pipeline pushes the signed, scanned container image to the encrypted registry. Concurrently, Terraform has provisioned the secure VPC architecture on the cloud provider — private subnets, security groups, NAT gateways, and IAM execution roles — ready to receive new workloads.'},
    {id:'gitops',icon:'🔄',title:'ArgoCD GitOps Operator',phase:'Ph 8 · Ph 12',
     color:'#f472b6',colorRgb:'244,114,182',
     activities:['CI pipeline updates manifest repository','ArgoCD detects new image tag in Git','Pulls new deployment spec into cluster','Enforces declared-state reconciliation','Drift from Git automatically corrected'],
     desc:'The CI pipeline updates the image tag in the infrastructure manifest repository. ArgoCD (Phase 8) — the GitOps operator running inside the cluster — detects the state change and pulls the new configuration directly into the target Kubernetes namespace. No human push access required.'},
    {id:'k8s',icon:'☸️',title:'Enterprise Kubernetes Cluster',phase:'Ph 7 · Ph 12',
     color:'#00e676',colorRgb:'0,230,118',
     activities:['Rolling update deploys new pod replicas','Readiness probes gate traffic cutover','HPA adjusts pod count to traffic load','Helm chart values applied per namespace','Old pods gracefully terminated post-health'],
     desc:'Enterprise Kubernetes (Phase 7) executes the zero-downtime rolling update. New pods start, pass readiness probes, begin receiving traffic, and only then are old pods gracefully terminated. The Horizontal Pod Autoscaler continuously adjusts replica count based on real-time CPU and custom metrics.'},
    {id:'ebpf',icon:'⚡',title:'eBPF Kernel Cilium Layer',phase:'Ph 13',
     color:'#fb923c',colorRgb:'251,146,60',
     activities:['Replaces kube-proxy with eBPF programs','Builds kernel-level routing tables','Enforces L3/L4/L7 network policies','Captures Hubble network flow telemetry','Zero overhead vs iptables chains'],
     desc:'As pods start, Cilium (Phase 13) intercepts the networking layer via eBPF bytecode running directly in the Linux kernel. It builds high-speed routing rules, enforces network policies at Layer 7 (HTTP path filtering), and streams real-time network flow data to Hubble for observability — all with near-zero overhead.'},
    {id:'vault',icon:'🔐',title:'HashiCorp Vault — Secret Injection',phase:'Ph 10',
     color:'#a78bfa',colorRgb:'167,139,250',
     activities:['Container authenticates via K8s service account','Vault verifies JWKS token signature','Dynamic database credentials generated','Short-lived token injected into container memory','Credentials auto-expire after TTL (e.g. 1hr)'],
     desc:'As containers initialize, they authenticate against HashiCorp Vault (Phase 10) using their Kubernetes service account JWT. Vault generates ephemeral database credentials and API tokens with a configurable TTL — injecting them directly into the container\'s volatile memory. Zero permanent credentials exist anywhere in the system.'},
    {id:'mlops',icon:'🤖',title:'MLOps GPU Co-Processor Cluster',phase:'Ph 11',
     color:'#2dd4bf',colorRgb:'45,212,191',
     activities:['AI inference requests routed to GPU pods','vLLM continuous batching maximizes throughput','Vector database queries served sub-millisecond','MLflow model registry serves latest weights','Prometheus GPU metrics tracked per pod'],
     desc:'If the application handles AI workloads (Phase 11), inference requests are routed to specialized GPU pods running vLLM with continuous batching. Vector database queries are served from Milvus/Qdrant at sub-millisecond latency. The MLflow registry ensures only approved model versions serve production traffic.'},
    {id:'obs',icon:'📊',title:'Prometheus & Loki Telemetry Layer',phase:'Ph 9',
     color:'#38bdf8',colorRgb:'56,189,248',
     activities:['Prometheus scrapes metrics every 15 seconds','PromQL computes SLI/SLO calculations','FluentBit ships structured logs to Loki','Grafana renders real-time dashboards','Distributed traces captured via OpenTelemetry'],
     desc:'Prometheus scraping agents (Phase 9) query all application metric endpoints every 15 seconds. PromQL continuously evaluates SLI calculations against SLO thresholds. FluentBit ships structured logs to Loki. OpenTelemetry traces capture end-to-end request paths across every service boundary — complete observability.'},
    {id:'alert',icon:'🚨',title:'Alertmanager — Self-Healing Control Room',phase:'Ph 9',
     color:'#f472b6',colorRgb:'244,114,182',
     activities:['Error rate > 1% fires P1 alert','PagerDuty / Slack on-call notification sent','Webhook triggers automated rollback script','Kubernetes reverts to last healthy deployment','Post-incident report auto-generated'],
     desc:'If any SLO is breached — error rates spike, latency exceeds p99 targets, or pod restarts exceed thresholds — Alertmanager fires P1 alerts to the on-call engineering team via PagerDuty and Slack. Simultaneously, automated webhooks trigger Kubernetes rollback scripts, reverting the deployment to the last known-good state without human intervention.'},
    {id:'final',icon:'✅',title:'Platform Engine — FULLY OPERATIONAL',phase:'All 14 Phases',
     color:'#00e676',colorRgb:'0,230,118',
     activities:['Zero-downtime deployment complete','Security-scanned, signed image serving traffic','Auto-scaling responding to real-time load','Dynamic secrets rotating automatically','Self-healing activated — no human required'],
     desc:'The complete enterprise production lifecycle has executed autonomously. Code has travelled from developer commit to globally distributed, security-hardened, auto-scaling, self-healing production infrastructure — with full observability, dynamic secret management, and GitOps-enforced state consistency. This is the Principal Cloud Architect operating model.',type:'final'}
  ],
  lifecycle:[
    {step:1,icon:'🌱',title:'Code Genesis Layer',phases:'Phases 1, 3, 12',
     desc:'A software developer accesses the Internal Developer Platform (Phase 12) built via Backstage, picking an approved software engineering template. Code is developed inside a standardized Linux terminal (Phase 1). The commit is pushed to Git (Phase 3), where a pre-receive hook scans code context, verifies branch formatting, checks for secrets, and only permits the remote sync if all gates pass.',
     details:['Backstage IDP template enforces Golden Path standards','Linux terminal environment standardized via container devtools','Git pre-receive hook validates semantic branch naming (feat/fix/chore)','Secret scanning prevents API keys reaching the repository','Branch protection rules require peer code review approval']},
    {step:2,icon:'🔄',title:'Continuous Integration & Security Pipeline',phases:'Phases 5, 8, 10',
     desc:'The verified push triggers automated CI runners (Phase 8). The pipeline executes code linters, unit and integration test suites, and opens security scanners (Trivy) to check for CVEs and hardcoded credentials. Once passed, a multi-stage Docker build (Phase 5) creates an immutable minimal image. The artifact is signed with the Git commit SHA and pushed to the encrypted registry. No unsigned image reaches production.',
     details:['Parallel test execution: unit → integration → e2e','Trivy CVE scan blocks HIGH/CRITICAL vulnerabilities','Multi-stage Dockerfile removes build toolchain from runtime image','Image signed with cosign using commit SHA for supply chain verification','SBOM (Software Bill of Materials) generated and stored with every image']},
    {step:3,icon:'🌍',title:'Declarative Infrastructure Synchronisation Engine',phases:'Phases 4, 6',
     desc:'Concurrently with CI, infrastructure changes are executed via Terraform (Phase 6). The IaC repository compares declared state against live infrastructure using encrypted remote state with DynamoDB distributed locking. Terraform dynamically adjusts VPC topology, security group rules, subnet configurations, and IAM roles within the isolated corporate cloud platform (Phase 4).',
     details:['Remote state stored in encrypted S3 with versioning enabled','DynamoDB provides distributed locking preventing concurrent state corruption','terraform plan output reviewed in PR before apply','Automated drift detection runs hourly — alerts on unexpected changes','Checkov static analysis scans Terraform for security misconfigurations before apply']},
    {step:4,icon:'☸️',title:'GitOps Cluster Orchestration Layer',phases:'Phases 7, 8, 13',
     desc:'ArgoCD (Phase 8) running inside enterprise Kubernetes (Phase 7) detects the new container image tag in the infrastructure manifest repository. It pulls the configuration directly into the cluster namespace without push access. The pod startup path is intercepted by eBPF-driven Cilium (Phase 13), which builds kernel-level routing rules and enforces network policies at microsecond latency.',
     details:['ArgoCD sync polls manifest repo every 3 minutes (or webhook-triggered)','Kustomize overlays apply environment-specific configuration patches','Rolling update respects maxSurge:1, maxUnavailable:0 for zero downtime','Readiness probe gate prevents traffic cutover until health check passes','Cilium eBPF programs enforce NetworkPolicy at L3/L4/L7 without iptables overhead']},
    {step:5,icon:'🔐',title:'Runtime Security & Secret Injection Fabric',phases:'Phases 10, 11',
     desc:'As containers initialize, they authenticate against HashiCorp Vault (Phase 10) using Kubernetes service account JWTs. Vault evaluates RBAC policies and injects ephemeral database credentials directly into container memory — auto-expiring after a configured TTL. AI workloads (Phase 11) have inference requests routed to GPU co-processor clusters running vLLM with dynamic auto-scaling.',
     details:['Kubernetes auth method validates service account JWT against JWKS endpoint','Vault generates unique PostgreSQL credentials per pod — never shared','TTL of 1 hour enforced — credentials automatically revoked on expiry','Falco runtime monitor watches for unexpected shell spawns or file writes','vLLM continuous batching serves 10x more tokens/second vs naive serving']},
    {step:6,icon:'📊',title:'Telemetry & Closed-Loop Self-Healing System',phases:'Phase 9',
     desc:'Prometheus scraping agents query all metric endpoints every 15 seconds. PromQL evaluates SLI calculations against SLO burn rate thresholds. FluentBit ships structured logs to Loki for fast querying. If error rates breach 1% over a 2-minute window, Alertmanager fires P1 notifications and triggers automated Kubernetes rollback webhooks — restoring the last healthy deployment state without human intervention.',
     details:['Multi-window SLO burn rate alerts prevent alert fatigue (fast/slow burn)','Alertmanager deduplicates and groups related alerts into single notifications','Automated webhook runbook executes: kubectl rollout undo deployment/app','Incident timeline auto-captured from alert firing to resolution','Post-incident Grafana report generated with error budget consumption metrics']}
  ]
};

// ────────────────────────────────────────────────────────────────
// TIMELINE
// ────────────────────────────────────────────────────────────────
const TIMELINE = [
  {milestone:1,icon:'🖥️',title:'The Systems Operator',phases:'Phases 1–3',duration:'Months 1–6',color:'#00e676',
   objective:'Raw Linux Systems Engineering, Low-Level Networking Protocol Mastery, and Python/Git infrastructure programming. Goal: operate entirely via terminal and solve complex networking issues without documentation.'},
  {milestone:2,icon:'☁️',title:'The Infrastructure Engineer',phases:'Phases 4–6',duration:'Months 7–12',color:'#38bdf8',
   objective:'Public Cloud Architecture (AWS/GCP), Container Runtimes (Docker), and Declarative Infrastructure as Code (Terraform/Ansible). Goal: turn hardware into code — eliminate all manual cloud configuration permanently.'},
  {milestone:3,icon:'☸️',title:'The Orchestration Architect',phases:'Phases 7–9',duration:'Months 13–18',color:'#a78bfa',
   objective:'Kubernetes Cluster Engineering, ArgoCD GitOps Continuous Delivery, and Deep Observability with Prometheus/Grafana. Goal: automate complex deployments at massive scale with complete system visibility.'},
  {milestone:4,icon:'🏛️',title:'The Platform & AI Architect',phases:'Phases 10–14',duration:'Months 19–24',color:'#fb923c',
   objective:'DevSecOps with HashiCorp Vault, AI Infrastructure (MLOps/vLLM), Platform Engineering (Backstage/Crossplane), eBPF kernel networking (Cilium), and Global System Design. Goal: build highly secure, self-service developer platforms prepared for AI-scale workloads.'}
];

// ────────────────────────────────────────────────────────────────
// COMMANDMENTS (Strategy)
// ────────────────────────────────────────────────────────────────
const COMMANDMENTS = [
  {number:'01',label:'Commandment 1 — Absolute Automation',
   title:'The Law of Absolute Automation',
   desc:'If you configure it manually in a dashboard web portal, it is technical debt. If you configure it inside a terminal, it is a one-off task. If you define it in a declarative file stored in Git, it is Production Infrastructure. Never build manually twice.',
   highlight:'"If it is not in Git, it does not exist."'},
  {number:'02',label:'Commandment 2 — Autonomous Debugging',
   title:'The Principle of Autonomous Debugging',
   desc:"When a deployment fails or a cluster crashes, do not immediately paste the error into an AI search bar. Open the raw log files, analyze the kernel trace errors, trace the system calls, and understand exactly why the failure occurred. Elite platforms are built by engineers who can read systems directly.",
   highlight:'"Read the logs. Understand the failure. Then fix it once."'},
  {number:'03',label:'Commandment 3 — Portfolio Verification',
   title:'The Portfolio Verification Mandate',
   desc:'Certificates look nice on resumes, but production code wins jobs. Every capstone project in this blueprint must live as an open-source project on your GitHub profile. Write highly polished comprehensive documentation (README.md), build system design architecture diagrams, and ensure your code is ready to be audited by senior technical recruiters.',
   highlight:'"Your GitHub is your resume. Every pushed project is a credential."'}
];

// ────────────────────────────────────────────────────────────────
// CONTACT FORM — Global function
// ────────────────────────────────────────────────────────────────
function sendContactMessage() {
  const nameEl    = document.getElementById('contact-name');
  const emailEl   = document.getElementById('contact-email');
  const messageEl = document.getElementById('contact-message');
  const feedback  = document.getElementById('contact-feedback');
  if (!nameEl || !emailEl || !messageEl || !feedback) return;
  const name = nameEl.value.trim(), email = emailEl.value.trim(), message = messageEl.value.trim();
  if (!name || !email || !message) { feedback.className='contact-validation error'; feedback.textContent='⚠ Please fill in all fields before sending.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { feedback.className='contact-validation error'; feedback.textContent='⚠ Please enter a valid email address.'; return; }
  const subject = encodeURIComponent(`SOLO Cloud DevOps Academy Inquiry — ${name}`);
  const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n──────────────\nMessage:\n${message}\n──────────────\n\nSent via SOLO Cloud DevOps Architect Academy`);
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=mfarhanafzal809@gmail.com&su=${subject}&body=${body}`,'_blank','noopener,noreferrer');
  feedback.className='contact-validation success'; feedback.textContent='✓ Gmail opened! Just click Send in Gmail.';
  nameEl.value = ''; emailEl.value = ''; messageEl.value = '';
}

function contactFormHTML() {
  return `
  <div class="contact-section">
    <div class="contact-card">
      <div class="contact-title">Get In Touch</div>
      <div class="contact-subtitle">Have questions about the curriculum or want to collaborate?<br>We respond within 24 hours.</div>
      <div class="contact-field"><label class="contact-label" for="contact-name">Your Name</label><input class="contact-input" type="text" id="contact-name" placeholder="Your Name" autocomplete="name"/></div>
      <div class="contact-field"><label class="contact-label" for="contact-email">Your Email</label><input class="contact-input" type="email" id="contact-email" placeholder="Your Email" autocomplete="email"/></div>
      <div class="contact-field"><label class="contact-label" for="contact-message">Your Message</label><textarea class="contact-input contact-textarea" id="contact-message" placeholder="Your Message"></textarea></div>
      <button class="contact-send-btn" onclick="sendContactMessage()">✉ Send Message</button>
      <div id="contact-feedback" class="contact-validation"></div>
      <div class="contact-direct">Direct email: <a class="contact-email-link" href="mailto:mfarhanafzal809@gmail.com">mfarhanafzal809@gmail.com</a></div>
    </div>
  </div>`;
}

// ────────────────────────────────────────────────────────────────
// INTERACTIVE SIMULATOR — Global module
// ────────────────────────────────────────────────────────────────
const Simulator = {
  podCount: 3, targetPods: 3, traffic: 25,
  isPipelining: false, pipelineStage: -1,
  logInterval: null, metricsInterval: null, podAnimInterval: null,
  logMessages: [],

  LOG_POOL: {
    info:  ['[kubelet] Pod solo-app-xxxxxx scheduled on node-2','[prometheus] Scraping metrics endpoint :8080/metrics','[cilium] eBPF policy updated for namespace default','[argocd] Application synced, health: Healthy','[hpa] Current replicas: {pods}, desired: {pods}','[vault] Token renewed for service-account/solo-app','[node-exporter] CPU utilization: {cpu}%','[ingress] 200 GET /api/health 4ms'],
    success:['[ci-pipeline] Docker image built successfully ✓','[trivy] No HIGH/CRITICAL CVEs found ✓','[argocd] Deployment rolled out successfully ✓','[cert-manager] TLS certificate renewed ✓','[hpa] Scale-up complete: {pods} pods healthy ✓','[rollout] Zero-downtime update completed ✓'],
    warn:   ['[hpa] CPU > 70%, scaling from {pods} to {pods2} pods','[alertmanager] Latency p99 approaching SLO threshold','[vault] Secret lease expiring in 15 minutes','[disk] Node node-1 disk utilization at 78%'],
    error:  ['[rollout] Readiness probe failed, pausing rollout...','[pod] CrashLoopBackOff detected on solo-app-old','[network] Connection timeout to database replica']
  },

  init() {
    this.traffic = 25; this.podCount = 3; this.targetPods = 3; this.isPipelining = false; this.pipelineStage = -1;
    this.logMessages = [];
    const slider = document.getElementById('sim-traffic-slider');
    if (!slider) return;
    slider.value = this.traffic;
    this.renderPods();
    this.updateMetrics();
    this.startLogStream();
    this.startMetricsLoop();
    // Bind slider — note: only once, but we re-init on each home render
    slider.oninput = (e) => { this.setTraffic(parseInt(e.target.value)); };
  },

  cleanup() {
    if (this.logInterval)     { clearInterval(this.logInterval);     this.logInterval = null; }
    if (this.metricsInterval) { clearInterval(this.metricsInterval); this.metricsInterval = null; }
  },

  setTraffic(val) {
    this.traffic = val;
    const el = document.getElementById('sim-traffic-val');
    if (el) el.textContent = val;
    // Compute target pods based on traffic
    if      (val <= 15) this.targetPods = 2;
    else if (val <= 35) this.targetPods = 3;
    else if (val <= 55) this.targetPods = 5;
    else if (val <= 75) this.targetPods = 8;
    else if (val <= 90) this.targetPods = 11;
    else                this.targetPods = 14;
    this.updateHPAStatus();
    this.animatePodScaling();
  },

  updateHPAStatus() {
    const badge = document.getElementById('sim-hpa-badge');
    if (!badge) return;
    if (this.isPipelining) { badge.className='sim-hpa-badge deploying'; badge.textContent='HPA: Deploying'; return; }
    if (this.targetPods > this.podCount)  { badge.className='sim-hpa-badge scaling'; badge.textContent=`HPA: Scaling ↑ ${this.targetPods}`; }
    else if (this.targetPods < this.podCount) { badge.className='sim-hpa-badge scaling'; badge.textContent=`HPA: Scaling ↓ ${this.targetPods}`; }
    else { badge.className='sim-hpa-badge stable'; badge.textContent='HPA: Stable'; }
  },

  animatePodScaling() {
    if (this.podAnimInterval) clearInterval(this.podAnimInterval);
    this.podAnimInterval = setInterval(() => {
      if (this.podCount === this.targetPods) { clearInterval(this.podAnimInterval); this.podAnimInterval = null; this.updateHPAStatus(); return; }
      if (this.podCount < this.targetPods) this.podCount++;
      else this.podCount--;
      this.renderPods();
      this.updateHPAStatus();
    }, 320);
  },

  renderPods() {
    const grid = document.getElementById('sim-pods-grid');
    if (!grid) return;
    const deploying = this.isPipelining;
    let html = '';
    for (let i = 0; i < this.podCount; i++) {
      const status = (deploying && i === this.podCount - 1) ? 'deploying' : 'healthy';
      const emoji  = status === 'deploying' ? '⟳' : '●';
      html += `<div class="sim-pod ${status}" title="Pod ${i+1}: ${status}">${emoji}</div>`;
    }
    grid.innerHTML = html;
    const cnt = document.getElementById('sim-pod-count');
    if (cnt) cnt.textContent = this.podCount;
  },

  updateMetrics() {
    const cpu = Math.min(95, Math.round(this.traffic * 0.72 + Math.random() * 8));
    const rps = Math.round(this.traffic * 42 + Math.random() * 200);
    const el_cpu = document.getElementById('sim-cpu');
    const el_rps = document.getElementById('sim-rps');
    const el_status = document.getElementById('sim-status');
    if (el_cpu) { el_cpu.textContent = cpu + '%'; el_cpu.className = 'sim-metric-val ' + (cpu > 80 ? 'orange' : cpu > 60 ? 'blue' : 'green'); }
    if (el_rps) { el_rps.textContent = rps.toLocaleString(); el_rps.className = 'sim-metric-val teal'; }
    if (el_status) {
      if (this.isPipelining) { el_status.textContent = '⟳ Deploying'; el_status.className = 'sim-metric-val blue'; }
      else if (cpu > 80)     { el_status.textContent = '⚡ Scaling';   el_status.className = 'sim-metric-val orange'; }
      else                   { el_status.textContent = '✓ Healthy';   el_status.className = 'sim-metric-val green'; }
    }
  },

  startMetricsLoop() {
    if (this.metricsInterval) clearInterval(this.metricsInterval);
    this.metricsInterval = setInterval(() => this.updateMetrics(), 1800);
  },

  addLog(type, msg) {
    const box = document.getElementById('sim-log-stream');
    if (!box) return;
    const now = new Date();
    const ts  = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    const line = `<div class="log-line ${type}">[${ts}] ${msg}</div>`;
    box.innerHTML = line + box.innerHTML;
    const lines = box.querySelectorAll('.log-line');
    if (lines.length > 28) lines[lines.length-1].remove();
  },

  getRandomLog() {
    const r = Math.random();
    let type, pool;
    if (this.isPipelining) { type = Math.random() > 0.5 ? 'info' : 'success'; pool = [...this.LOG_POOL[type]]; }
    else if (r < 0.55) { type = 'info'; pool = this.LOG_POOL.info; }
    else if (r < 0.75) { type = 'success'; pool = this.LOG_POOL.success; }
    else if (r < 0.90) { type = 'warn'; pool = this.LOG_POOL.warn; }
    else { type = 'error'; pool = this.LOG_POOL.error; }
    let msg = pool[Math.floor(Math.random() * pool.length)];
    msg = msg.replace(/{pods}/g, this.podCount).replace(/{pods2}/g, this.podCount+1).replace(/{cpu}/g, Math.round(this.traffic * 0.7 + 5));
    return { type, msg };
  },

  startLogStream() {
    if (this.logInterval) clearInterval(this.logInterval);
    this.addLog('success', '[system] SOLO Cloud DevOps Platform initialised ✓');
    this.addLog('info',    `[hpa] Cluster baseline: ${this.podCount} pods, traffic: ${this.traffic}%`);
    this.logInterval = setInterval(() => {
      const { type, msg } = this.getRandomLog();
      this.addLog(type, msg);
    }, 1600);
  },

  triggerDeploy() {
    if (this.isPipelining) return;
    this.isPipelining = true;
    this.pipelineStage = -1;
    const deployBtn = document.getElementById('sim-deploy-btn');
    if (deployBtn) deployBtn.disabled = true;
    this.resetPipelineStages();
    this.updateHPAStatus();

    const STAGES = [
      {id:'sim-stage-0', delay:0,    log:{type:'info',    msg:'[git] New commit detected: feat/v2.4.1-release → triggering CI pipeline'}},
      {id:'sim-stage-1', delay:1400, log:{type:'info',    msg:'[git-hook] Pre-receive hook passed: branch naming ✓, no secrets ✓'}},
      {id:'sim-stage-2', delay:2900, log:{type:'info',    msg:'[ci] Building Docker image (multi-stage)... linters passed, tests: 142/142 ✓'}},
      {id:'sim-stage-3', delay:4600, log:{type:'success', msg:'[trivy] Security scan complete: 0 HIGH, 0 CRITICAL CVEs found ✓'}},
      {id:'sim-stage-4', delay:6200, log:{type:'success', msg:'[argocd] New image tag detected in manifest repo → syncing to cluster...'}},
      {id:'sim-stage-5', delay:8000, log:{type:'success', msg:'[rollout] Zero-downtime rolling update complete — all pods healthy ✓'}}
    ];

    STAGES.forEach((s, idx) => {
      setTimeout(() => {
        this.pipelineStage = idx;
        const el = document.getElementById(s.id);
        if (el) { el.className = 'sim-stage stage-active'; }
        this.addLog(s.log.type, s.log.msg);
        if (idx === 4) { /* ArgoCD step — add new pod */ this.targetPods = this.podCount + 1; this.animatePodScaling(); }
        // Mark previous as done
        if (idx > 0) {
          const prev = document.getElementById(STAGES[idx-1].id);
          if (prev) { prev.className = 'sim-stage stage-done'; const chk = prev.querySelector('.stage-check'); if (chk) chk.textContent = '✓'; }
        }
      }, s.delay);
    });

    // Complete pipeline
    setTimeout(() => {
      const last = document.getElementById(STAGES[STAGES.length-1].id);
      if (last) { last.className = 'sim-stage stage-done'; const chk = last.querySelector('.stage-check'); if (chk) chk.textContent = '✓'; }
      this.isPipelining = false;
      this.pipelineStage = -1;
      this.renderPods();
      this.updateHPAStatus();
      this.addLog('success', '[platform] Deployment lifecycle complete — SOLO Cloud Platform fully operational ✓');
      if (deployBtn) deployBtn.disabled = false;
    }, 9800);
  },

  resetPipelineStages() {
    ['sim-stage-0','sim-stage-1','sim-stage-2','sim-stage-3','sim-stage-4','sim-stage-5'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.className = 'sim-stage'; const chk = el.querySelector('.stage-check'); if (chk) chk.textContent = ''; }
    });
  }
};

// ────────────────────────────────────────────────────────────────
// SPA ROUTER
// ────────────────────────────────────────────────────────────────
const Router = {
  currentPage:'home', params:{},
  navigate(page, params={}) {
    Simulator.cleanup();
    this.currentPage = page; this.params = params;
    this.render();
    window.scrollTo({top:0,behavior:'smooth'});
    closeSidebar();
  },
  render() {
    const main = document.getElementById('main-view');
    if (!main) return;
    switch(this.currentPage) {
      case 'home':        main.innerHTML = renderHome();                         setTimeout(()=>Simulator.init(),80); break;
      case 'phase':       main.innerHTML = renderPhasePage(this.params.id);      break;
      case 'projects':    main.innerHTML = renderProjectsPage(this.params.id);   break;
      case 'integration': main.innerHTML = renderIntegrationPage();              break;
      case 'timeline':    main.innerHTML = renderTimelinePage();                 break;
      case 'strategy':    main.innerHTML = renderStrategyPage();                 break;
      case 'contact':     main.innerHTML = renderContactPage();                  break;
      case 'guide':       main.innerHTML = renderGuidePage();                    break;
      case 'about':       main.innerHTML = renderAboutPage();                    break;
      default:            main.innerHTML = renderHome();                         setTimeout(()=>Simulator.init(),80);
    }
    initRevealAnimation();
  }
};

// ────────────────────────────────────────────────────────────────
// RENDER — HOME
// ────────────────────────────────────────────────────────────────
function renderHome() {
  return `
  <section class="hero">
    <div class="hero-eyebrow"><span class="hero-eyebrow-dot"></span>Zero to Principal Cloud Architect</div>
    <h1 class="hero-title">
      <span class="line-gradient">Master Cloud, DevOps</span>
      <span class="line-white">&amp; Infrastructure Architecture</span>
    </h1>
    <p class="hero-subtitle">The complete zero-to-architect master blueprint — 14 phases covering bare-metal Linux to eBPF kernel networking, GitOps, MLOps, and globally distributed system design. Uncompressed. Production-grade.</p>
    <div class="hero-stats">
      <div class="hero-stat"><span class="hero-stat-value">14</span><span class="hero-stat-label">Phases</span></div>
      <div class="hero-stat"><span class="hero-stat-value">24</span><span class="hero-stat-label">Months</span></div>
      <div class="hero-stat"><span class="hero-stat-value">28+</span><span class="hero-stat-label">Projects</span></div>
      <div class="hero-stat"><span class="hero-stat-value">4</span><span class="hero-stat-label">Milestones</span></div>
    </div>
    <div class="hero-cta">
      <button class="btn-primary" onclick="Router.navigate('phase',{id:1})">🚀 Begin Phase 1</button>
      <button class="btn-secondary" onclick="Router.navigate('integration')">⚙️ View Master Integration</button>
    </div>
    <div class="scroll-indicator"><div class="scroll-line"></div>SCROLL TO EXPLORE</div>
  </section>

  <section class="phases-section">
    <div class="section-header reveal">
      <span class="section-eyebrow">The Blueprint</span>
      <h2 class="section-title">14 Phases. Zero Fluff.</h2>
      <p class="section-subtitle">From bare-metal Linux to globally distributed active-active architectures — every phase builds essential production skills.</p>
    </div>
    <div class="phases-grid">
      ${PHASES.map(p=>`
        <a class="phase-card" onclick="Router.navigate('phase',{id:${p.id}})" href="javascript:void(0)" role="button">
          <div class="phase-card-glow"></div>
          <div class="phase-number">Phase ${String(p.id).padStart(2,'0')}</div>
          <span class="phase-icon">${p.icon}</span>
          <div class="phase-title">${p.shortTitle}</div>
          <div class="phase-desc">${p.goal.substring(0,85)}…</div>
          <span class="phase-tag">${p.tag}</span>
          <div class="phase-arrow">→</div>
        </a>`).join('')}
    </div>
  </section>

  <section style="max-width:960px;margin:0 auto;padding:0 24px">
    <div class="section-header reveal">
      <span class="section-eyebrow">Your Journey</span>
      <h2 class="section-title">Plan. Build. Deploy. Govern.</h2>
    </div>
  </section>
  <div class="bottom-actions">
    <a class="big-action-card" onclick="Router.navigate('integration')" href="javascript:void(0)">
      <div class="big-action-icon">⚙️</div>
      <div class="big-action-title">Master Integration Lifecycle</div>
      <div class="big-action-desc">Interactive flowcharts showing exactly how all 14 phases wire together into a single, autonomous enterprise production pipeline.</div>
      <div class="big-action-btn">Explore The Architecture →</div>
    </a>
    <a class="big-action-card" onclick="Router.navigate('timeline')" href="javascript:void(0)">
      <div class="big-action-icon">🗓️</div>
      <div class="big-action-title">24-Month Master Timeline</div>
      <div class="big-action-desc">Four precise milestones from Systems Operator to Platform & AI Architect — with monthly phase targets and learning objectives.</div>
      <div class="big-action-btn">View Full Timeline →</div>
    </a>
    <a class="big-action-card" onclick="Router.navigate('strategy')" href="javascript:void(0)">
      <div class="big-action-icon">⚡</div>
      <div class="big-action-title">Core Architectural Commandments</div>
      <div class="big-action-desc">The three non-negotiable laws that separate Principal Architects from engineers who plateau at mid-level permanently.</div>
      <div class="big-action-btn">Read The Laws →</div>
    </a>
  </div>

  <!-- INTERACTIVE PRODUCTION ARCHITECTURE SIMULATOR -->
  <section class="simulator-section">
    <div class="section-header reveal">
      <span class="section-eyebrow">Live Interactive Demo</span>
      <h2 class="section-title">Production Architecture Simulator</h2>
      <p class="section-subtitle">Experience the Master DevOps Integration loop in real-time. Adjust traffic load to trigger HPA auto-scaling, or fire a GitOps deployment to watch code travel from commit to live production.</p>
    </div>
    <div class="sim-wrapper reveal">
      <div class="sim-grid">

        <!-- Controls -->
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="sim-panel">
            <div class="sim-panel-title"><span class="dot"></span>Traffic Load Simulator</div>
            <div class="sim-slider-label">GLOBAL TRAFFIC LOAD</div>
            <input class="sim-slider" type="range" id="sim-traffic-slider" min="0" max="100" value="25"/>
            <div class="sim-traffic-val" id="sim-traffic-val">25</div>
            <div class="sim-traffic-unit">% TRAFFIC LOAD</div>
            <div class="sim-info-text">Slide to simulate traffic spikes. Watch the HPA detect CPU load and provision new pods automatically.</div>
          </div>
          <div class="sim-panel">
            <div class="sim-panel-title"><span class="dot"></span>GitOps Deployment</div>
            <div class="sim-info-text">Simulate a full CI/CD pipeline: code commit → security scan → image build → ArgoCD sync → rolling update.</div>
            <button class="sim-deploy-btn" id="sim-deploy-btn" onclick="Simulator.triggerDeploy()">🚀 Trigger Deployment</button>
          </div>
        </div>

        <!-- Kubernetes Cluster -->
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="sim-panel" style="flex:1">
            <div class="sim-cluster-header">
              <div class="sim-cluster-title">☸️ Kubernetes Cluster — SOLO Production</div>
              <span class="sim-hpa-badge stable" id="sim-hpa-badge">HPA: Stable</span>
            </div>
            <div id="sim-pods-grid" class="sim-pods-grid"></div>
            <div class="sim-metrics-row">
              <div class="sim-metric"><div class="sim-metric-val green" id="sim-pod-count">3</div><div class="sim-metric-lbl">PODS</div></div>
              <div class="sim-metric"><div class="sim-metric-val blue" id="sim-cpu">18%</div><div class="sim-metric-lbl">CPU</div></div>
              <div class="sim-metric"><div class="sim-metric-val teal" id="sim-rps">1,050</div><div class="sim-metric-lbl">REQ/S</div></div>
              <div class="sim-metric"><div class="sim-metric-val green" id="sim-status">✓ Healthy</div><div class="sim-metric-lbl">STATUS</div></div>
            </div>
          </div>
        </div>

        <!-- Pipeline + Logs -->
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="sim-panel">
            <div class="sim-panel-title"><span class="dot"></span>CI/CD Pipeline Stages</div>
            <div class="sim-pipeline-stages">
              <div class="sim-stage" id="sim-stage-0"><span class="stage-icon">📝</span>Code Commit + Git Validate<span class="stage-check"></span></div>
              <div class="sim-stage" id="sim-stage-1"><span class="stage-icon">🔍</span>Pre-Receive Hook Enforcement<span class="stage-check"></span></div>
              <div class="sim-stage" id="sim-stage-2"><span class="stage-icon">🏗️</span>Multi-Stage Docker Build<span class="stage-check"></span></div>
              <div class="sim-stage" id="sim-stage-3"><span class="stage-icon">🛡️</span>Trivy Security Scan (CVE)<span class="stage-check"></span></div>
              <div class="sim-stage" id="sim-stage-4"><span class="stage-icon">🔄</span>ArgoCD GitOps Sync<span class="stage-check"></span></div>
              <div class="sim-stage" id="sim-stage-5"><span class="stage-icon">✅</span>Zero-Downtime Rolling Update<span class="stage-check"></span></div>
            </div>
          </div>
          <div class="sim-panel" style="flex:1">
            <div class="sim-panel-title"><span class="dot"></span>Live System Logs</div>
            <div class="sim-log-box" id="sim-log-stream"></div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="footer-brand">SOLO Cloud DevOps Architect Academy</div>
    <p>The Complete Zero-to-Principal Cloud &amp; DevOps Master Blueprint</p>
    <p style="margin-top:7px">Built for engineers who refuse to click buttons in dashboards.</p>
  </footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — PHASE DETAIL
// ────────────────────────────────────────────────────────────────
function renderPhasePage(id) {
  const p = PHASES.find(x=>x.id===id);
  if (!p) return '<p style="padding:40px;color:var(--text-secondary)">Phase not found.</p>';
  return `
  <div class="page-hero">
    <button class="back-btn" onclick="Router.navigate('home')">← Back to All Phases</button>
    <div class="phase-hero-tag">${p.icon} Phase ${String(p.id).padStart(2,'0')} · ${p.tag}</div>
    <h1 class="phase-hero-title"><span>${p.title}</span></h1>
    <div class="phase-hero-goal">${p.goal}</div>
  </div>
  <div class="topics-container">
    ${p.topics.map((t,i)=>`
      <div class="topic-card reveal" style="animation-delay:${i*.1}s">
        <div class="topic-number">Topic ${t.number}</div>
        <div class="topic-title">${t.title}</div>
        <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;line-height:1.6">${t.desc}</p>
        <ul class="topic-bullets">${t.bullets.map(b=>`<li>${b}</li>`).join('')}</ul>
        <a class="learn-btn" href="${t.courseUrl}" target="_blank" rel="noopener noreferrer">▶ Start Learning — ${t.courseName}</a>
      </div>`).join('')}
  </div>
  <div style="padding:0 32px;max-width:900px;margin:0 auto 14px">
    <div class="projects-section-btn reveal" onclick="Router.navigate('projects',{id:${p.id}})">
      <div class="projects-btn-left"><div class="projects-btn-icon">🛠️</div><div><div class="projects-btn-title">Phase ${p.id} Projects</div><div class="projects-btn-sub">1 Foundation Project · 1 Master Capstone</div></div></div>
      <div class="projects-btn-arrow">→</div>
    </div>
  </div>
  <div style="max-width:900px;margin:0 auto;padding:14px 32px 55px;display:flex;gap:10px;flex-wrap:wrap">
    ${p.id>1  ? `<button class="btn-secondary" onclick="Router.navigate('phase',{id:${p.id-1}})">← Phase ${p.id-1}</button>` : ''}
    ${p.id<14 ? `<button class="btn-primary"   onclick="Router.navigate('phase',{id:${p.id+1}})">Phase ${p.id+1} →</button>` : ''}
  </div>
  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>Phase ${p.id} of 14 · ${p.tag}</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — PROJECTS PAGE
// ────────────────────────────────────────────────────────────────
function renderProjectsPage(id) {
  const p = PHASES.find(x=>x.id===id);
  if (!p) return '<p style="padding:40px">Phase not found.</p>';
  return `
  <div class="page-hero">
    <button class="back-btn" onclick="Router.navigate('phase',{id:${p.id}})">← Back to Phase ${p.id}</button>
    <div class="phase-hero-tag">🛠️ Phase ${p.id} Projects</div>
    <h1 class="phase-hero-title"><span>${p.shortTitle}</span> Projects</h1>
    <div class="phase-hero-goal">Build. Push. Document. These projects are your proof of competence — production deliverables that belong on your public GitHub profile.</div>
  </div>
  <div class="projects-grid">
    ${p.projects.map((proj,i)=>`
      <div class="project-card ${proj.type} reveal" style="animation-delay:${i*.15}s">
        <div class="project-badge ${proj.type}">${proj.type==='foundation'?'🏗 Foundation Project':'🎯 Master Capstone'}</div>
        <div class="project-title">${proj.title}</div>
        <div class="project-what">What it is:</div><p class="project-desc" style="margin-bottom:7px">${proj.what}</p>
        <div class="project-what">What it must do:</div><p class="project-desc">${proj.desc}</p>
        <div class="project-stack">Tech Stack: ${proj.stack}</div>
        <button class="learn-btn" style="margin-top:14px" onclick="alert('Open your terminal and start building! Push to GitHub with a professional README when complete.')">💻 Start Building</button>
      </div>`).join('')}
  </div>
  <div style="max-width:900px;margin:0 auto;padding:0 32px 65px">
    <div class="reveal" style="background:linear-gradient(135deg,rgba(0,230,118,0.05),rgba(56,189,248,0.05));border:1px solid rgba(0,230,118,0.16);border-radius:var(--radius-lg);padding:24px;text-align:center">
      <div style="font-size:24px;margin-bottom:9px">📌</div>
      <div style="font-family:var(--font-display);font-size:16px;font-weight:700;color:var(--text-primary);margin-bottom:7px">Repository First Rule</div>
      <div style="font-size:13px;color:var(--text-secondary);line-height:1.7">Both projects must be fully coded, pushed to a public GitHub repository with a professional README.md before marking this phase complete. Your GitHub is your résumé — every pushed phase is a visible credential.</div>
    </div>
  </div>
  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>Phase ${p.id} Projects · Build. Deploy. Document.</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — MASTER INTEGRATION PAGE
// ────────────────────────────────────────────────────────────────
function renderIntegrationPage() {
  const stages = MASTER_INTEGRATION.stages;

  function stageCard(s) {
    return `
    <div class="flow-node ${s.type==='final'?'flow-final':''}" style="border-left-color:${s.color}">
      <div class="flow-node-header">
        <span class="flow-node-icon">${s.icon}</span>
        <span class="flow-node-title">${s.title}</span>
        <span class="flow-node-phase" style="background:rgba(${s.colorRgb},0.12);color:${s.color};border:1px solid rgba(${s.colorRgb},0.25)">${s.phase}</span>
      </div>
      <p style="font-size:13px;color:var(--text-secondary);line-height:1.65;margin-bottom:10px">${s.desc}</p>
      <div class="flow-activities">${s.activities.map(a=>`<span class="flow-activity">${a}</span>`).join('')}</div>
    </div>`;
  }

  function connector(label='') {
    return `<div class="flow-connector"><span class="flow-connector-text">${label||'↓'}</span></div>`;
  }

  const parallelStage = stages.find(s=>s.id==='parallel');

  return `
  <div class="page-hero">
    <button class="back-btn" onclick="Router.navigate('home')">← Back to Home</button>
    <div class="phase-hero-tag">⚙️ Enterprise Architecture</div>
    <h1 class="phase-hero-title"><span>Master Integration</span> Lifecycle</h1>
    <div class="phase-hero-goal">Every phase in this curriculum is not a standalone skill — it is a component in a single, automated enterprise production system. This section shows exactly how they wire together into an autonomous, self-healing platform.</div>
  </div>

  <div class="integration-page">
    <div class="integration-intro">
      <div class="integration-intro-title">⚙ THE COMPLETE ENTERPRISE PRODUCTION LIFECYCLE</div>
      <div class="integration-intro-text">Trace the complete journey of a single line of code — from a developer's terminal through 14 phases of automated infrastructure — until it serves live production traffic with zero human intervention. Each box represents a phase in your curriculum. Each arrow represents an automated handoff. <strong style="color:var(--accent-green)">Nothing is manual. Everything is code.</strong></div>
    </div>

    <!-- VISUAL WORKFLOW DIAGRAM -->
    <div style="margin-bottom:16px">
      <div class="section-eyebrow" style="text-align:center;display:block;margin-bottom:20px">Production Architecture Workflow Map</div>
    </div>

    <div class="flow-diagram reveal">
      ${stageCard(stages[0])}
      ${connector('↓ git push → hooks trigger')}
      ${stageCard(stages[1])}
      ${connector('')}
      <!-- PARALLEL SPLIT -->
      <div class="flow-parallel-label">⟵ Parallel Execution — Both tracks run simultaneously ⟶</div>
      <div class="flow-parallel">
        <div>
          ${stageCard(parallelStage.left)}
        </div>
        <div>
          ${stageCard(parallelStage.right)}
        </div>
      </div>
      <div class="flow-merge-note">↓ CI output: signed image → Registry &nbsp;|&nbsp; IaC output: provisioned VPC → Cloud Platform</div>
      ${stageCard(stages[3])}
      ${connector('↓ ArgoCD detects new image tag in manifest repo')}
      ${stageCard(stages[4])}
      ${connector('↓ ArgoCD pulls new spec into cluster namespace')}
      ${stageCard(stages[5])}
      ${connector('↓ Pod network interfaces intercepted by kernel eBPF')}
      ${stageCard(stages[6])}
      ${connector('↓ Containers authenticate → Vault injects secrets')}
      ${stageCard(stages[7])}
      ${connector('↓ AI inference requests routed to GPU cluster')}
      ${stageCard(stages[8])}
      ${connector('↓ Prometheus scrapes all /metrics endpoints every 15s')}
      ${stageCard(stages[9])}
      ${connector('↓ PromQL evaluates SLO burn rate thresholds')}
      ${stageCard(stages[10])}
      ${connector('')}
      ${stageCard(stages[11])}
    </div>

    <!-- LIFECYCLE EXECUTION STEPS -->
    <div style="margin-top:60px">
      <div class="lifecycle-title">🔁 Detailed Lifecycle Execution Steps</div>
      <div class="lifecycle-subtitle">Each of the 6 steps below maps to a stage in the workflow diagram above — explained in deep technical detail so you understand exactly what happens at every handoff.</div>
      ${MASTER_INTEGRATION.lifecycle.map((lc,i)=>`
        <div class="lifecycle-step reveal" style="animation-delay:${i*.12}s">
          <div class="lifecycle-step-num">${lc.step}</div>
          <div class="lifecycle-step-body">
            <div class="lifecycle-step-phase">${lc.phases}</div>
            <div class="lifecycle-step-title">${lc.icon} ${lc.title}</div>
            <div class="lifecycle-step-desc">${lc.desc}</div>
            <div class="lifecycle-details">${lc.details.map(d=>`<span class="lifecycle-detail-tag">→ ${d}</span>`).join('')}</div>
          </div>
        </div>`).join('')}
    </div>
  </div>

  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>Master Integration · Every phase is a component in one autonomous platform.</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — TIMELINE
// ────────────────────────────────────────────────────────────────
function renderTimelinePage() {
  return `
  <div class="page-hero">
    <button class="back-btn" onclick="Router.navigate('home')">← Back to Home</button>
    <div class="phase-hero-tag">🗓️ Execution Roadmap</div>
    <h1 class="phase-hero-title"><span>24-Month Structural Journey</span> to Principal Cloud Architect</h1>
    <div class="phase-hero-goal">Follow this strict chronological pacing to systematically absorb this curriculum without cutting corners. Each milestone builds on the previous — jumping ahead breaks the knowledge architecture.</div>
  </div>
  <div class="timeline-container">
    <div class="timeline-line"></div>
    ${TIMELINE.map((item,i)=>`
      <div class="timeline-item reveal" style="animation-delay:${i*.15}s">
        <div class="timeline-milestone"><div class="timeline-dot" style="background:linear-gradient(135deg,${item.color},${item.color}99)">${item.milestone}</div></div>
        <div class="timeline-content">
          <div class="timeline-phase-tags">
            <span class="timeline-tag">${item.phases}</span>
            <span class="timeline-tag" style="color:var(--accent-teal);border-color:rgba(45,212,191,0.25);background:rgba(45,212,191,0.08)">⏱ ${item.duration}</span>
          </div>
          <div class="timeline-milestone-title">${item.icon} Milestone ${item.milestone}: ${item.title}</div>
          <div class="timeline-objective">${item.objective}</div>
          <div style="margin-top:12px"><button class="learn-btn" onclick="Router.navigate('phase',{id:${[1,4,7,10][i]}})">Start ${item.phases} →</button></div>
        </div>
      </div>`).join('')}
  </div>
  <div style="max-width:700px;margin:0 auto;padding:0 32px 75px">
    <div class="reveal" style="background:linear-gradient(135deg,rgba(251,146,60,0.05),rgba(244,114,182,0.06));border:1px solid rgba(251,146,60,0.18);border-radius:var(--radius-lg);padding:28px;text-align:center">
      <div style="font-size:28px;margin-bottom:10px">⚡</div>
      <div style="font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--text-primary);margin-bottom:10px">This is the end of the planning phase.</div>
      <div style="font-size:13px;color:var(--text-secondary);line-height:1.7">There is nothing left to design, search for, or compress. Take it one line of code at a time. Execution begins now.</div>
      <button class="btn-primary" style="margin-top:16px" onclick="Router.navigate('phase',{id:1})">🚀 Begin Phase 1 Now</button>
    </div>
  </div>
  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>24 Months · 4 Milestones · 14 Phases · Principal Architect</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — STRATEGY / COMMANDMENTS
// ────────────────────────────────────────────────────────────────
function renderStrategyPage() {
  return `
  <div class="page-hero">
    <button class="back-btn" onclick="Router.navigate('home')">← Back to Home</button>
    <div class="phase-hero-tag">⚡ Non-Negotiable</div>
    <h1 class="phase-hero-title"><span>Core Architectural</span> Commandments</h1>
    <div class="phase-hero-goal">To succeed at the highest level of this field, you must commit to three unchanging professional standards. These are not suggestions — they are the operating philosophy of every Principal Cloud Architect.</div>
  </div>
  <div class="directives-container">
    ${COMMANDMENTS.map((d,i)=>`
      <div class="directive-card reveal" style="animation-delay:${i*.15}s">
        <div class="directive-number">${d.number}</div>
        <div class="directive-label">${d.label}</div>
        <div class="directive-title">${d.title}</div>
        <div class="directive-desc">${d.desc}</div>
        <div class="directive-highlight">${d.highlight}</div>
      </div>`).join('')}
    <div class="oath-card reveal">
      <div class="oath-title">🏛️ The Principal Architect's Oath</div>
      <ul class="oath-items">
        <li>🖥️ I configure nothing manually that I cannot define in a declarative file.</li>
        <li>📋 I read the raw logs first — before asking anyone, including an AI.</li>
        <li>📌 My GitHub repositories are open, documented, and production-ready.</li>
        <li>☸️ Every service I deploy has monitoring, alerting, and automated recovery.</li>
        <li>🔐 No permanent credentials exist in any system I own.</li>
      </ul>
      <button class="btn-primary" onclick="Router.navigate('phase',{id:1})">Begin Your Journey →</button>
    </div>
  </div>
  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>Automation is not a feature. It is the prerequisite.</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — CONTACT
// ────────────────────────────────────────────────────────────────
function renderContactPage() {
  return `
  <div class="page-hero">
    <button class="back-btn" onclick="Router.navigate('home')">← Back to Home</button>
    <div class="phase-hero-tag">✉️ Reach Out</div>
    <h1 class="phase-hero-title"><span>Contact</span> Us</h1>
    <div class="phase-hero-goal">Have questions about the curriculum, feedback on a phase, or want to collaborate? Fill in the form — your message opens directly in Gmail, ready to send.</div>
  </div>
  ${contactFormHTML()}
  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>We respond within 24 hours.</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — GUIDE
// ────────────────────────────────────────────────────────────────
function renderGuidePage() {
  const steps = [
    {title:'Read the Phase Goal First',desc:'Before watching any video or writing code, read the goal statement at the top of each phase page. This frames your mental model and tells you what problem you are solving before you start solving it.'},
    {title:'Watch → Close → Build (Two-Pass Method)',desc:'For each topic, click Start Learning and watch at 1.25x speed taking concise conceptual notes. Then close the video entirely and rebuild the concept from scratch in your terminal — no copy-paste. Debug your own errors.'},
    {title:'Complete Both Projects Per Phase',desc:'Every phase has a Foundation Project and a Master Capstone. The Foundation verifies basic understanding. The Capstone verifies you can apply it in realistic, ambiguous, production conditions. Skip neither.'},
    {title:'Push to GitHub Immediately',desc:'Every project goes to a public GitHub repository with a professional README.md documenting architecture decisions, setup instructions, and key learnings. Your GitHub is your résumé.'},
    {title:'Use the ⚙ Master Integration Page',desc:'After completing each phase, return to the Master Integration page and trace where that phase fits in the enterprise pipeline. Understanding the connections is as important as understanding the individual skills.'},
    {title:'Follow the 24-Month Timeline Strictly',desc:'Phases 1–3 in the first 6 months is the hardest stretch. Resist jumping to Kubernetes before mastering Linux and networking. The phases are sequentially dependent — skipping breaks your architectural foundation.'},
    {title:'Use the Sidebar for Rapid Navigation',desc:'Press ☰ to jump between phases, the Master Integration diagram, timeline, commandments, or contact — without losing context. The phase grid gives you instant access to all 14 phases in two taps.'}
  ];
  return `
  <div class="page-hero">
    <button class="back-btn" onclick="Router.navigate('home')">← Back to Home</button>
    <div class="phase-hero-tag">📖 Getting Started</div>
    <h1 class="phase-hero-title"><span>How to Use</span> This Blueprint</h1>
    <div class="phase-hero-goal">A step-by-step guide to extracting maximum value from this curriculum. Used with discipline, this blueprint delivers you to a Principal Cloud Architect role in 24 months.</div>
  </div>
  <div class="guide-container">
    ${steps.map((s,i)=>`
      <div class="guide-step reveal" style="animation-delay:${i*.08}s">
        <div class="guide-step-num">${i+1}</div>
        <div class="guide-step-content"><div class="guide-step-title">${s.title}</div><div class="guide-step-desc">${s.desc}</div></div>
      </div>`).join('')}
    <div class="pro-tips reveal">
      <div class="pro-tips-title">✦ Pro Tips from Principal Architects</div>
      ${['Build Phase projects on real cloud accounts — free tier AWS/GCP is sufficient for most exercises. Production-like environments catch problems toy setups never reveal.',
         'After Phase 4 (Cloud), create a monthly cloud spend budget alert. Learning to manage costs is itself a professional skill — FinOps is Phase 10.',
         'Time-box terminal sessions: 90-minute deep-work blocks outperform 4-hour unfocused sessions. Schedule them like meetings.',
         'Pair each phase with one real-world incident post-mortem from Netflix, Cloudflare, or GitHub. Reading how production failures actually happen accelerates your mental models.',
         'Track your GitHub contribution graph daily. Infrastructure engineers are judged by shipped code — every committed project day is a visible professional credential.'
        ].map(t=>`<div class="pro-tip-item">${t}</div>`).join('')}
    </div>
  </div>
  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>Disciplined use of this blueprint produces a Principal Cloud Architect in 24 months.</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// RENDER — ABOUT
// ────────────────────────────────────────────────────────────────
function renderAboutPage() {
  const features = [
    {icon:'🎯',title:'Principal-Engineered',desc:'Every topic mirrors the exact job requirements of a Principal Cloud/DevOps Architect at Google, AWS, Meta, or Cloudflare.'},
    {icon:'🏗️',title:'GitHub-First Portfolio',desc:'28+ production projects all pushed to GitHub with professional READMEs — a tangible portfolio senior recruiters can actually evaluate.'},
    {icon:'⚙️',title:'Unified Integration',desc:'All 14 phases wire together into one autonomous enterprise pipeline — not 14 isolated skills but one complete operational system.'},
    {icon:'🔐',title:'Security-Native',desc:'DevSecOps, HashiCorp Vault, Trivy, Falco, and Kubernetes network policies are core phases — not afterthought appendices.'},
    {icon:'⚡',title:'eBPF & Cutting Edge',desc:'Phase 13 covers eBPF and Cilium — the kernel-level networking technology replacing iptables in every major cloud-native platform.'},
    {icon:'🤖',title:'AI Infrastructure Ready',desc:'Phase 11 covers GPU provisioning, vLLM serving, vector databases, and MLflow — preparing you for the AI-scale infrastructure market.'},
    {icon:'🌐',title:'100% Free Resources',desc:'Every course link points to world-class free educational content. Zero paywalls required to complete this entire blueprint end-to-end.'},
    {icon:'🏛️',title:'Platform Engineering',desc:'Phase 12 covers Backstage and Crossplane — the emerging Platform Engineering discipline separating Senior from Principal level engineers.'}
  ];
  return `
  <div class="about-hero">
    <button class="back-btn" onclick="Router.navigate('home')" style="display:inline-flex;margin-bottom:26px">← Back to Home</button>
    <div class="phase-hero-tag" style="margin-bottom:20px">🌐 About This Platform</div>
    <h1 class="phase-hero-title" style="font-size:clamp(26px,4.5vw,50px)">
      Built for Engineers Who <span>Build, Not Click</span>
    </h1>
    <p style="font-size:15px;color:var(--text-secondary);line-height:1.7;max-width:600px;margin:16px auto 0">
      SOLO Cloud DevOps Architect Academy is not a tutorial collection. It is a precision-engineered execution system — 
      the most complete, production-grade Cloud & Infrastructure Architecture blueprint ever assembled, 
      structured to take you from zero to Principal Architect through uncompromising depth and real project delivery.
    </p>
  </div>
  <div class="about-features">
    ${features.map((f,i)=>`
      <div class="about-feature reveal" style="animation-delay:${i*.07}s">
        <span class="about-feature-icon">${f.icon}</span>
        <div class="about-feature-title">${f.title}</div>
        <div class="about-feature-desc">${f.desc}</div>
      </div>`).join('')}
  </div>
  <div style="max-width:660px;margin:0 auto;padding:0 32px 40px">
    <div class="reveal" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-xl);padding:34px;text-align:center;backdrop-filter:blur(12px)">
      <div style="font-family:var(--font-display);font-size:18px;font-weight:700;background:var(--gradient-primary);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:12px">The Mission</div>
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.75">To take any engineer from absolute zero in Cloud and DevOps — regardless of background, budget, or geography — and deliver them to the doorstep of a Principal Cloud Architect role through a curriculum that refuses to simplify, refuses to omit, and refuses to let a dashboard replace a terminal command.</p>
      <p style="font-size:11px;color:var(--text-muted);margin-top:12px;font-family:var(--font-mono)">Cloud infrastructure is the backbone of every product on Earth. You are here to architect it.</p>
    </div>
  </div>
  ${contactFormHTML()}
  <footer class="footer"><div class="footer-brand">SOLO Cloud DevOps Architect Academy</div><p>The Complete Zero-to-Principal Cloud & DevOps Master Blueprint</p><p style="margin-top:7px;font-size:10px">Execution begins now.</p></footer>`;
}

// ────────────────────────────────────────────────────────────────
// SIDEBAR
// ────────────────────────────────────────────────────────────────
function openSidebar()  { document.getElementById('sidebar').classList.add('open'); document.getElementById('sidebar-overlay').classList.add('visible'); document.getElementById('menu-toggle').classList.add('open'); document.getElementById('menu-toggle').setAttribute('aria-expanded','true'); }
function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('visible'); document.getElementById('menu-toggle').classList.remove('open'); document.getElementById('menu-toggle').setAttribute('aria-expanded','false'); }
function toggleSidebar(){ document.getElementById('sidebar').classList.contains('open') ? closeSidebar() : openSidebar(); }

// ────────────────────────────────────────────────────────────────
// THEME
// ────────────────────────────────────────────────────────────────
function setTheme(mode) {
  document.querySelectorAll('.theme-btn').forEach(b=>b.classList.remove('active'));
  const btn = document.querySelector(`[data-theme-btn="${mode}"]`); if (btn) btn.classList.add('active');
  if (mode==='light') document.documentElement.setAttribute('data-theme','light');
  else if (mode==='dark') document.documentElement.removeAttribute('data-theme');
  else { window.matchMedia('(prefers-color-scheme: dark)').matches ? document.documentElement.removeAttribute('data-theme') : document.documentElement.setAttribute('data-theme','light'); }
  localStorage.setItem('scda-theme', mode);
}
function loadTheme() { setTheme(localStorage.getItem('scda-theme')||'dark'); }

// ────────────────────────────────────────────────────────────────
// REVEAL ANIMATION
// ────────────────────────────────────────────────────────────────
function initRevealAnimation() {
  const obs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } }); }, { threshold:0.07 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ────────────────────────────────────────────────────────────────
// PARTICLE CANVAS
// ────────────────────────────────────────────────────────────────
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas'); if (!canvas) return;
  const ctx = canvas.getContext('2d'); let particles = [];
  const COLORS = ['0,230,118','56,189,248','167,139,250','251,146,60','45,212,191'];
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  function P() {
    this.reset=()=>{ this.x=Math.random()*canvas.width; this.y=Math.random()*canvas.height; this.r=Math.random()*1.3+0.3; this.vx=(Math.random()-.5)*.25; this.vy=(Math.random()-.5)*.25; this.a=Math.random()*.38+.08; this.c=COLORS[Math.floor(Math.random()*COLORS.length)]; };
    this.update=()=>{ this.x+=this.vx; this.y+=this.vy; if(this.x<0||this.x>canvas.width||this.y<0||this.y>canvas.height)this.reset(); };
    this.draw=()=>{ ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fillStyle=`rgba(${this.c},${this.a})`; ctx.fill(); };
    this.reset();
  }
  function drawLines() {
    for (let i=0;i<particles.length;i++) for (let j=i+1;j<particles.length;j++) {
      const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y, d=Math.sqrt(dx*dx+dy*dy);
      if (d<90) { ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.strokeStyle=`rgba(0,230,118,${.05*(1-d/90)})`; ctx.lineWidth=.5; ctx.stroke(); }
    }
  }
  function animate() { ctx.clearRect(0,0,canvas.width,canvas.height); particles.forEach(p=>{p.update();p.draw();}); drawLines(); requestAnimationFrame(animate); }
  resize(); particles = Array.from({length:105},()=>{ const p=new P(); return p; });
  animate(); window.addEventListener('resize', resize);
}

// ────────────────────────────────────────────────────────────────
// INIT — ALL EVENT LISTENERS BOUND ONCE at DOMContentLoaded
// ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  Router.navigate('home');
  initParticleCanvas();

  // Hamburger
  document.getElementById('menu-toggle').addEventListener('click', toggleSidebar);
  // Overlay
  document.getElementById('sidebar-overlay').addEventListener('click', closeSidebar);
  // Nav brand → home
  document.getElementById('nav-home-btn').addEventListener('click', () => Router.navigate('home'));
  // Sidebar logo → home
  document.getElementById('sidebar-home-btn').addEventListener('click', () => Router.navigate('home'));

  // Sidebar nav links
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-link').forEach(l=>l.classList.remove('active'));
      el.classList.add('active');
      Router.navigate(el.dataset.nav);
    });
  });

  // Sidebar phase buttons
  document.querySelectorAll('[data-phase-nav]').forEach(btn => {
    btn.addEventListener('click', () => Router.navigate('phase', {id: parseInt(btn.dataset.phaseNav, 10)}));
  });

  // Theme buttons
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => setTheme(btn.dataset.themeBtn));
  });

  // Escape key closes sidebar
  document.addEventListener('keydown', e => { if (e.key==='Escape') closeSidebar(); });
});
