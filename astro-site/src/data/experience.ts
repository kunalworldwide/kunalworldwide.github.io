
export interface Experience {
  role: string; company: string; period: string; duration: string;
  location: string; type: string; description: string;
  highlights: string[]; skills: string[]; current: boolean; logo?: string;
}
export interface Education { degree: string; institution: string; description: string; }
export interface Skill { name: string; icon: string; category: string; }

export const experience: Experience[] = [
  {
    "role": "Developer Advocate - APAC",
    "company": "CAST AI",
    "period": "Jul 2025 - Present",
    "duration": "7 mos",
    "location": "Bengaluru, Karnataka, India",
    "type": "Remote",
    "description": "Advocating for Kubernetes optimization and cloud cost management solutions across APAC region.",
    "highlights": [],
    "skills": [
      "Kubernetes",
      "Cloud Cost Optimization",
      "Developer Relations",
      "FinOps"
    ],
    "current": true,
    "logo": "/logos/castai.svg"
  },
  {
    "role": "Sr DevOps Engineer",
    "company": "Cyncly",
    "period": "Mar 2024 - Jul 2025",
    "duration": "1 yr 5 mos",
    "location": "Bengaluru, Karnataka, India",
    "type": "Hybrid",
    "description": "Enterprise Cloud Architecture (Azure Focus)",
    "highlights": [
      "Architected zero-downtime deployment frameworks supporting 30+ microservices across 3 continents, reducing production incidents by 72%",
      "Blue-green deployment implementation for 15 core APIs",
      "Multi-region AKS cluster configuration with auto-failover",
      "Terraform-driven infrastructure provisioning (100% IaC adoption)",
      "Led Entra ID authentication integration for 3 customer-facing applications handling 2M+ MAU, achieving SOC2 compliance",
      "RBAC implementation across 200+ service principals",
      "Conditional access policies reduced unauthorized access attempts by 84%",
      "Secrets management via Azure Key Vault integration",
      "Reduced lead time for changes from 14 days to 4 hours through 30+ CI/CD pipelines",
      "Parallelized testing frameworks cutting build times by 50%",
      "Automated canary analysis with Prometheus/Grafana dashboards",
      "Self-service deployment portals for QA teams",
      "Infrastructure cost optimization: Right-sizing 150+ VMs, Spot instances for batch processing, Cold storage archival reducing Blob costs by 38%"
    ],
    "skills": [
      "Kubernetes",
      "Architecture",
      "Azure DevOps",
      "Terraform",
      "Microsoft Azure",
      "CI/CD"
    ],
    "current": false,
    "logo": "/logos/cyncly.svg"
  },
  {
    "role": "DevOps Lead",
    "company": "Tiger Analytics",
    "period": "Jul 2022 - Mar 2024",
    "duration": "1 yr 9 mos",
    "location": "Bengaluru, Karnataka, India",
    "type": "Remote",
    "description": "Led DevOps initiatives for data analytics platforms.",
    "highlights": [
      "Initiated ETL pipeline automation to speed up deployment cycles, improving efficiency",
      "Introduced CI/CD automation in Europe, halving manual deployment efforts and enhancing productivity",
      "Implemented microservice architecture on Azure, cutting Databricks costs by 35% for a global CPG brand",
      "Developed simplified infrastructure deployment solution using Azure DevOps and Terraform",
      "Upgraded CI/CD processes for Databricks, Data Factory, Synapse Analytics, and Power BI, prioritizing security",
      "Supported junior engineers through mentorship and creation of learning materials",
      "Crafted and shared architecture diagrams to simplify complex solutions"
    ],
    "skills": [
      "Linux System Administration",
      "Build Automation",
      "Cross-functional Team Leadership",
      "HashiCorp Vault",
      "Cloud Automation",
      "DevSecOps",
      "GitOps",
      "Shell Scripting",
      "CI/CD",
      "IaaS"
    ],
    "current": false,
    "logo": "/logos/tiger-analytics.svg"
  },
  {
    "role": "Cloud Administrator",
    "company": "NSDL e-Governance Infrastructure Limited",
    "period": "Nov 2020 - Jul 2022",
    "duration": "1 yr 9 mos",
    "location": "Bengaluru, Karnataka, India",
    "type": "On-site",
    "description": "Managed cloud infrastructure for e-governance platforms.",
    "highlights": [],
    "skills": [
      "Shell Scripting",
      "CI/CD"
    ],
    "current": false,
    "logo": "/logos/nsdl.svg"
  },
  {
    "role": "Datacenter Administrator",
    "company": "Wipro Limited",
    "period": "Nov 2019 - Nov 2020",
    "duration": "1 yr 1 mo",
    "location": "Bengaluru, Karnataka, India",
    "type": "On-site",
    "description": "Managed datacenter operations and infrastructure.",
    "highlights": [],
    "skills": [
      "Shell Scripting",
      "Reporting"
    ],
    "current": false,
    "logo": "/logos/wipro.svg"
  },
  {
    "role": "System Engineer",
    "company": "Precision Infomatic (M) Private Limited",
    "period": "Oct 2017 - Nov 2019",
    "duration": "2 yrs 2 mos",
    "location": "Greater Kolkata Area",
    "type": "On-site",
    "description": "Started career in system engineering.",
    "highlights": [],
    "skills": [
      "Shell Scripting"
    ],
    "current": false,
    "logo": "/logos/precision.svg"
  }
];
export const education: Education[] = [
  {
    "degree": "Master's in Data Science",
    "institution": "University of Liverpool",
    "description": "Advanced studies in data science and ML."
  },
  {
    "degree": "PG in Data Science",
    "institution": "IIIT Bangalore",
    "description": "Specialized data science program."
  },
  {
    "degree": "B.Tech in ECE",
    "institution": "MAKAUT, West Bengal",
    "description": "Electronics and Communication Engineering."
  }
];
export const skills: Skill[] = [
  {
    "name": "Kubernetes",
    "icon": "☸️",
    "category": "Containers"
  },
  {
    "name": "Docker",
    "icon": "🐳",
    "category": "Containers"
  },
  {
    "name": "AKS",
    "icon": "☁️",
    "category": "Containers"
  },
  {
    "name": "Helm",
    "icon": "⎈",
    "category": "Containers"
  },
  {
    "name": "Azure",
    "icon": "☁️",
    "category": "Cloud"
  },
  {
    "name": "AWS",
    "icon": "🌩️",
    "category": "Cloud"
  },
  {
    "name": "GCP",
    "icon": "🌐",
    "category": "Cloud"
  },
  {
    "name": "Terraform",
    "icon": "🏗️",
    "category": "IaC"
  },
  {
    "name": "Pulumi",
    "icon": "📦",
    "category": "IaC"
  },
  {
    "name": "ARM Templates",
    "icon": "📋",
    "category": "IaC"
  },
  {
    "name": "Azure DevOps",
    "icon": "🔄",
    "category": "CI/CD"
  },
  {
    "name": "GitHub Actions",
    "icon": "⚡",
    "category": "CI/CD"
  },
  {
    "name": "ArgoCD",
    "icon": "🎯",
    "category": "CI/CD"
  },
  {
    "name": "Databricks",
    "icon": "📊",
    "category": "Data"
  },
  {
    "name": "Synapse",
    "icon": "🔗",
    "category": "Data"
  },
  {
    "name": "Data Factory",
    "icon": "🏭",
    "category": "Data"
  },
  {
    "name": "Entra ID",
    "icon": "🔐",
    "category": "Security"
  },
  {
    "name": "Key Vault",
    "icon": "🔑",
    "category": "Security"
  },
  {
    "name": "OPA",
    "icon": "📜",
    "category": "Security"
  },
  {
    "name": "Prometheus",
    "icon": "📈",
    "category": "Monitoring"
  },
  {
    "name": "Grafana",
    "icon": "📉",
    "category": "Monitoring"
  },
  {
    "name": "Python",
    "icon": "🐍",
    "category": "Languages"
  },
  {
    "name": "Go",
    "icon": "🔷",
    "category": "Languages"
  },
  {
    "name": "Bash",
    "icon": "💻",
    "category": "Languages"
  },
  {
    "name": "TypeScript",
    "icon": "📘",
    "category": "Languages"
  }
];
