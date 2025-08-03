import { Document, KnowledgeGraph, Entity, Relationship } from '../types';

// Pre-computed embeddings for demonstration (simplified 5-dimensional vectors)
export const documents: Document[] = [
  {
    id: 'doc1',
    title: 'Diabetes Management Guidelines',
    content: 'Type 2 diabetes is a chronic condition that affects blood sugar regulation. Management includes diet control, exercise, and medication like metformin. Regular monitoring of HbA1c levels is essential.',
    source: 'Medical Journal of Endocrinology',
    domain: 'healthcare',
    embedding: [0.8, 0.6, 0.4, 0.7, 0.5]
  },
  {
    id: 'doc2', 
    title: 'Hypertension Treatment Protocols',
    content: 'High blood pressure requires lifestyle modifications and antihypertensive medications. ACE inhibitors and diuretics are first-line treatments. Blood pressure should be monitored regularly.',
    source: 'Cardiology Research Institute',
    domain: 'healthcare',
    embedding: [0.7, 0.8, 0.3, 0.6, 0.4]
  },
  {
    id: 'doc3',
    title: 'Mental Health and Anxiety Disorders',
    content: 'Anxiety disorders affect millions worldwide. Treatment involves cognitive behavioral therapy (CBT) and medications like SSRIs. Early intervention improves outcomes significantly.',
    source: 'Journal of Psychiatric Medicine',
    domain: 'healthcare', 
    embedding: [0.5, 0.4, 0.9, 0.3, 0.7]
  },
  {
    id: 'doc4',
    title: 'Cancer Prevention Strategies',
    content: 'Cancer prevention includes regular screening, healthy lifestyle choices, and avoiding known carcinogens. Early detection through mammograms, colonoscopies improves survival rates.',
    source: 'Oncology Prevention Guidelines',
    domain: 'healthcare',
    embedding: [0.6, 0.5, 0.2, 0.8, 0.6]
  },
  {
    id: 'doc5',
    title: 'Cardiovascular Disease Risk Factors',
    content: 'Heart disease risk factors include obesity, smoking, diabetes, and family history. Prevention involves regular exercise, healthy diet, and managing comorbidities.',
    source: 'American Heart Association',
    domain: 'healthcare',
    embedding: [0.9, 0.7, 0.1, 0.8, 0.3]
  }
];

export const entities: Entity[] = [
  {
    id: 'diabetes',
    name: 'Diabetes',
    type: 'disease',
    description: 'A chronic condition characterized by high blood sugar levels',
    aliases: ['diabetes mellitus', 'DM', 'high blood sugar']
  },
  {
    id: 'hypertension',
    name: 'Hypertension', 
    type: 'disease',
    description: 'High blood pressure condition affecting cardiovascular health',
    aliases: ['high blood pressure', 'HBP', 'elevated BP']
  },
  {
    id: 'metformin',
    name: 'Metformin',
    type: 'medication',
    description: 'First-line medication for type 2 diabetes management',
    aliases: ['glucophage', 'metformin HCl']
  },
  {
    id: 'ace-inhibitors',
    name: 'ACE Inhibitors',
    type: 'medication', 
    description: 'Medications that block angiotensin-converting enzyme',
    aliases: ['ACEI', 'angiotensin converting enzyme inhibitors']
  },
  {
    id: 'anxiety',
    name: 'Anxiety Disorder',
    type: 'condition',
    description: 'Mental health condition characterized by excessive worry and fear',
    aliases: ['anxiety', 'GAD', 'generalized anxiety disorder']
  },
  {
    id: 'cbt',
    name: 'Cognitive Behavioral Therapy',
    type: 'treatment',
    description: 'Evidence-based psychotherapy approach for mental health conditions',
    aliases: ['CBT', 'cognitive therapy', 'behavioral therapy']
  },
  {
    id: 'cancer',
    name: 'Cancer',
    type: 'disease',
    description: 'Group of diseases involving abnormal cell growth',
    aliases: ['malignancy', 'tumor', 'neoplasm']
  },
  {
    id: 'cardiovascular-disease',
    name: 'Cardiovascular Disease',
    type: 'disease',
    description: 'Diseases affecting the heart and blood vessels',
    aliases: ['heart disease', 'CVD', 'cardiac disease']
  }
];

export const relationships: Relationship[] = [
  {
    from: 'metformin',
    to: 'diabetes', 
    type: 'treats',
    strength: 0.9,
    description: 'Metformin is first-line treatment for type 2 diabetes'
  },
  {
    from: 'ace-inhibitors',
    to: 'hypertension',
    type: 'treats', 
    strength: 0.8,
    description: 'ACE inhibitors effectively reduce blood pressure'
  },
  {
    from: 'cbt',
    to: 'anxiety',
    type: 'treats',
    strength: 0.85,
    description: 'CBT is highly effective for anxiety disorders'
  },
  {
    from: 'diabetes',
    to: 'cardiovascular-disease',
    type: 'related_to',
    strength: 0.7,
    description: 'Diabetes increases cardiovascular disease risk'
  },
  {
    from: 'hypertension',
    to: 'cardiovascular-disease', 
    type: 'related_to',
    strength: 0.8,
    description: 'Hypertension is a major cardiovascular risk factor'
  },
  {
    from: 'diabetes',
    to: 'hypertension',
    type: 'related_to',
    strength: 0.6,
    description: 'Diabetes and hypertension often co-occur'
  }
];

export const knowledgeGraph: KnowledgeGraph = {
  entities,
  relationships
};