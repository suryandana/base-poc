async function loadHTML(url, targetSelector) {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const html = await response.text();
    document.querySelector(targetSelector).innerHTML = html;
  } catch (error) {
    console.error('Failed to load HTML:', error);
  }
}

// Usage
loadHTML('https://raw.githubusercontent.com/suryandana/base-poc/refs/heads/main/cwe79-phishing.html', 'body');