export function initTerminal() {
  const terminalInput = document.getElementById('terminal-command-input');
  const terminalOutput = document.getElementById('terminal-output-container');
  const terminalConsole = document.getElementById('terminal-body-console');
  if (!terminalInput || !terminalOutput) return;

  // History container
  let commandHistory = [];
  let historyIndex = -1;

  // Key Event handlers
  terminalInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const command = terminalInput.value.trim();
      if (command) {
        commandHistory.push(command);
        historyIndex = commandHistory.length;
        processCommand(command);
      }
      terminalInput.value = '';
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  // Focus terminal input when clicking terminal panel body
  terminalConsole.addEventListener('click', () => {
    terminalInput.focus();
  });

  // Command Processing Logic
  function processCommand(rawCmd) {
    const cmd = rawCmd.toLowerCase().trim();
    
    // Create new line in output representing the entered command
    const commandLine = document.createElement('div');
    commandLine.className = 'terminal-output-line';
    commandLine.innerHTML = `<span class="terminal-prompt">prashant@mishra:~$</span> <span class="output-command">${escapeHTML(rawCmd)}</span>`;
    terminalOutput.appendChild(commandLine);

    const responseLine = document.createElement('div');
    responseLine.className = 'terminal-output-line';

    switch (cmd) {
      case 'help':
        responseLine.innerHTML = `
Available commands:
  <span class="output-success">about</span>        - Get to know Prashant and his objectives
  <span class="output-success">skills</span>       - View developer tools, languages and skill groups
  <span class="output-success">experience</span>   - View internship history detail log
  <span class="output-success">projects</span>     - List features and system deployments
  <span class="output-success">achievements</span> - Retrieve certifications & credentials log
  <span class="output-success">contact</span>      - Establish communications channels
  <span class="output-success">clear</span>        - Flush terminal console buffer
        `;
        break;

      case 'about':
        responseLine.innerHTML = `
<span class="output-success">Identity</span>: Prashant Kumar Mishra
<span class="output-success">Focus</span>: Computer Science and Engineering
<span class="output-success">Overview</span>: I build structured REST APIs, microservices, and database systems. 
Deep interest in writing modular, highly performant algorithms, and refactoring code for efficiency.
Expected B.Tech Graduation: June 2027.
        `;
        break;

      case 'skills':
        responseLine.innerHTML = `
<span class="output-success">[Languages]</span>     : Java, Python, C, JavaScript, SQL
<span class="output-success">[Backend]</span>       : Spring Boot, REST APIs, Node.js, Express, PHP
<span class="output-success">[Databases]</span>     : MySQL, PostgreSQL
<span class="output-success">[CS Fundamentals]</span>: Data Structures & Algorithms, OOP, DBMS
<span class="output-success">[Tools & Env]</span>   : Git, GitHub, IntelliJ, Android Studio, SonarQube
        `;
        break;

      case 'experience':
        responseLine.innerHTML = `
1. <span class="output-success">Web Developer Intern</span> @ Sysroot Solution Pvt. Ltd. (Apr 2026 - Present)
   - Working on School Management System dashboard.
   - Stack: React, PHP, Node.js, HTML, CSS.
2. <span class="output-success">Web Development Intern</span> @ Emancipation Edutech (Feb 2026 - May 2026)
   - Developed clean, responsive layouts, debugged web layouts.
   - Stack: HTML, CSS, Javascript.
        `;
        break;

      case 'projects':
        responseLine.innerHTML = `
1. <span class="output-success">AI-Based Travel Itinerary Generator</span> (Python, ML, Streamlit)
   - Personalized recommendations, map plots, travel constraints filters.
2. <span class="output-success">Automatic Ticket Vending Machine</span> (Core Java, OOP)
   - Route fare calculation logic, modular OOP architecture.
   - Type 'projects --detail' or scroll down for architecture specifics.
        `;
        break;

      case 'projects --detail':
      case 'project --detail':
        responseLine.innerHTML = `
* AI Itinerary Generator:
  Utilized the Jaipur tourist landmark records. Fits user travel weights 
  with dynamic Streamlit layouts and map coordinates plotting.
* Automatic Ticket Vending Machine:
  Applies zone route-based matrix fare algorithms. Employs separation 
  of concerns and strong object serialization concepts.
        `;
        break;

      case 'achievements':
        responseLine.innerHTML = `
- <span class="output-success">Winner</span>, Tech Spectrum Competition (₹5,000 Cash Prize)
- <span class="output-success">3rd Position</span>, Robo War Clash (₹2,000 Cash Prize)
- <span class="output-success">Selected Participant</span>, Smart India Hackathon (SIH)
- <span class="output-success">Certifications</span>: Android Development, Python 3, Generative AI Data Analytics
        `;
        break;

      case 'contact':
        responseLine.innerHTML = `
<span class="output-success">Email</span>  : prashantkumarmishra003@gmail.com
<span class="output-success">Phone</span>  : +91 9508180354
<span class="output-success">GitHub</span> : github.com/prashantmishra45
<span class="output-success">LinkedIn</span>: linkedin.com/in/prashant-mishra-ro45
        `;
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        responseLine.remove();
        return;

      default:
        responseLine.innerHTML = `<span class="output-error">System Command Not Found: '${escapeHTML(rawCmd)}'. Type 'help' to review catalog.</span>`;
        break;
    }

    terminalOutput.appendChild(responseLine);
    // Scroll to bottom of terminal container
    terminalConsole.scrollTop = terminalConsole.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
}
