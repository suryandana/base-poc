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
loadHTML('https://suryandana.github.io/base-poc/cwe79-phishing.html', 'body');