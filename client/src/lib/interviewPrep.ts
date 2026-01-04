interface Job {
  id: number;
  title: string;
  company: string;
  category: string;
  requirements: string[];
  description: string;
}

interface UserProfile {
  fullName: string;
  experience: string;
  skills: string;
}

interface InterviewQuestion {
  question: string;
  category: string;
  suggestedAnswer: string;
  tips: string[];
}

export function generateInterviewPrep(job: Job, profile: UserProfile): {
  technicalQuestions: InterviewQuestion[];
  behavioralQuestions: InterviewQuestion[];
  companySpecific: InterviewQuestion[];
  tips: string[];
} {
  const skills = profile.skills.split(',').map(s => s.trim());
  const matchedSkills = skills.filter(skill => 
    job.requirements.some(req => req.toLowerCase().includes(skill.toLowerCase()))
  );

  // Company-specific insights
  const companyInsights: Record<string, any> = {
    "Google": {
      culture: "innovation, data-driven decisions, and user-centric design",
      values: ["Focus on the user", "Think big", "Be bold"],
      interviewStyle: "Googleyness and Leadership"
    },
    "Microsoft": {
      culture: "growth mindset, collaboration, and empowering others",
      values: ["Respect", "Integrity", "Accountability"],
      interviewStyle: "behavioral and technical problem-solving"
    },
    "Amazon": {
      culture: "customer obsession, ownership, and high standards",
      values: ["Customer Obsession", "Ownership", "Invent and Simplify"],
      interviewStyle: "Leadership Principles-based"
    },
    "Meta": {
      culture: "move fast, be bold, and build social value",
      values: ["Move Fast", "Be Bold", "Focus on Impact"],
      interviewStyle: "product sense and technical depth"
    },
    "Apple": {
      culture: "excellence, innovation, and attention to detail",
      values: ["Innovation", "Excellence", "Privacy"],
      interviewStyle: "deep technical knowledge and cultural fit"
    }
  };

  const companyInfo = companyInsights[job.company] || {
    culture: "innovation and teamwork",
    values: ["Excellence", "Collaboration", "Growth"],
    interviewStyle: "technical and behavioral"
  };

  // Technical Questions
  const technicalQuestions: InterviewQuestion[] = [
    {
      question: `Explain your experience with ${matchedSkills[0] || job.category}. How have you applied it in previous projects?`,
      category: "Technical Experience",
      suggestedAnswer: `In my previous role, I extensively worked with ${matchedSkills[0] || job.category} to ${profile.experience.split('.')[0]}. For example, I led a project where we implemented ${matchedSkills[0]} to solve [specific problem], which resulted in [measurable outcome]. I'm particularly proud of how we optimized performance by [specific technique].`,
      tips: [
        "Use the STAR method (Situation, Task, Action, Result)",
        "Provide specific metrics and outcomes",
        "Show your problem-solving process"
      ]
    },
    {
      question: `How would you approach ${job.title} challenges at scale?`,
      category: "System Design",
      suggestedAnswer: `I would start by understanding the requirements and constraints, then design a scalable architecture using ${matchedSkills.slice(0, 2).join(' and ')}. Key considerations would include performance, reliability, and maintainability. I'd implement monitoring and logging from day one to ensure we can identify and resolve issues quickly.`,
      tips: [
        "Think about scalability, reliability, and performance",
        "Discuss trade-offs in your design decisions",
        "Mention monitoring and observability"
      ]
    },
    {
      question: `Describe a complex technical problem you solved recently.`,
      category: "Problem Solving",
      suggestedAnswer: `Recently, I tackled a performance bottleneck in our application that was causing slow response times. I used profiling tools to identify the issue, which turned out to be inefficient database queries. I optimized the queries, implemented caching with ${matchedSkills.includes('Redis') ? 'Redis' : 'appropriate caching strategy'}, and reduced response time by 60%. This improved user satisfaction significantly.`,
      tips: [
        "Explain your debugging process",
        "Show how you measured success",
        "Discuss what you learned"
      ]
    }
  ];

  // Behavioral Questions
  const behavioralQuestions: InterviewQuestion[] = [
    {
      question: "Tell me about a time when you had to work with a difficult team member.",
      category: "Teamwork",
      suggestedAnswer: `In a previous project, I worked with a colleague who had strong opinions that sometimes conflicted with the team's direction. I scheduled a one-on-one conversation to understand their perspective better. I discovered they had valid concerns about code quality. We agreed on a compromise: implementing code review standards that addressed their concerns while keeping the project on track. This improved our team's code quality and strengthened our working relationship.`,
      tips: [
        "Show empathy and active listening",
        "Focus on positive outcomes",
        "Demonstrate conflict resolution skills"
      ]
    },
    {
      question: "Describe a situation where you had to meet a tight deadline.",
      category: "Time Management",
      suggestedAnswer: `We once had a critical feature that needed to be delivered in two weeks instead of the planned four. I broke down the work into smaller tasks, identified the MVP features, and coordinated with the team to parallelize work where possible. I also communicated proactively with stakeholders about scope adjustments. We delivered the core functionality on time, and the client was impressed with our ability to adapt under pressure.`,
      tips: [
        "Highlight prioritization skills",
        "Show communication with stakeholders",
        "Emphasize successful outcome"
      ]
    },
    {
      question: "Give an example of when you took initiative beyond your role.",
      category: "Leadership",
      suggestedAnswer: `I noticed our team was spending significant time on repetitive deployment tasks. Even though it wasn't part of my immediate responsibilities, I took the initiative to research and implement a CI/CD pipeline using ${matchedSkills.includes('Docker') ? 'Docker and Jenkins' : 'modern DevOps tools'}. This reduced deployment time from 2 hours to 15 minutes and freed up the team to focus on feature development. My manager recognized this contribution and it became a standard practice across the organization.`,
      tips: [
        "Show proactive problem-solving",
        "Quantify the impact of your initiative",
        "Demonstrate ownership mindset"
      ]
    }
  ];

  // Company-Specific Questions
  const companySpecific: InterviewQuestion[] = [
    {
      question: `Why do you want to work at ${job.company}?`,
      category: "Company Fit",
      suggestedAnswer: `I'm excited about ${job.company} because of your commitment to ${companyInfo.culture}. Your work on [specific product/project] particularly resonates with me because [personal connection]. I believe my experience with ${matchedSkills.slice(0, 2).join(' and ')} aligns perfectly with ${job.company}'s mission, and I'm eager to contribute to [specific team/product]. The ${job.title} role offers the perfect opportunity to grow while making meaningful impact.`,
      tips: [
        "Research the company's recent projects and news",
        "Connect your values with company values",
        "Be specific about what excites you"
      ]
    },
    {
      question: `How do you embody ${job.company}'s value of "${companyInfo.values[0]}"?`,
      category: "Cultural Fit",
      suggestedAnswer: `${companyInfo.values[0]} resonates deeply with me. In my previous role, I demonstrated this by [specific example]. For instance, when working on [project], I prioritized [specific action related to value], which resulted in [positive outcome]. I believe this aligns with how ${job.company} approaches [relevant aspect of business].`,
      tips: [
        "Research company values beforehand",
        "Provide concrete examples",
        "Show genuine alignment"
      ]
    },
    {
      question: `What do you know about ${job.company}'s ${job.category} practices?`,
      category: "Company Knowledge",
      suggestedAnswer: `I've been following ${job.company}'s work in ${job.category} closely. I'm particularly impressed by [specific technology/approach] that you use. I read about [recent blog post/conference talk/product launch] and found the approach to [specific technical aspect] innovative. I'm excited about the opportunity to contribute to this work and learn from the talented team at ${job.company}.`,
      tips: [
        "Read company engineering blogs",
        "Follow company tech talks and conferences",
        "Show genuine interest in their technical work"
      ]
    }
  ];

  // General Interview Tips
  const tips: string[] = [
    `Research ${job.company}'s recent news, products, and engineering blog posts`,
    `Prepare 3-5 questions to ask the interviewer about the team, projects, and culture`,
    `Practice explaining your projects using the STAR method`,
    `Review ${matchedSkills.slice(0, 3).join(', ')} concepts and be ready for technical deep-dives`,
    `Prepare examples that demonstrate ${companyInfo.values.join(', ')}`,
    `Be ready to discuss trade-offs in your technical decisions`,
    `Show enthusiasm and curiosity about the role and company`,
    `Follow up with a thank-you email within 24 hours`,
    `Be honest about what you don't know and show willingness to learn`,
    `Dress appropriately for ${job.company}'s culture (research company dress code)`
  ];

  return {
    technicalQuestions,
    behavioralQuestions,
    companySpecific,
    tips
  };
}
