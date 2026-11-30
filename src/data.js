// ✏️ EDIT ME: all site content lives here. Empty strings = link hidden / "add" placeholder.
export const contact = {
  email: 'adistanautiyal@gmail.com',            // e.g. 'you@email.com'
  linkedin: 'https://www.linkedin.com/in/adista-nautiyal-3011a7294',
  github: 'https://github.com/adistanautiyal',
  phone: '9289030897',            // optional
  resume: '/assets/Adista-resume.pdf'
}
export const projects = [
  { name: 'Product Management Case Study', image: '/assets/notion.png', link: '', linkLabel: 'View on GitHub ↗',
    short: 'User problems, opportunities, prioritised features and success metrics.',
    problem: 'Add the problem your case study addresses.',
    approach: 'Add how you researched users, framed opportunities, prioritised and defined metrics.',
    tools: ['Product thinking', 'Prioritisation', 'KPI analysis'],
    outcome: 'Add your key findings or proposed outcome.' },
  { name: 'End-to-End E-Commerce BI Platform', image:'/assets/ecommerce.png',
    link: 'https://github.com/adistanautiyal/-Ecommerce-BI-Platform', linkLabel: 'View on GitHub',
    short: 'Data transformation, SQL, ETL pipelines and interactive Power BI dashboards for business performance.',
    problem: 'Business data needs to be cleaned and modelled before it can show how the business is performing.',
    approach: 'Add your specific contribution (ETL steps, data model, dashboards built).',
    tools: ['SQL', 'ETL', 'Power BI', 'Data modelling'],
    outcome: 'Add the insights or outcome from your README.' },
  { name: 'Superstore Sales Analytics', image: '/assets/superstore.png',
    link: 'https://github.com/adistanautiyal/Superstore-Sales-Analytics', linkLabel: 'View on GitHub',
    short: 'Sales performance, profitability and trends, turned into actionable insights.',
    problem: 'Understanding which sales, regions and products drive profit.',
    approach: 'Add your specific analysis steps and contribution.',
    tools: ['Data analysis', 'Data visualisation', 'Reporting'],
    outcome: 'Add your headline findings from the repo.' },
  { name: 'Ask Your Docs – RAG Document Assistant', image: '/assets/ask-your-docs.png',
    link: '', linkLabel: 'View on GitHub',
    short: 'An AI-powered document assistant that enables users to ask context-aware questions about uploaded PDFs and receive source-cited responses.',
    problem: 'Users need a reliable way to find answers inside uploaded PDFs and verify them against the source.',
    approach: 'Built an AI-powered document assistant with PDF processing, embeddings, vector search and JWT authentication. Developed a React dashboard with context-aware document Q&A and source-cited LLM responses.',
    tools: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'RAG', 'Vector Search'],
    outcome: 'Delivered context-aware document answers with source citations for clearer, traceable research.' }
]
export const experience = [
  { org: 'Career-9', role: 'Data analysis and reporting', note: 'Add responsibilities and results from your resume.' },
  { org: 'HackIndia', role: 'Event coordination and management', note: 'Add responsibilities and results from your resume.' },
  { org: 'Code Farming', role: 'Event planning and execution', note: 'Add responsibilities and results from your resume.' },
  { org: 'Voyager Coding Club', role: 'Teamwork and coordination', note: 'Add responsibilities and results from your resume.' }
]
export const skills = {
  'Product and Business': ['Product thinking','Business analysis','Problem-solving','Research','Prioritisation','KPI analysis'],
  'Data and Analytics': ['SQL','Excel','Power BI','Python','Data visualisation','Reporting'],
  'Management and Collaboration': ['Teamwork','Leadership','Event management','Planning','Communication','Project coordination'],
  'Technical Foundations': ['ETL','Data modelling','DBMS','Git and GitHub']
}
export const qualities = ['Problem-solving','Product thinking','Data-driven decisions','Reporting and analysis','Creativity','Teamwork','Management','Always learning']
