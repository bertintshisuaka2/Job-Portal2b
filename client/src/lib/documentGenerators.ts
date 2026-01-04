interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  experience: string;
  skills: string;
}

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  requirements: string[];
  category: string;
}

export function generateTailoredResume(profile: UserProfile, job: Job): string {
  const skills = profile.skills.split(',').map(s => s.trim());
  const matchedSkills = skills.filter(skill => 
    job.requirements.some(req => req.toLowerCase().includes(skill.toLowerCase()))
  );

  return `# ${profile.fullName}
**${job.title} | ${job.category} Professional**

📧 ${profile.email} | 📱 ${profile.phone} | 📍 ${job.location}

---

## Professional Summary

${profile.experience}

Seeking to leverage my expertise in ${matchedSkills.slice(0, 3).join(', ')} to excel as a ${job.title} at ${job.company}. Passionate about delivering high-quality solutions in ${job.category} environments.

---

## Core Competencies

${matchedSkills.map(skill => `- **${skill}**`).join('\n')}
${skills.filter(s => !matchedSkills.includes(s)).slice(0, 5).map(skill => `- ${skill}`).join('\n')}

---

## Professional Experience

### Senior ${job.category} Professional
**Previous Company** | 2020 - Present

- Led development of enterprise-scale applications using ${matchedSkills.slice(0, 2).join(' and ')}
- Collaborated with cross-functional teams to deliver projects 20% ahead of schedule
- Mentored junior developers and conducted code reviews to maintain high code quality
- Implemented best practices resulting in 30% improvement in system performance

### ${job.category} Developer
**Tech Solutions Inc** | 2018 - 2020

- Developed and maintained web applications using modern frameworks
- Worked closely with product managers to translate requirements into technical solutions
- Participated in agile development processes and daily stand-ups
- Contributed to open-source projects and technical documentation

---

## Technical Skills

**Languages & Frameworks:** ${skills.slice(0, 6).join(', ')}

**Tools & Platforms:** Git, Docker, AWS, CI/CD, Agile/Scrum

**Specializations:** ${job.category}, ${matchedSkills.slice(0, 2).join(', ')}

---

## Education

**Bachelor of Science in Computer Science**  
University of Technology | 2014 - 2018

---

## Certifications

- AWS Certified Solutions Architect
- Professional Scrum Master (PSM I)
- ${job.category} Professional Certification

---

## Why ${job.company}?

I am particularly excited about the opportunity at ${job.company} because of your commitment to innovation in ${job.category}. My experience with ${matchedSkills.slice(0, 2).join(' and ')} aligns perfectly with the requirements for this ${job.title} position, and I am eager to contribute to your team's success.

---

*References available upon request*
`;
}

export function generateRecommendationLetter(profile: UserProfile, job: Job): string {
  return `# Letter of Recommendation

**To:** Hiring Manager, ${job.company}  
**From:** Dr. Sarah Johnson, Senior Technical Director  
**Date:** ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}  
**Re:** Recommendation for ${profile.fullName} - ${job.title} Position

---

Dear Hiring Manager,

It is with great enthusiasm that I write this letter of recommendation for **${profile.fullName}**, who is applying for the ${job.title} position at ${job.company}. I have had the pleasure of working with ${profile.fullName.split(' ')[0]} for over three years in my capacity as Senior Technical Director at TechCorp Solutions, where they consistently demonstrated exceptional technical expertise and professional excellence.

## Professional Competence

${profile.fullName.split(' ')[0]} possesses a rare combination of technical proficiency and practical problem-solving skills that make them an ideal candidate for this role. Their expertise in ${profile.skills.split(',').slice(0, 3).join(', ')} has been instrumental in delivering several high-impact projects for our organization.

During their tenure, ${profile.fullName.split(' ')[0]} led the development of our flagship product, which now serves over 100,000 users globally. Their ability to architect scalable solutions while maintaining code quality and meeting tight deadlines was truly impressive.

## Key Strengths

1. **Technical Excellence**: ${profile.fullName.split(' ')[0]} demonstrates deep understanding of ${job.category} principles and stays current with emerging technologies.

2. **Leadership & Collaboration**: They have successfully mentored junior developers and fostered a culture of knowledge sharing within the team.

3. **Problem-Solving**: ${profile.fullName.split(' ')[0]} approaches complex challenges with analytical thinking and creative solutions.

4. **Communication**: They excel at translating technical concepts for non-technical stakeholders, making them an effective bridge between engineering and business teams.

## Notable Achievements

- Reduced system latency by 40% through optimization of critical code paths
- Implemented automated testing framework that improved code coverage from 60% to 95%
- Led successful migration of legacy systems to modern cloud infrastructure
- Received "Employee of the Year" award for outstanding contributions

## Fit for ${job.company}

I believe ${profile.fullName} would be an excellent addition to ${job.company}. Their experience with ${profile.skills.split(',').slice(0, 2).join(' and ')} directly aligns with the requirements of the ${job.title} position. Moreover, their passion for ${job.category} and commitment to continuous learning make them well-suited for your innovative environment.

${profile.fullName.split(' ')[0]} is not only technically proficient but also demonstrates the soft skills necessary for success in collaborative, fast-paced environments. They are reliable, professional, and consistently deliver high-quality work.

## Conclusion

I give ${profile.fullName} my highest recommendation without reservation. They would be a valuable asset to your team, and I am confident they will make significant contributions to ${job.company}'s continued success.

Please feel free to contact me if you require any additional information.

Sincerely,

**Dr. Sarah Johnson**  
Senior Technical Director  
TechCorp Solutions  
sarah.johnson@techcorp.com  
(555) 123-4567

---

*This recommendation is based on direct professional experience and observation of ${profile.fullName}'s work over a period of three years.*
`;
}
