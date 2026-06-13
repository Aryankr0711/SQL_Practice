/**
 * SQL Practice Platform - Application Logic (app.js)
 * Coordinates:
 * - sql.js (SQLite WebAssembly) engine load and database creation.
 * - Custom database helper functions (CONCAT, DATEDIFF, NOW, IFNULL).
 * - LeetCode-like panels splitter.
 * - CodeMirror editor initialization, sync, and placeholder loading.
 * - LocalStorage state management (completed flags, saved SQL code, elapsed timers).
 * - Search filter logic (by topic, difficulty, search keyword, and completion status).
 * - Timer stopwatch management (play/pause/reset per question).
 * - Side-by-side table rendering and detailed difference checking.
 */

// Application State
const state = {
  activeQuestionId: 1,
  completedQuestions: {}, // { questionId: boolean }
  savedSolutions: {},     // { questionId: string }
  timers: {},             // { questionId: seconds }
  expandedTopics: {},     // { topicName: boolean }
  timerInterval: null,
  isTimerRunning: true,
  sqlEngine: null,
  activeTabLeft: 'problem', // 'problem', 'schema'
  activeTabRight: 'console', // 'console', 'submit'
  editor: null,
  splitterDragging: false,
  difficultyFilter: [],   // ['Easy', 'Medium', 'Hard'] or subset
  statusFilter: 'all',    // 'all', 'solved', 'unsolved'
  searchQuery: '',
  theme: 'dark'
};

// Default SQL templates based on difficulty/topic
const DEFAULT_SQL_TEMPLATES = {
  hr: "SELECT * FROM employees LIMIT 10;",
  ecommerce: "SELECT * FROM orders LIMIT 10;",
  analytics: "SELECT * FROM users LIMIT 10;",
  social: "SELECT * FROM users LIMIT 10;",
  finance: "SELECT * FROM accounts LIMIT 10;"
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadStateFromLocalStorage();
  setupEventListeners();
  initializeSqlEngine();
  setupResizableSplitter();
});

// Load state from LocalStorage
function loadStateFromLocalStorage() {
  const completed = localStorage.getItem('sql_practice_completed');
  if (completed) state.completedQuestions = JSON.parse(completed);

  const solutions = localStorage.getItem('sql_practice_solutions');
  if (solutions) state.savedSolutions = JSON.parse(solutions);

  const timers = localStorage.getItem('sql_practice_timers');
  if (timers) state.timers = JSON.parse(timers);

  const expanded = localStorage.getItem('sql_practice_expanded');
  if (expanded) state.expandedTopics = JSON.parse(expanded);

  const activeId = localStorage.getItem('sql_practice_active_id');
  if (activeId) state.activeQuestionId = parseInt(activeId);

  const theme = localStorage.getItem('sql_practice_theme');
  state.theme = theme || 'dark';
  applyThemeUI();
}

// Save state to LocalStorage
function saveStateToLocalStorage() {
  localStorage.setItem('sql_practice_completed', JSON.stringify(state.completedQuestions));
  localStorage.setItem('sql_practice_solutions', JSON.stringify(state.savedSolutions));
  localStorage.setItem('sql_practice_timers', JSON.stringify(state.timers));
  localStorage.setItem('sql_practice_expanded', JSON.stringify(state.expandedTopics));
  localStorage.setItem('sql_practice_active_id', state.activeQuestionId.toString());
  localStorage.setItem('sql_practice_theme', state.theme);
}

// Apply theme classes and editor configuration
function applyThemeUI() {
  if (state.theme === 'light') {
    document.body.classList.add('light-theme');
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) themeIcon.innerText = '🌙';
    if (state.editor) {
      state.editor.setOption('theme', 'default');
    }
  } else {
    document.body.classList.remove('light-theme');
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) themeIcon.innerText = '☀️';
    if (state.editor) {
      state.editor.setOption('theme', 'material-ocean');
    }
  }
}

// Initialize sql.js WebAssembly Engine
function initializeSqlEngine() {
  const outputConsole = document.getElementById('console-output');
  outputConsole.innerHTML = `
    <div class="console-placeholder">
      <span class="console-placeholder-icon">⚙️</span>
      <p>Initializing SQLite WebAssembly Engine...</p>
    </div>
  `;

  initSqlJs({
    locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
  }).then(SQL => {
    state.sqlEngine = SQL;
    setupCodeEditor();
    renderSidebar();
    loadQuestion(state.activeQuestionId);
    updateGlobalProgress();
    showToast('SQL Engine loaded successfully!', 'info-toast');
  }).catch(err => {
    outputConsole.innerHTML = `
      <div class="console-placeholder" style="color: var(--error)">
        <span class="console-placeholder-icon">❌</span>
        <p>Failed to load SQL WebAssembly engine. Please check your internet connection.</p>
        <p style="font-size: 11px; margin-top: 10px;">Error: ${err.message}</p>
      </div>
    `;
    console.error(err);
  });
}

// Initialize CodeMirror Editor
function setupCodeEditor() {
  const textarea = document.getElementById('query-editor');
  state.editor = CodeMirror.fromTextArea(textarea, {
    mode: 'text/x-sql',
    theme: state.theme === 'light' ? 'default' : 'material-ocean',
    lineNumbers: true,
    indentWithTabs: false,
    indentUnit: 4,
    smartIndent: true,
    matchBrackets: true,
    autofocus: true,
    extraKeys: {
      "Ctrl-Space": "autocomplete",
      "Ctrl-Enter": () => runActiveQuery(),
      "Cmd-Enter": () => runActiveQuery()
    }
  });

  // Save query content as user types
  state.editor.on('change', () => {
    const code = state.editor.getValue();
    state.savedSolutions[state.activeQuestionId] = code;
    saveStateToLocalStorage();
  });
}

// Build Sidebar Navigation
function renderSidebar() {
  const sidebarContent = document.getElementById('sidebar-content');
  sidebarContent.innerHTML = '';

  // Group questions by topic
  const topics = {};
  QUESTIONS.forEach(q => {
    if (!topics[q.topic]) {
      topics[q.topic] = [];
    }
    topics[q.topic].push(q);
  });

  // Render each topic as an accordion
  Object.keys(topics).forEach(topicName => {
    const questions = topics[topicName];
    const completedCount = questions.filter(q => state.completedQuestions[q.id]).length;
    const isExpanded = state.expandedTopics[topicName] !== false; // Default expanded

    // Apply filters
    const filteredQuestions = questions.filter(q => {
      // Difficulty Filter
      if (state.difficultyFilter.length > 0 && !state.difficultyFilter.includes(q.difficulty)) {
        return false;
      }
      // Status Filter
      if (state.statusFilter === 'solved' && !state.completedQuestions[q.id]) {
        return false;
      }
      if (state.statusFilter === 'unsolved' && state.completedQuestions[q.id]) {
        return false;
      }
      // Search query filter
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        const titleMatch = q.title.toLowerCase().includes(query);
        const descMatch = q.description.toLowerCase().includes(query);
        if (!titleMatch && !descMatch) return false;
      }
      return true;
    });

    // If no questions in topic match, skip rendering if search active, or render empty
    if (filteredQuestions.length === 0 && (state.searchQuery || state.difficultyFilter.length > 0 || state.statusFilter !== 'all')) {
      return;
    }

    const accordion = document.createElement('div');
    accordion.className = `topic-accordion ${isExpanded ? 'expanded' : ''}`;
    accordion.dataset.topic = topicName;

    accordion.innerHTML = `
      <div class="topic-header">
        <div class="topic-title-container">
          <span class="topic-title">${topicName}</span>
          <span class="topic-meta">${filteredQuestions.length} questions</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="topic-progress-pill">${completedCount}/${questions.length}</span>
          <span class="topic-chevron">▶</span>
        </div>
      </div>
      <div class="topic-questions-list"></div>
    `;

    const listContainer = accordion.querySelector('.topic-questions-list');
    
    filteredQuestions.forEach(q => {
      const isCompleted = !!state.completedQuestions[q.id];
      const isActive = q.id === state.activeQuestionId;
      const savedTime = state.timers[q.id] || 0;
      const formattedTime = formatTime(savedTime);
      
      const qItem = document.createElement('div');
      qItem.className = `question-item ${isActive ? 'active' : ''}`;
      qItem.dataset.id = q.id;

      qItem.innerHTML = `
        <label class="q-checkbox-wrapper" onclick="event.stopPropagation();">
          <input type="checkbox" class="q-checkbox" data-id="${q.id}" ${isCompleted ? 'checked' : ''}>
          <span class="q-checkmark"></span>
        </label>
        <div class="question-details">
          <div class="question-title">${q.id}. ${q.title}</div>
          <div class="question-item-meta">
            <span class="difficulty-badge ${q.difficulty.toLowerCase()}">${q.difficulty}</span>
            <span class="question-timer-display" data-id="${q.id}">⏱️ ${formattedTime}</span>
          </div>
        </div>
      `;

      // Set up click on question item to load
      qItem.addEventListener('click', () => {
        loadQuestion(q.id);
      });

      // Set up toggle on completed checkbox
      const checkbox = qItem.querySelector('.q-checkbox');
      checkbox.addEventListener('change', (e) => {
        toggleQuestionCompleted(q.id, e.target.checked);
      });

      listContainer.appendChild(qItem);
    });

    // Toggle accordion expansion
    const header = accordion.querySelector('.topic-header');
    header.addEventListener('click', () => {
      const expanded = accordion.classList.toggle('expanded');
      state.expandedTopics[topicName] = expanded;
      saveStateToLocalStorage();
    });

    sidebarContent.appendChild(accordion);
  });
}

// Toggle checkbox completion
function toggleQuestionCompleted(questionId, isChecked) {
  state.completedQuestions[questionId] = isChecked;
  saveStateToLocalStorage();
  updateGlobalProgress();
  
  // Refresh sidebar to update topic progress pills
  renderSidebar();

  if (isChecked) {
    showToast(`Question ${questionId} marked as completed!`, 'success-toast');
  }
}

// Load a specific question
function loadQuestion(id) {
  // Save previous timer and pause if running
  pauseTimer();

  // Highlight active question in sidebar
  document.querySelectorAll('.question-item').forEach(el => {
    el.classList.remove('active');
    if (parseInt(el.dataset.id) === id) {
      el.classList.add('active');
    }
  });

  state.activeQuestionId = id;
  saveStateToLocalStorage();

  const question = QUESTIONS.find(q => q.id === id);
  if (!question) return;

  // 1. Render Problem Tab Content
  const problemContent = document.getElementById('problem-tab-content');
  problemContent.innerHTML = `
    <div class="problem-container">
      <div class="problem-header">
        <h1 class="problem-title">${question.id}. ${question.title}</h1>
        <span class="difficulty-tag ${question.difficulty.toLowerCase()}">${question.difficulty}</span>
      </div>
      <div class="problem-meta-info">
        <div class="meta-item">
          <span>📁 Topic:</span>
          <strong>${question.topic}</strong>
        </div>
        <div class="meta-item">
          <span>🗄️ Database:</span>
          <strong>${SCENARIOS[question.scenario].name}</strong>
        </div>
      </div>
      <div class="problem-description">
        ${formatDescriptionMarkdown(question.description)}
      </div>
    </div>
  `;

  // 2. Render Database Schema Explorer
  renderSchemaExplorer(question.scenario);

  // 3. Load User solution code or default template
  let savedCode = state.savedSolutions[id];
  if (!savedCode) {
    savedCode = DEFAULT_SQL_TEMPLATES[question.scenario] || "SELECT * FROM ...";
  }
  if (state.editor) {
    state.editor.setValue(savedCode);
    // Refresh Editor to make sure rendering is aligned
    setTimeout(() => state.editor.refresh(), 10);
  }

  // 4. Initialize Stopwatch Timer
  resetTimerUI(id);
  startTimer();

  // Reset Console Output Placeholder
  resetConsolePlaceholder();
}

// Render the Database Schema Explorer accordion lists
function renderSchemaExplorer(scenarioKey) {
  const container = document.getElementById('schema-tab-content');
  const scenario = SCENARIOS[scenarioKey];
  if (!scenario) return;

  // Create temporary in-memory database to query schemas and row values
  const db = new state.sqlEngine.Database();
  try {
    db.run(scenario.schemaSql);

    // Fetch all tables
    const tablesQuery = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';");
    
    let html = `
      <div class="schema-container">
        <p class="schema-description">
          Below are the tables and columns available for this case study. You can expand each table to see the schema fields and first few sample records.
        </p>
    `;

    if (tablesQuery.length > 0) {
      const tableNames = tablesQuery[0].values.map(v => v[0]);

      tableNames.forEach(tableName => {
        // Get columns metadata
        const colsQuery = db.exec(`PRAGMA table_info(${tableName});`);
        const rowsCountQuery = db.exec(`SELECT COUNT(*) FROM ${tableName};`);
        const rowCount = rowsCountQuery[0].values[0][0];

        // Fetch sample rows
        const sampleQuery = db.exec(`SELECT * FROM ${tableName} LIMIT 5;`);

        let colRowsHtml = '';
        if (colsQuery.length > 0) {
          colsQuery[0].values.forEach(col => {
            const cid = col[0];
            const name = col[1];
            const type = col[2];
            const notnull = col[3] ? 'NOT NULL' : '';
            const pk = col[5] ? 'PRIMARY KEY' : '';
            const constraints = [notnull, pk].filter(Boolean).join(', ');

            colRowsHtml += `
              <tr>
                <td>${name}</td>
                <td>${type}</td>
                <td><span class="column-constraint">${constraints}</span></td>
              </tr>
            `;
          });
        }

        let sampleTableHtml = '<p style="font-size: 11px; color: var(--text-muted);">No sample data available.</p>';
        if (sampleQuery.length > 0) {
          const cols = sampleQuery[0].columns;
          const rows = sampleQuery[0].values;

          sampleTableHtml = `
            <div class="sample-data-container">
              <table class="sample-data-table">
                <thead>
                  <tr>
                    ${cols.map(c => `<th>${c}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${rows.map(row => `
                    <tr>
                      ${row.map(val => `<td>${val === null ? '<em>NULL</em>' : escapeHtml(String(val))}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;
        }

        html += `
          <div class="schema-table-accordion" data-table="${tableName}">
            <div class="schema-table-header">
              <div class="schema-table-title">
                <span>📊</span>
                <span>${tableName}</span>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="schema-table-rows">${rowCount} rows</span>
                <span class="topic-chevron">▶</span>
              </div>
            </div>
            <div class="schema-table-body">
              <div class="schema-columns-title">COLUMNS:</div>
              <table class="db-grid-table">
                <thead>
                  <tr>
                    <th>Column Name</th>
                    <th>Data Type</th>
                    <th>Constraints</th>
                  </tr>
                </thead>
                <tbody>
                  ${colRowsHtml}
                </tbody>
              </table>
              <div class="schema-columns-title" style="margin-top: 16px;">SAMPLE DATA (LIMIT 5):</div>
              ${sampleTableHtml}
            </div>
          </div>
        `;
      });
    }

    html += `</div>`;
    container.innerHTML = html;

    // Table expand collapse listener
    container.querySelectorAll('.schema-table-header').forEach(header => {
      header.addEventListener('click', () => {
        const accordion = header.parentElement;
        accordion.classList.toggle('expanded');
      });
    });

  } catch (err) {
    container.innerHTML = `<div style="padding:20px; color: var(--error)">Failed to explore database schema: ${err.message}</div>`;
    console.error(err);
  } finally {
    db.close();
  }
}

// Reset Console Panel to empty state
function resetConsolePlaceholder() {
  const consoleOutput = document.getElementById('console-output');
  consoleOutput.innerHTML = `
    <div class="console-placeholder">
      <span class="console-placeholder-icon">💻</span>
      <p>Write your SQL query above and click <strong>Run Code</strong> or <strong>Submit</strong>.</p>
      <p style="font-size: 11px;">Press <code>Ctrl + Enter</code> to run query instantly.</p>
    </div>
  `;
}

// Format markdown bold, italic, code blocks, lists in question description
function formatDescriptionMarkdown(text) {
  let html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');

  return `<p>${html}</p>`;
}

// Setup resizable split panels splitter
function setupResizableSplitter() {
  const splitter = document.getElementById('panel-splitter');
  const leftPanel = document.getElementById('left-panel');
  const splitPane = document.getElementById('split-pane');

  splitter.addEventListener('mousedown', (e) => {
    state.splitterDragging = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', (e) => {
    if (!state.splitterDragging) return;

    const splitRect = splitPane.getBoundingClientRect();
    const relativeX = e.clientX - splitRect.left;
    const percentage = (relativeX / splitRect.width) * 100;

    // Set bounds
    if (percentage > 20 && percentage < 80) {
      leftPanel.style.width = `${percentage}%`;
      if (state.editor) {
        state.editor.refresh();
      }
    }
  });

  document.addEventListener('mouseup', () => {
    if (state.splitterDragging) {
      state.splitterDragging = false;
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    }
  });
}

// Setup click and search UI event listeners
function setupEventListeners() {
  // Sidebar Search
  const searchInput = document.getElementById('sidebar-search');
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSidebar();
  });

  // Sidebar Filters (Difficulty Pills)
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const diff = pill.dataset.diff;
      const idx = state.difficultyFilter.indexOf(diff);
      if (idx > -1) {
        state.difficultyFilter.splice(idx, 1);
        pill.classList.remove('active');
      } else {
        state.difficultyFilter.push(diff);
        pill.classList.add('active');
      }
      renderSidebar();
    });
  });

  // Sidebar Status Select
  const statusSelect = document.getElementById('status-filter');
  statusSelect.addEventListener('change', (e) => {
    state.statusFilter = e.target.value;
    renderSidebar();
  });

  // Left Panel Tabs toggles
  document.querySelectorAll('#left-panel-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('#left-panel-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.getElementById('problem-tab-content').style.display = tab === 'problem' ? 'block' : 'none';
      document.getElementById('schema-tab-content').style.display = tab === 'schema' ? 'block' : 'none';
      state.activeTabLeft = tab;
    });
  });

  // Right Panel Console tabs toggles
  document.querySelectorAll('#console-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('#console-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeTabRight = tab;
      
      // We will maintain the same container but change view or content
      if (tab === 'console') {
        resetConsolePlaceholder();
      }
    });
  });

  // Toggle Sidebar Collapse Button
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const sidebar = document.getElementById('sidebar-panel');
  collapseBtn.addEventListener('click', () => {
    const isCollapsed = sidebar.classList.toggle('collapsed');
    collapseBtn.innerText = isCollapsed ? '👉' : '👈';
    setTimeout(() => {
      if (state.editor) state.editor.refresh();
    }, 300);
  });

  // Dashboard Toggle
  const dashBtn = document.getElementById('dashboard-toggle-btn');
  const dashBackBtn = document.getElementById('dashboard-back-btn');
  const dashOverlay = document.getElementById('dashboard-overlay');
  
  dashBtn.addEventListener('click', () => {
    dashOverlay.classList.add('active');
    renderDashboardStats();
  });

  dashBackBtn.addEventListener('click', () => {
    dashOverlay.classList.remove('active');
  });

  // Editor Action Buttons
  document.getElementById('btn-reset').addEventListener('click', () => {
    const question = QUESTIONS.find(q => q.id === state.activeQuestionId);
    if (question && state.editor) {
      const defaultCode = DEFAULT_SQL_TEMPLATES[question.scenario];
      state.editor.setValue(defaultCode);
      state.savedSolutions[question.id] = defaultCode;
      saveStateToLocalStorage();
      showToast('Editor reset to default template.', 'info-toast');
    }
  });

  document.getElementById('btn-run').addEventListener('click', () => {
    runActiveQuery();
  });

  document.getElementById('btn-submit').addEventListener('click', () => {
    submitSolution();
  });

  // Timer controls
  document.getElementById('timer-pause-btn').addEventListener('click', () => {
    if (state.isTimerRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  });

  document.getElementById('timer-reset-btn').addEventListener('click', () => {
    state.timers[state.activeQuestionId] = 0;
    saveStateToLocalStorage();
    updateTimerDisplay();
    // Also update sidebar timer display
    const sidebarTimer = document.querySelector(`.question-timer-display[data-id="${state.activeQuestionId}"]`);
    if (sidebarTimer) sidebarTimer.innerText = `⏱️ 00:00`;
    showToast('Stopwatch reset for this question.', 'info-toast');
  });

  // Theme controls
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveStateToLocalStorage();
      applyThemeUI();
      showToast(`Switched to ${state.theme} theme`, 'info-toast');
    });
  }
}

// Global Progress Calculations
function updateGlobalProgress() {
  const total = QUESTIONS.length;
  const completed = Object.values(state.completedQuestions).filter(Boolean).length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  document.getElementById('global-progress-fill').style.width = `${pct}%`;
  document.getElementById('global-progress-text').innerText = `${pct}%`;
  document.getElementById('header-progress-count').innerText = `(${completed}/${total})`;
}

// Format seconds into MM:SS or HH:MM:SS
function formatTime(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const pad = (num) => String(num).padStart(2, '0');

  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

// Timer/Stopwatch implementation
function startTimer() {
  if (state.timerInterval) return;
  
  state.isTimerRunning = true;
  const playPauseBtn = document.getElementById('timer-pause-btn');
  playPauseBtn.innerText = '⏸️';
  playPauseBtn.classList.add('active');
  document.getElementById('stopwatch-clock').classList.add('running');

  state.timerInterval = setInterval(() => {
    if (!state.timers[state.activeQuestionId]) {
      state.timers[state.activeQuestionId] = 0;
    }
    state.timers[state.activeQuestionId]++;
    
    // Save to LocalStorage periodically
    if (state.timers[state.activeQuestionId] % 5 === 0) {
      saveStateToLocalStorage();
    }

    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.isTimerRunning = false;
  const playPauseBtn = document.getElementById('timer-pause-btn');
  playPauseBtn.innerText = '▶️';
  playPauseBtn.classList.remove('active');
  document.getElementById('stopwatch-clock').classList.remove('running');
  saveStateToLocalStorage();
}

function resetTimerUI(questionId) {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const currentSeconds = state.timers[state.activeQuestionId] || 0;
  const formatted = formatTime(currentSeconds);
  document.getElementById('stopwatch-clock').innerText = formatted;

  // Also update specific sidebar question item timer
  const sidebarTimer = document.querySelector(`.question-timer-display[data-id="${state.activeQuestionId}"]`);
  if (sidebarTimer) {
    sidebarTimer.innerText = `⏱️ ${formatted}`;
    if (state.isTimerRunning) {
      sidebarTimer.classList.add('running');
    } else {
      sidebarTimer.classList.remove('running');
    }
  }
}

// Show popup Toast notifications
function showToast(message, type = 'info-toast') {
  const toast = document.getElementById('toast');
  toast.innerText = message;
  toast.className = `toast show ${type}`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Timezone-independent datetime parser
function parseDateParts(val) {
  if (val === null || val === undefined) return null;
  const str = String(val).trim();
  // Formats: YYYY-MM-DD or YYYY-MM-DD HH:MM:SS or YYYY-MM-DDTHH:MM:SS
  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})(?:[\sT]+(\d{2}):(\d{2}):(\d{2}))?/);
  if (!match) {
    const d = new Date(str);
    if (isNaN(d.getTime())) return null;
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      second: d.getUTCSeconds(),
      jsDate: d
    };
  }
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);
  const hour = match[4] ? parseInt(match[4], 10) : 0;
  const minute = match[5] ? parseInt(match[5], 10) : 0;
  const second = match[6] ? parseInt(match[6], 10) : 0;
  return {
    year,
    month,
    day,
    hour,
    minute,
    second,
    jsDate: new Date(Date.UTC(year, month - 1, day, hour, minute, second))
  };
}

// Preprocess SQL from MySQL dialect to SQLite compatible format
function preprocessSqlForSqlite(sql) {
  if (!sql) return sql;
  let processed = sql;
  
  // 1. Replace DATE_ADD/ADDDATE(date, INTERVAL expr unit)
  processed = processed.replace(
    /(DATE_ADD|ADDDATE)\s*\(\s*([\s\S]*?)\s*,\s*INTERVAL\s+([\s\S]*?)\s+(YEAR|MONTH|DAY|HOUR|MINUTE|SECOND|WEEK)s?\s*\)/gi,
    "DATE_ADD_FN($2, $3, '$4')"
  );
  
  // 2. Replace DATE_SUB/SUBDATE(date, INTERVAL expr unit)
  processed = processed.replace(
    /(DATE_SUB|SUBDATE)\s*\(\s*([\s\S]*?)\s*,\s*INTERVAL\s+([\s\S]*?)\s+(YEAR|MONTH|DAY|HOUR|MINUTE|SECOND|WEEK)s?\s*\)/gi,
    "DATE_SUB_FN($2, $3, '$4')"
  );
  
  // 3. Replace expression + INTERVAL expr unit
  processed = processed.replace(
    /([a-zA-Z0-9_\.\'`"()\-]+)\s*\+\s*INTERVAL\s+([a-zA-Z0-9_\.\'`"()\-]+)\s+(YEAR|MONTH|DAY|HOUR|MINUTE|SECOND|WEEK)s?/gi,
    "DATE_ADD_FN($1, $2, '$3')"
  );
  
  // 4. Replace expression - INTERVAL expr unit
  processed = processed.replace(
    /([a-zA-Z0-9_\.\'`"()\-]+)\s*-\s*INTERVAL\s+([a-zA-Z0-9_\.\'`"()\-]+)\s+(YEAR|MONTH|DAY|HOUR|MINUTE|SECOND|WEEK)s?/gi,
    "DATE_SUB_FN($1, $2, '$3')"
  );

  // 5. Replace TIMESTAMPDIFF(unit, dt1, dt2)
  processed = processed.replace(
    /TIMESTAMPDIFF\s*\(\s*(YEAR|MONTH|DAY|HOUR|MINUTE|SECOND|WEEK)\s*,\s*([\s\S]*?)\s*,\s*([\s\S]*?)\s*\)/gi,
    "TIMESTAMPDIFF_FN('$1', $2, $3)"
  );

  // 6. Replace CAST(x AS SIGNED [INTEGER]) / CAST(x AS UNSIGNED [INTEGER])
  processed = processed.replace(/CAST\s*\(\s*([\s\S]*?)\s+AS\s+(SIGNED|UNSIGNED)(?:\s+INTEGER)?\s*\)/gi, "CAST($1 AS INTEGER)");
  
  return processed;
}

// SQL helper injections to simulate MySQL on SQLite
function injectCustomSqlFunctions(db) {
  // CONCAT
  db.create_function("concat", (...args) => {
    return args.map(a => a === null ? '' : String(a)).join('');
  });

  // CONCAT_WS
  db.create_function("concat_ws", (separator, ...args) => {
    if (separator === null) return null;
    return args.filter(a => a !== null).map(String).join(separator);
  });

  // DATEDIFF
  db.create_function("datediff", (val1, val2) => {
    const p1 = parseDateParts(val1);
    const p2 = parseDateParts(val2);
    if (!p1 || !p2) return null;
    const t1 = Date.UTC(p1.year, p1.month - 1, p1.day);
    const t2 = Date.UTC(p2.year, p2.month - 1, p2.day);
    return Math.round((t1 - t2) / (1000 * 60 * 60 * 24));
  });

  // NOW
  db.create_function("now", () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  });

  // CURDATE
  db.create_function("curdate", () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  });

  // IFNULL
  db.create_function("ifnull", (val, fallback) => {
    return val === null ? fallback : val;
  });

  // YEAR / MONTH / DAY / DAYOFMONTH / HOUR / DAYOFWEEK
  db.create_function("year", (val) => {
    const parts = parseDateParts(val);
    return parts ? parts.year : null;
  });
  db.create_function("month", (val) => {
    const parts = parseDateParts(val);
    return parts ? parts.month : null;
  });
  db.create_function("day", (val) => {
    const parts = parseDateParts(val);
    return parts ? parts.day : null;
  });
  db.create_function("dayofmonth", (val) => {
    const parts = parseDateParts(val);
    return parts ? parts.day : null;
  });
  db.create_function("hour", (val) => {
    const parts = parseDateParts(val);
    return parts ? parts.hour : null;
  });
  db.create_function("dayofweek", (val) => {
    const parts = parseDateParts(val);
    if (!parts) return null;
    return parts.jsDate.getUTCDay() + 1;
  });

  // DATE_FORMAT
  db.create_function("date_format", (val, fmt) => {
    const parts = parseDateParts(val);
    if (!parts || !fmt) return null;
    
    let result = fmt;
    const pad = (num, len = 2) => String(num).padStart(len, '0');
    const wday = parts.jsDate.getUTCDay();
    
    const replacements = {
      '%Y': String(parts.year),
      '%y': String(parts.year).slice(-2),
      '%m': pad(parts.month),
      '%c': String(parts.month),
      '%d': pad(parts.day),
      '%e': String(parts.day),
      '%H': pad(parts.hour),
      '%i': pad(parts.minute),
      '%s': pad(parts.second),
      '%w': String(wday)
    };
    
    for (const [key, value] of Object.entries(replacements)) {
      result = result.split(key).join(value);
    }
    
    return result;
  });

  // SUBSTRING
  db.create_function("substring", (str, pos, len) => {
    if (str === null || str === undefined) return null;
    const s = String(str);
    const start = pos < 0 ? s.length + pos : pos - 1;
    if (len !== undefined && len !== null) {
      return s.substring(start, start + len);
    }
    return s.substring(start);
  });

  // LCASE / UCASE
  db.create_function("lcase", (val) => val === null ? null : String(val).toLowerCase());
  db.create_function("ucase", (val) => val === null ? null : String(val).toUpperCase());

  // DATE_ADD_FN
  function addDateInterval(dateVal, expr, unit) {
    const parts = parseDateParts(dateVal);
    if (!parts) return null;
    
    const num = parseInt(expr, 10);
    if (isNaN(num)) return null;
    
    const d = parts.jsDate;
    const u = unit.toUpperCase();
    
    if (u === 'YEAR') {
      d.setUTCFullYear(d.getUTCFullYear() + num);
    } else if (u === 'MONTH') {
      d.setUTCMonth(d.getUTCMonth() + num);
    } else if (u === 'DAY') {
      d.setUTCDate(d.getUTCDate() + num);
    } else if (u === 'WEEK') {
      d.setUTCDate(d.getUTCDate() + num * 7);
    } else if (u === 'HOUR') {
      d.setUTCHours(d.getUTCHours() + num);
    } else if (u === 'MINUTE') {
      d.setUTCMinutes(d.getUTCMinutes() + num);
    } else if (u === 'SECOND') {
      d.setUTCSeconds(d.getUTCSeconds() + num);
    } else {
      return null;
    }
    
    const pad = (n) => String(n).padStart(2, '0');
    const dateStr = `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
    if (parts.hour === 0 && parts.minute === 0 && parts.second === 0) {
      return dateStr;
    }
    return `${dateStr} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
  }

  db.create_function("date_add_fn", (dateVal, expr, unit) => {
    return addDateInterval(dateVal, expr, unit);
  });

  db.create_function("date_sub_fn", (dateVal, expr, unit) => {
    return addDateInterval(dateVal, -parseInt(expr, 10), unit);
  });

  // TIMESTAMPDIFF_FN
  db.create_function("timestampdiff_fn", (unit, dt1, dt2) => {
    const p1 = parseDateParts(dt1);
    const p2 = parseDateParts(dt2);
    if (!p1 || !p2) return null;
    
    const u = unit.toUpperCase();
    const d1 = p1.jsDate;
    const d2 = p2.jsDate;
    
    if (u === 'YEAR') {
      let years = d2.getUTCFullYear() - d1.getUTCFullYear();
      const m1 = d1.getUTCMonth(), m2 = d2.getUTCMonth();
      const day1 = d1.getUTCDate(), day2 = d2.getUTCDate();
      if (m2 < m1 || (m2 === m1 && day2 < day1)) {
        years--;
      }
      return years;
    }
    if (u === 'MONTH') {
      let months = (d2.getUTCFullYear() - d1.getUTCFullYear()) * 12 + (d2.getUTCMonth() - d1.getUTCMonth());
      const day1 = d1.getUTCDate(), day2 = d2.getUTCDate();
      if (day2 < day1) {
        months--;
      }
      return months;
    }
    
    const diffMs = d2.getTime() - d1.getTime();
    if (u === 'DAY') {
      return Math.floor(diffMs / (1000 * 60 * 60 * 24));
    }
    if (u === 'WEEK') {
      return Math.floor(diffMs / (1000 * 60 * 60 * 24 * 7));
    }
    if (u === 'HOUR') {
      return Math.floor(diffMs / (1000 * 60 * 60));
    }
    if (u === 'MINUTE') {
      return Math.floor(diffMs / (1000 * 60));
    }
    if (u === 'SECOND') {
      return Math.floor(diffMs / 1000);
    }
    return null;
  });
}

// Evaluate a user's query against the reference query
function evaluateQuery(userQuery, question) {
  const scenario = SCENARIOS[question.scenario];
  const db = new state.sqlEngine.Database();
  injectCustomSqlFunctions(db);

  try {
    // 1. Run schema DDL & DML
    db.run(scenario.schemaSql);

    // 2. Run expected solution SQL query
    const preprocessedSolutionSql = preprocessSqlForSqlite(question.solutionSql);
    const refResult = db.exec(preprocessedSolutionSql);

    // 3. Run user query
    let userResult;
    const userStartTime = performance.now();
    try {
      const preprocessedUserSql = preprocessSqlForSqlite(userQuery);
      userResult = db.exec(preprocessedUserSql);
    } catch (err) {
      return {
        success: false,
        errorType: 'syntax',
        message: err.message
      };
    }
    const userEndTime = performance.now();
    const execTimeMs = (userEndTime - userStartTime).toFixed(2);

    // 4. Compare outputs
    const refIsEmpty = refResult.length === 0;
    const userIsEmpty = userResult.length === 0;

    if (refIsEmpty !== userIsEmpty) {
      return {
        success: false,
        errorType: 'mismatch',
        message: "Row Count Mismatch (Empty set vs Result records)",
        userResult,
        refResult,
        execTimeMs
      };
    }

    if (refIsEmpty && userIsEmpty) {
      return {
        success: true,
        userResult: null,
        refResult: null,
        execTimeMs
      };
    }

    const userCols = userResult[0].columns;
    const refCols = refResult[0].columns;
    const userRows = userResult[0].values;
    const refRows = refResult[0].values;

    // Check column count
    if (userCols.length !== refCols.length) {
      return {
        success: false,
        errorType: 'mismatch',
        message: `Column Count Mismatch! Expected ${refCols.length} columns, but your query returned ${userCols.length}.`,
        userResult,
        refResult,
        execTimeMs
      };
    }

    // Check column name matches (case insensitive names comparison)
    const userColsLower = userCols.map(c => c.toLowerCase());
    const refColsLower = refCols.map(c => c.toLowerCase());
    let colsMismatch = false;
    for (let i = 0; i < refColsLower.length; i++) {
      if (userColsLower[i] !== refColsLower[i]) {
        colsMismatch = true;
        break;
      }
    }
    if (colsMismatch) {
      return {
        success: false,
        errorType: 'mismatch',
        message: `Column Name Mismatch! Expected columns: [${refCols.join(', ')}], but got [${userCols.join(', ')}]`,
        userResult,
        refResult,
        execTimeMs
      };
    }

    // Check row count
    if (userRows.length !== refRows.length) {
      return {
        success: false,
        errorType: 'mismatch',
        message: `Row Count Mismatch! Expected ${refRows.length} rows, but your query returned ${userRows.length}.`,
        userResult,
        refResult,
        execTimeMs
      };
    }

    // Check cells matching
    const matches = compareRows(userRows, refRows, !!question.ordered);
    if (!matches) {
      return {
        success: false,
        errorType: 'mismatch',
        message: `Output Values Mismatch! The cells contents did not match the expected solution.`,
        userResult,
        refResult,
        execTimeMs
      };
    }

    return {
      success: true,
      userResult,
      refResult,
      execTimeMs
    };

  } catch (err) {
    return {
      success: false,
      errorType: 'system',
      message: err.message
    };
  } finally {
    db.close();
  }
}

// Run Active User Query (runs on Mock database and renders in Console tab)
function runActiveQuery() {
  // Move to console tab
  triggerConsoleTab('console');

  const consoleOutput = document.getElementById('console-output');
  consoleOutput.innerHTML = `
    <div class="console-placeholder">
      <span class="console-placeholder-icon">🔄</span>
      <p>Running query and comparing with expected output...</p>
    </div>
  `;

  const question = QUESTIONS.find(q => q.id === state.activeQuestionId);
  if (!question) return;

  const userQuery = state.editor ? state.editor.getValue().trim() : '';
  if (!userQuery) {
    consoleOutput.innerHTML = `
      <div class="result-status-card error">
        <span class="result-status-icon">⚠️</span>
        <span>Query is empty! Write your SQL statement first.</span>
      </div>
    `;
    return;
  }

  const evalResult = evaluateQuery(userQuery, question);

  if (evalResult.success) {
    let rowsCount = 0;
    let gridHtml = '<p style="color: var(--text-muted); font-size:11px;">No records</p>';
    
    if (evalResult.userResult && evalResult.userResult.length > 0) {
      const cols = evalResult.userResult[0].columns;
      const rows = evalResult.userResult[0].values;
      rowsCount = rows.length;
      gridHtml = `
        <div class="sample-data-container">
          <table class="sample-data-table">
            <thead>
              <tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map(row => `
                <tr>
                  ${row.map(val => `<td>${val === null ? '<em>NULL</em>' : escapeHtml(String(val))}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    consoleOutput.innerHTML = `
      <div class="result-status-card success" style="margin-bottom: 12px;">
        <span class="result-status-icon">✓</span>
        <span>Accepted (Sample Test Case Passed) - Time: ${evalResult.execTimeMs}ms</span>
      </div>
      <div style="font-size:12px; font-weight:600; color: var(--text-secondary); margin-bottom: 6px;">OUTPUT RESULT (${rowsCount} rows):</div>
      ${gridHtml}
    `;
  } else {
    if (evalResult.errorType === 'syntax') {
      consoleOutput.innerHTML = `
        <div class="result-status-card error">
          <span class="result-status-icon">❌</span>
          <span>SQL Query Execution Failed (Syntax Error)</span>
        </div>
        <div class="result-error-msg">${escapeHtml(evalResult.message)}</div>
      `;
    } else if (evalResult.errorType === 'mismatch') {
      renderDiffOutput(consoleOutput, evalResult.userResult, evalResult.refResult, evalResult.message);
    } else {
      consoleOutput.innerHTML = `
        <div class="result-status-card error">
          <span class="result-status-icon">❌</span>
          <span>Evaluation Failed</span>
        </div>
        <div class="result-error-msg">${escapeHtml(evalResult.message)}</div>
      `;
    }
  }
}

// Compare query results fuzzy check cell-by-cell matching
function valuesEqual(v1, v2) {
  if (v1 === v2) return true;
  if (v1 === null || v2 === null) return false;
  
  // If both can be parsed as numbers, do an epsilon comparison
  const f1 = parseFloat(v1);
  const f2 = parseFloat(v2);
  if (!isNaN(f1) && !isNaN(f2) && String(v1).trim() !== '' && String(v2).trim() !== '') {
    return Math.abs(f1 - f2) < 0.00001;
  }
  
  // Clean string matching (case insensitive, trim spaces)
  return String(v1).toLowerCase().trim() === String(v2).toLowerCase().trim();
}

function compareRows(userRows, refRows, ordered) {
  if (userRows.length !== refRows.length) return false;

  if (ordered) {
    for (let i = 0; i < userRows.length; i++) {
      const uRow = userRows[i];
      const rRow = refRows[i];
      if (uRow.length !== rRow.length) return false;
      for (let j = 0; j < uRow.length; j++) {
        if (!valuesEqual(uRow[j], rRow[j])) return false;
      }
    }
    return true;
  } else {
    // Permutation matching (Unordered matching)
    const matched = new Array(refRows.length).fill(false);
    for (let i = 0; i < userRows.length; i++) {
      const uRow = userRows[i];
      let found = false;
      for (let j = 0; j < refRows.length; j++) {
        if (matched[j]) continue;
        const rRow = refRows[j];
        if (uRow.length === rRow.length) {
          let cellMatch = true;
          for (let k = 0; k < uRow.length; k++) {
            if (!valuesEqual(uRow[k], rRow[k])) {
              cellMatch = false;
              break;
            }
          }
          if (cellMatch) {
            matched[j] = true;
            found = true;
            break;
          }
        }
      }
      if (!found) return false;
    }
    return true;
  }
}

// Submit Solution (evaluates user results against expected results)
function submitSolution() {
  // Move to submission tab
  triggerConsoleTab('submit');

  const consoleOutput = document.getElementById('console-output');
  consoleOutput.innerHTML = `
    <div class="console-placeholder">
      <span class="console-placeholder-icon">🚀</span>
      <p>Running test cases and verifying results against expected output...</p>
    </div>
  `;

  const question = QUESTIONS.find(q => q.id === state.activeQuestionId);
  if (!question) return;

  const userQuery = state.editor ? state.editor.getValue().trim() : '';
  if (!userQuery) {
    consoleOutput.innerHTML = `
      <div class="result-status-card error">
        <span class="result-status-icon">⚠️</span>
        <span>Query is empty! Write your SQL statement before submitting.</span>
      </div>
    `;
    return;
  }

  const evalResult = evaluateQuery(userQuery, question);

  if (evalResult.success) {
    onSubmissionSuccess(question.id);
  } else {
    if (evalResult.errorType === 'syntax') {
      consoleOutput.innerHTML = `
        <div class="result-status-card error">
          <span class="result-status-icon">❌</span>
          <span>Syntax / Compilation Error! Test Cases Failed.</span>
        </div>
        <div class="result-error-msg">${escapeHtml(evalResult.message)}</div>
      `;
    } else if (evalResult.errorType === 'mismatch') {
      renderDiffOutput(consoleOutput, evalResult.userResult, evalResult.refResult, evalResult.message);
    } else {
      consoleOutput.innerHTML = `
        <div class="result-status-card error">
          <span class="result-status-icon">❌</span>
          <span>Submission Validation Failed</span>
        </div>
        <div class="result-error-msg">${escapeHtml(evalResult.message)}</div>
      `;
    }
  }
}

// Submission Success Handler
function onSubmissionSuccess(questionId) {
  pauseTimer();
  state.completedQuestions[questionId] = true;
  saveStateToLocalStorage();
  updateGlobalProgress();
  renderSidebar();

  const consoleOutput = document.getElementById('console-output');
  consoleOutput.innerHTML = `
    <div class="result-status-card success" style="padding: 24px; flex-direction: column; align-items: center; text-align: center; gap: 16px;">
      <div class="result-status-icon success-icon-animated" style="font-size: 48px; background: rgba(16, 185, 129, 0.1); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">🎉</div>
      <div>
        <h2 style="font-size: 20px; font-weight: 700; color: #a7f3d0; margin-bottom: 6px;">Accepted!</h2>
        <p style="font-size: 14px; color: var(--text-secondary);">Your SQL query successfully solved all test cases for this question!</p>
      </div>
    </div>
  `;

  showToast('Submission accepted! Question Solved.', 'success-toast');
}

// Render Side-by-Side Diff Panels
function renderDiffOutput(container, userResult, refResult, errorMessage) {
  let userTableHtml = '<p style="color: var(--text-muted); font-size:11px;">No records</p>';
  if (userResult && userResult.length > 0) {
    const cols = userResult[0].columns;
    const rows = userResult[0].values;
    userTableHtml = `
      <table class="diff-table">
        <thead>
          <tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.map(row => `<tr class="mismatch">${row.map(v => `<td>${v === null ? 'NULL' : escapeHtml(String(v))}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    `;
  }

  let refTableHtml = '<p style="color: var(--text-muted); font-size:11px;">No records</p>';
  if (refResult && refResult.length > 0) {
    const cols = refResult[0].columns;
    const rows = refResult[0].values;
    refTableHtml = `
      <table class="diff-table">
        <thead>
          <tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.map(row => `<tr class="correct">${row.map(v => `<td>${v === null ? 'NULL' : escapeHtml(String(v))}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    `;
  }

  container.innerHTML = `
    <div class="result-status-card error" style="margin-bottom: 12px;">
      <span class="result-status-icon">❌</span>
      <span>Wrong Answer!</span>
    </div>
    <div class="result-error-msg" style="margin-bottom: 20px; font-family: var(--font-sans); font-size: 13px;">${escapeHtml(errorMessage)}</div>
    
    <div class="diff-container">
      <div class="diff-panel-group">
        <div class="diff-subpanel">
          <div class="diff-subpanel-title">Your Query Output</div>
          <div class="diff-table-wrapper">${userTableHtml}</div>
        </div>
        <div class="diff-subpanel">
          <div class="diff-subpanel-title" style="color: var(--success);">Expected Correct Output</div>
          <div class="diff-table-wrapper">${refTableHtml}</div>
        </div>
      </div>
    </div>
  `;
}

// Helper: Trigger console tab selection programmatically
function triggerConsoleTab(tabName) {
  document.querySelectorAll('#console-tabs .tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  state.activeTabRight = tabName;
}

// Render Dashboard overlay charts and stats
function renderDashboardStats() {
  const totalQuestions = QUESTIONS.length;
  const completedQuestions = Object.values(state.completedQuestions).filter(Boolean).length;
  const globalPct = totalQuestions > 0 ? Math.round((completedQuestions / totalQuestions) * 100) : 0;

  // Render progress ring circle svg stroke-dashoffset
  // Circumference = 2 * PI * r = 2 * 3.14159 * 54 = 339.292
  const circ = 339.292;
  const offset = circ - (globalPct / 100) * circ;
  document.getElementById('dashboard-ring-circle').style.strokeDashoffset = offset.toString();
  document.getElementById('dashboard-percentage-text').innerText = `${globalPct}%`;

  // Count by difficulty
  const difficulties = { Easy: 0, Medium: 0, Hard: 0 };
  const compDiffs = { Easy: 0, Medium: 0, Hard: 0 };

  QUESTIONS.forEach(q => {
    difficulties[q.difficulty]++;
    if (state.completedQuestions[q.id]) {
      compDiffs[q.difficulty]++;
    }
  });

  document.getElementById('stat-easy-count').innerText = `${compDiffs.Easy}/${difficulties.Easy}`;
  document.getElementById('stat-med-count').innerText = `${compDiffs.Medium}/${difficulties.Medium}`;
  document.getElementById('stat-hard-count').innerText = `${compDiffs.Hard}/${difficulties.Hard}`;

  // Time calculations
  let totalSeconds = 0;
  Object.values(state.timers).forEach(sec => {
    totalSeconds += sec || 0;
  });
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  document.getElementById('stat-time-spent').innerText = `${hrs}h ${mins}m`;

  // Render topic statistics breakdown lists
  const topicStatsContainer = document.getElementById('topic-list-stats');
  topicStatsContainer.innerHTML = '';

  // Group questions by topic
  const topics = {};
  QUESTIONS.forEach(q => {
    if (!topics[q.topic]) topics[q.topic] = [];
    topics[q.topic].push(q);
  });

  Object.keys(topics).forEach(topicName => {
    const questions = topics[topicName];
    const completed = questions.filter(q => state.completedQuestions[q.id]).length;
    const pct = Math.round((completed / questions.length) * 100);

    const item = document.createElement('div');
    item.className = 'topic-stat-item';
    item.innerHTML = `
      <div class="topic-stat-info">
        <span class="topic-stat-name">${topicName}</span>
        <span class="topic-stat-count">${completed}/${questions.length} (${pct}%)</span>
      </div>
      <div class="topic-stat-bar-container">
        <div class="topic-stat-bar-fill" style="width: ${pct}%"></div>
      </div>
    `;
    topicStatsContainer.appendChild(item);
  });
}

// Helper: Escape HTML strings to prevent rendering issues in output tables
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
