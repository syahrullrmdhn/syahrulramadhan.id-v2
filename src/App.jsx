import React from "react";
import avatar from "./assets/avatar.png";

/* ======================
   DATA
====================== */

const LINKS = [
  { label: "Email", href: "mailto:syahrulrmdhn.0911@gmail.com" },
  { label: "GitHub", href: "https://github.com/syahrullrmdhn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rull911/" },
  { label: "Resume", href: "/syahrulramadhan-resume.pdf" },
];

const FOCUS_AREAS = [
  {
    title: "Infrastructure & Networking",
    desc: "Designing and operating LAN/WAN, routing, VPN, and hybrid infrastructure in production environments.",
    tags: [
      "BGP",
      "OSPF",
      "VLAN",
      "MikroTik",
      "Cisco",
      "Juniper",
      "Ruijie",
      "Ubiquiti",
      "Linux",
    ],
  },
  {
    title: "Observability & Monitoring",
    desc: "Building monitoring and alerting systems focused on availability, latency, and fast incident response.",
    tags: [
      "Zabbix",
      "Grafana",
      "PRTG",
      "Nagios",
      "Prometheus",
      "Netdata",
      "Smokeping",
      "Uptime Kuma",
    ],
  },
  {
    title: "Automation & Scripting",
    desc: "Reducing operational overhead through scripting, configuration management, and automation.",
    tags: [
      "Bash",
      "Python",
      "AWK",
      "SED",
      "Ansible",
      "Cron",
      "Git",
      "CI/CD",
    ],
  },
  {
    title: "Platform, Containers & Virtualization",
    desc: "Operating containerized workloads and virtualized infrastructure supporting production systems.",
    tags: [
      "Docker",
      "Docker Compose",
      "Kubernetes (Training)",
      "Proxmox VE",
      "VMware ESXi",
      "vCenter",
      "KVM",
      "QEMU",
    ],
  },
];

const ADVANCED_AREAS = [
  {
    title: "Security & Compliance",
    items: [
      "Firewall configuration (iptables, nftables, firewalld)",
      "Intrusion detection and prevention (Snort, Suricata)",
      "System hardening based on CIS Benchmarks",
      "Access control (ACLs) and certificate management (Let’s Encrypt, OpenSSL)",
    ],
  },
  {
    title: "Linux System Administration",
    items: [
      "Ubuntu Server, Debian, FreeBSD, CentOS, Rocky Linux, AlmaLinux",
      "System hardening, kernel tuning, and performance optimization",
      "Service management (systemd) and package management (APT, YUM, DNF)",
      "SELinux, AppArmor, Fail2ban, UFW",
    ],
  },
  {
    title: "DNS Infrastructure & Security",
    items: [
      "Authoritative and recursive DNS operations",
      "PowerDNS, BIND9, Unbound, Knot DNS",
      "DNSSEC, RPZ, AXFR/IXFR, DNS load balancing",
      "DNS filtering, TrustPositif integration, AdGuard Home",
    ],
  },
];

/* ======================
   COMPONENTS
====================== */

function Section({ title, children }) {
  return (
    <section className="mt-24">
      <h2 className="mb-6 text-xs uppercase tracking-widest text-neutral-400">
        {title}
      </h2>
      {children}
    </section>
  );
}

function FocusCard({ title, desc, tags }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5 hover:bg-white/10 transition">
      <h3 className="text-sm font-semibold text-neutral-100">{title}</h3>
      <p className="mt-2 text-sm text-neutral-300 leading-relaxed">{desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-neutral-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function ListCard({ title, items }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5">
      <h3 className="mb-3 text-sm font-semibold text-neutral-100">{title}</h3>
      <ul className="space-y-2 text-sm text-neutral-300">
        {items.map((item) => (
          <li key={item} className="leading-relaxed">
            • {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ======================
   APP
====================== */

export default function App() {
  return (
    <div className="min-h-screen text-neutral-200">
      <main className="mx-auto max-w-3xl px-6 py-20">

        {/* HERO */}
        <header className="mb-28">
          <img
            src={avatar}
            alt="Syahrul Ramadhan"
            className="mb-6 h-14 w-14 rounded-full border border-white/20 object-cover"
          />

          <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-100">
            Syahrul Ramadhan
          </h1>

          <p className="mt-4 max-w-xl text-neutral-300 leading-relaxed">
            Infrastructure & Network Engineer building reliable,
            observable, and automated production systems.
          </p>

          <p className="mt-3 text-sm text-neutral-400">
            MTCNA • MTCRE • MTCINE
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/20"
              >
                {l.label}
              </a>
            ))}
          </div>
        </header>

        {/* ABOUT */}
        <Section title="About">
          <p className="max-w-2xl text-neutral-300 leading-relaxed">
            I have 3+ years of hands-on experience designing and operating
            hybrid infrastructure across on-premise and cloud environments.
            My work focuses on networking, system reliability,
            and operational automation.
          </p>
        </Section>

        {/* CORE FOCUS */}
        <Section title="What I Work With">
          <div className="grid gap-6 sm:grid-cols-2">
            {FOCUS_AREAS.map((item) => (
              <FocusCard key={item.title} {...item} />
            ))}
          </div>
        </Section>

        {/* ADVANCED */}
        <Section title="Systems & Operations">
          <div className="grid gap-6 sm:grid-cols-2">
            {ADVANCED_AREAS.map((area) => (
              <ListCard key={area.title} {...area} />
            ))}
          </div>
        </Section>

        {/* PERSONAL */}
        <Section title="A bit more">
          <p className="max-w-2xl text-neutral-300 leading-relaxed">
            I like simple things, but I’m serious about technology.
            I believe the best way to learn is through hands-on experimentation.
            Outside the tech world, I recharge with a plate of warm{" "}
            <em>pecel lele</em> and a slightly chaotic playlist—ranging from
            pop and punk to the occasional dangdut.
          </p>
        </Section>

        {/* FOOTER */}
        <footer className="mt-32 border-t border-white/10 pt-6 text-xs text-neutral-400 flex justify-between">
          <span>© {new Date().getFullYear()} Syahrul R.</span>
          <span>Jakarta, Indonesia</span>
        </footer>

      </main>
    </div>
  );
}
