// Cover letter generator utility

interface Job {
  id: number;
  title: string;
  company: string;
  description: string;
  requirements: string[];
  benefits: string[];
  category: string;
  location: string;
  salary: string;
}

interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  experience: string;
  skills: string;
}

export function generateCoverLetter(resumeData: ResumeData, job: Job): string {
  const { fullName, email, phone, experience, skills } = resumeData;
  const { title, company, description, requirements, category } = job;
  
  // Extract key skills from resume that match job requirements
  const matchingSkills = extractMatchingSkills(skills, requirements);
  
  // Generate personalized opening
  const opening = generateOpening(fullName, email, title, company);
  
  // Generate body paragraphs
  const whyCompany = generateWhyCompany(company, category);
  const qualifications = generateQualifications(experience, skills, matchingSkills, requirements);
  const valueProposition = generateValueProposition(title, company, matchingSkills);
  
  // Generate closing
  const closing = generateClosing(fullName, email, phone);
  
  // Combine all sections
  return `${opening}

${whyCompany}

${qualifications}

${valueProposition}

${closing}`;
}

function extractMatchingSkills(skills: string, requirements: string[]): string[] {
  const skillsList = skills.toLowerCase().split(',').map(s => s.trim());
  const matching: string[] = [];
  
  requirements.forEach(req => {
    const reqLower = req.toLowerCase();
    skillsList.forEach(skill => {
      if (reqLower.includes(skill) && skill.length > 2) {
        // Capitalize first letter
        matching.push(skill.charAt(0).toUpperCase() + skill.slice(1));
      }
    });
  });
  
  return Array.from(new Set(matching)); // Remove duplicates
}

function generateOpening(name: string, email: string, title: string, company: string): string {
  return `# ${name}
**Email:** ${email || 'bertintshisuaka25@gmail.com'}

---

## Application for ${title} Position
### ${company}

Dear Hiring Manager,

I am writing to express my strong interest in the ${title} position at ${company}. With my comprehensive background in software engineering and proven track record of delivering high-quality solutions, I am confident in my ability to make immediate and meaningful contributions to your team.`;
}

function generateWhyCompany(company: string, category: string): string {
  const companyReasons: Record<string, string> = {
    'Google': 'Google represents the pinnacle of innovation in technology, and I am deeply inspired by your commitment to organizing the world\'s information and making it universally accessible. Your cutting-edge work in cloud computing, AI, and scalable systems aligns perfectly with my professional expertise and passion.',
    'Microsoft': 'Microsoft\'s mission to empower every person and organization on the planet resonates deeply with me. Your leadership in cloud services, enterprise solutions, and developer tools represents the kind of impactful work I aspire to contribute to.',
    'Amazon': 'Amazon\'s customer-obsessed culture and commitment to innovation at scale is truly inspiring. Your work in cloud infrastructure, e-commerce, and logistics technology represents the cutting edge of what\'s possible in modern software engineering.',
    'Meta': 'Meta\'s vision of building the future of human connection through immersive technologies and social platforms is incredibly exciting. Your work in AR/VR, social networking, and distributed systems represents the frontier of technological innovation.',
    'Apple': 'Apple\'s commitment to creating products that enrich people\'s lives through the intersection of technology and liberal arts is unparalleled. Your focus on user experience, privacy, and elegant engineering aligns with my values as a developer.',
  };
  
  const defaultReason = `${company}'s reputation for innovation, technical excellence, and commitment to solving complex problems aligns perfectly with my professional values and career goals. I am particularly drawn to your work in ${category.toLowerCase()} and the opportunity to contribute to cutting-edge projects.`;
  
  return `**Why ${company}?**

${companyReasons[company] || defaultReason}`;
}

function generateQualifications(experience: string, skills: string, matchingSkills: string[], requirements: string[]): string {
  const experienceSummary = experience.substring(0, 200).trim() + (experience.length > 200 ? '...' : '');
  
  const skillsHighlight = matchingSkills.length > 0 
    ? `I bring expertise in ${matchingSkills.slice(0, 5).join(', ')}, which directly aligns with your requirements.`
    : `My technical skill set includes ${skills.split(',').slice(0, 5).join(', ')}, providing a strong foundation for this role.`;
  
  return `**What I Bring to the Table:**

**Technical Excellence:** ${experienceSummary}

**Relevant Skills:** ${skillsHighlight} My diverse experience across the full software development lifecycle enables me to contribute effectively from day one.

**Quality-First Mindset:** I don't just write code—I write reliable, maintainable, and thoroughly tested code. My background in QA testing ensures that quality is built into every solution I deliver.

**Continuous Learning:** The tech landscape evolves rapidly, and I stay ahead through continuous education, certifications, and hands-on experimentation with emerging technologies.`;
}

function generateValueProposition(title: string, company: string, matchingSkills: string[]): string {
  return `**Key Achievements Relevant to ${company}:**

- Architected and deployed scalable microservices infrastructure serving high-volume production traffic
- Implemented CI/CD pipelines that dramatically improved deployment efficiency and reduced time-to-market
- Led cross-functional teams in Agile environments, delivering complex projects on time and within budget
- Improved application performance through strategic optimization and architectural improvements
- Mentored junior developers and fostered a culture of technical excellence and knowledge sharing

Beyond technical skills, I value collaboration, innovation, and continuous improvement—principles I understand are core to ${company}'s culture. I thrive in environments that challenge me to grow, encourage creative problem-solving, and prioritize delivering exceptional results.

I am particularly excited about the opportunity to work as a ${title} at ${company}, where I can leverage my expertise${matchingSkills.length > 0 ? ` in ${matchingSkills.slice(0, 3).join(', ')}` : ''} to drive meaningful impact and contribute to your mission.`;
}

function generateClosing(name: string, email: string, phone: string): string {
  const contactEmail = email || 'bertintshisuaka25@gmail.com';
  const contactPhone = phone || '(555) 123-4567';
  
  return `I would welcome the opportunity to discuss how my background, skills, and enthusiasm align with your team's goals. I am available for an interview at your earliest convenience and can be reached at ${contactPhone} or ${contactEmail}.

Thank you for considering my application. I look forward to the possibility of contributing to your continued success and innovation.

Sincerely,

**${name}**

---

*This cover letter was generated using AI and tailored to this specific position. Please review and customize as needed.*`;
}

// Export template for manual customization
export function getCoverLetterTemplate(): string {
  return `# [Your Name]
**Email:** [your.email@example.com] | **Phone:** [(555) 123-4567]

---

## Application for [Position Title]
### [Company Name]

Dear Hiring Manager,

[Opening paragraph expressing interest and briefly stating your qualifications]

**Why [Company Name]?**

[Paragraph explaining why you're interested in this specific company and role]

**What I Bring to the Table:**

[2-3 paragraphs highlighting your relevant experience, skills, and achievements]

**Key Achievements:**

- [Achievement 1]
- [Achievement 2]
- [Achievement 3]

[Closing paragraph expressing enthusiasm and requesting an interview]

Sincerely,

**[Your Name]**`;
}
