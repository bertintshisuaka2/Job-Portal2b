// Resume parser utility for extracting information from PDF and DOC files

interface ParsedResume {
  fullName: string;
  email: string;
  phone: string;
  skills: string;
  experience: string;
}

export async function parseResume(file: File): Promise<ParsedResume> {
  const text = await extractTextFromFile(file);
  
  return {
    fullName: extractName(text),
    email: extractEmail(text),
    phone: extractPhone(text),
    skills: extractSkills(text),
    experience: extractExperience(text),
  };
}

async function extractTextFromFile(file: File): Promise<string> {
  const fileType = file.type;
  
  if (fileType === 'application/pdf') {
    return await extractTextFromPDF(file);
  } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
             fileType === 'application/msword') {
    return await extractTextFromDOC(file);
  }
  
  // Fallback: try to read as text
  return await file.text();
}

async function extractTextFromPDF(file: File): Promise<string> {
  try {
    // For client-side PDF parsing, we'll use a simpler approach
    // In production, you'd use pdf-parse on the server side
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // Convert to text (simplified - in production use proper PDF library)
    const decoder = new TextDecoder('utf-8');
    let text = decoder.decode(uint8Array);
    
    // Clean up PDF artifacts
    text = text.replace(/[^\x20-\x7E\n]/g, ' ');
    
    return text;
  } catch (error) {
    console.error('PDF parsing error:', error);
    return '';
  }
}

async function extractTextFromDOC(file: File): Promise<string> {
  try {
    // For client-side DOC parsing
    const arrayBuffer = await file.arrayBuffer();
    const decoder = new TextDecoder('utf-8');
    let text = decoder.decode(arrayBuffer);
    
    // Clean up DOC artifacts
    text = text.replace(/[^\x20-\x7E\n]/g, ' ');
    
    return text;
  } catch (error) {
    console.error('DOC parsing error:', error);
    return '';
  }
}

function extractName(text: string): string {
  // Look for name patterns at the beginning of the resume
  const lines = text.split('\n').filter(line => line.trim());
  
  // First non-empty line is often the name
  for (const line of lines.slice(0, 5)) {
    const trimmed = line.trim();
    // Name is usually 2-4 words, capitalized, no special chars
    if (/^[A-Z][a-z]+(\s+[A-Z][a-z]+){1,3}$/.test(trimmed)) {
      return trimmed;
    }
  }
  
  return '';
}

function extractEmail(text: string): string {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
  const match = text.match(emailRegex);
  return match ? match[0] : '';
}

function extractPhone(text: string): string {
  // Match various phone formats
  const phoneRegex = /(\+?1?\s*)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}/;
  const match = text.match(phoneRegex);
  return match ? match[0].trim() : '';
}

function extractSkills(text: string): string {
  const skillsSection = findSection(text, ['skills', 'technical skills', 'core competencies', 'expertise']);
  
  if (skillsSection) {
    // Extract skills from the section
    const skills = skillsSection
      .split(/[,;\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 0 && s.length < 50)
      .slice(0, 20) // Limit to 20 skills
      .join(', ');
    
    return skills;
  }
  
  // Fallback: look for common tech keywords
  const commonSkills = [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'Node.js', 
    'Angular', 'Vue', 'SQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes',
    'Git', 'Agile', 'Scrum', 'REST API', 'GraphQL', 'HTML', 'CSS'
  ];
  
  const foundSkills = commonSkills.filter(skill => 
    text.toLowerCase().includes(skill.toLowerCase())
  );
  
  return foundSkills.join(', ');
}

function extractExperience(text: string): string {
  const experienceSection = findSection(text, [
    'experience', 'work experience', 'professional experience', 
    'employment history', 'work history'
  ]);
  
  if (experienceSection) {
    // Get first 500 characters of experience section
    return experienceSection.substring(0, 500).trim();
  }
  
  // Fallback: look for year patterns and job titles
  const yearPattern = /20\d{2}\s*-\s*(20\d{2}|Present|Current)/gi;
  const matches = text.match(yearPattern);
  
  if (matches) {
    // Find text around the year patterns
    const index = text.indexOf(matches[0]);
    return text.substring(index, index + 300).trim();
  }
  
  return '';
}

function findSection(text: string, sectionHeaders: string[]): string {
  const lowerText = text.toLowerCase();
  
  for (const header of sectionHeaders) {
    const headerIndex = lowerText.indexOf(header.toLowerCase());
    
    if (headerIndex !== -1) {
      // Find the next section header or end of text
      const nextSectionHeaders = [
        'education', 'experience', 'skills', 'projects', 'certifications',
        'awards', 'publications', 'references', 'interests'
      ];
      
      let endIndex = text.length;
      
      for (const nextHeader of nextSectionHeaders) {
        if (nextHeader.toLowerCase() === header.toLowerCase()) continue;
        
        const nextIndex = lowerText.indexOf(nextHeader.toLowerCase(), headerIndex + header.length);
        if (nextIndex !== -1 && nextIndex < endIndex) {
          endIndex = nextIndex;
        }
      }
      
      return text.substring(headerIndex + header.length, endIndex).trim();
    }
  }
  
  return '';
}
