const Course = require('../models/Course');

const coursesData = [
  {
    title: 'MERN Full Stack Development',
    slug: 'mern-full-stack',
    description: 'Master the complete MERN stack — MongoDB, Express.js, React, and Node.js. Build production-ready web applications from scratch with modern best practices, REST APIs, authentication, and deployment.',
    shortDescription: 'Build full-stack web apps with MongoDB, Express, React & Node.js',
    category: 'web-dev',
    difficulty: 'intermediate',
    duration: '10 weeks',
    totalWeeks: 10,
    skills: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs', 'JWT', 'Git'],
    prerequisites: ['HTML', 'CSS', 'JavaScript Basics'],
    salaryRange: '₹6-12 LPA',
    icon: '⚛️',
    color: '#61dafb',
    rating: 4.8,
    modules: [
      { title: 'Web Development Foundations', description: 'HTML5, CSS3, responsive design, and modern layout techniques including Flexbox and Grid.', duration: '1 week', order: 1, topics: ['HTML5 Semantics', 'CSS3 Flexbox & Grid', 'Responsive Design', 'Media Queries'] },
      { title: 'JavaScript Deep Dive', description: 'ES6+ features, async programming, closures, prototypes, and DOM manipulation.', duration: '1 week', order: 2, topics: ['ES6+ Syntax', 'Promises & Async/Await', 'Closures & Scope', 'DOM Manipulation'] },
      { title: 'React Fundamentals', description: 'Components, JSX, props, state, and the virtual DOM.', duration: '1 week', order: 3, topics: ['JSX', 'Components', 'Props & State', 'Event Handling'] },
      { title: 'React Advanced Patterns', description: 'Hooks, context API, custom hooks, and performance optimization.', duration: '1 week', order: 4, topics: ['useState & useEffect', 'useContext', 'Custom Hooks', 'React.memo'] },
      { title: 'Node.js & Express', description: 'Server-side JavaScript, Express framework, middleware, and routing.', duration: '1 week', order: 5, topics: ['Node.js Runtime', 'Express Setup', 'Middleware', 'Routing'] },
      { title: 'MongoDB & Mongoose', description: 'NoSQL database design, CRUD operations, schemas, and data modeling.', duration: '1 week', order: 6, topics: ['MongoDB Atlas', 'Mongoose Schemas', 'CRUD Operations', 'Aggregation'] },
      { title: 'REST API Development', description: 'Design and build RESTful APIs with authentication and validation.', duration: '1 week', order: 7, topics: ['REST Principles', 'API Design', 'Validation', 'Error Handling'] },
      { title: 'Authentication & Security', description: 'JWT authentication, bcrypt, CORS, and security best practices.', duration: '1 week', order: 8, topics: ['JWT', 'bcrypt', 'CORS', 'Helmet.js'] },
      { title: 'Full Stack Project', description: 'Build a complete full-stack application integrating all learned concepts.', duration: '1 week', order: 9, topics: ['Project Planning', 'Frontend-Backend Integration', 'State Management', 'File Upload'] },
      { title: 'Deployment & DevOps', description: 'Deploy applications using Vercel, Render, and MongoDB Atlas.', duration: '1 week', order: 10, topics: ['Vercel Deployment', 'Render Setup', 'Environment Variables', 'CI/CD Basics'] }
    ]
  },
  {
    title: 'Data Analytics with Python',
    slug: 'data-analytics-python',
    description: 'Learn data analysis, visualization, and machine learning fundamentals using Python. Work with real datasets, build dashboards, and extract actionable insights from data.',
    shortDescription: 'Analyze data and build visualizations with Python',
    category: 'data',
    difficulty: 'beginner',
    duration: '8 weeks',
    totalWeeks: 8,
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL', 'Jupyter', 'Statistics'],
    prerequisites: ['Basic Programming', 'Mathematics'],
    salaryRange: '₹5-10 LPA',
    icon: '📊',
    color: '#f59e0b',
    rating: 4.6,
    modules: [
      { title: 'Python for Data Science', description: 'Python fundamentals focused on data science applications.', duration: '1 week', order: 1, topics: ['Python Basics', 'Data Types', 'Functions', 'List Comprehensions'] },
      { title: 'NumPy & Scientific Computing', description: 'Numerical computing with NumPy arrays and operations.', duration: '1 week', order: 2, topics: ['NumPy Arrays', 'Broadcasting', 'Linear Algebra', 'Random Sampling'] },
      { title: 'Pandas for Data Manipulation', description: 'Data cleaning, transformation, and analysis with Pandas.', duration: '1 week', order: 3, topics: ['DataFrames', 'Indexing', 'Groupby', 'Merge & Join'] },
      { title: 'Data Visualization', description: 'Create compelling visualizations with Matplotlib and Seaborn.', duration: '1 week', order: 4, topics: ['Matplotlib', 'Seaborn', 'Plot Types', 'Customization'] },
      { title: 'SQL for Analytics', description: 'Query databases and integrate SQL with Python workflows.', duration: '1 week', order: 5, topics: ['SQL Queries', 'Joins', 'Subqueries', 'SQLAlchemy'] },
      { title: 'Statistics & Probability', description: 'Statistical concepts essential for data analysis.', duration: '1 week', order: 6, topics: ['Descriptive Stats', 'Probability', 'Hypothesis Testing', 'Distributions'] },
      { title: 'Machine Learning Basics', description: 'Introduction to ML with scikit-learn.', duration: '1 week', order: 7, topics: ['Regression', 'Classification', 'Model Evaluation', 'Feature Engineering'] },
      { title: 'Capstone Project', description: 'End-to-end data analysis project with real-world dataset.', duration: '1 week', order: 8, topics: ['Problem Definition', 'EDA', 'Modeling', 'Presentation'] }
    ]
  },
  {
    title: 'Java Backend Development',
    slug: 'java-backend',
    description: 'Build enterprise-grade backend systems with Java, Spring Boot, and microservices architecture. Learn database design, API development, and system design principles.',
    shortDescription: 'Enterprise backend development with Java & Spring Boot',
    category: 'backend',
    difficulty: 'intermediate',
    duration: '9 weeks',
    totalWeeks: 9,
    skills: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST APIs', 'Microservices', 'Docker'],
    prerequisites: ['Java Basics', 'OOP Concepts'],
    salaryRange: '₹7-15 LPA',
    icon: '☕',
    color: '#ef4444',
    rating: 4.7,
    modules: [
      { title: 'Java Advanced Concepts', description: 'Collections, generics, streams, and lambda expressions.', duration: '1 week', order: 1, topics: ['Collections Framework', 'Generics', 'Streams API', 'Lambda Expressions'] },
      { title: 'Spring Framework Basics', description: 'Dependency injection, IoC container, and Spring configuration.', duration: '1 week', order: 2, topics: ['IoC Container', 'Dependency Injection', 'Bean Lifecycle', 'Configuration'] },
      { title: 'Spring Boot', description: 'Rapid application development with Spring Boot.', duration: '1 week', order: 3, topics: ['Auto-configuration', 'Starters', 'Application Properties', 'Profiles'] },
      { title: 'REST API with Spring', description: 'Build RESTful web services with Spring MVC.', duration: '1 week', order: 4, topics: ['Controllers', 'Request Mapping', 'Validation', 'Exception Handling'] },
      { title: 'Database & JPA', description: 'Database design and ORM with Hibernate/JPA.', duration: '1 week', order: 5, topics: ['JPA Entities', 'Repositories', 'JPQL', 'Transactions'] },
      { title: 'Security & Authentication', description: 'Secure applications with Spring Security.', duration: '1 week', order: 6, topics: ['Spring Security', 'JWT', 'OAuth2', 'RBAC'] },
      { title: 'Microservices Architecture', description: 'Design and build microservices systems.', duration: '1 week', order: 7, topics: ['Service Design', 'API Gateway', 'Service Discovery', 'Circuit Breaker'] },
      { title: 'Testing & Quality', description: 'Unit testing, integration testing, and code quality.', duration: '1 week', order: 8, topics: ['JUnit 5', 'Mockito', 'Integration Tests', 'SonarQube'] },
      { title: 'Deployment & Containers', description: 'Docker, Kubernetes basics, and cloud deployment.', duration: '1 week', order: 9, topics: ['Docker', 'Docker Compose', 'AWS Basics', 'CI/CD'] }
    ]
  },
  {
    title: 'React Native Mobile Development',
    slug: 'react-native-mobile',
    description: 'Build cross-platform mobile apps for iOS and Android using React Native. Learn native modules, navigation, state management, and app store deployment.',
    shortDescription: 'Cross-platform mobile apps with React Native',
    category: 'mobile',
    difficulty: 'intermediate',
    duration: '8 weeks',
    totalWeeks: 8,
    skills: ['React Native', 'JavaScript', 'Mobile UI', 'Redux', 'Firebase', 'App Store'],
    prerequisites: ['React Basics', 'JavaScript'],
    salaryRange: '₹6-14 LPA',
    icon: '📱',
    color: '#8b5cf6',
    rating: 4.5,
    modules: [
      { title: 'React Native Setup & Basics', description: 'Environment setup, core components, and styling.', duration: '1 week', order: 1, topics: ['Expo Setup', 'Core Components', 'Styling', 'Flexbox Layout'] },
      { title: 'Navigation & Routing', description: 'Screen navigation with React Navigation.', duration: '1 week', order: 2, topics: ['Stack Navigator', 'Tab Navigator', 'Drawer', 'Deep Linking'] },
      { title: 'State Management', description: 'Managing app state with Redux and Context API.', duration: '1 week', order: 3, topics: ['Redux Toolkit', 'Context API', 'AsyncStorage', 'State Patterns'] },
      { title: 'Native APIs & Modules', description: 'Camera, location, notifications, and device APIs.', duration: '1 week', order: 4, topics: ['Camera', 'Geolocation', 'Push Notifications', 'Permissions'] },
      { title: 'Networking & Data', description: 'API integration, authentication, and data persistence.', duration: '1 week', order: 5, topics: ['Fetch API', 'Axios', 'Firebase', 'Offline Storage'] },
      { title: 'UI/UX for Mobile', description: 'Animations, gestures, and mobile-first design.', duration: '1 week', order: 6, topics: ['Animated API', 'Gesture Handler', 'Reanimated', 'Custom Components'] },
      { title: 'Testing & Debugging', description: 'Testing strategies and debugging tools for React Native.', duration: '1 week', order: 7, topics: ['Jest', 'React Native Testing Library', 'Flipper', 'Debugging'] },
      { title: 'App Store Deployment', description: 'Build, sign, and publish to App Store and Google Play.', duration: '1 week', order: 8, topics: ['Build Configuration', 'Code Signing', 'App Store', 'Google Play'] }
    ]
  },
  {
    title: 'DevOps & Cloud Engineering',
    slug: 'devops-cloud',
    description: 'Master DevOps practices, CI/CD pipelines, containerization, and cloud infrastructure. Learn AWS, Docker, Kubernetes, and infrastructure as code.',
    shortDescription: 'DevOps, CI/CD, and cloud infrastructure with AWS',
    category: 'devops',
    difficulty: 'advanced',
    duration: '7 weeks',
    totalWeeks: 7,
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux', 'Terraform', 'Jenkins'],
    prerequisites: ['Linux Basics', 'Networking', 'Any Programming Language'],
    salaryRange: '₹8-18 LPA',
    icon: '🚀',
    color: '#10b981',
    rating: 4.4,
    modules: [
      { title: 'Linux & Shell Scripting', description: 'Linux fundamentals and automation with bash scripts.', duration: '1 week', order: 1, topics: ['Linux Commands', 'File System', 'Shell Scripts', 'Cron Jobs'] },
      { title: 'Version Control & Git', description: 'Advanced Git workflows and collaboration.', duration: '1 week', order: 2, topics: ['Git Branching', 'Pull Requests', 'Merge Strategies', 'Git Hooks'] },
      { title: 'Docker & Containers', description: 'Containerize applications with Docker.', duration: '1 week', order: 3, topics: ['Dockerfile', 'Docker Compose', 'Multi-stage Builds', 'Container Registry'] },
      { title: 'CI/CD Pipelines', description: 'Automate build, test, and deployment pipelines.', duration: '1 week', order: 4, topics: ['GitHub Actions', 'Jenkins', 'Pipeline Design', 'Automated Testing'] },
      { title: 'AWS Cloud Services', description: 'Core AWS services for application deployment.', duration: '1 week', order: 5, topics: ['EC2', 'S3', 'RDS', 'Lambda'] },
      { title: 'Kubernetes', description: 'Container orchestration with Kubernetes.', duration: '1 week', order: 6, topics: ['Pods', 'Services', 'Deployments', 'ConfigMaps'] },
      { title: 'Infrastructure as Code', description: 'Manage infrastructure with Terraform and monitoring.', duration: '1 week', order: 7, topics: ['Terraform', 'Ansible', 'Monitoring', 'Logging'] }
    ]
  },
  {
    title: 'UI/UX Design Fundamentals',
    slug: 'uiux-design',
    description: 'Learn user-centered design principles, wireframing, prototyping, and usability testing. Master Figma and build a professional design portfolio.',
    shortDescription: 'Design beautiful, user-centered digital experiences',
    category: 'design',
    difficulty: 'beginner',
    duration: '6 weeks',
    totalWeeks: 6,
    skills: ['Figma', 'UI Design', 'UX Research', 'Prototyping', 'Design Systems', 'Wireframing'],
    prerequisites: ['Basic Computer Skills', 'Creative Thinking'],
    salaryRange: '₹4-10 LPA',
    icon: '🎨',
    color: '#ec4899',
    rating: 4.6,
    modules: [
      { title: 'Design Thinking & UX Principles', description: 'User-centered design methodology and UX fundamentals.', duration: '1 week', order: 1, topics: ['Design Thinking', 'User Research', 'Personas', 'User Journeys'] },
      { title: 'Wireframing & Information Architecture', description: 'Structure and layout planning for digital products.', duration: '1 week', order: 2, topics: ['Wireframes', 'Sitemaps', 'User Flows', 'IA Principles'] },
      { title: 'Visual Design Principles', description: 'Color theory, typography, spacing, and visual hierarchy.', duration: '1 week', order: 3, topics: ['Color Theory', 'Typography', 'Spacing & Layout', 'Visual Hierarchy'] },
      { title: 'Figma Mastery', description: 'Complete Figma workflow from components to prototypes.', duration: '1 week', order: 4, topics: ['Figma Basics', 'Components', 'Auto Layout', 'Plugins'] },
      { title: 'Prototyping & Interaction Design', description: 'Create interactive prototypes and micro-interactions.', duration: '1 week', order: 5, topics: ['Prototyping', 'Animations', 'Micro-interactions', 'Design Handoff'] },
      { title: 'Design Systems & Portfolio', description: 'Build design systems and create a professional portfolio.', duration: '1 week', order: 6, topics: ['Design Tokens', 'Component Library', 'Portfolio Project', 'Case Studies'] }
    ]
  }
];

const seedCourses = async () => {
  try {
    const count = await Course.countDocuments();
    if (count > 0) {
      console.log('📚 Courses already seeded');
      return;
    }
    await Course.insertMany(coursesData);
    console.log('✅ Courses seeded successfully');
  } catch (error) {
    console.error('❌ Seed error:', error.message);
  }
};

module.exports = seedCourses;
