// Text wrapped in **double asterisks** renders bold.
export const article = {
  path: '/insights/how-the-data-pipeline-works',
  title: 'From Raw Data to Decisions: How the Data Pipeline Works',
  subtitle: 'A Guide for Tanzania',
  date: 'Nov 30, 2026',
  dateTime: '2026-11-30',
  category: 'Data & Reporting',
  summary:
    'Every business decision is better when it rests on data, and a data pipeline is the route that data travels from the field to the decision-maker.',
}

export const introduction = [
  "Every day, people generate data without thinking about it: a mobile money payment, a farmer's maize sale at the market, a customer order on social media, a patient registered at a clinic, a job application sent online. On its own, this data is just records. It becomes useful only when someone collects it, keeps it safe, studies it and explains what it means.",
  "That journey is called the **data pipeline**, and it works the same way everywhere in the world: **collect, store, analyze, visualize**. What changes from country to country is the setting: the data sources, the tools people can afford, and the rules that protect people's information.",
  'This article explains each stage in plain language, with example tools and examples that Tanzanian readers will recognise. Whether you run a small shop in Mwanza, manage a SACCO in Dodoma, work in a bank in Dar es Salaam or are a student starting a data career, the same four steps apply to you.',
]

export const audience =
  '**Who this is for:** business owners, students, NGO and government staff, and anyone who wants to turn everyday records into better decisions.'

export const stages = [
  {
    id: 'collection',
    name: 'Collection',
    tagline: 'Getting the data',
    glance: 'Websites, APIs, apps, surveys, systems',
    glanceTools: 'Python, KoboToolbox, Google Forms',
    intro:
      'Collection is where the pipeline starts: gathering raw data from websites, APIs, mobile applications, surveys and business systems. Everything later depends on this step, so errors made here travel through the whole pipeline.',
    listTitle: 'Typical sources',
    list: [
      'Websites and social media pages, such as job boards, online shops and public notices.',
      'APIs: services that let one system request data from another, such as payment gateways and mobile money platforms.',
      'Mobile apps and USSD or SMS services.',
      'Surveys and field forms, including offline data collection in rural areas.',
      'Business systems: point-of-sale tills, accounting software, HR records and customer forms.',
    ],
    tools: [
      '**Python scripts** (the requests and BeautifulSoup libraries) to pull data from APIs and web pages automatically.',
      '**KoboToolbox and ODK Collect** for surveys on a phone, which keep working without internet and sync later. Many NGOs and researchers in Tanzania use them.',
      '**Google Forms or Microsoft Forms** for simple, quick surveys.',
      '**Payment and messaging APIs** from mobile money operators and payment aggregators, to receive transaction records directly.',
    ],
    example:
      "an agricultural cooperative in Mbeya records each member's delivery of maize, the moisture level and the price paid, using a KoboToolbox form on a basic Android phone. Instead of a notebook that gets lost, every delivery becomes a clean digital record.",
    practice: [
      'Collect only what you need, and tell people why you are collecting it.',
      "Get consent. Tanzania's Personal Data Protection Act, 2022 sets rules on how personal data may be collected and used.",
      'Validate at the point of entry: required fields, dropdown lists and number ranges prevent messy data later.',
    ],
  },
  {
    id: 'storage',
    name: 'Storage',
    tagline: 'Keeping the data',
    glance: 'Databases, data lakes managed with SQL',
    glanceTools: 'PostgreSQL, MySQL, Excel, cloud storage',
    intro:
      'Storage means placing the collected data in a safe, organised place where it can be found, retrieved and protected. Data kept in loose files on one laptop is one broken laptop away from being lost.',
    listTitle: 'Where data can live',
    list: [
      "**Spreadsheets (Excel, Google Sheets)** suit small datasets, such as a shop's monthly sales or a school's class lists.",
      '**Relational databases** (MySQL, PostgreSQL, Microsoft SQL Server) keep structured records in linked tables. **SQL** is the language used to add, manage and retrieve that data.',
      '**Data lakes and cloud storage** (Amazon S3, Azure Data Lake, Google Cloud Storage) hold very large or mixed data, such as files, images and logs, at low cost.',
      '**Data warehouses** (BigQuery, Snowflake) store cleaned, structured data prepared for reporting.',
    ],
    tools: [
      '**Excel or Google Sheets** for small teams just starting.',
      '**PostgreSQL or MySQL**, both free and open source, which a small business can run on a modest server.',
      '**Cloud storage** from global providers, or a local data centre hosting provider where data needs to stay in the country.',
    ],
    example:
      'a microfinance institution moves its loan records from paper ledgers and scattered Excel files into one PostgreSQL database. A loan officer in Arusha and a manager in Dar es Salaam now see the same up-to-date figures, and nothing is lost when a computer fails.',
    practice: [
      'Back up regularly, and keep at least one copy away from the main location.',
      'Control who can see what. Use passwords, roles and encryption, especially for customer and financial data.',
      'Know where your data is stored. The Personal Data Protection Act, 2022 places obligations on organisations that hold personal data, including on sending it out of the country, so check the rules that apply to your sector.',
      'Use clear names and documented structure, so a new colleague can understand the data without asking you.',
    ],
  },
  {
    id: 'analysis',
    name: 'Analysis',
    tagline: 'Finding insights',
    glance: 'Clean, transform and find trends, patterns',
    glanceTools: 'Python, SQL, Excel, machine learning',
    intro:
      'Analysis is where data starts to answer questions. You clean it, transform it into a usable shape, and then look for trends, patterns and business problems.',
    listTitle: 'What analysis involves',
    ordered: true,
    list: [
      '**Cleaning:** remove duplicates, fix spelling differences ("Dar es Salaam", "Dar", "DSM"), handle missing values and correct obvious errors.',
      '**Transforming:** combine tables, calculate new columns such as profit margin, and group records by month, region or product.',
      '**Analyzing:** calculate averages and totals, compare periods, find what drives results, and, where useful, build models that predict what may happen next.',
    ],
    tools: [
      '**Excel:** pivot tables, formulas and filters are enough for many everyday questions.',
      '**SQL:** to filter, join and summarise data directly in the database.',
      '**Python** (the pandas library for data handling, scikit-learn for machine learning) for larger or repeated analysis.',
      '**Machine-learning techniques**, such as forecasting demand or flagging unusual transactions, once your basic data is reliable.',
    ],
    example:
      'a retail chain with shops in several regions analyses a year of sales data. It finds that one product sells out every month-end in Dodoma while stock sits unsold in Mwanza, and it moves stock accordingly. A simple pivot table was enough to see the problem.',
    practice: [
      'Start with a clear question, such as "why did sales drop in the third quarter?", not with the tool.',
      'Keep a record of every cleaning step, so someone else can repeat your work and get the same result.',
      'Be honest about limits. A pattern in a small or biased sample may not hold for the whole country.',
    ],
  },
  {
    id: 'visualization',
    name: 'Visualization',
    tagline: 'Communicating findings',
    glanceTagline: 'Sharing findings',
    glance: 'Charts, reports and dashboards',
    glanceTools: 'Power BI, Excel, Looker Studio',
    intro:
      'Visualization presents the results as charts, reports and dashboards, so that decision-makers can understand the findings in minutes without reading a table of thousands of rows. An insight that nobody understands changes nothing.',
    listTitle: 'Common formats',
    list: [
      '**Charts:** a line for change over time, bars for comparing groups, a map for regional differences.',
      '**Reports:** a short document or slide deck that explains what was found and what to do.',
      '**Dashboards:** one screen of live figures that updates as new data arrives.',
    ],
    tools: [
      '**Power BI:** connects to Excel, SQL databases and many other sources, and builds interactive dashboards. A free desktop version is available for learning.',
      '**Excel:** charts and pivot charts for quick reports.',
      '**Other options:** Google Looker Studio (free), Tableau, and Python libraries such as matplotlib and plotly for custom charts.',
    ],
    example:
      'a district health office plots clinic visits by ward on a map. The wards with rising cases stand out immediately, and the officer can decide where to send staff and supplies first.',
    practice: [
      'Design for your reader. A manager needs three key figures; an analyst may need the detail.',
      'Choose the right chart and label it clearly, with units and dates. Start bar charts at zero.',
      'Show the "so what": add one sentence saying what the chart means and what action it suggests.',
      'Make dashboards light enough to open on a modest laptop or a mobile connection.',
    ],
  },
]

export const caseStudy = {
  title: 'Putting it together: a recruitment company in Tanzania',
  intro:
    'A recruitment company collects applicant data, stores it in a database, analyzes recruitment time and placement rates, and builds a Power BI dashboard showing vacancies filled, active candidates and recruitment performance. Here is how the four stages work for that company.',
  rows: [
    {
      stage: 'Collection',
      action: "Gathers CVs and applications from its website, email, job boards and walk-in forms, and records each employer's vacancies",
      tools: 'Online application form, Google Forms, Python script for job boards',
    },
    {
      stage: 'Storage',
      action: 'Saves candidates, vacancies, interviews and placements in linked database tables',
      tools: 'PostgreSQL or MySQL, SQL, Excel for small lists',
    },
    {
      stage: 'Analysis',
      action: 'Cleans duplicate candidates, then calculates average days to fill a vacancy and the share of candidates placed',
      tools: 'SQL queries, Excel pivot tables, Python (pandas)',
    },
    {
      stage: 'Visualization',
      action: 'Shows vacancies filled, active candidates and recruitment performance by month and by sector',
      tools: 'Power BI dashboard',
    },
  ],
  daysToFill: [
    { sector: 'Banking', days: 18 },
    { sector: 'Engineering', days: 45 },
  ],
  outcome:
    "**What changes for the business:** the managing director sees on one screen that banking vacancies are filled in 18 days while engineering roles take 45. She can then decide to recruit more engineers' profiles in advance, instead of waiting for employers to ask. (These figures are illustrative.)",
}

export const conclusion = [
  'The key idea is simple: **data is collected, organized, analyzed and presented to support better decisions.** Each stage depends on the one before it. Poor collection gives poor analysis, and even excellent analysis fails if nobody can understand how it is presented.',
  'For Tanzanian readers, the opportunity is practical and close at hand. Mobile money, digital services and growing internet access are creating more data every year, in businesses, farms, clinics and government offices. You do not need expensive systems to begin. A well-designed form, a tidy Excel file or a small database, and one clear dashboard can already change how a business or an office makes decisions.',
]
