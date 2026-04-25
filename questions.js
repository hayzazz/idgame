const gameScenarios = {
  "JMO": [
    {
      syndrome: "Community-Acquired Pneumonia",
      scenario: "A 58-year-old man presents with 3 days of productive cough, fever (38.8°C), and right lower lobe consolidation on CXR. He is managed as an outpatient. CURB-65 score is 1. No recent antibiotics, no allergies. Sputum MC&S pending.",
      question: "What is the most appropriate first-line empirical oral antibiotic per Australian Therapeutic Guidelines?",
      choices: [
        "Amoxycillin 500mg TDS PO",
        "Co-amoxiclav 875/125mg BD PO",
        "Doxycycline 100mg BD PO",
        "Azithromycin 500mg daily PO"
      ],
      correct: 0,
      explanation: "Australian Therapeutic Guidelines (eTG) recommend amoxycillin 500mg TDS as first-line oral therapy for mild community-acquired pneumonia managed in the community."
    },
    {
      syndrome: "Cellulitis",
      scenario: "A 45-year-old woman presents with a 2-day history of spreading erythema, warmth, and swelling of the right lower leg. There is no abscess or fluctuance. She is afebrile. No known allergies.",
      question: "What is the most appropriate first-line oral antibiotic?",
      choices: [
        "Dicloxacillin 500mg QID PO",
        "Cephalexin 500mg QID PO",
        "Amoxycillin-clavulanate 875/125mg BD PO",
        "Clindamycin 450mg TDS PO"
      ],
      correct: 1,
      explanation: "Per eTG, cephalexin 500mg QID is well-accepted first-line therapy for non-purulent cellulitis. Dicloxacillin/flucloxacillin is also appropriate but often less well tolerated orally."
    },
    {
      syndrome: "Uncomplicated UTI",
      scenario: "A 28-year-old woman presents with 2 days of dysuria and urinary frequency. No fever, no flank pain. Urine dipstick: leukocytes +++, nitrites positive. No previous UTIs. No allergies.",
      question: "What is first-line treatment per Australian Therapeutic Guidelines?",
      choices: [
        "Trimethoprim 300mg nocte PO for 3 days",
        "Ciprofloxacin 500mg BD PO for 5 days",
        "Nitrofurantoin 100mg MR BD PO for 5 days",
        "Amoxycillin-clavulanate 875/125mg BD PO for 7 days"
      ],
      correct: 0,
      explanation: "eTG recommends trimethoprim 300mg nocte for 3 days as first-line for uncomplicated lower UTI in non-pregnant women. Nitrofurantoin is a standard alternative."
    },
    {
      syndrome: "H. pylori Eradication",
      scenario: "A 50-year-old man is found to have H. pylori on biopsy during endoscopy for a duodenal ulcer. He has no known allergies and no previous macrolide or bismuth use.",
      question: "What is recommended first-line H. pylori eradication therapy per Australian guidelines?",
      choices: [
        "PPI + Amoxycillin 1g BD + Clarithromycin 500mg BD for 7 days",
        "PPI + Metronidazole + Tetracycline + Bismuth for 14 days",
        "Amoxycillin + Metronidazole for 10 days (no PPI)",
        "PPI alone for 8 weeks"
      ],
      correct: 0,
      explanation: "Standard triple therapy — PPI + amoxycillin 1g BD + clarithromycin 500mg BD for 7 days — is first-line in patients without prior macrolide exposure."
    }
  ],

  "ID Registrar": [
    {
      syndrome: "Cholangitis",
      scenario: "A 72-year-old man presents with fever (39.2°C), RUQ pain, and jaundice. BP is 95/60mmHg. He has a documented penicillin allergy — a rash only (non-severe, non-IgE-mediated).",
      question: "What is the most appropriate IV empirical antibiotic for moderate-severe cholangitis?",
      choices: [
        "Piperacillin-tazobactam 4.5g Q8H IV",
        "Ceftriaxone 2g daily IV + Metronidazole 500mg TDS IV",
        "Meropenem 1g Q8H IV + Vancomycin IV",
        "Gentamicin IV + Metronidazole 500mg TDS IV"
      ],
      correct: 1,
      explanation: "For a non-severe penicillin allergy (rash only), cross-reactivity with third-generation cephalosporins is very low. Ceftriaxone provides excellent Gram-negative biliary coverage; metronidazole covers anaerobes."
    },
    {
      syndrome: "Hospital-Acquired Pneumonia",
      scenario: "A 68-year-old man on the orthopaedic ward develops fever and new consolidation on day 5 post-hip replacement. He has been receiving cefazolin prophylaxis. Sputum Gram stain shows Gram-negative rods. No drug allergies.",
      question: "What is the most appropriate empirical antibiotic escalation?",
      choices: [
        "Continue cefazolin and add azithromycin",
        "Piperacillin-tazobactam 4.5g Q6H IV",
        "Amoxycillin-clavulanate 1.2g Q8H IV",
        "Ceftriaxone 2g daily IV"
      ],
      correct: 1,
      explanation: "Hospital-acquired pneumonia with Gram-negative organisms after prior cephalosporin exposure warrants escalation to an antipseudomonal agent like piperacillin-tazobactam."
    },
    {
      syndrome: "Diabetic Foot Infection",
      scenario: "A 62-year-old woman with type 2 diabetes presents with a moderate diabetic foot infection. Febrile at 38.5°C. She has a documented history of MRSA colonisation 6 months ago. No other drug allergies.",
      question: "Given her MRSA history, what is the most appropriate empirical IV therapy?",
      choices: [
        "Flucloxacillin 2g Q6H IV alone",
        "Vancomycin IV + Piperacillin-tazobactam 4.5g Q6H IV",
        "Cephalexin 500mg QID PO",
        "Clindamycin 600mg TDS IV alone"
      ],
      correct: 1,
      explanation: "With prior MRSA colonisation and a moderate-severe diabetic foot infection, empirical MRSA cover is warranted with vancomycin, alongside broad Gram-negative/anaerobic cover."
    },
    {
      syndrome: "Septic Arthritis",
      scenario: "A 65-year-old man presents with a hot, swollen right knee. Knee aspirate: WCC 95,000, >90% neutrophils. Gram stain: Gram-positive cocci in clusters. No MRSA risk factors. No allergies.",
      question: "What is the most appropriate empirical IV antibiotic?",
      choices: [
        "Ceftriaxone 2g IV daily",
        "Flucloxacillin 2g Q6H IV",
        "Amoxycillin-clavulanate 1.2g Q8H IV",
        "Vancomycin IV empirically for all septic joints"
      ],
      correct: 1,
      explanation: "Gram-positive cocci in clusters strongly suggest S. aureus. Flucloxacillin is first-line empirical therapy for presumed MSSA septic arthritis without MRSA risk factors."
    }
  ],

  "ID Consultant": [
    {
      syndrome: "Hyperinfection Syndrome Prophylaxis",
      scenario: "A 45-year-old patient from an endemic region is admitted for a severe rheumatological flare and is about to commence high-dose corticosteroids. Routine screening reveals positive Strongyloides serology. Eosinophils are normal. No GI symptoms.",
      question: "What is the most appropriate management to prevent hyperinfection syndrome?",
      choices: [
        "Observe and treat only if eosinophilia develops",
        "Albendazole 400mg BD for 3 days",
        "Ivermectin 200 micrograms/kg daily for 2 days",
        "Praziquantel 20mg/kg stat"
      ],
      correct: 2,
      explanation: "Positive Strongyloides serology prior to profound immunosuppression (like high-dose steroids) requires preemptive eradication to prevent fatal hyperinfection syndrome. Ivermectin is the drug of choice."
    },
    {
      syndrome: "Directed Therapy in Enteritis",
      scenario: "A patient with severe severe enteritis requires directed therapy. Stool culture isolates Campylobacter jejuni. Whole-genome sequencing reveals phenotypic resistance predicting a high MIC to macrolides. The patient has a severe anaphylactic penicillin allergy.",
      question: "What is the next most appropriate oral agent per eTG?",
      choices: [
        "Ciprofloxacin 500mg BD PO",
        "Amoxycillin-clavulanate 875/125mg BD PO",
        "Metronidazole 400mg TDS PO",
        "Rifaximin 200mg TDS PO"
      ],
      correct: 0,
      explanation: "For macrolide-resistant C. jejuni requiring treatment, a fluoroquinolone like ciprofloxacin is typically the next line of directed therapy, assuming susceptibility. Amoxycillin is contraindicated due to allergy."
    },
    {
      syndrome: "Bacterial Meningitis",
      scenario: "A 22-year-old student presents with 12 hours of severe headache, photophobia, neck stiffness, and a non-blanching petechial rash. GCS is 14. No known drug allergies. CT head ordered. LP pending.",
      question: "While awaiting CT and LP, what should be given immediately?",
      choices: [
        "Wait for LP results before starting antibiotics",
        "Ceftriaxone 2g IV stat + Dexamethasone 0.15mg/kg IV stat",
        "Benzylpenicillin 1.8g IV stat only",
        "Amoxycillin 2g IV + Dexamethasone"
      ],
      correct: 1,
      explanation: "Do NOT delay antibiotics. eTG recommends immediate IV ceftriaxone 2g PLUS IV dexamethasone. The rash strongly suggests meningococcaemia."
    },
    {
      syndrome: "Infective Endocarditis (MSSA)",
      scenario: "A 55-year-old man has a vegetation on his aortic valve. Three sets of blood cultures yield methicillin-sensitive Staphylococcus aureus (MSSA). No known allergies.",
      question: "What is the definitive antibiotic of choice for MSSA native valve endocarditis per Australian guidelines?",
      choices: [
        "Vancomycin IV for 6 weeks",
        "Flucloxacillin 2g Q4H IV for 4–6 weeks",
        "Ceftriaxone 2g daily IV for 4 weeks",
        "Daptomycin IV for 6 weeks"
      ],
      correct: 1,
      explanation: "For MSSA native valve endocarditis, flucloxacillin 2g Q4H IV (12g/day) for 4–6 weeks is definitive therapy. Vancomycin is inferior for MSSA and reserved for true penicillin allergies."
    }
  ]
};