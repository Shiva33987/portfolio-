export const orbitSkills = {
  inner: [
    { name: 'Python', icon: 'FileCode2', color: '#00D4FF', level: '92%' },
    { name: 'SQL', icon: 'Database', color: '#6C3DE8', level: '90%' },
    { name: 'Power BI', icon: 'BarChart3', color: '#39FF9A', level: '88%' },
    { name: 'Excel', icon: 'Table2', color: '#9B5DE5', level: '94%' },
  ],
  outer: [
    { name: 'Tableau', icon: 'PieChart', color: '#00D4FF', level: '82%' },
    { name: 'Pandas', icon: 'Layers', color: '#39FF9A', level: '90%' },
    { name: 'NumPy', icon: 'Cpu', color: '#6C3DE8', level: '88%' },
    { name: 'Matplotlib', icon: 'LineChart', color: '#9B5DE5', level: '85%' },
    { name: 'Seaborn', icon: 'Activity', color: '#00D4FF', level: '86%' },
    { name: 'MySQL', icon: 'Server', color: '#39FF9A', level: '89%' },
    { name: 'Sheets', icon: 'FileSpreadsheet', color: '#9B5DE5', level: '92%' },
    { name: 'EDA / ETL', icon: 'GitMerge', color: '#6C3DE8', level: '88%' },
  ]
};

export const skillCategories = [
  {
    title: 'Python & Data Science',
    icon: 'FileCode2',
    accent: 'cyan',
    borderColor: 'border-l-electric-cyan',
    skills: [
      { name: 'Pandas', level: 92, desc: 'Data wrangling & manipulation' },
      { name: 'NumPy', level: 88, desc: 'Numerical array calculations' },
      { name: 'Matplotlib', level: 85, desc: 'Statistical data plots' },
      { name: 'Seaborn', level: 86, desc: 'Advanced aesthetic visualizations' },
      { name: 'Scikit-Learn (Basics)', level: 75, desc: 'Regression & clustering' },
    ]
  },
  {
    title: 'BI & Analytics',
    icon: 'BarChart3',
    accent: 'purple',
    borderColor: 'border-l-cosmic-purple',
    skills: [
      { name: 'Exploratory Data Analysis (EDA)', level: 95, desc: 'Pattern & anomaly discovery' },
      { name: 'Power BI', level: 90, desc: 'DAX, interactive dashboards & KPIs' },
      { name: 'Tableau', level: 84, desc: 'Storyboards & interactive visual maps' },
      { name: 'Advanced Excel', level: 94, desc: 'Pivot Tables, VLOOKUP/XLOOKUP, Macros' },
      { name: 'Google Sheets', level: 92, desc: 'Collaborative analytics & formulas' },
    ]
  },
  {
    title: 'Database & Engineering',
    icon: 'Database',
    accent: 'green',
    borderColor: 'border-l-data-green',
    skills: [
      { name: 'SQL Querying', level: 92, desc: 'Complex joins, subqueries & CTEs' },
      { name: 'MySQL Database', level: 90, desc: 'Schema design, indexing & normalization' },
      { name: 'ETL Pipelines', level: 88, desc: 'Data extraction, cleaning & transformation' },
      { name: 'Data Cleaning & Validation', level: 96, desc: 'Null imputation, outlier treatment' },
      { name: 'Git & Version Control', level: 82, desc: 'Collaborative code repository workflows' },
    ]
  }
];
