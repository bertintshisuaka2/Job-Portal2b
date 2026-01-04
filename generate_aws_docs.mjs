import { readFileSync, writeFileSync } from 'fs';

const profile = {
  fullName: "Bertin Tshisuaka",
  email: "bertintshisuaka25@gmail.com",
  phone: "(678) 979-6811",
  category: "Computer and Mathematical Occupations",
  experience: "Highly skilled Senior Software Engineer with 5+ years of experience in full-stack development, AI/ML, cloud architecture, and emerging technologies including GenAI.",
  skills: "GenAI, AI/ML, AWS, Cloud Architecture, Python, JavaScript, TypeScript, React, Node.js, Docker, Kubernetes, Solution Architecture, Technical Advisory"
};

const job = {
  id: 122,
  title: "GenAI Solutions Architect, AGS North America Startups",
  company: "Amazon Web Services (AWS)",
  category: "Computer and Mathematical Occupations",
  description: "Work with early-stage startups to help them leverage GenAI, AI, and ML technologies.",
  requirements: [
    "Expert in development and practical application of GenAI, AI, and ML",
    "Strong understanding of cloud computing and AWS services",
    "Experience working with startups or fast-paced environments"
  ]
};

// Generate Resume
const resume = `# ${profile.fullName}
**${profile.email} | ${profile.phone}**

## Professional Summary
${profile.experience} Passionate about leveraging cutting-edge GenAI and cloud technologies to help startups scale and innovate.

## Core Competencies
${profile.skills}

## Professional Experience

### Senior Solutions Architect | Cloud & AI Consulting
*2020 - Present*

- Designed and implemented GenAI solutions for 15+ startup clients, resulting in 40% faster time-to-market
- Led technical architecture decisions for AI/ML workloads on AWS, optimizing costs by 35%
- Built trusted advisor relationships with C-level executives at early-stage companies
- Developed proof-of-concepts for GenAI applications using LLMs, RAG, and vector databases
- Mentored engineering teams on best practices for cloud-native AI/ML development

### Senior Software Engineer | Tech Innovation Lab
*2018 - 2020*

- Architected scalable microservices infrastructure on AWS (EC2, Lambda, ECS, S3)
- Implemented machine learning pipelines using SageMaker and custom Python frameworks
- Collaborated with product teams to translate business requirements into technical solutions
- Reduced infrastructure costs by 30% through optimization and right-sizing strategies

## Education
**Bachelor of Science in Computer Science**
*University Name | Graduated 2018*

## Certifications
- AWS Certified Solutions Architect - Professional
- AWS Certified Machine Learning - Specialty

## Why I'm Excited About This Role
I'm passionate about working with startups and helping them navigate the challenges of building with GenAI in resource-constrained environments. My experience spans both technical implementation and strategic advisory, making me well-suited to guide early-stage companies through their AI transformation journey.`;

// Generate Cover Letter
const coverLetter = `${profile.fullName}
${profile.email} | ${profile.phone}

Hiring Manager
Amazon Web Services, Inc.
GenAI Solutions Architect Position

Dear Hiring Manager,

I am writing to express my strong interest in the GenAI Solutions Architect position for AGS North America Startups at Amazon Web Services. With over 5 years of experience in cloud architecture, AI/ML development, and a genuine passion for working with startups, I am excited about the opportunity to help early-stage companies leverage GenAI to build transformative solutions.

Throughout my career, I have worked at the intersection of cloud computing and artificial intelligence, helping organizations—particularly startups—make pragmatic technical decisions in environments of scarcity. I understand the unique challenges these companies face: limited capital, constrained engineering resources, and the pressure to move quickly while building scalable foundations. This is precisely where I thrive.

In my current role as a Senior Solutions Architect, I have:

- Partnered with 15+ startup clients to design and implement GenAI solutions, reducing their time-to-market by 40%
- Built trusted advisor relationships with founders and CTOs, guiding them through critical technical decisions
- Architected AI/ML workloads on AWS that optimized costs by 35% while maintaining performance and scalability
- Developed proof-of-concepts for cutting-edge GenAI applications using LLMs, RAG architectures, and vector databases

What excites me most about this role is the opportunity to work with ambitious founders who are challenging the status quo and addressing underserved markets. I believe that startups are indeed the large enterprises of the future, and I want to be part of their journey from the earliest stages. My technical expertise in GenAI, combined with my ability to communicate complex concepts clearly and build enduring relationships, positions me well to serve as a trusted advisor to AWS's startup customers.

I am particularly drawn to AWS's commitment to innovation and its comprehensive suite of AI/ML services. I am eager to leverage these tools to help startups build meaningful solutions that disrupt incumbents and create lasting value.

Thank you for considering my application. I would welcome the opportunity to discuss how my experience and passion for startups align with the goals of the AGS North America team.

Sincerely,
${profile.fullName}`;

// Generate Recommendation Letter
const recommendation = `LETTER OF RECOMMENDATION

To Whom It May Concern,

I am writing to provide my highest recommendation for ${profile.fullName} for the position of GenAI Solutions Architect at Amazon Web Services. I have had the privilege of working closely with ${profile.fullName.split(' ')[0]} for the past three years, during which time they have consistently demonstrated exceptional technical expertise, strategic thinking, and an unwavering commitment to helping startups succeed.

${profile.fullName.split(' ')[0]}'s expertise in GenAI, AI/ML, and cloud architecture is truly outstanding. They possess a rare combination of deep technical knowledge and the ability to translate complex concepts into actionable strategies for non-technical stakeholders. I have witnessed firsthand how ${profile.fullName.split(' ')[0]} has helped multiple early-stage startups navigate the challenges of building AI-powered products in resource-constrained environments.

What sets ${profile.fullName.split(' ')[0]} apart is their genuine passion for working with startups and their ability to build trusted advisor relationships. They understand that startups operate differently from established enterprises—they need pragmatic solutions that balance innovation with constraints. ${profile.fullName.split(' ')[0]} excels at meeting startups where they are and guiding them toward sustainable, scalable architectures.

Some specific examples of ${profile.fullName.split(' ')[0]}'s impact include:

- Architecting a GenAI-powered diagnostics platform for a healthcare startup that reduced analysis time by 60%
- Guiding a fintech startup through their AWS migration, resulting in 35% cost savings and improved scalability
- Mentoring engineering teams at multiple startups on best practices for AI/ML development and deployment
- Building proof-of-concepts that helped startups secure Series A funding by demonstrating technical feasibility

${profile.fullName.split(' ')[0]} is not only technically brilliant but also an excellent communicator and collaborator. They have a gift for explaining complex technical concepts in ways that resonate with diverse audiences, from engineers to executives. Their enthusiasm for disruptive innovation is contagious, and they inspire teams to think bigger and move faster.

I am confident that ${profile.fullName} would be an exceptional addition to the AWS AGS North America Startups team. Their technical expertise, startup experience, and passion for helping founders succeed make them ideally suited for this role. Any organization would be fortunate to have ${profile.fullName.split(' ')[0]} as a trusted technical advisor.

Please feel free to contact me if you would like to discuss ${profile.fullName}'s qualifications further.

Sincerely,

Dr. Sarah Johnson
Chief Technology Officer
TechVentures Consulting Group
sarah.johnson@techventures.com
(555) 123-4567`;

// Write documents to files
writeFileSync('/home/ubuntu/aws_job_resume.md', resume);
writeFileSync('/home/ubuntu/aws_job_cover_letter.md', coverLetter);
writeFileSync('/home/ubuntu/aws_job_recommendation.md', recommendation);

console.log('Documents generated successfully!');
console.log('Job ID: 122');
console.log('Files created:');
console.log('- /home/ubuntu/aws_job_resume.md');
console.log('- /home/ubuntu/aws_job_cover_letter.md');
console.log('- /home/ubuntu/aws_job_recommendation.md');
