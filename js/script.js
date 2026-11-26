let tasks = [];

const generateId = () => Date.now();

const getFormValues = () => {
  return {
    title: document.getElementById('taskInput').value.trim(),
    date: document.getElementById('dateInput').value,
    priority: document.getElementById('priorityInput').value
  };
};

const clearForm = () => {
  document.getElementById('taskInput').value = '';
  document.getElementById('dateInput').value = '';
};


const addTask = () => {
  const { title, date, priority } = getFormValues();
  if (!title) return;

  let displayDate = 'No Date';
  if (date) {
    displayDate = new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  const newTask = {
    id: generateId(),
    title: title,
    date: displayDate,
    priority: priority,
    completed: false
  };

  tasks.push(newTask);
  clearForm();
  renderTasks();
};

window.toggleTask = (id) => {
  tasks = tasks.map(task => 
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
};

window.deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
};


const renderTasks = () => {
  const activeTasks = tasks.filter(t => !t.completed);
  const doneTasks = tasks.filter(t => t.completed);

  const createListHTML = (list) => list.map(t => `
    <li class="task-item ${t.completed ? 'completed' : ''}">
      <input type="checkbox" ${t.completed ? 'checked' : ''} onclick="toggleTask(${t.id})">
      <span class="task-title">${t.title}</span>
      <span class="task-date">${t.date}</span>
      <span class="task-priority priority-${t.priority}">${t.priority}</span>
      <button class="delete-btn" onclick="deleteTask(${t.id})">🗑️</button>
    </li>
  `).join('');

  document.getElementById('activeTasks').innerHTML = createListHTML(activeTasks);
  document.getElementById('completedTasks').innerHTML = createListHTML(doneTasks);

  const percentage = tasks.length ? Math.round((doneTasks.length / tasks.length) * 100) : 0;
  document.getElementById('progressText').innerHTML = `${percentage}%<br><span>Done</span>`;
  document.getElementById('progressCircle').setAttribute('stroke-dasharray', `${percentage}, 100`);

  const currentDateInput = document.getElementById('dateInput').value;
  renderCalendar(currentDateInput || null);
};


const renderCalendar = (dateString = null) => {
  const calendarGrid = document.getElementById('calendarGrid');
  const calendarMonthYear = document.getElementById('calendarMonthYear');
  
  const date = dateString ? new Date(dateString) : new Date();
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = dateString ? date.getDate() : new Date().getDate(); 

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  calendarMonthYear.innerText = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay(); 
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let daysHTML = `<span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>`;

  for (let i = 0; i < firstDay; i++) {
    daysHTML += `<span></span>`;
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const loopDateString = new Date(year, month, i).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    const hasActiveTask = tasks.some(task => task.date === loopDateString && !task.completed);

    let cssClasses = [];
    if (i === selectedDay && dateString) cssClasses.push('active-date'); 
    if (hasActiveTask) cssClasses.push('has-task'); 

    const classString = cssClasses.length > 0 ? `class="${cssClasses.join(' ')}"` : '';

    daysHTML += `<span ${classString}>${i}</span>`;
  }

  calendarGrid.innerHTML = daysHTML;
};


const addTaskBtn = document.getElementById('addTaskBtn');
if (addTaskBtn) addTaskBtn.addEventListener('click', addTask);

const dateInput = document.getElementById('dateInput');
if (dateInput) {
  dateInput.addEventListener('change', (e) => {
    if (e.target.value) {
      renderCalendar(e.target.value);
    } else {
      renderCalendar(); 
    }
  });
}

renderTasks();