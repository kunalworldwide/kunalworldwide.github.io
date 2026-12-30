
export interface Certification {
  name: string; issuer: string; issuedDate: string; expiryDate?: string;
  expired: boolean; credentialId?: string; logo?: string; skills?: string[];
}

export const certifications: Certification[] = [
  {
    "name": "APA Heroes",
    "issuer": "Cast AI",
    "issuedDate": "Sep 2025",
    "expired": false,
    "credentialId": "1565cfbd-635b-432c-b240-e34218674124",
    "logo": "/castai_apa_hero.png"
  },
  {
    "name": "FinOps Certified Engineer",
    "issuer": "FinOps Foundation",
    "issuedDate": "Aug 2025",
    "expiryDate": "Aug 2027",
    "expired": false,
    "credentialId": "6vgh7d7outig",
    "logo": "/finops-certified-engineer.png"
  },
  {
    "name": "Microsoft Certified: DevOps Engineer Expert",
    "issuer": "Microsoft",
    "issuedDate": "May 2023",
    "expiryDate": "May 2026",
    "expired": false,
    "logo": "/microsoft-certified-expert-badge.svg"
  },
  {
    "name": "Microsoft Certified: Azure Solutions Architect Expert",
    "issuer": "Microsoft",
    "issuedDate": "Dec 2024",
    "expiryDate": "Dec 2026",
    "expired": false,
    "logo": "/microsoft-certified-expert-badge.svg"
  },
  {
    "name": "Microsoft Certified: Azure Network Engineer Associate",
    "issuer": "Microsoft",
    "issuedDate": "Nov 2023",
    "expiryDate": "Nov 2026",
    "expired": false,
    "logo": "/microsoft-certified-associate-badge.svg"
  },
  {
    "name": "Microsoft Certified: Azure Fundamentals",
    "issuer": "Microsoft",
    "issuedDate": "Jun 2021",
    "expired": false,
    "logo": "/microsoft-certified-fundamentals-badge.svg"
  },
  {
    "name": "Google IT Automation with Python Specialization",
    "issuer": "Google",
    "issuedDate": "Mar 2021",
    "expired": false,
    "credentialId": "3YZM73582DVS",
    "logo": "/google-it-automation.png"
  },
  {
    "name": "Cybersecurity",
    "issuer": "Alien Brains",
    "issuedDate": "Sep 2020",
    "expired": false,
    "credentialId": "ISB00120024000014"
  },
  {
    "name": "Kusto Detective Agency - Complete",
    "issuer": "Microsoft",
    "issuedDate": "Jun 2024",
    "expired": false,
    "logo": "/kusto-complete-badge.png"
  },
  {
    "name": "Kusto Detective Agency - Case #1 Badge",
    "issuer": "Microsoft",
    "issuedDate": "Jun 2024",
    "expired": false,
    "logo": "/kusto-case1-badge.png"
  },
  {
    "name": "Kusto Detective Agency - Case #2 Badge",
    "issuer": "Microsoft",
    "issuedDate": "Jun 2024",
    "expired": false,
    "logo": "/kusto_case2_logo.png"
  },
  {
    "name": "Kusto Detective Agency - Case #3 Badge",
    "issuer": "Microsoft",
    "issuedDate": "Jun 2024",
    "expired": false,
    "logo": "/kusto-case3-badge.png"
  },
  {
    "name": "Kusto Detective Agency - Case #4 Badge",
    "issuer": "Microsoft",
    "issuedDate": "Jun 2024",
    "expired": false,
    "logo": "/kusto-case4-badge.png"
  },
  {
    "name": "HashiCorp Certified: Terraform Associate (003)",
    "issuer": "HashiCorp",
    "issuedDate": "Jun 2023",
    "expiryDate": "Jun 2025",
    "expired": true,
    "skills": [
      "Terraform"
    ],
    "logo": "/terraform-associate-badge.png"
  },
  {
    "name": "Microsoft Certified: Azure Security Engineer Associate",
    "issuer": "Microsoft",
    "issuedDate": "Jan 2025",
    "expired": true,
    "logo": "/microsoft-certified-associate-badge.svg",
    "skills": [
      "Microsoft Azure",
      "Security",
      "Network Security"
    ]
  },
  {
    "name": "Microsoft Certified: Azure Developer Associate",
    "issuer": "Microsoft",
    "issuedDate": "Sep 2021",
    "expired": true,
    "logo": "/microsoft-certified-associate-badge.svg"
  },
  {
    "name": "Microsoft Certified: Azure Administrator Associate",
    "issuer": "Microsoft",
    "issuedDate": "Jul 2021",
    "expired": true,
    "logo": "/microsoft-certified-associate-badge.svg"
  },
  {
    "name": "NSE 1 Network Security Associate",
    "issuer": "Fortinet",
    "issuedDate": "Oct 2020",
    "expiryDate": "Oct 2022",
    "expired": true,
    "credentialId": "TeaQajK883",
    "logo": "/nse1-badge.jpeg"
  },
  {
    "name": "NSE 2 Network Security Associate",
    "issuer": "Fortinet",
    "issuedDate": "Oct 2020",
    "expiryDate": "Oct 2022",
    "expired": true,
    "credentialId": "rhRnRbVmAY",
    "logo": "/nse2-badge.jpeg"
  }
];
