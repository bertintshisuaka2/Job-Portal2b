let currentJobDetails = null;

// Load saved portal URL
chrome.storage.local.get(['portalUrl'], (result) => {
  if (result.portalUrl) {
    document.getElementById('portalUrl').value = result.portalUrl;
  }
});

// Save portal URL when changed
document.getElementById('portalUrl').addEventListener('change', (e) => {
  const url = e.target.value.trim();
  chrome.storage.local.set({ portalUrl: url });
});

// Extract job details button
document.getElementById('extractBtn').addEventListener('click', async () => {
  const extractBtn = document.getElementById('extractBtn');
  const status = document.getElementById('status');
  
  extractBtn.disabled = true;
  extractBtn.innerHTML = '<span class="spinner"></span>Extracting...';
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    chrome.tabs.sendMessage(tab.id, { action: 'extractJobDetails' }, (response) => {
      if (chrome.runtime.lastError) {
        showStatus('Please refresh the page and try again', 'error');
        extractBtn.disabled = false;
        extractBtn.innerHTML = 'Extract Job Details';
        return;
      }
      
      if (response && response.jobDetails) {
        currentJobDetails = response.jobDetails;
        displayJobPreview(response.jobDetails);
        showStatus('Job details extracted successfully!', 'success');
        document.getElementById('importBtn').classList.remove('hidden');
        document.getElementById('importBtn').disabled = false;
      } else {
        showStatus('Could not extract job details. Make sure you\'re on a job listing page.', 'error');
      }
      
      extractBtn.disabled = false;
      extractBtn.innerHTML = 'Extract Job Details';
    });
  } catch (error) {
    showStatus('Error: ' + error.message, 'error');
    extractBtn.disabled = false;
    extractBtn.innerHTML = 'Extract Job Details';
  }
});

// Import to portal button
document.getElementById('importBtn').addEventListener('click', async () => {
  const portalUrl = document.getElementById('portalUrl').value.trim();
  
  if (!portalUrl) {
    showStatus('Please enter your portal URL first', 'error');
    return;
  }
  
  if (!currentJobDetails) {
    showStatus('Please extract job details first', 'error');
    return;
  }
  
  const importBtn = document.getElementById('importBtn');
  importBtn.disabled = true;
  importBtn.innerHTML = '<span class="spinner"></span>Importing...';
  
  try {
    // Store job in portal's localStorage by opening it in a new tab
    const message = encodeURIComponent(JSON.stringify(currentJobDetails));
    const importUrl = `${portalUrl}?import=${message}`;
    
    chrome.tabs.create({ url: importUrl });
    
    showStatus('Opening portal to import job...', 'success');
    
    // Reset after a delay
    setTimeout(() => {
      importBtn.disabled = false;
      importBtn.innerHTML = 'Import to Portal';
    }, 2000);
  } catch (error) {
    showStatus('Error importing job: ' + error.message, 'error');
    importBtn.disabled = false;
    importBtn.innerHTML = 'Import to Portal';
  }
});

// Open portal button
document.getElementById('openPortalBtn').addEventListener('click', () => {
  const portalUrl = document.getElementById('portalUrl').value.trim();
  
  if (!portalUrl) {
    showStatus('Please enter your portal URL first', 'error');
    return;
  }
  
  chrome.tabs.create({ url: portalUrl });
});

function displayJobPreview(job) {
  document.getElementById('jobTitle').textContent = job.title;
  document.getElementById('jobCompany').textContent = job.company;
  document.getElementById('jobLocation').textContent = job.location;
  document.getElementById('jobType').textContent = job.type;
  document.getElementById('jobSource').textContent = job.source;
  document.getElementById('jobPreview').classList.remove('hidden');
}

function showStatus(message, type) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = `status ${type}`;
  status.classList.remove('hidden');
  
  setTimeout(() => {
    status.classList.add('hidden');
  }, 5000);
}

// Check if we're on a supported site
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs[0].url;
  if (!url.includes('linkedin.com') && !url.includes('indeed.com')) {
    showStatus('Please navigate to LinkedIn or Indeed job listing', 'error');
    document.getElementById('extractBtn').disabled = true;
  }
});
