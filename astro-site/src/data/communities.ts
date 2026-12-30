
export interface CommunityLink { label: string; url: string; color: string; }
export interface Community {
  name: string; city: string; description: string; tagline?: string;
  role: string; period: string; members?: string; links: CommunityLink[];
  gradient: string; featured: boolean;
}

export const communities: Community[] = [
  {
    "name": "CLOUDxAI Conference 2026",
    "city": "Bengaluru",
    "description": "Bringing together engineers, AI and application developers, platform teams, and cloud practitioners who are building the next phase of cloud-native evolution, where automation begins to think for itself. Meet and hear from well-known speakers, leading brands, and engineering teams driving real innovation.",
    "tagline": "When a machine learns, the cloud starts to think.",
    "role": "Conference Organizer",
    "period": "Jan 2026 - Present",
    "links": [
      {
        "label": "Conference Website",
        "url": "https://cloudxai.dev",
        "color": "teal"
      }
    ],
    "gradient": "from-teal-500 to-blue-600",
    "featured": true
  },
  {
    "name": "HashiCorp User Group Bengaluru",
    "city": "Bengaluru",
    "description": "Organizing and leading Bengaluru's HashiCorp User Group, building a thriving community of DevOps engineers, platform engineers, and cloud enthusiasts. Quarterly technical meetups on Terraform, Vault, Consul, and the HashiCorp ecosystem.",
    "role": "Co-Organizer",
    "period": "Aug 2025 - Present",
    "members": "800+",
    "links": [
      {
        "label": "Meetup",
        "url": "https://www.meetup.com/hug-bangalore",
        "color": "red"
      }
    ],
    "gradient": "from-violet-500 to-purple-500",
    "featured": false
  },
  {
    "name": "Cloud Computing Circle (C3)",
    "city": "Bengaluru",
    "description": "A vibrant community of cloud-native enthusiasts in Bengaluru. We meet regularly to discuss Kubernetes, containers, and cloud technologies.",
    "role": "Organizer",
    "period": "Jul 2025 - Present",
    "members": "5000+",
    "links": [
      {
        "label": "Luma",
        "url": "https://lu.ma/cloudevents",
        "color": "blue"
      },
      {
        "label": "All Links",
        "url": "https://c3meetup.taplink.bio",
        "color": "slate"
      }
    ],
    "gradient": "from-orange-500 to-red-500",
    "featured": false
  },
  {
    "name": "Cloud Native Kolkata",
    "city": "Kolkata",
    "description": "CNCF community chapter for Kolkata, bringing cloud-native technologies and Kubernetes knowledge to eastern India.",
    "role": "Organizer",
    "period": "Jul 2025 - Present",
    "members": "500+",
    "links": [
      {
        "label": "CNCF Community",
        "url": "https://community.cncf.io/cloud-native-kolkata/",
        "color": "blue"
      }
    ],
    "gradient": "from-blue-500 to-cyan-500",
    "featured": false
  },
  {
    "name": "KSUG.AI – KubeSmart & AI User Group",
    "city": "Pan-India",
    "description": "A thriving community focused on Kubernetes, multi-cloud architectures, and AI/ML workloads. Bringing together developers, architects, platform engineers, and innovators from across India to share knowledge and best practices in cloud-native technologies.",
    "role": "Organizer",
    "period": "Dec 2024 - Jul 2025",
    "members": "400+",
    "links": [
      {
        "label": "KSUG.AI",
        "url": "https://ksug.ai",
        "color": "blue"
      }
    ],
    "gradient": "from-pink-500 to-rose-500",
    "featured": false
  },
  {
    "name": "Cloud Native Mumbai",
    "city": "Mumbai",
    "description": "CNCF community chapter for Mumbai, fostering cloud-native adoption in the financial capital of India.",
    "role": "Co-Organizer",
    "period": "2024 - Present",
    "members": "300+",
    "links": [
      {
        "label": "CNCF Community",
        "url": "https://community.cncf.io/cloud-native-mumbai-city/",
        "color": "blue"
      }
    ],
    "gradient": "from-emerald-500 to-teal-500",
    "featured": false
  },
  {
    name: 'KubeAuto Day',
    city: 'Worldwide',
    role: 'Organizer',
    period: '2026',
    description: 'KubeAuto Day brings together communities in Mumbai, Yokohama and Salt Lake City. I helped organise the Mumbai edition and spoke in Yokohama. We bring Kubernetes practitioners together to explore AI, automation and the everyday work of operating clusters.',
    links: [{label:'kubeauto.day',url:'https://kubeauto.day/',color:'teal'}],
    gradient: 'from-teal-500 to-blue-600',
    featured:false,
  },
];
