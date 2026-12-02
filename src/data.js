// All content comes from Mehwish Shafiq's research portfolio (December 2026).
// Edit this file to update the site; components only read from here.

export const person = {
  name: 'Mehwish Shafiq',
  role: 'Computational biologist and biotechnology researcher',
  fields: ['Computational biology', 'Bioinformatics', 'AI-enabled biomedical research'],
  tagline:
    'Turning biological and molecular data into interpretable insights, computational workflows, and practical research tools.',
  intro:
    'A biotechnology researcher with an M.Phil. in Biotechnology and interdisciplinary experience across bioinformatics, transcriptomics, computational drug discovery, molecular modelling, and machine learning. My work combines biological reasoning with reproducible computational analysis and accessible software tools.',
  email: 'mehwishshafiq1000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ACoAAC1wD20BvhsMqL-wIvVYGx8uFp5YjnHBUwA',
  linkedinLabel: 'linkedin.com/in/Mehwish-Shafiq',
  apps: [
    { name: 'OncoNexa', url: 'https://onconexa-sepia.vercel.app/' },
    { name: 'LUAD Biomarker Atlas', url: 'https://luad-biomarker-ai.vercel.app/' },
    { name: 'MOLE-AI', url: 'https://mole-ai-chi.vercel.app/' },
  ],
}

export const focus = [
  'RNA-seq and single-cell analysis',
  'Cancer biomarker discovery',
  'Computational drug discovery',
  'Molecular property prediction and ADMET',
  'Machine learning for biological data',
  'Scientific workflow and dashboard development',
]

export const profile = [
  'I work at the intersection of biotechnology, computational biology, and data science. My focus is on extracting biologically meaningful information from molecular and omics datasets, evaluating candidate biomarkers and compounds, and translating analytical workflows into tools that researchers can inspect and use.',
  'My experience spans transcriptomic analysis, single-cell workflows, differential expression, biomarker prioritisation, pathway interpretation, molecular docking, virtual screening, QSAR, ADMET profiling, and machine-learning-based evaluation. I aim to keep computational results scientifically interpretable: statistical evidence, biological context, validation, and limitations matter alongside predictive performance.',
]

// The "How I work" slide in the About microscope.
export const approach = {
  quote: 'I aim to keep computational results scientifically interpretable: statistical evidence, biological context, validation, and limitations matter alongside predictive performance.',
  pillars: ['Statistical evidence', 'Biological context', 'Validation', 'Limitations'],
}

export const contributions = [
  { t: 'Bioinformatics and omics', d: 'Process and interpret RNA-seq and single-cell datasets; identify differentially expressed genes, cellular populations, and biological patterns.' },
  { t: 'Biomarker research', d: 'Support candidate selection, statistical assessment, pathway interpretation, and predictive evaluation for disease-related signatures.' },
  { t: 'Computational drug discovery', d: 'Perform molecular docking and virtual screening; apply cheminformatics, QSAR, molecular descriptors, fingerprints, and ADMET profiling.' },
  { t: 'AI and ML for biology', d: 'Develop and compare models, assess performance with appropriate metrics, and connect model outputs to biological interpretation.' },
  { t: 'Research software', d: 'Build interactive Streamlit applications and reproducible computational workflows that make analyses easier to explore and communicate.' },
]

export const expertise = [
  { area: 'Transcriptomics and bioinformatics', m: 'RNA-seq data preparation; quality control and preprocessing; differential expression; FDR correction; pathway and enrichment interpretation; biological data interpretation.' },
  { area: 'Single-cell analysis', m: 'Seurat workflows; QC; normalization; PCA; UMAP; clustering; marker-gene identification; differential expression; cell-type annotation.' },
  { area: 'Biomarker discovery', m: 'Candidate biomarker selection; statistical assessment; molecular signature interpretation; classification workflows; ROC/AUC evaluation; visualisation.' },
  { area: 'Computational drug discovery', m: 'Molecular docking; virtual screening; molecular descriptors and fingerprints; QSAR prediction; ADMET and pharmacokinetic assessment; candidate prioritisation.' },
  { area: 'Machine learning and statistics', m: 'scikit-learn; Logistic Regression; Random Forest; model comparison; statistical analysis; predictive evaluation; ROC/AUC.' },
  { area: 'AI-assisted development', m: 'Practical use of LLM tools, including Claude and Claude Code, for coding, debugging, documentation, workflow design, and software development; exploring agent-based biomedical workflows.' },
]

export const tools = ['Python', 'R', 'RDKit', 'Biopython', 'DESeq2', 'Seurat', 'scikit-learn', 'Streamlit', 'Git and GitHub', 'Conda', 'Docker']

export const principles = [
  'Use appropriate statistical controls and multiple-testing correction for genome-scale analyses.',
  'Interpret model performance in context; predictive accuracy alone does not establish biological relevance.',
  'Keep analysis steps traceable and reproducible, with clear assumptions and limitations.',
  'Use AI tools as assistance rather than as a substitute for scientific judgement, validation, or final interpretation.',
]

export const onconexa = {
  name: 'OncoNexa',
  sub: 'AI-powered pan-cancer biomarker discovery',
  url: 'https://onconexa-sepia.vercel.app/',
  summary:
    'An interactive research platform that grew out of a lung adenocarcinoma (TCGA-LUAD) transcriptomic analysis workflow and now extends biomarker discovery across cancer types. It brings differential expression, validation, ROC analysis, machine learning, stability assessment, and pathway evidence into one workflow.',
  companion: {
    name: 'LUAD Biomarker Atlas',
    url: 'https://luad-biomarker-ai.vercel.app/',
    d: 'The lung adenocarcinoma study behind OncoNexa, as its own site. It presents the evidence for each candidate biomarker from TCGA-LUAD: differential expression, independent validation, ROC analysis, machine learning, stability assessment, and pathway evidence.',
  },
  objective:
    'Identify and prioritise candidate biomarkers from lung adenocarcinoma transcriptomic data, and evaluate whether selected molecular features can help discriminate relevant groups.',
  pipeline: [
    'RNA-seq data preparation',
    'Quality control and preprocessing',
    'DESeq2 differential expression',
    'FDR correction',
    'Candidate biomarker selection',
    'Pathway, enrichment and network interpretation',
    'Logistic Regression and Random Forest',
    'ROC/AUC evaluation',
    'Interactive visualisation',
  ],
  methods: [
    ['Differential expression', 'DESeq2 for analysis of RNA-seq count data.'],
    ['Multiple testing', 'FDR correction for the large number of simultaneous statistical tests.'],
    ['Biological context', 'Pathway and enrichment interpretation connects significant genes to biological processes.'],
    ['Predictive evaluation', 'Logistic Regression and Random Forest compared to assess discriminatory potential.'],
    ['Performance reporting', 'ROC/AUC measures model discrimination rather than relying on statistical significance alone.'],
    ['Communication', 'An interactive dashboard presents biomarkers, statistical findings, and model performance.'],
  ],
  takeaway:
    'An end-to-end approach that connects statistical evidence, biological interpretation, predictive modelling, and an accessible research interface, while keeping biological relevance distinct from model performance.',
}

export const moleai = {
  name: 'MOLE-AI',
  sub: 'AI-assisted computational drug discovery toolkit',
  url: 'https://mole-ai-chi.vercel.app/',
  summary:
    'A user-facing toolkit integrating cheminformatics, molecular descriptors, molecular fingerprints, QSAR prediction, and ADMET analysis. It brings several early-stage computational evaluation steps into one reproducible, interactive workflow.',
  capabilities: [
    ['Molecular analysis', 'Process molecular representations and derive descriptors for computational evaluation.'],
    ['Fingerprint generation', 'Represent molecular structures in feature formats suited to cheminformatics and machine learning.'],
    ['QSAR prediction', 'Apply quantitative structure–activity relationship modelling to estimate molecular properties.'],
    ['ADMET profiling', 'Support early assessment of absorption, distribution, metabolism, excretion, and toxicity-related properties.'],
    ['Candidate prioritisation', 'Combine computational outputs to support early-stage comparison and triage of compounds.'],
    ['Interactive interface', 'Molecular property visualisation and computational evaluation in an interactive web app.'],
  ],
  stack: ['Python', 'RDKit', 'scikit-learn', 'Streamlit', 'Cheminformatics', 'Machine learning'],
  foundation:
    "Builds on Mehwish's M.Phil. research in computer-aided drug design targeting the SARS-CoV-2 RNA-dependent RNA polymerase (RdRp), which involved molecular docking, virtual screening, and ADMET and pharmacokinetic assessment.",
  note: 'MOLE-AI is a computational prioritisation and research-support tool. Its predictions are not a replacement for experimental validation, clinical assessment, or regulatory evaluation.',
}

// Additional research, shown as a horizontal flowchart: one lane each.
// short: the one line under the lane title. flow: the steps, left to right.
// The last step is the outcome. gate: true marks a review step.
export const research = [
  {
    t: 'Single-cell RNA-seq: PBMC3K',
    short: 'R and Seurat, from quality checks to named immune cell types.',
    flow: ['Quality control', 'Normalisation', 'PCA', 'UMAP', 'Clustering', 'Marker genes', 'Differential expression', 'Cell-type annotation'],
  },
  {
    t: 'Molecular docking and virtual screening',
    short: 'M.Phil. research: Ocimum basilicum compounds against SARS-CoV-2 RdRp.',
    flow: ['Ocimum basilicum compounds', 'Virtual screening', 'Molecular docking', 'ADMET and pharmacokinetics', 'Candidate compounds'],
  },
  {
    t: 'AI-assisted biomedical workflows',
    short: 'LLMs including Claude and Claude Code assist; scientific decisions stay with her.',
    flow: ['Data quality control', 'Statistical analysis', 'Biological interpretation', 'Model evaluation', 'Reporting', 'Researcher review'],
    gate: true,
  },
]

export const publications = [
  { y: 2023, t: 'Overview on the Production of Therapeutics and their Applications', j: 'Journal of Biomedical and Pharmaceutical Sciences' },
  { y: 2022, t: 'Computer-Aided Drug Designing of Ocimum basilicum Compounds as Therapeutic Agents Against SARS-CoV-2', j: 'Futuristic Biotechnology', url: 'https://doi.org/10.54393/fbt.v2i02.5' },
  { y: 2020, t: 'Applications of Nanomaterials and Nanodevices in the Food Industry', j: 'Foods', url: 'https://pubmed.ncbi.nlm.nih.gov/32028580/' },
  { y: 2018, t: 'Restoring Vision by Regenerative Medicine Using Stem Cells', j: 'Journal of Biomolecular Research & Therapy' },
]

export const outputs = [
  { t: 'Cymbopogon citratus compounds targeting SARS-CoV-2 main protease', url: 'https://doi.org/10.54393/fbt.v2i01.23', label: 'DOI' },
  { t: 'Nigella sativa compounds targeting SARS-CoV-2 spike protein', url: 'https://doi.org/10.54393/pbmj.v6i3.853', label: 'DOI' },
  { t: 'Computer-Aided Drug Designing of Ocimum basilicum Compounds as Therapeutic Agents Against RdRp of SARS-CoV-2', url: 'https://doi.org/10.26434/chemrxiv.14069480.v1', label: 'ChemRxiv' },
]

export const collaboration = [
  { t: 'Biotech and translational research', d: 'Transcriptomic analysis, molecular signatures, biomarker discovery, and biological pathway interpretation.' },
  { t: 'Drug discovery teams', d: 'Molecular docking, virtual screening, QSAR, ADMET assessment, and computational compound prioritisation.' },
  { t: 'Omics and bioinformatics groups', d: 'RNA-seq and single-cell analysis, data processing, statistical workflows, and biological interpretation.' },
  { t: 'Scientific software teams', d: 'Research dashboards, reproducible workflows, and AI-assisted tools for biomedical data exploration.' },
]
