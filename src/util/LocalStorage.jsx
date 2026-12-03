


const employee = [
  {
    id: 1,
    firstName: "Ahmad",
    email: "employee1@gmail.com",
    password: "123",
    taskNumbers: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a responsive login page using React and CSS.",
        taskDate: "2026-12-01",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard",
        taskDescription: "Build an employee dashboard with task statistics.",
        taskDate: "2026-12-02",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Research UI Design",
        taskDescription: "Research modern dashboard designs and collect references.",
        taskDate: "2026-11-28",
        category: "Research"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Submit Project Report",
        taskDescription: "Prepare and submit the weekly project report.",
        taskDate: "2026-11-27",
        category: "Documentation"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Fix Navbar Bugs",
        taskDescription: "Fix responsive navigation and dropdown menu issues.",
        taskDate: "2026-12-03",
        category: "Bug Fixing"
      }
    ]
  },
  {
    id: 2,
    firstName: "Zubair",
    email: "employee2@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Develop API",
        taskDescription: "Create REST API endpoints for employee management.",
        taskDate: "2026-12-01",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Database Setup",
        taskDescription: "Configure the database and create employee tables.",
        taskDate: "2026-11-29",
        category: "Database"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Authentication System",
        taskDescription: "Implement secure employee and admin authentication.",
        taskDate: "2026-12-04",
        category: "Development"
      }
    ]
  },
  {
    id: 3,
    firstName: "Farid",
    email: "employee3@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Landing Page",
        taskDescription: "Design and develop the company landing page.",
        taskDate: "2026-12-02",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Logo Design",
        taskDescription: "Create a professional logo for the company.",
        taskDate: "2026-11-28",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Mobile UI Testing",
        taskDescription: "Test the mobile interface and report issues.",
        taskDate: "2026-11-26",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Profile Page",
        taskDescription: "Build a user profile page with editable information.",
        taskDate: "2026-12-05",
        category: "Development"
      }
    ]
  },
  {
    id: 4,
    firstName: "Wahid",
    email: "employee4@gmail.com",
    password: "123",
    taskNumbers: {
      active: 3,
      newTask: 2,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Write Unit Tests",
        taskDescription: "Write unit tests for the authentication module.",
        taskDate: "2026-12-01",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Login Errors",
        taskDescription: "Identify and fix login validation errors.",
        taskDate: "2026-11-29",
        category: "Bug Fixing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Performance Testing",
        taskDescription: "Check application speed and optimize performance.",
        taskDate: "2026-12-03",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Security Review",
        taskDescription: "Complete the security review before the deadline.",
        taskDate: "2026-11-27",
        category: "Security"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Test Report",
        taskDescription: "Document testing results and submit the report.",
        taskDate: "2026-12-06",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Browser Compatibility",
        taskDescription: "Verify the application in different browsers.",
        taskDate: "2026-11-30",
        category: "Testing"
      }
    ]
  },
  {
    id: 5,
    firstName: "Bilal",
    email: "employee5@gmail.com",
    password: "123",
    taskNumbers: {
      active: 4,
      newTask: 2,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Employee Cards",
        taskDescription: "Create reusable employee cards using React components.",
        taskDate: "2026-12-02",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Sidebar",
        taskDescription: "Design and implement a responsive dashboard sidebar.",
        taskDate: "2026-11-28",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Task Management UI",
        taskDescription: "Build a user interface to display and manage tasks.",
        taskDate: "2026-12-04",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Update Documentation",
        taskDescription: "Update the project documentation before submission.",
        taskDate: "2026-11-26",
        category: "Documentation"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Implement Filters",
        taskDescription: "Add filters to sort tasks by category and status.",
        taskDate: "2026-12-05",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Responsive Design",
        taskDescription: "Make the employee dashboard responsive on mobile devices.",
        taskDate: "2026-11-30",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Final UI Review",
        taskDescription: "Review all dashboard pages and report design issues.",
        taskDate: "2026-12-07",
        category: "Testing"
      }
    ]
  }
];


const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];


export const SetLocalStorage=()=>{
    localStorage.setItem('employee',JSON.stringify(employee))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage=()=>{
  const employee=JSON.parse(localStorage.getItem('employee'))
  const admin=JSON.parse(localStorage.getItem('admin'))

  return {employee,admin}
  
    
}