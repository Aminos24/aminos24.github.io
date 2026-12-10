
export const profile = {
  name: 'Amin Mahad',
  email: 'aminmahadd@gmail.com',
  github: 'https://github.com/Aminos24',
  linkedin: 'https://www.linkedin.com/in/amin-m-75987b1a9/',
  cv: '/documents/Amin_Mahad_Portfolio_CV.pdf'
};


/* ========================================
   PROJECTS
======================================== */

export const projects = [
  {
    slug: 'mcmc',
    number: '01',
    category: 'Bachelor’s thesis · In progress',
    title: 'Markov Chain Monte Carlo (MCMC) Methods',

    summary: 'Exploring the foundations, historical development, applications and future directions of Markov Chain Monte Carlo methods.',

    methods: [
      'MCMC',
      'Bayesian inference',
      'Computational statistics',
      'Monte Carlo simulation'
    ],

    pdf: '',

    sections: [
      [
        'Research focus',
        'My bachelor’s thesis explores the theoretical foundations and historical development of Markov Chain Monte Carlo methods, with an emphasis on their role in computational statistics and Bayesian inference.'
      ],
      [
        'Methods and comparative analysis',
        'The thesis examines different MCMC algorithms, comparing their underlying principles, computational characteristics, strengths and limitations.'
      ],
      [
        'Applications',
        'The thesis explores practical applications of MCMC methods across different fields, highlighting their role in statistical modelling, probabilistic inference and solving complex computational problems.'
      ],
      [
        'Future directions',
        'The study discusses the ongoing development of MCMC methods, emerging research directions and their evolving role in computational statistics and machine learning.'
      ],
      [
        'Status',
        'Bachelor’s thesis in progress. The completed thesis will be made available upon publication.'
      ]
    ]
  },

  {
    slug: 'quantum-risk',
    number: '02',
    category: 'Junction 2026 Hackathon · OP Quantum Finance Challenge',
    title: 'Quantum-Enhanced Bayesian Risk Estimation',

    summary: 'Combining Bayesian financial risk modelling with quantum amplitude estimation.',

    methods: [
      'R',
      'Stan',
      'Python',
      'Qiskit',
      'Bayesian inference',
      'MCMC',
      'Quantum computing'
    ],

    pdf: '',

    sections: [
      [
        'Objective',
        'I developed this project independently during the Junction 2026 hackathon as part of the OP Quantum Finance Challenge. The objective was to explore the potential of quantum amplitude estimation in Bayesian financial risk assessment and compare it with classical probability estimation.'
      ],
      [
        'Methodology',
        'Bayesian risk modelling using MCMC and the No-U-Turn Sampler (NUTS) in Stan, combined with Iterative Quantum Amplitude Estimation (IQAE) in Qiskit.'
      ],
      [
        'Results',
        'Posterior distributions, convergence diagnostics, financial risk estimates and classical versus quantum probability estimation.'
      ]
    ]
  },

  {
    slug: 'diabetes',
    number: '03',
    category: 'Academic project · Bayesian Data Analysis',
    title: 'Bayesian Diabetes Risk Modelling',

    summary: 'A comparative study of linear and nonlinear Bayesian logistic regression models using BRFSS 2015 health survey data.',

    methods: [
      'R',
      'brms',
      'Stan',
      'MCMC',
      'Bayesian inference',
      'LOO-CV'
    ],

    pdf: '/documents/bayesian-diabetes-report.pdf',

    sections: [
      [
        'Objective',
        'Investigate associations between diabetes status, BMI, age and high blood pressure using a balanced dataset of 70,692 observations.'
      ],
      [
        'Methodology',
        'Compare linear and spline-based Bayesian logistic regression models using weakly informative priors and NUTS sampling. Model assessment includes convergence diagnostics, posterior predictive checks and prior sensitivity analysis.'
      ],
      [
        'Results',
        'The nonlinear model achieved an in-sample classification accuracy of 71.2%, compared with 70.9% for the linear model. LOO-CV favoured the nonlinear model, while the linear model offered greater simplicity and robustness to prior choice.'
      ]
    ]
  },

  {
    slug: 'electricity-forecasting',
    number: '04',
    category: 'Independent project',
    title: 'Electricity Consumption Forecasting',

    summary: 'Analysing and forecasting electricity consumption in Finland using ARIMA and SARIMA models.',

    methods: [
      'R',
      'Time Series',
      'ARIMA',
      'SARIMA'
    ],

    pdf: '',

    sections: [
      [
        'Objective',
        'The aim of this project was to apply methods learned during my Time Series Analysis course to Finnish electricity consumption data and explore daily, weekly and annual seasonal patterns.'
      ],
      [
        'Methodology',
        'Hourly electricity consumption data from Fingrid was analysed using MSTL decomposition, ACF, PACF and differencing. ARIMA and SARIMA models were fitted using data from 2019 to 2024.'
      ],
      [
        'Results',
        'Forecast accuracy was evaluated over 24-hour and 168-hour horizons. SARIMA captured daily seasonal patterns better, while ARIMA achieved lower forecast errors during the evaluated period.'
      ],
      [
        'Limitations',
        'Forecast accuracy was evaluated during the first week of January 2025. Residual autocorrelation remained in both models, and external variables such as temperature and public holidays were not included.'
      ]
    ]
  },

  {
    slug: 'stochastic-time-series',
    number: '05',
    category: 'Independent project',
    title: 'Simulation of Stochastic Time Series',

    summary: 'Comparing stationarity and temporal dependence in White Noise, Random Walk and AR(1) processes.',

    methods: [
      'Python',
      'NumPy',
      'Statsmodels',
      'Stochastic processes',
      'ADF',
      'ACF'
    ],

    pdf: '',

    sections: [
      [
        'Objective',
        'I wanted to explore the differences between White Noise, Random Walk and AR(1) processes by simulating them in Python and examining their statistical properties.'
      ],
      [
        'Methodology',
        'I simulated three time series with 500 observations each, using an autoregressive coefficient of 0.7 for AR(1). I then applied first differencing, ADF tests and autocorrelation analysis to compare the processes.'
      ],
      [
        'Results',
        'As expected, the Random Walk was non-stationary, while its first difference behaved similarly to White Noise. The AR(1) process showed gradually decreasing autocorrelation. The ADF test results were consistent with these observations.'
      ]
    ]
  }
];


/* ========================================
   PROFESSIONAL EXPERIENCE
======================================== */

export const experience = [
  {
  
  role: 'Research Project Intern – Education Technology',
  org: 'University of Eastern Finland',
  group: 'Learning Analytics Unit',
  url: 'https://sites.uef.fi/learning-analytics/',
  date: 'Dec 2026–Present',
  description: 'Bibliometric and statistical data analysis using R and Scopus, evaluation of scientific software and digital learning tools, and support for international research projects.'
},
  {
    role: 'IT Service Desk Technician',
    org: 'University of Eastern Finland',
    date: '2022–2026',
    description: 'Technical support, troubleshooting, identity and access management, and workstation services across university IT environments.'
  },

  {
    role: 'Specialist, Workstation',
    org: 'Enfo',
    date: 'Summer 2024',
    description: 'Workstation support, service requests and Microsoft-based enterprise environments.'
  },

  {
    role: 'Course Assistant',
    org: 'University of Eastern Finland',
    date: '2022',
    description: 'Supported teaching activities for Introduction to Blockchain.'
  }
];


/* ========================================
   QUANTUM RISK PROJECT RESULTS
======================================== */

export const quantumResults = {

  portfolio: [
    'Nokia',
    'Nordea',
    'Sampo'
  ],

  portfolioWeights: [
    1 / 3,
    1 / 3,
    1 / 3
  ],

  confidenceLevel: 0.95,

  /* MCMC configuration */

  chains: 4,
  iterations: 4000,
  warmup: 1000,
  posteriorDraws: 12000,
  seed: 123,

  /* Financial risk estimates */

  var95: -2.328321,
  cvar95: -2.928305,

  /* Convergence diagnostics */

  diagnostics: [
    {
      parameter: 'μ',
      ess: 12291,
      rhat: 1.00
    },
    {
      parameter: 'σ',
      ess: 1976,
      rhat: 1.00
    },
    {
      parameter: 'lp__',
      ess: 2677,
      rhat: 1.00
    }
  ],

  /* Probability estimation */

  classicalProbability: 0.05000,
  quantumProbability: 0.04972,

  absoluteError: 0.00028,
  relativeError: 0.56,

  /* Earlier report estimates */

  posteriorMean: 0.000661,
  posteriorVolatility: 0.014697,

  confidenceInterval: {
    lower: 0.04804,
    upper: 0.05140
  },

  /* Theoretical query complexity */

  classicalComplexity: 'O(1/ε²)',
  quantumComplexity: 'O(1/ε)',

  samplingAlgorithm: 'NUTS',
  quantumAlgorithm: 'Iterative Quantum Amplitude Estimation',

  /* Original R visualisations */

  plots: {
    portfolioReturns: '/images/junction/junction_plot_1.png',
    posteriorMu: '/images/junction/junction_plot_2.png',
    posteriorSigma: '/images/junction/junction_plot_3.png',
    posteriorPredictive: '/images/junction/junction_plot_4.png',
    theoreticalSpeedup: '/images/junction/junction_plot_5.png',
    classicalVsQuantum: '/images/junction/junction_plot_6.png'
  }
};


/* ========================================
   DIABETES PROJECT RESULTS
======================================== */

export const diabetesResults = {
  observations: 70692,

  linearAccuracy: 70.9,
  nonlinearAccuracy: 71.2,

  linearElpd: -40164.1,
  nonlinearElpd: -39711.7,

  elpdDifference: 452.4,

  chains: 4,
  iterations: 2000,
  warmup: 1000,

  paretoK: '< 0.7'
};


/* ========================================
   ELECTRICITY FORECASTING PROJECT RESULTS
======================================== */

export const electricityResults = {

  source: 'Fingrid Open Data',
  period: '2019–2025',

  originalObservations: 128462,
  hourlyObservations: 61368,

  trainingObservations: 52608,
  testObservations: 8760,

  trainingPeriod: '2019–2024',
  testPeriod: '2025',
  evaluationPeriod: '1–7 January 2025',

  seasonalPeriods: {
    daily: 24,
    weekly: 168,
    annual: 8766
  },

  models: {
    arima: 'ARIMA(1,1,0)',
    sarima: 'SARIMA(1,1,0)(0,1,1)[24]'
  },

  forecasts: [
    {
      horizon: '24 hours',
      model: 'ARIMA',
      mae: 390.38,
      rmse: 467.75
    },
    {
      horizon: '24 hours',
      model: 'SARIMA',
      mae: 726.01,
      rmse: 807.98
    },
    {
      horizon: '168 hours',
      model: 'ARIMA',
      mae: 613.80,
      rmse: 745.92
    },
    {
      horizon: '168 hours',
      model: 'SARIMA',
      mae: 780.49,
      rmse: 901.11
    }
  ],

  github: 'https://github.com/Aminos24/finland-electricity-forecasting',

  plots: {
    dailyConsumption: '/images/electricity/daily_consumption.png',
    hourlyProfile: '/images/electricity/hourly_profile.png',
    weeklyProfile: '/images/electricity/weekly_profile.png',
    monthlyProfile: '/images/electricity/monthly_profile.png',
    decomposition: '/images/electricity/decomposition.png',
    forecast24h: '/images/electricity/forecast_24h.png',
    forecast168h: '/images/electricity/forecast_168h.png'
  }
};


/* ========================================
   STOCHASTIC TIME SERIES PROJECT RESULTS
======================================== */

export const stochasticResults = {

  observations: 500,
  seed: 42,
  arCoefficient: 0.7,
  significanceLevel: 0.05,

  adfTests: [
    {
      process: 'White Noise',
      statistic: -22.3438,
      pValue: '< 0.0001',
      conclusion: 'Stationary'
    },
    {
      process: 'Random Walk',
      statistic: -0.2820,
      pValue: '0.9280',
      conclusion: 'Non-stationary'
    },
    {
      process: 'Differenced Random Walk',
      statistic: -22.6202,
      pValue: '< 0.0001',
      conclusion: 'Stationary'
    },
    {
      process: 'AR(1)',
      statistic: -9.0947,
      pValue: '< 0.0001',
      conclusion: 'Stationary'
    }
  ],

  github: 'https://github.com/Aminos24/stochastic-time-series'
};


/* ========================================
   EDUCATION
======================================== */

export const education = {
  university: 'University of Eastern Finland',
  degree: 'B.Sc. in Computer Science',
  period: 'Expected graduation: March 2027',

  minor: 'Data Science and Statistics',
  minorCredits: '60 ECTS programme',

  academicFocus: [
    'Bayesian Statistics',
    'Computational Statistics',
    'Probabilistic Inference',
    'Time Series Analysis'
  ],

  thesis: {
    title: 'Markov Chain Monte Carlo (MCMC) Methods',
    status: 'Bachelor’s thesis · In progress',
    href: '/projects/mcmc'
  }
};
