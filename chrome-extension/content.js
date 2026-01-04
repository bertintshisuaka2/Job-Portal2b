// Content script that extracts job details from LinkedIn and Indeed

function extractLinkedInJobDetails() {
  try {
    const title = document.querySelector('.top-card-layout__title, .job-details-jobs-unified-top-card__job-title')?.textContent?.trim();
    const company = document.querySelector('.topcard__org-name-link, .job-details-jobs-unified-top-card__company-name')?.textContent?.trim();
    const location = document.querySelector('.topcard__flavor--bullet, .job-details-jobs-unified-top-card__bullet')?.textContent?.trim();
    const description = document.querySelector('.description__text, .jobs-description__content')?.textContent?.trim();
    const applyUrl = window.location.href;
    
    // Try to extract salary if available
    const salaryElement = document.querySelector('.salary, .compensation__salary');
    const salary = salaryElement?.textContent?.trim() || 'Not specified';
    
    // Try to extract job type
    const jobTypeElement = document.querySelector('.job-details-jobs-unified-top-card__job-insight span');
    const type = jobTypeElement?.textContent?.toLowerCase().includes('full') ? 'Full-time' :
                 jobTypeElement?.textContent?.toLowerCase().includes('part') ? 'Part-time' :
                 jobTypeElement?.textContent?.toLowerCase().includes('contract') ? 'Contract' : 'Full-time';
    
    if (!title || !company) {
      return null;
    }
    
    return {
      title,
      company,
      location: location || 'Remote',
      description: description || 'No description available',
      salary,
      type,
      applyUrl,
      category: 'Software Development', // Default category
      source: 'LinkedIn'
    };
  } catch (error) {
    console.error('Error extracting LinkedIn job details:', error);
    return null;
  }
}

function extractIndeedJobDetails() {
  try {
    const title = document.querySelector('.jobsearch-JobInfoHeader-title, h1.jobsearch-JobInfoHeader-title-container')?.textContent?.trim();
    const company = document.querySelector('[data-company-name="true"], .jobsearch-InlineCompanyRating-companyHeader a')?.textContent?.trim();
    const location = document.querySelector('[data-testid="job-location"], .jobsearch-JobInfoHeader-subtitle div')?.textContent?.trim();
    const description = document.querySelector('#jobDescriptionText, .jobsearch-jobDescriptionText')?.textContent?.trim();
    const applyUrl = window.location.href;
    
    // Try to extract salary
    const salaryElement = document.querySelector('.jobsearch-JobMetadataHeader-item, [data-testid="attribute_snippet_testid"]');
    const salary = salaryElement?.textContent?.trim() || 'Not specified';
    
    // Try to extract job type
    const jobTypeElement = document.querySelector('.jobsearch-JobMetadataHeader-item');
    const type = jobTypeElement?.textContent?.toLowerCase().includes('full') ? 'Full-time' :
                 jobTypeElement?.textContent?.toLowerCase().includes('part') ? 'Part-time' :
                 jobTypeElement?.textContent?.toLowerCase().includes('contract') ? 'Contract' : 'Full-time';
    
    if (!title || !company) {
      return null;
    }
    
    return {
      title,
      company,
      location: location || 'Remote',
      description: description || 'No description available',
      salary,
      type,
      applyUrl,
      category: 'Software Development', // Default category
      source: 'Indeed'
    };
  } catch (error) {
    console.error('Error extracting Indeed job details:', error);
    return null;
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractJobDetails') {
    const hostname = window.location.hostname;
    let jobDetails = null;
    
    if (hostname.includes('linkedin.com')) {
      jobDetails = extractLinkedInJobDetails();
    } else if (hostname.includes('indeed.com')) {
      jobDetails = extractIndeedJobDetails();
    }
    
    sendResponse({ jobDetails });
  }
  return true;
});

// Auto-detect and store job details when page loads
window.addEventListener('load', () => {
  const hostname = window.location.hostname;
  let jobDetails = null;
  
  if (hostname.includes('linkedin.com')) {
    jobDetails = extractLinkedInJobDetails();
  } else if (hostname.includes('indeed.com')) {
    jobDetails = extractIndeedJobDetails();
  }
  
  if (jobDetails) {
    chrome.storage.local.set({ lastDetectedJob: jobDetails });
  }
});
