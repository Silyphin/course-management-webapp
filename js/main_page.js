document.addEventListener('DOMContentLoaded', function() {
  // Load the header HTML and CSS if the element with the class 'header' is present
  if (document.querySelector('.header')) {
      loadHTML('header', '../pages/nav-header.html', function() {
          // Reinitialize the hamburger menu toggle after loading the header
          const hamburgerBtn = document.getElementById('hamburger-btn');
          const menu = document.getElementById('menu');
  
          if (hamburgerBtn) {
              hamburgerBtn.addEventListener('click', function() {
                  menu.classList.toggle('show-menu');
              });
          }
      });
      loadCSS('../css/nav-header.css'); // Ensure the path is correct for header.css
  }

  // Load the footer HTML and CSS if the element with the class 'footer' is present
  if (document.querySelector('.footer')) {
      loadHTML('footer', '../pages/footer.html');
      loadCSS('../css/footer.css'); // Ensure the path is correct for footer.css
  }
});

/**
* Function to load HTML content into an element by ID
* @param {string} elementId - The ID of the element to inject HTML into
* @param {string} filePath - The file path of the HTML content to load
* @param {function} callback - Callback function to execute after HTML is loaded
*/
function loadHTML(elementId, filePath, callback) {
  fetch(filePath)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
      return response.text();
    })
    .then(data => {
      document.getElementById(elementId).innerHTML = data;
      if (callback) callback(); // Call the callback function after loading HTML
    })
    .catch(error => {
      console.error(`Error loading HTML from ${filePath}:`, error);
    });
}

/**
* Function to dynamically load a CSS file
* @param {string} filePath - The file path of the CSS to load
*/
function loadCSS(filePath) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = filePath;
  document.head.appendChild(link);
}
