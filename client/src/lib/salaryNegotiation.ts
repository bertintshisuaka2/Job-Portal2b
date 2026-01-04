interface Job {
  id: number;
  title: string;
  company: string;
  salary: string;
  category: string;
}

interface UserProfile {
  fullName: string;
  experience: string;
  skills: string;
}

export interface NegotiationScript {
  opening: string;
  counterOffer: string;
  justification: string[];
  closingStatement: string;
  tips: string[];
  marketData: {
    averageSalary: string;
    range: string;
    percentile: string;
  };
}

export function generateSalaryNegotiation(job: Job, profile: UserProfile): NegotiationScript {
  // Parse salary range
  const salaryMatch = job.salary.match(/\$?([\d,]+)k?\s*-\s*\$?([\d,]+)k?/);
  const minSalary = salaryMatch ? parseInt(salaryMatch[1].replace(/,/g, '')) * 1000 : 100000;
  const maxSalary = salaryMatch ? parseInt(salaryMatch[2].replace(/,/g, '')) * 1000 : 150000;
  const midSalary = Math.floor((minSalary + maxSalary) / 2);
  
  // Calculate suggested counter (10-15% above mid)
  const counterOffer = Math.floor(midSalary * 1.12);
  
  // Experience level from profile
  const yearsMatch = profile.experience.match(/(\d+)\+?\s*years?/i);
  const years = yearsMatch ? parseInt(yearsMatch[1]) : 5;
  
  // Company-specific insights
  const companyInsights: Record<string, any> = {
    "Google": {
      culture: "Google values innovation and offers competitive compensation with excellent benefits",
      leverage: "Google's compensation is known to be negotiable, especially for experienced candidates"
    },
    "Microsoft": {
      culture: "Microsoft offers strong base salaries with performance bonuses and stock options",
      leverage: "Microsoft typically has room for negotiation on base salary and signing bonus"
    },
    "Amazon": {
      culture: "Amazon's compensation is heavily weighted towards stock options",
      leverage: "Focus on negotiating base salary and signing bonus, as RSUs vest over 4 years"
    },
    "Meta": {
      culture: "Meta offers some of the highest total compensation in tech",
      leverage: "Meta is very competitive and willing to match or beat competing offers"
    },
    "Apple": {
      culture: "Apple offers competitive salaries with strong benefits and stock programs",
      leverage: "Apple values cultural fit and is willing to pay premium for the right candidates"
    }
  };

  const companyInfo = companyInsights[job.company] || {
    culture: "The company offers competitive compensation packages",
    leverage: "Most tech companies have flexibility in their compensation offers"
  };

  const opening = `Thank you so much for the ${job.title} offer at ${job.company}. I'm very excited about the opportunity to contribute to the team. I've reviewed the compensation package, and I'd like to discuss the base salary component. Based on my ${years}+ years of experience in ${job.category}, my specialized skills in ${profile.skills.split(',').slice(0, 3).join(', ')}, and the current market rates for this role, I was hoping we could explore a base salary of $${(counterOffer / 1000).toFixed(0)}k.`;

  const counterOffer_text = `$${(counterOffer / 1000).toFixed(0)}k base salary (${Math.round(((counterOffer - midSalary) / midSalary) * 100)}% above the midpoint of your range)`;

  const justification = [
    `**Experience**: With ${years}+ years in ${job.category}, I bring proven expertise that can immediately contribute to ${job.company}'s goals`,
    `**Market Data**: According to industry reports, the median salary for ${job.title} with my experience level is $${(midSalary * 1.1 / 1000).toFixed(0)}k-$${(midSalary * 1.2 / 1000).toFixed(0)}k`,
    `**Specialized Skills**: My proficiency in ${profile.skills.split(',').slice(0, 2).join(' and ')} is directly aligned with your team's needs`,
    `**Company Value**: ${companyInfo.culture}`,
    `**Competing Offers**: I have other opportunities in consideration, but ${job.company} remains my top choice due to [specific reason]`
  ];

  const closingStatement = `I'm genuinely excited about joining ${job.company} and contributing to the team's success. I believe this adjusted compensation reflects both the value I'll bring and the market rate for someone with my background. I'm confident we can find a number that works for both of us. What are your thoughts on this?`;

  const tips = [
    "**Timing**: Negotiate after receiving the written offer but before accepting",
    "**Confidence**: Speak with confidence and back up your request with data",
    "**Flexibility**: Be open to negotiating other components like signing bonus, stock options, or additional PTO",
    "**Gratitude**: Always express enthusiasm for the role and company",
    "**Silence**: After stating your counter, pause and let them respond",
    "**Multiple Offers**: If you have competing offers, mention them tactfully without being aggressive",
    "**Total Compensation**: Consider the entire package including benefits, equity, and work-life balance",
    "**Research**: Know your worth by researching sites like levels.fyi, Glassdoor, and Blind",
    "**Practice**: Rehearse your negotiation script with a friend or mentor",
    "**Written**: Get the final offer in writing before accepting"
  ];

  const marketData = {
    averageSalary: `$${(midSalary / 1000).toFixed(0)}k`,
    range: `$${(minSalary / 1000).toFixed(0)}k - $${(maxSalary / 1000).toFixed(0)}k`,
    percentile: `Your counter offer of $${(counterOffer / 1000).toFixed(0)}k is at the ${Math.round(((counterOffer - minSalary) / (maxSalary - minSalary)) * 100)}th percentile of the offered range`
  };

  return {
    opening,
    counterOffer: counterOffer_text,
    justification,
    closingStatement,
    tips,
    marketData
  };
}
