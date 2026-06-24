export const experience = [
  {
    company: 'Sysquare Technologies',
    role: 'Software Engineer',
    period: 'Jan 2024 – Present',
    location: 'Jaipur, India',
    projects: [
      {
        name: 'Auto Knowledge',
        tags: ['Spring Boot', 'Apache Lucene', 'Qdrant', 'Oracle SQL', 'GWT'],
        bullets: [
          'Upgraded Apache Lucene v5 → v10 with zero downtime; achieved 10% faster query performance via advanced analyzers',
          'Engineered a RAG pipeline with FastEmbed & Qdrant enabling context-aware semantic search for grounded LLM responses',
          'Reduced data sanity scheduler execution from 3 hours to under 2 minutes (99% improvement) on an 8M+ record database',
          'Shared backend libraries for DB pooling, caching, and SQL abstraction cut code duplication by 30–40%',
        ],
      },
      {
        name: 'Ellis Island Honor Society (EIHS)',
        tags: ['Spring Boot', 'jOOQ', 'AWS S3', 'CloudFront', 'Lambda'],
        bullets: [
          'Built modular backend services with jOOQ for type-safe SQL, eliminating runtime query errors via compile-time safety',
          'Architected scalable media pipeline: S3 storage → event-driven Lambda thumbnail generation → CloudFront delivery',
          'Improved core API response times by 72% via caching, parallel processing, and SQL tuning',
          'Designed i18n architecture using Dockerized LibreTranslate — up to 5× faster translations',
        ],
      },
      {
        name: 'My Auctions',
        tags: ['Spring Boot', 'Nginx', 'Docker', 'ELK Stack', 'Redis'],
        bullets: [
          'Deployed a Dockerized ELK (Filebeat, Logstash, Elasticsearch, Kibana) pipeline for real-time distributed system visibility',
          'Integrated Nginx WebDAV via Sardine library, reducing manual upload failures and accelerating deployments',
          'Used Redis for caching and async processing; ensured high-performance scalability during peak auction traffic',
          'Mentored Java engineering cohorts through technical assessments and structured project frameworks',
        ],
      },
    ],
  },
]

export const education = [
  {
    institution: 'Manipal University Jaipur',
    degree: 'Master of Computer Applications',
    gpa: '9.40 CGPA',
    period: 'Jun 2022 – Jun 2024',
    location: 'Jaipur, India',
  },
]

export const skills = {
  Languages: ['Java', 'TypeScript', 'Golang', 'SQL', 'Bash'],
  'Frameworks & Libraries': ['Spring Boot', 'REST APIs', 'Apache Lucene', 'jOOQ', 'Selenium', 'Jsoup', 'JavaParser'],
  'Databases & Stores': ['PostgreSQL', 'Elasticsearch', 'Redis', 'Oracle SQL', 'MySQL', 'RabbitMQ', 'Qdrant'],
  'DevOps & Cloud': ['Docker', 'AWS', 'Nginx', 'ELK Stack', 'Git', 'Gradle', 'Maven'],
}

export const contact = {
  email: 'ayushrawat3338@gmail.com',
  github: 'https://github.com/ayushsrawat',
  linkedin: 'https://linkedin.com/in/theayushr',
}
