/* Simply Sport Science: GCSE PE syllabus map and starter question bank.
   GCSE_SYLLABUS links each canonical topic (slug) to its AQA 8582, Edexcel 1PE0 and OCR J587 references,
   and lists the topics in each paper, so new topic pages can be generated from it.
   GCSE_QUESTIONS: board ("all" = every board), paper (per board), topic (slug), marks,
   question_type (mcq | short | extended_6 | extended_9), options/answer (mcq), mark_scheme, levels (extended), examiner_tip.
   Generated from the build script: edit the source data there, not this file. */
window.GCSE_SYLLABUS = {
 "boards": {
  "aqa": {
   "name": "AQA",
   "code": "8582",
   "full": "AQA GCSE Physical Education (8582)",
   "papers": [
    {
     "id": "p1",
     "label": "Paper 1",
     "title": "The human body and movement in physical activity and sport",
     "duration": "1 hour 15 minutes",
     "marks": 78,
     "weight": 30,
     "areas": "Applied anatomy and physiology · Movement analysis · Physical training · Use of data",
     "extended": "6-mark and 9-mark extended questions, marked by levels",
     "topics": [
      "skeletal-system",
      "muscular-system",
      "cardiorespiratory",
      "movement-analysis",
      "fitness-testing",
      "training",
      "optimising-training",
      "use-of-data"
     ]
    },
    {
     "id": "p2",
     "label": "Paper 2",
     "title": "Socio-cultural influences and well-being in physical activity and sport",
     "duration": "1 hour 15 minutes",
     "marks": 78,
     "weight": 30,
     "areas": "Sports psychology · Socio-cultural influences · Health, fitness and well-being · Use of data",
     "extended": "6-mark and 9-mark extended questions, marked by levels",
     "topics": [
      "skill-and-goals",
      "guidance-and-mental-prep",
      "engagement-patterns",
      "commercialisation",
      "ethics-and-drugs",
      "health-and-wellbeing",
      "diet-and-nutrition",
      "use-of-data"
     ]
    }
   ],
   "practical": "Three activities from the DfE list: one team, one individual and one from either. Each is marked out of 25 (75 in total).",
   "nea": {
    "title": "Analysis and evaluation of performance",
    "marks": 25,
    "weight": 10,
    "page": "gcse-nea-aqa.html",
    "split": "Analysis 15 marks · Evaluation 10 marks"
   }
  },
  "edexcel": {
   "name": "Edexcel",
   "code": "1PE0",
   "full": "Pearson Edexcel GCSE Physical Education (1PE0)",
   "papers": [
    {
     "id": "c1",
     "label": "Component 1",
     "title": "Fitness and Body Systems",
     "duration": "1 hour 30 minutes",
     "marks": 80,
     "weight": 36,
     "areas": "Applied anatomy and physiology · Movement analysis · Physical training · Use of data",
     "extended": "Section C: one 9-mark extended question on physical training",
     "topics": [
      "skeletal-system",
      "muscular-system",
      "cardiorespiratory",
      "movement-analysis",
      "fitness-testing",
      "training",
      "optimising-training",
      "use-of-data"
     ]
    },
    {
     "id": "c2",
     "label": "Component 2",
     "title": "Health and Performance",
     "duration": "1 hour 15 minutes",
     "marks": 60,
     "weight": 24,
     "areas": "Health, fitness and well-being · Sport psychology · Socio-cultural influences · Use of data",
     "extended": "Section C: one 9-mark extended question on sport psychology or socio-cultural influences",
     "topics": [
      "health-and-wellbeing",
      "diet-and-nutrition",
      "skill-and-goals",
      "guidance-and-mental-prep",
      "engagement-patterns",
      "commercialisation",
      "ethics-and-drugs",
      "use-of-data"
     ]
    }
   ],
   "practical": "Three activities from the DfE list: one team, one individual and one free choice. Each is marked out of 35 (105 in total).",
   "nea": {
    "title": "Personal Exercise Programme (PEP)",
    "marks": 20,
    "weight": 10,
    "page": "gcse-nea-edexcel.html",
    "split": "Five levels of 4 marks · 6 to 8 week programme"
   }
  },
  "ocr": {
   "name": "OCR",
   "code": "J587",
   "full": "OCR GCSE (9–1) Physical Education (J587)",
   "papers": [
    {
     "id": "01",
     "label": "Component 01",
     "title": "Physical factors affecting performance",
     "duration": "1 hour",
     "marks": 60,
     "weight": 30,
     "areas": "Applied anatomy and physiology · Physical training",
     "extended": "Extended response questions (marked *) worth 6 marks, marked by levels",
     "topics": [
      "skeletal-system",
      "muscular-system",
      "movement-analysis",
      "cardiorespiratory",
      "fitness-testing",
      "training",
      "optimising-training",
      "use-of-data"
     ]
    },
    {
     "id": "02",
     "label": "Component 02",
     "title": "Socio-cultural issues and sports psychology",
     "duration": "1 hour",
     "marks": 60,
     "weight": 30,
     "areas": "Socio-cultural influences · Sports psychology · Health, fitness and well-being",
     "extended": "Extended response questions (marked *) worth 6 marks, marked by levels",
     "topics": [
      "engagement-patterns",
      "commercialisation",
      "ethics-and-drugs",
      "skill-and-goals",
      "guidance-and-mental-prep",
      "health-and-wellbeing",
      "diet-and-nutrition",
      "use-of-data"
     ]
    }
   ],
   "practical": "Practical Performances (J587/04): three activities from the approved lists: one team, one individual and one from either. Each is marked out of 20 (60 in total).",
   "nea": {
    "title": "Analysing and Evaluating Performance (AEP)",
    "marks": 20,
    "weight": 10,
    "page": "gcse-nea-ocr.html",
    "split": "J587/05 · Five levels of 4 marks"
   }
  }
 },
 "topics": [
  {
   "slug": "skeletal-system",
   "title": "The skeletal system",
   "summary": "Bones, functions of the skeleton, synovial joints and the movements they allow.",
   "codes": {
    "aqa": "3.1.1 Musculo-skeletal system",
    "edexcel": "C1 Topic 1.1",
    "ocr": "01 1.1.a"
   },
   "page": "gcse-pe-skeletal-system.html"
  },
  {
   "slug": "muscular-system",
   "title": "The muscular system",
   "summary": "Major muscles, antagonistic pairs and types of contraction.",
   "codes": {
    "aqa": "3.1.1 Musculo-skeletal system",
    "edexcel": "C1 Topic 1.1",
    "ocr": "01 1.1.b"
   },
   "page": "gcse-pe-muscular-system.html"
  },
  {
   "slug": "cardiorespiratory",
   "title": "Cardio-respiratory system and aerobic/anaerobic exercise",
   "page": "gcse-pe-cardiorespiratory.html",
   "summary": "Pathway of air and blood, gas exchange, the heart, breathing, aerobic and anaerobic exercise and the effects of exercise.",
   "codes": {
    "aqa": "3.1.1 Cardio-respiratory system, aerobic and anaerobic exercise, effects of exercise",
    "edexcel": "C1 Topics 1.2–1.4 and 3.4",
    "ocr": "01 1.1.d and 1.1.e"
   }
  },
  {
   "slug": "movement-analysis",
   "title": "Movement analysis: levers, planes and axes",
   "summary": "First, second and third class levers, mechanical advantage, and planes and axes of movement.",
   "codes": {
    "aqa": "3.1.2",
    "edexcel": "C1 Topics 2.1–2.2",
    "ocr": "01 1.1.c"
   },
   "page": "gcse-pe-movement-analysis.html"
  },
  {
   "slug": "fitness-testing",
   "title": "Health, fitness and fitness testing",
   "summary": "The relationship between health and fitness, the components of fitness and how each is tested.",
   "codes": {
    "aqa": "3.1.3",
    "edexcel": "C1 Topics 3.1–3.2",
    "ocr": "01 1.2.a (tests) · 02 2.3 (health)"
   },
   "page": "gcse-pe-fitness-testing.html"
  },
  {
   "slug": "training",
   "title": "Principles and methods of training",
   "summary": "Specificity, progressive overload, reversibility, FITT and the main training methods.",
   "codes": {
    "aqa": "3.1.3",
    "edexcel": "C1 Topic 3.3",
    "ocr": "01 1.2.b"
   },
   "page": "gcse-pe-training.html"
  },
  {
   "slug": "optimising-training",
   "title": "Optimising training: injury prevention, warm-ups and cool-downs",
   "summary": "Preventing injury, the phases of a warm-up and cool-down, and their benefits.",
   "codes": {
    "aqa": "3.1.3",
    "edexcel": "C1 Topics 3.5–3.6",
    "ocr": "01 1.2.b (warm-up, cool-down) and 1.2.c (injury)"
   },
   "page": "gcse-pe-optimising-training.html"
  },
  {
   "slug": "use-of-data",
   "title": "Use of data",
   "summary": "Quantitative and qualitative data, collecting data, and reading tables and graphs.",
   "codes": {
    "aqa": "3.1.4 and 3.2.4",
    "edexcel": "Topic 4 in both components",
    "ocr": "Built into both components"
   },
   "page": "gcse-pe-use-of-data.html"
  },
  {
   "slug": "skill-and-goals",
   "title": "Skill classification and goal setting",
   "summary": "Classifying skills on continua, and SMART goal setting.",
   "codes": {
    "aqa": "3.2.1",
    "edexcel": "C2 Topics 2.1–2.2",
    "ocr": "02 2.2"
   },
   "page": "gcse-pe-skill-and-goals.html"
  },
  {
   "slug": "guidance-and-mental-prep",
   "title": "Guidance, feedback and mental preparation",
   "summary": "Types of guidance and feedback, arousal and mental preparation (AQA adds the information processing model).",
   "codes": {
    "aqa": "3.2.1",
    "edexcel": "C2 Topics 2.3–2.4",
    "ocr": "02 2.2"
   },
   "page": "gcse-pe-guidance-and-mental-prep.html"
  },
  {
   "slug": "engagement-patterns",
   "title": "Engagement patterns in sport",
   "summary": "Factors that affect participation for different social groups.",
   "codes": {
    "aqa": "3.2.2",
    "edexcel": "C2 Topic 3.1",
    "ocr": "02 2.1.a"
   },
   "page": "gcse-pe-engagement-patterns.html"
  },
  {
   "slug": "commercialisation",
   "title": "Commercialisation of sport",
   "summary": "Sponsorship, the media and the relationship between them.",
   "codes": {
    "aqa": "3.2.2",
    "edexcel": "C2 Topic 3.2",
    "ocr": "02 2.1.b"
   },
   "page": "gcse-pe-commercialisation.html"
  },
  {
   "slug": "ethics-and-drugs",
   "title": "Ethics, drugs and violence in sport",
   "summary": "Sportsmanship, gamesmanship, deviance, performance-enhancing drugs and spectator violence.",
   "codes": {
    "aqa": "3.2.2",
    "edexcel": "C2 Topic 3.3 (drugs in C1 Topic 3.5)",
    "ocr": "02 2.1.c"
   },
   "page": "gcse-pe-ethics-and-drugs.html"
  },
  {
   "slug": "health-and-wellbeing",
   "title": "Health, fitness and well-being",
   "summary": "Physical, emotional and social health, and the consequences of a sedentary lifestyle.",
   "codes": {
    "aqa": "3.2.3",
    "edexcel": "C2 Topics 1.1–1.2",
    "ocr": "02 2.3"
   },
   "page": "gcse-pe-health-and-wellbeing.html"
  },
  {
   "slug": "diet-and-nutrition",
   "title": "Diet, nutrition and hydration",
   "summary": "A balanced diet, macronutrients and micronutrients, energy use and hydration.",
   "codes": {
    "aqa": "3.2.3",
    "edexcel": "C2 Topic 1.3",
    "ocr": "02 2.3"
   },
   "page": "gcse-pe-diet-and-nutrition.html"
  }
 ]
};
window.GCSE_QUESTIONS = [
 {
  "id": "GC-S01",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which blood vessel carries oxygenated blood from the lungs back to the heart?",
  "mark_scheme": [
   "The pulmonary vein carries oxygenated blood from the lungs to the left atrium."
  ],
  "examiner_tip": "The pulmonary vein is the only vein that carries oxygenated blood. Learn it alongside the pulmonary artery, the only artery that carries deoxygenated blood.",
  "options": [
   "Pulmonary artery",
   "Pulmonary vein",
   "Vena cava",
   "Aorta"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S02",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "mcq",
  "question": "Where in the lungs does gaseous exchange take place?",
  "mark_scheme": [
   "Gaseous exchange takes place between the alveoli and the surrounding capillaries."
  ],
  "examiner_tip": "If a question asks why the alveoli suit gas exchange, give a feature (thin walls, large surface area, good blood supply) and say how it helps diffusion.",
  "options": [
   "Bronchi",
   "Trachea",
   "Alveoli",
   "Bronchioles"
  ],
  "answer": "C"
 },
 {
  "id": "GC-S03",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which equation is correct?",
  "mark_scheme": [
   "Cardiac output = stroke volume × heart rate."
  ],
  "examiner_tip": "Learn the units: stroke volume in ml per beat, heart rate in beats per minute, cardiac output in litres (or ml) per minute.",
  "options": [
   "Cardiac output = stroke volume ÷ heart rate",
   "Heart rate = cardiac output × stroke volume",
   "Cardiac output = stroke volume × heart rate",
   "Stroke volume = heart rate × cardiac output"
  ],
  "answer": "C"
 },
 {
  "id": "GC-S04",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which word equation shows anaerobic respiration in muscles?",
  "mark_scheme": [
   "Glucose → energy + lactic acid. No oxygen is used, and lactic acid is the by-product."
  ],
  "examiner_tip": "Aerobic: glucose + oxygen → energy + carbon dioxide + water. Anaerobic: glucose → energy + lactic acid. Write both equations exactly.",
  "options": [
   "Glucose + oxygen → energy + carbon dioxide + water",
   "Glucose → energy + lactic acid",
   "Lactic acid + oxygen → glucose",
   "Glucose + carbon dioxide → energy + oxygen"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S05",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 2,
  "question_type": "short",
  "question": "Define stroke volume and cardiac output.",
  "mark_scheme": [
   "Stroke volume: the volume of blood pumped out of the heart (left ventricle) in each beat / contraction.",
   "Cardiac output: the volume of blood pumped out of the heart (left ventricle) per minute (accept: stroke volume × heart rate)."
  ],
  "examiner_tip": "One mark each. \"Amount of blood the heart pumps\" is too vague for cardiac output: you must say per minute."
 },
 {
  "id": "GC-S06",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which type of synovial joint is the knee?",
  "mark_scheme": [
   "The knee is a hinge joint, allowing flexion and extension."
  ],
  "examiner_tip": "Hinge joints: knee and elbow. Ball and socket joints: hip and shoulder. Know one sporting example of the movement at each.",
  "options": [
   "Ball and socket",
   "Hinge",
   "Pivot",
   "Condyloid"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S07",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which class of lever works at the ankle when a performer rises onto their toes?",
  "mark_scheme": [
   "Second class: the fulcrum is at the ball of the foot, the load (body weight) is in the middle and the effort comes from the calf muscle."
  ],
  "examiner_tip": "Use FLE to find the middle component: Fulcrum in the middle = 1st class, Load in the middle = 2nd class, Effort in the middle = 3rd class.",
  "options": [
   "First class",
   "Second class",
   "Third class",
   "It is not a lever"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S08",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 2,
  "question_type": "short",
  "question": "Name one fitness test for cardiovascular endurance and describe how it is carried out.",
  "mark_scheme": [
   "Names a valid test, e.g. multi-stage fitness test, Cooper 12-minute run, Harvard step test.",
   "Accurate description, e.g. MSFT: run 20 m shuttles in time with bleeps that get faster until you can no longer keep up; the level and shuttle reached are recorded."
  ],
  "examiner_tip": "One mark for the test, one for a description that would let someone else carry it out."
 },
 {
  "id": "GC-S09",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which principle of training means the body adapts to the type of training it does?",
  "mark_scheme": [
   "Specificity: training must match the demands of the activity because the body adapts to the type of training it does."
  ],
  "examiner_tip": "Do not confuse specificity with individual needs. Specificity is about the activity; individual needs is about the person.",
  "options": [
   "Progressive overload",
   "Specificity",
   "Reversibility",
   "Progression"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S10",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 1,
  "question_type": "mcq",
  "question": "A free throw in basketball is best classified as:",
  "mark_scheme": [
   "A closed skill: the environment is stable and the performer controls when they start."
  ],
  "examiner_tip": "Classification questions often ask you to justify your answer. Say what makes the environment stable or changing.",
  "options": [
   "An open skill",
   "A closed skill",
   "An externally paced skill",
   "A skill with no fixed start"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S11",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 3,
  "question_type": "short",
  "question": "Describe manual guidance. Give one advantage and one disadvantage of using it with a beginner gymnast.",
  "mark_scheme": [
   "Description: the coach physically moves or supports the performer through the movement.",
   "Advantage, e.g. builds confidence / keeps the beginner safe / gives a feel of the correct movement.",
   "Disadvantage, e.g. the performer may become dependent on it / it can feel different from the real movement / close physical contact must be appropriate."
  ],
  "examiner_tip": "Apply each point to the gymnast, for example supporting a beginner through a handstand."
 },
 {
  "id": "GC-S12",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 3,
  "question_type": "short",
  "question": "Explain how the media can increase participation in sport.",
  "mark_scheme": [
   "Coverage creates role models that people want to copy.",
   "More coverage raises awareness of a sport and how to take part.",
   "Coverage of under-represented groups (e.g. women's sport) encourages those groups to take part.",
   "Coverage can promote the health benefits of being active."
  ],
  "examiner_tip": "Explain means say how or why: link each point to the effect on participation, not just name it."
 },
 {
  "id": "GC-A01",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 1"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which pair of muscles helps with inhalation during exercise?",
  "mark_scheme": [
   "During exercise the pectorals and sternocleidomastoid help lift the ribs further, increasing the volume of the chest."
  ],
  "examiner_tip": "At rest: diaphragm and intercostals. During exercise add pectorals and sternocleidomastoid to breathe in, and abdominals to force air out.",
  "options": [
   "Diaphragm only",
   "Abdominals and internal intercostals",
   "Pectorals and sternocleidomastoid",
   "Biceps and triceps"
  ],
  "answer": "C"
 },
 {
  "id": "GC-A02",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 1"
  },
  "topic": "cardiorespiratory",
  "marks": 4,
  "question_type": "short",
  "question": "Describe how tidal volume and inspiratory reserve volume change from rest to exercise, and explain why.",
  "mark_scheme": [
   "Tidal volume increases.",
   "Inspiratory reserve volume decreases.",
   "Breathing becomes deeper to take in more oxygen (and remove more carbon dioxide) for the working muscles.",
   "The extra air in each breath comes from the reserve volumes, so less inspiratory reserve volume is left."
  ],
  "examiner_tip": "On a spirometer trace, exercise makes the peaks higher and the troughs lower: tidal volume grows into both reserve volumes."
 },
 {
  "id": "GC-A03",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 1"
  },
  "topic": "cardiorespiratory",
  "marks": 3,
  "question_type": "short",
  "question": "Define EPOC and explain why it is needed after a 400 m race.",
  "mark_scheme": [
   "EPOC (excess post-exercise oxygen consumption, or oxygen debt): the oxygen consumed during recovery above what would have been used at rest in the same time.",
   "A 400 m race is high intensity, so much of the energy comes from anaerobic respiration and lactic acid builds up.",
   "Extra oxygen is needed to remove the lactic acid, so breathing rate and depth stay high after the race."
  ],
  "examiner_tip": "Link EPOC to the intensity of the activity: there is far more EPOC after a 400 m race than after a gentle jog."
 },
 {
  "id": "GC-A04",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 1"
  },
  "topic": "cardiorespiratory",
  "marks": 9,
  "question_type": "extended_9",
  "question": "A rugby player plays a full match on Saturday and trains again on Monday.\nEvaluate the use of a cool-down and an ice bath as recovery methods for this player.",
  "mark_scheme": [
   "AO1: cool-down keeps heart rate and breathing elevated for a while; light exercise and stretching; ice bath: immersion in cold water after exercise.",
   "AO2: cool-down helps remove lactic acid and reduces the risk of DOMS before Monday's training; ice bath reduces swelling and soreness from the impacts and tackles in rugby.",
   "AO3 (positive): both should reduce DOMS so the player can train fully on Monday; the cool-down is free and easy to do on the pitch.",
   "AO3 (negative): ice baths can be uncomfortable, need equipment and time, and can be a shock to the body; a cool-down alone may not deal with bruising from contact.",
   "AO3 (judgement): e.g. using both is most effective for a high-impact contact sport with a short gap before the next session."
  ],
  "examiner_tip": "Nine-mark answers need a judgement. Weigh up both methods for this player in this sport, then finish with a justified conclusion.",
  "levels": [
   [
    "Level 3 (7–9)",
    "Accurate, detailed knowledge applied well to the context, with a well-reasoned evaluation that reaches a justified conclusion."
   ],
   [
    "Level 2 (4–6)",
    "Mostly accurate knowledge, some application to the context and some attempt to analyse or evaluate."
   ],
   [
    "Level 1 (1–3)",
    "Limited knowledge, little application and little or no analysis or evaluation."
   ],
   [
    "0",
    "Nothing worthy of credit."
   ]
  ],
  "ao": "AO1 2 · AO2 2 · AO3 5 (typical split)"
 },
 {
  "id": "GC-S14",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 2,
  "question_type": "short",
  "question": "Define quantitative data and give one example of quantitative data in sport.",
  "mark_scheme": [
   "Quantitative data: data that can be measured and written as numbers.",
   "Example, e.g. a 100 m time, a heart rate, a score in a fitness test, the number of passes completed."
  ],
  "examiner_tip": "Quantitative = quantity (numbers). Qualitative = quality (descriptions, opinions, feelings)."
 },
 {
  "id": "GC-A06",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 2"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 1,
  "question_type": "mcq",
  "question": "In the basic information processing model, which stage comes straight after input?",
  "mark_scheme": [
   "Input → decision making → output → feedback."
  ],
  "examiner_tip": "Learn the four stages in order with a sporting example of each, for example a cricket batter facing a bowler.",
  "options": [
   "Output",
   "Decision making",
   "Feedback",
   "Performance"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S13",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 1,
  "question_type": "mcq",
  "question": "Using maximum heart rate = 220 − age, what is the lower limit of the aerobic training zone for a 20-year-old?",
  "mark_scheme": [
   "Maximum heart rate = 220 − 20 = 200 bpm. Aerobic zone = 60–80%, so the lower limit is 60% of 200 = 120 bpm."
  ],
  "examiner_tip": "Show your working: 220 − age first, then multiply by the percentage. Aerobic zone 60–80%, anaerobic zone 80–90%. Edexcel calls this the simplified Karvonen formula.",
  "options": [
   "100 bpm",
   "120 bpm",
   "140 bpm",
   "160 bpm"
  ],
  "answer": "B"
 },
 {
  "id": "GC-E02",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "cardiorespiratory",
  "marks": 3,
  "question_type": "short",
  "question": "Explain why vascular shunting takes place during a game of netball.",
  "mark_scheme": [
   "The working muscles need more oxygen (and glucose) during the game.",
   "Vasodilation: blood vessels supplying the working muscles widen, increasing blood flow to them.",
   "Vasoconstriction: blood vessels supplying organs such as the digestive system narrow, reducing blood flow there."
  ],
  "examiner_tip": "Name both mechanisms and say where each happens. \"Blood goes to the muscles\" alone will not score."
 },
 {
  "id": "GC-E03",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "mcq",
  "question": "Compared with inhaled air, exhaled air contains:",
  "mark_scheme": [
   "Less oxygen and more carbon dioxide: oxygen is used by the body and carbon dioxide is produced."
  ],
  "examiner_tip": "Inhaled air is about 21% oxygen and 0.04% carbon dioxide. Exhaled air is about 16–17% oxygen and about 4% carbon dioxide. Nitrogen stays at about 79%.",
  "options": [
   "More oxygen and less carbon dioxide",
   "Less oxygen and more carbon dioxide",
   "The same oxygen and more nitrogen",
   "Less nitrogen and the same oxygen"
  ],
  "answer": "B"
 },
 {
  "id": "GC-E04",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "cardiorespiratory",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why fats are used as a fuel only during aerobic activity.",
  "mark_scheme": [
   "Fats need a plentiful supply of oxygen to be broken down to release energy.",
   "So they are used in low- to moderate-intensity, long-duration activity (e.g. a long-distance run), when enough oxygen is available."
  ],
  "examiner_tip": "Carbohydrates can fuel both aerobic and anaerobic activity; fats fuel aerobic activity only."
 },
 {
  "id": "GC-E05",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "training",
  "marks": 9,
  "question_type": "extended_9",
  "question": "Shanice is a 16-year-old 1500 m runner.\nEvaluate the use of continuous training and interval training to improve her performance.",
  "mark_scheme": [
   "AO1: continuous training = steady pace with no rest for at least 20 minutes; interval training = periods of work followed by rest or recovery.",
   "AO2: her maximum heart rate is 220 − 16 = 204 bpm, so her aerobic zone is about 122–163 bpm (60–80%) and her anaerobic zone about 163–184 bpm (80–90%).",
   "AO2: continuous training builds the aerobic base she needs for most of the race; interval training can match the race pace and the fast finish.",
   "AO3: continuous training alone does not train her for the change of pace or the sprint finish, and it can be boring.",
   "AO3: interval training is specific to a 1500 m race, which has both aerobic and anaerobic demands, but it is very demanding, so she needs recovery to avoid overtraining.",
   "AO3 (judgement): e.g. a combination is best, with interval training becoming more important closer to competition."
  ],
  "examiner_tip": "Edexcel 9-mark questions award marks across AO1, AO2 and AO3. Use her age to work out her training zones: it shows application.",
  "levels": [
   [
    "Level 3 (7–9)",
    "Accurate, detailed knowledge applied well to the context, with a well-reasoned evaluation that reaches a justified conclusion."
   ],
   [
    "Level 2 (4–6)",
    "Mostly accurate knowledge, some application to the context and some attempt to analyse or evaluate."
   ],
   [
    "Level 1 (1–3)",
    "Limited knowledge, little application and little or no analysis or evaluation."
   ],
   [
    "0",
    "Nothing worthy of credit."
   ]
  ],
  "ao": "AO1 3 · AO2 3 · AO3 3"
 },
 {
  "id": "GC-E06",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "optimising-training",
  "marks": 2,
  "question_type": "short",
  "question": "Give two reasons for completing a PAR-Q before starting a personal exercise programme.",
  "mark_scheme": [
   "To find out whether the person has any medical conditions or health risks (e.g. heart problems, asthma, injuries).",
   "So that it is safe for them to train, the programme can be adapted, or they can be referred to a doctor first."
  ],
  "examiner_tip": "PAR-Q = Physical Activity Readiness Questionnaire. It is also the first step of your PEP."
 },
 {
  "id": "GC-O01",
  "board": "ocr",
  "paper": {
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "mcq",
  "question": "How is minute ventilation calculated?",
  "mark_scheme": [
   "Minute ventilation = tidal volume × breathing rate (breaths per minute)."
  ],
  "examiner_tip": "Minute ventilation is the volume of air breathed in or out in one minute.",
  "options": [
   "Heart rate × stroke volume",
   "Tidal volume × breathing rate",
   "Breathing rate ÷ tidal volume",
   "Tidal volume × heart rate"
  ],
  "answer": "B"
 },
 {
  "id": "GC-O02",
  "board": "ocr",
  "paper": {
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 2,
  "question_type": "short",
  "question": "A performer has a tidal volume of 0.5 litres and a breathing rate of 12 breaths per minute at rest.\nCalculate their minute ventilation. Show your working.",
  "mark_scheme": [
   "Working: 0.5 × 12.",
   "Answer: 6 litres per minute (units needed)."
  ],
  "examiner_tip": "Always show working and give units. With no working, a wrong answer cannot earn a method mark."
 },
 {
  "id": "GC-O03",
  "board": "ocr",
  "paper": {
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 2,
  "question_type": "short",
  "question": "Describe the double-circulatory system.",
  "mark_scheme": [
   "Pulmonary circulation: deoxygenated blood is pumped from the heart (right ventricle) to the lungs and oxygenated blood returns to the heart.",
   "Systemic circulation: oxygenated blood is pumped from the heart (left ventricle) to the body and deoxygenated blood returns to the heart."
  ],
  "examiner_tip": "It is \"double\" because blood passes through the heart twice for every complete circuit of the body."
 },
 {
  "id": "GC-O04",
  "board": "ocr",
  "paper": {
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 6,
  "question_type": "extended_6",
  "question": "Using practical examples, describe the long-term effects of regular aerobic training on the cardiovascular system and evaluate how these effects benefit a long-distance cyclist.",
  "mark_scheme": [
   "AO1: heart hypertrophy; lower resting heart rate; higher resting stroke volume; increased capillarisation; faster recovery.",
   "AO2: applied to cycling, e.g. a bigger, stronger heart pumps more blood per beat, so more oxygen reaches the leg muscles on a long climb.",
   "AO3: e.g. a lower working heart rate at the same pace means the cyclist can ride for longer before fatigue; faster recovery helps in multi-day events; judgement on which effect matters most."
  ],
  "examiner_tip": "OCR extended questions are marked by levels. You need knowledge, examples from the sport and some evaluation to reach Level 3.",
  "levels": [
   [
    "Level 3 (5–6)",
    "Detailed knowledge, clear practical application and effective analysis or evaluation."
   ],
   [
    "Level 2 (3–4)",
    "Satisfactory knowledge, some success in applying it and some attempt to analyse or evaluate."
   ],
   [
    "Level 1 (1–2)",
    "Basic knowledge, little or no application and little or no analysis or evaluation."
   ],
   [
    "0",
    "No response, or nothing worthy of credit."
   ]
  ],
  "ao": "AO1 2 · AO2 2 · AO3 2"
 },
 {
  "id": "GC-O05",
  "board": "ocr",
  "paper": {
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which of these is a characteristic of a skilful movement?",
  "mark_scheme": [
   "Fluent: skilful movements flow smoothly. Others are efficient, pre-determined, coordinated and aesthetic."
  ],
  "examiner_tip": "Learn the characteristics of skilful movement and be ready to apply each one to a named skill.",
  "options": [
   "Effortful",
   "Fluent",
   "Random",
   "Hesitant"
  ],
  "answer": "B"
 },
 {
  "id": "GC-S15",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 3,
  "question_type": "short",
  "question": "Explain the relationship between sport, sponsorship and the media (the golden triangle).",
  "mark_scheme": [
   "The media pays for the rights to show sport, giving sport money and exposure.",
   "Media coverage gives sponsors a large audience, so sponsors pay more to be linked with televised sport.",
   "Sponsorship money helps sport develop and become more attractive to watch, which increases media interest: each relies on the others."
  ],
  "examiner_tip": "Show the links in both directions. A diagram with arrows can help you plan your answer."
 },
 {
  "id": "GC-U01-M1",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "skeletal-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which bone is a flat bone?",
  "mark_scheme": [
   "The sternum is flat: it protects the heart and gives a broad area for muscle attachment."
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words.",
  "options": [
   "Femur",
   "Sternum",
   "Carpal",
   "Vertebra"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U01-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "What joins bone to bone?",
  "mark_scheme": [
   "Ligaments join bone to bone and keep the joint stable. Tendons join muscle to bone."
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words.",
  "options": [
   "Tendon",
   "Cartilage",
   "Ligament",
   "Bursa"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U01-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which movement happens at the hip when a footballer swings the leg back before a kick?",
  "mark_scheme": [
   "Moving the leg back behind the body increases the angle at the hip: extension."
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words.",
  "options": [
   "Flexion",
   "Extension",
   "Abduction",
   "Rotation"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U01-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which joint type is the shoulder?",
  "mark_scheme": [
   "The shoulder and hip are ball and socket joints, with the greatest range of movement."
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words.",
  "options": [
   "Hinge",
   "Pivot",
   "Condyloid",
   "Ball and socket"
  ],
  "answer": "D"
 },
 {
  "id": "GC-U01-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 4,
  "question_type": "short",
  "question": "State two functions of the skeleton and give a sporting example of each.",
  "mark_scheme": [
   "A function, e.g. protection",
   "A sporting example of it, e.g. the ribs protect the lungs in a tackle",
   "A second function, e.g. movement",
   "A sporting example of it, e.g. the femur and tibia move at the knee to kick a ball"
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words."
 },
 {
  "id": "GC-U01-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 3,
  "question_type": "short",
  "question": "Name the joint type at the hip and two movements it allows.",
  "mark_scheme": [
   "Ball and socket",
   "One movement from flexion, extension, abduction, adduction, rotation, circumduction",
   "A second movement from the same list"
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words."
 },
 {
  "id": "GC-U01-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 2,
  "question_type": "short",
  "question": "Explain the role of synovial fluid.",
  "mark_scheme": [
   "Lubricates the joint",
   "So friction is reduced and bones move smoothly"
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words."
 },
 {
  "id": "GC-U01-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "skeletal-system",
  "marks": 1,
  "question_type": "short",
  "question": "Name the movement at the ankle when a sprinter pushes off the blocks.",
  "mark_scheme": [
   "Plantar flexion."
  ],
  "examiner_tip": "For \"explain\" questions, name the function, say how it helps and add a sporting example. Three linked ideas earn more than three separate words."
 },
 {
  "id": "GC-U02-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "muscular-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which muscle extends the arm at the elbow?",
  "mark_scheme": [
   "The triceps extend the elbow, for example in a chest pass."
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise.",
  "options": [
   "Biceps",
   "Deltoid",
   "Triceps",
   "Pectorals"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U02-M2",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 1"
  },
  "topic": "muscular-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Holding a plank is an example of which contraction?",
  "mark_scheme": [
   "In a plank the muscles contract but stay the same length: isometric."
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise.",
  "options": [
   "Concentric",
   "Eccentric",
   "Isometric",
   "Isotonic"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U02-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "muscular-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which pair works together at the knee?",
  "mark_scheme": [
   "The quadriceps and hamstrings are the antagonistic pair at the knee."
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise.",
  "options": [
   "Biceps and triceps",
   "Quadriceps and hamstrings",
   "Gluteals and deltoids",
   "Pectorals and latissimus dorsi"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U02-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "muscular-system",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which muscle flexes the leg at the hip?",
  "mark_scheme": [
   "The hip flexors bring the knee forward and up, as in sprinting."
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise.",
  "options": [
   "Gluteals",
   "Hip flexors",
   "Hamstrings",
   "Gastrocnemius"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U02-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "muscular-system",
  "marks": 2,
  "question_type": "short",
  "question": "Name the agonist and antagonist at the knee during the upward phase of a squat.",
  "mark_scheme": [
   "Agonist: quadriceps",
   "Antagonist: hamstrings"
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise."
 },
 {
  "id": "GC-U02-Q2",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 1"
  },
  "topic": "muscular-system",
  "marks": 1,
  "question_type": "short",
  "question": "Which type of contraction happens in the biceps as a weight is lowered slowly?",
  "mark_scheme": [
   "Eccentric (isotonic) contraction."
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise."
 },
 {
  "id": "GC-U02-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "muscular-system",
  "marks": 1,
  "question_type": "short",
  "question": "Which muscle causes plantar flexion at the ankle?",
  "mark_scheme": [
   "Gastrocnemius."
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise."
 },
 {
  "id": "GC-U02-Q4",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "muscular-system",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why a marathon runner benefits from a high proportion of slow twitch fibres.",
  "mark_scheme": [
   "Slow twitch fibres work aerobically and are slow to fatigue",
   "So the runner can keep working for a long time"
  ],
  "examiner_tip": "Write \"the quadriceps extend the leg at the knee\", not just \"the quadriceps extend\". The joint makes the answer precise."
 },
 {
  "id": "GC-U03-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 4,
  "question_type": "short",
  "question": "Name the four chambers of the heart.",
  "mark_scheme": [
   "Right atrium",
   "Left atrium",
   "Right ventricle",
   "Left ventricle"
  ],
  "examiner_tip": "Check the command word and the marks: one creditable point per mark."
 },
 {
  "id": "GC-U03-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 2,
  "question_type": "short",
  "question": "Calculate cardiac output for a stroke volume of 80 ml and a heart rate of 150 bpm.",
  "mark_scheme": [
   "80 × 150 = 12,000 ml per minute",
   "= 12 litres per minute"
  ],
  "examiner_tip": "Check the command word and the marks: one creditable point per mark."
 },
 {
  "id": "GC-U03-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 4,
  "question_type": "short",
  "question": "Explain two features of the alveoli that help gas exchange.",
  "mark_scheme": [
   "Thin walls",
   "Give a short diffusion distance",
   "Large surface area",
   "Lets more oxygen diffuse at once",
   "Accept a rich capillary supply"
  ],
  "examiner_tip": "Check the command word and the marks: one creditable point per mark."
 },
 {
  "id": "GC-U03-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "cardiorespiratory",
  "marks": 1,
  "question_type": "short",
  "question": "Write the word equation for anaerobic respiration.",
  "mark_scheme": [
   "glucose → energy + lactic acid."
  ],
  "examiner_tip": "Check the command word and the marks: one creditable point per mark."
 },
 {
  "id": "GC-U04-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 1,
  "question_type": "mcq",
  "question": "In a second class lever, what is in the middle?",
  "mark_scheme": [
   "Second class: load in the middle, as at the ankle when rising onto the toes."
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited.",
  "options": [
   "Fulcrum",
   "Effort",
   "Load",
   "Axis"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U04-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 1,
  "question_type": "mcq",
  "question": "A front somersault takes place in which plane?",
  "mark_scheme": [
   "Flexion and extension movements, such as a somersault, take place in the sagittal plane."
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited.",
  "options": [
   "Sagittal",
   "Frontal",
   "Transverse",
   "Longitudinal"
  ],
  "answer": "A"
 },
 {
  "id": "GC-U04-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which movement happens in the transverse plane?",
  "mark_scheme": [
   "Rotation takes place in the transverse plane."
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited.",
  "options": [
   "Flexion",
   "Abduction",
   "Rotation",
   "Extension"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U04-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which statement about third class levers is true?",
  "mark_scheme": [
   "Third class levers have a short effort arm: a mechanical disadvantage, but more speed and range of movement."
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited.",
  "options": [
   "They give a mechanical advantage",
   "The load is in the middle",
   "They give speed and range of movement",
   "They are rare in the body"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U04-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 1,
  "question_type": "short",
  "question": "Which class of lever operates at the knee when kicking a ball?",
  "mark_scheme": [
   "Third class (effort in the middle)."
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited."
 },
 {
  "id": "GC-U04-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 2,
  "question_type": "short",
  "question": "Name the plane and axis for a cartwheel.",
  "mark_scheme": [
   "Frontal plane",
   "Sagittal axis for AQA and Edexcel, frontal axis for OCR"
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited."
 },
 {
  "id": "GC-U04-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why a second class lever has a mechanical advantage.",
  "mark_scheme": [
   "The effort arm is longer than the load arm",
   "So a large load can be moved with little effort"
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited."
 },
 {
  "id": "GC-U04-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "movement-analysis",
  "marks": 2,
  "question_type": "short",
  "question": "Name the plane and axis for a full twist in trampolining.",
  "mark_scheme": [
   "Transverse plane",
   "Longitudinal axis (AQA, OCR) or vertical axis (Edexcel)"
  ],
  "examiner_tip": "The planes are the same for everyone but the axes are not. An answer using another board's name may not be credited."
 },
 {
  "id": "GC-U05-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which test measures power?",
  "mark_scheme": [
   "The vertical jump measures power (strength × speed) in the legs."
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark.",
  "options": [
   "Sit and reach",
   "Vertical jump",
   "Stork stand",
   "Ruler drop"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U05-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which component is \"the ability to change direction quickly with control\"?",
  "mark_scheme": [
   "Agility combines speed with control when changing direction."
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark.",
  "options": [
   "Speed",
   "Balance",
   "Agility",
   "Coordination"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U05-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which test measures strength?",
  "mark_scheme": [
   "The handgrip dynamometer measures grip strength in kg."
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark.",
  "options": [
   "Handgrip dynamometer",
   "Harvard step test",
   "Illinois agility run",
   "Wall toss"
  ],
  "answer": "A"
 },
 {
  "id": "GC-U05-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 1,
  "question_type": "mcq",
  "question": "Why is the multi-stage fitness test a maximal test?",
  "mark_scheme": [
   "Maximal tests need the performer to work to exhaustion, so the score depends on motivation."
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark.",
  "options": [
   "It uses a heart rate monitor",
   "The performer works until they can no longer keep up",
   "It lasts exactly 12 minutes",
   "It is done indoors"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U05-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 1,
  "question_type": "short",
  "question": "Define health.",
  "mark_scheme": [
   "A state of complete physical, mental and social well-being, not merely the absence of disease or infirmity."
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark."
 },
 {
  "id": "GC-U05-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 3,
  "question_type": "short",
  "question": "Name a test for agility and describe how it is carried out.",
  "mark_scheme": [
   "Illinois agility run",
   "Performer lies face down at the start, runs the set course of cones as fast as possible",
   "Time is recorded"
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark."
 },
 {
  "id": "GC-U05-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 1,
  "question_type": "short",
  "question": "AQA/OCR: give one limitation of the multi-stage fitness test.",
  "mark_scheme": [
   "E.g. depends on motivation; not specific to all sports; running only; affected by conditions or surface."
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark."
 },
 {
  "id": "GC-U05-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "fitness-testing",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why a performer compares their score with normative data.",
  "mark_scheme": [
   "To rate their performance against others of the same age and sex",
   "And identify whether it is a strength or weakness"
  ],
  "examiner_tip": "For component questions, define the component and apply it to the named sport. A definition alone rarely gets the application mark."
 },
 {
  "id": "GC-U06-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 1,
  "question_type": "mcq",
  "question": "What is the maximum heart rate of a 15-year-old?",
  "mark_scheme": [
   "220 − 15 = 205 bpm."
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong.",
  "options": [
   "185 bpm",
   "200 bpm",
   "205 bpm",
   "215 bpm"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U06-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which training method uses varied pace and terrain?",
  "mark_scheme": [
   "Fartlek means \"speed play\": changes of pace and terrain."
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong.",
  "options": [
   "Continuous",
   "Fartlek",
   "Circuit",
   "Weight"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U06-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 1,
  "question_type": "mcq",
  "question": "Losing fitness after an injury stops training is called:",
  "mark_scheme": [
   "Reversibility: fitness gains are lost when training stops."
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong.",
  "options": [
   "Tedium",
   "Specificity",
   "Reversibility",
   "Overload"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U06-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which method best develops power?",
  "mark_scheme": [
   "Plyometrics, such as bounding and box jumps, develop power."
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong.",
  "options": [
   "Continuous training",
   "Plyometric training",
   "Static stretching",
   "Long, slow swimming"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U06-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 2,
  "question_type": "short",
  "question": "AQA/Edexcel: calculate the aerobic training zone for a 20-year-old.",
  "mark_scheme": [
   "Max HR = 220 − 20 = 200 bpm",
   "60–80% = 120–160 bpm"
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong."
 },
 {
  "id": "GC-U06-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 2,
  "question_type": "short",
  "question": "Explain progressive overload using an example.",
  "mark_scheme": [
   "Gradually increasing the training load so the body adapts",
   "E.g. adding 2.5 kg to a squat every two weeks"
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong."
 },
 {
  "id": "GC-U06-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 2,
  "question_type": "short",
  "question": "Give one advantage and one disadvantage of fartlek training.",
  "mark_scheme": [
   "Advantage, e.g. the changes of pace are like a game",
   "Disadvantage, e.g. hard to monitor, so it is easy to ease off"
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong."
 },
 {
  "id": "GC-U06-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "training",
  "marks": 2,
  "question_type": "short",
  "question": "State what the four parts of FITT stand for.",
  "mark_scheme": [
   "Frequency and intensity",
   "Time and type"
  ],
  "examiner_tip": "Write 220 − age, then each percentage. A method mark is often available even if the final number is wrong."
 },
 {
  "id": "GC-U07-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "optimising-training",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is the first phase of a warm-up?",
  "mark_scheme": [
   "A warm-up starts with a pulse raiser, such as jogging, to raise heart rate and temperature gradually."
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks.",
  "options": [
   "Skill-based practice",
   "Static stretching",
   "Pulse raiser",
   "Mental rehearsal"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U07-M2",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "optimising-training",
  "marks": 1,
  "question_type": "mcq",
  "question": "A sprain is an injury to a:",
  "mark_scheme": [
   "Sprains affect ligaments; strains affect muscles or tendons."
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks.",
  "options": [
   "Muscle",
   "Tendon",
   "Ligament",
   "Bone"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U07-M3",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "optimising-training",
  "marks": 1,
  "question_type": "mcq",
  "question": "What is the main purpose of a PAR-Q?",
  "mark_scheme": [
   "A PAR-Q screens for health problems before a person starts training."
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks.",
  "options": [
   "To test fitness",
   "To check someone is ready to start exercise safely",
   "To record training sessions",
   "To set SMART targets"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U07-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "optimising-training",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is a benefit of a cool-down?",
  "mark_scheme": [
   "Keeping breathing and heart rate raised brings oxygen to help remove lactic acid."
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks.",
  "options": [
   "It raises body temperature",
   "It helps remove lactic acid",
   "It increases arousal",
   "It improves reaction time"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U07-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "optimising-training",
  "marks": 3,
  "question_type": "short",
  "question": "Name three phases of a warm-up.",
  "mark_scheme": [
   "Pulse raiser",
   "Mobility",
   "Stretching",
   "Dynamic movements",
   "Skill-based practice or skill rehearsal",
   "Mental preparation (AQA)"
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks."
 },
 {
  "id": "GC-U07-Q2",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "optimising-training",
  "marks": 2,
  "question_type": "short",
  "question": "What does RICE stand for?",
  "mark_scheme": [
   "Rest and ice",
   "Compression and elevation"
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks."
 },
 {
  "id": "GC-U07-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "optimising-training",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why a cool-down helps recovery.",
  "mark_scheme": [
   "Keeps heart rate and breathing raised so more oxygen is delivered",
   "To help remove lactic acid / prevent blood pooling"
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks."
 },
 {
  "id": "GC-U07-Q4",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 1"
  },
  "topic": "optimising-training",
  "marks": 2,
  "question_type": "short",
  "question": "Describe the difference between a sprain and a strain.",
  "mark_scheme": [
   "A sprain is an injury to a ligament",
   "A strain is an injury to a muscle or tendon"
  ],
  "examiner_tip": "Give examples from the named sport, such as passing drills for netball. Generic answers lose application marks."
 },
 {
  "id": "GC-U08-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is an ability rather than a skill?",
  "mark_scheme": [
   "Reaction time is an inherited ability that supports many skills."
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing.",
  "options": [
   "A lay-up",
   "A forward roll",
   "Reaction time",
   "A chest pass"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U08-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 1,
  "question_type": "mcq",
  "question": "A pass in a football match is best described as:",
  "mark_scheme": [
   "It is affected by the changing environment: teammates, opponents and the ball."
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing.",
  "options": [
   "Open",
   "Closed",
   "Self-paced",
   "Fine"
  ],
  "answer": "A"
 },
 {
  "id": "GC-U08-M3",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 2"
  },
  "topic": "skill-and-goals",
  "marks": 1,
  "question_type": "mcq",
  "question": "Practice with no rest intervals is called:",
  "mark_scheme": [
   "Massed practice is continuous practice without breaks."
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing.",
  "options": [
   "Distributed",
   "Variable",
   "Massed",
   "Fixed"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U08-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which goal is a performance goal?",
  "mark_scheme": [
   "It is about the performer's own standard, not the result against others."
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing.",
  "options": [
   "Win the county final",
   "Finish in the top three",
   "Raise my free-throw success from 60% to 70%",
   "Beat our rivals"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U08-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 2,
  "question_type": "short",
  "question": "Place a penalty kick on the open–closed continuum and justify your answer.",
  "mark_scheme": [
   "Closed (towards the closed end)",
   "Because the ball is stationary and the environment is stable / the kicker chooses when to start"
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing."
 },
 {
  "id": "GC-U08-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 2,
  "question_type": "short",
  "question": "Explain one difference between a skill and an ability.",
  "mark_scheme": [
   "A skill is learned",
   "Whereas an ability is inherited"
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing."
 },
 {
  "id": "GC-U08-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "skill-and-goals",
  "marks": 1,
  "question_type": "short",
  "question": "Give a performance goal for a 400 m runner.",
  "mark_scheme": [
   "E.g. improve personal best from 58 s to 57 s; improve the pace of the final 100 m."
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing."
 },
 {
  "id": "GC-U08-Q4",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 2"
  },
  "topic": "skill-and-goals",
  "marks": 2,
  "question_type": "short",
  "question": "Which type of practice best suits a beginner learning a complex skill? Explain why.",
  "mark_scheme": [
   "Distributed practice",
   "Because the rest breaks reduce fatigue and allow feedback / mental rehearsal"
  ],
  "examiner_tip": "Naming the end of the continuum is rarely enough. Add \"because...\" and refer to the environment, decisions or timing."
 },
 {
  "id": "GC-U09-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 1,
  "question_type": "mcq",
  "question": "A coach holding a beginner's arms through a golf swing is using:",
  "mark_scheme": [
   "The coach physically moves the performer: manual guidance."
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice.",
  "options": [
   "Visual guidance",
   "Verbal guidance",
   "Manual guidance",
   "Mechanical guidance"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U09-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 1,
  "question_type": "mcq",
  "question": "Feedback from the feel of the movement is:",
  "mark_scheme": [
   "Intrinsic feedback comes from within, through the senses."
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice.",
  "options": [
   "Extrinsic",
   "Intrinsic",
   "Terminal",
   "Negative"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U09-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 1,
  "question_type": "mcq",
  "question": "Focusing on the ball and ignoring the crowd is:",
  "mark_scheme": [
   "Selective attention filters out irrelevant information."
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice.",
  "options": [
   "Positive thinking",
   "Selective attention",
   "Imagery",
   "Manual guidance"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U09-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which guidance is most likely to cause information overload?",
  "mark_scheme": [
   "Long verbal instructions can overload a beginner."
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice.",
  "options": [
   "Visual",
   "Verbal",
   "Manual",
   "Mechanical"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U09-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 2,
  "question_type": "short",
  "question": "Which type of guidance suits a beginner gymnast learning a handstand? Explain why.",
  "mark_scheme": [
   "Manual or mechanical guidance",
   "Because the coach or equipment supports them, keeping them safe and building confidence"
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice."
 },
 {
  "id": "GC-U09-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 2,
  "question_type": "short",
  "question": "Explain the difference between knowledge of results and knowledge of performance.",
  "mark_scheme": [
   "KR is about the outcome, e.g. whether the shot scored",
   "KP is about the quality of the technique"
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice."
 },
 {
  "id": "GC-U09-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 2,
  "question_type": "short",
  "question": "Name two mental preparation techniques.",
  "mark_scheme": [
   "Imagery",
   "Mental rehearsal",
   "Selective attention",
   "Positive thinking / self-talk",
   "Deep breathing"
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice."
 },
 {
  "id": "GC-U09-Q4",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 2"
  },
  "topic": "guidance-and-mental-prep",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why a snooker player needs a lower level of arousal than a rugby prop.",
  "mark_scheme": [
   "Snooker uses fine skills that need control and concentration, which over-arousal would disrupt",
   "A prop uses gross skills that benefit from high arousal"
  ],
  "examiner_tip": "Most guidance and feedback questions hinge on beginner versus elite. Say which, then justify your choice."
 },
 {
  "id": "GC-U10-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is a practical barrier to participation?",
  "mark_scheme": [
   "Cost is a practical (socio-economic) barrier."
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\".",
  "options": [
   "Lack of role models",
   "Cost of membership",
   "Stereotypes",
   "Peer pressure"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U10-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 1,
  "question_type": "mcq",
  "question": "Walking football is mainly aimed at increasing participation by:",
  "mark_scheme": [
   "It reduces impact and running, which suits older adults."
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\".",
  "options": [
   "Teenagers",
   "Older adults",
   "Elite athletes",
   "Children"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U10-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 1,
  "question_type": "mcq",
  "question": "Adapted sport mainly helps which group?",
  "mark_scheme": [
   "Adapted rules and equipment allow disabled people to take part."
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\".",
  "options": [
   "Disabled people",
   "Lower-income families",
   "Teenagers",
   "Older adults"
  ],
  "answer": "A"
 },
 {
  "id": "GC-U10-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which strategy is an example of \"promotion\"?",
  "mark_scheme": [
   "Promotion encourages people through advertising and campaigns."
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\".",
  "options": [
   "Building a new pool",
   "A national advertising campaign",
   "Cheaper membership",
   "Better bus links"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U10-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 2,
  "question_type": "short",
  "question": "Give two reasons why people from low-income families may take part in less sport.",
  "mark_scheme": [
   "Cost of kit, membership or fees",
   "Cost of travel",
   "Less free time due to work"
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\"."
 },
 {
  "id": "GC-U10-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 1,
  "question_type": "short",
  "question": "Suggest a strategy to increase participation by older adults.",
  "mark_scheme": [
   "E.g. walking football; low-impact classes; off-peak concessions."
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\"."
 },
 {
  "id": "GC-U10-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 2,
  "question_type": "short",
  "question": "Explain how role models can influence participation.",
  "mark_scheme": [
   "People copy / are inspired by role models they identify with",
   "So successful role models from a group can encourage others in that group to take part"
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\"."
 },
 {
  "id": "GC-U10-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "engagement-patterns",
  "marks": 2,
  "question_type": "short",
  "question": "Explain one way the media could increase participation by women.",
  "mark_scheme": [
   "More coverage of women's sport",
   "Creates visible role models and challenges stereotypes, encouraging women to take part"
  ],
  "examiner_tip": "\"Women may have fewer role models because women's sport gets less media coverage\" earns more than \"gender\"."
 },
 {
  "id": "GC-U11-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 1,
  "question_type": "mcq",
  "question": "The golden triangle links sport, the media and:",
  "mark_scheme": [
   "Sport, the media and sponsorship form the golden triangle."
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers.",
  "options": [
   "Spectators",
   "Sponsorship",
   "Officials",
   "Governing bodies"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U11-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is a disadvantage of commercialisation for spectators?",
  "mark_scheme": [
   "Pay-per-view and subscriptions make watching more expensive."
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers.",
  "options": [
   "More sport on TV",
   "Better replays",
   "Higher subscription costs",
   "Better facilities"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U11-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 1,
  "question_type": "mcq",
  "question": "Why do businesses sponsor sport?",
  "mark_scheme": [
   "Sponsors gain exposure to the sport's audience and link their brand to success."
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers.",
  "options": [
   "To change the rules",
   "For publicity and a positive image",
   "To coach performers",
   "To reduce the cost of tickets"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U11-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is a negative effect of the media on sport?",
  "mark_scheme": [
   "Broadcasters may move kick-off times to suit viewing figures."
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers.",
  "options": [
   "Creates role models",
   "Increases funding",
   "Changes event times to suit TV",
   "Raises the profile of the sport"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U11-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 1,
  "question_type": "short",
  "question": "Define commercialisation.",
  "mark_scheme": [
   "Managing and promoting sport to make a profit."
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers."
 },
 {
  "id": "GC-U11-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 3,
  "question_type": "short",
  "question": "Explain the golden triangle.",
  "mark_scheme": [
   "Sport, media and sponsorship depend on each other",
   "Media coverage attracts sponsors who pay for exposure",
   "The money develops the sport, attracting more media coverage"
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers."
 },
 {
  "id": "GC-U11-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 1,
  "question_type": "short",
  "question": "Give one disadvantage of sponsorship for a performer.",
  "mark_scheme": [
   "E.g. pressure to perform; may lose the deal; publicity commitments; must use the sponsor's kit."
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers."
 },
 {
  "id": "GC-U11-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "commercialisation",
  "marks": 2,
  "question_type": "short",
  "question": "Explain one positive effect of the media on spectators.",
  "mark_scheme": [
   "More sport is shown / replays and expert analysis",
   "So spectators can watch at home and understand the action better"
  ],
  "examiner_tip": "Answers must match the group in the question: a benefit for the sponsor will not score in a question about performers."
 },
 {
  "id": "GC-U12-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 1,
  "question_type": "mcq",
  "question": "Kicking the ball out of play so an injured opponent can be treated is:",
  "mark_scheme": [
   "It shows fair play and respect for opponents."
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them.",
  "options": [
   "Gamesmanship",
   "Sportsmanship",
   "Deviance",
   "Hooliganism"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U12-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which PED is most likely to be used in shooting?",
  "mark_scheme": [
   "Beta blockers steady the hands by lowering heart rate."
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them.",
  "options": [
   "Anabolic steroids",
   "EPO",
   "Beta blockers",
   "Stimulants"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U12-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 1,
  "question_type": "mcq",
  "question": "EPO increases:",
  "mark_scheme": [
   "EPO is a peptide hormone that increases red blood cell production, so more oxygen is carried."
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them.",
  "options": [
   "Muscle size",
   "Red blood cell production",
   "Alertness",
   "Water loss"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U12-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 1,
  "question_type": "mcq",
  "question": "Why might a jockey take diuretics?",
  "mark_scheme": [
   "Diuretics increase urine production, causing rapid weight loss."
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them.",
  "options": [
   "To build muscle",
   "To lose weight quickly",
   "To reduce pain",
   "To stay calm"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U12-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 2,
  "question_type": "short",
  "question": "Define gamesmanship and give an example.",
  "mark_scheme": [
   "Bending the rules to gain an advantage without breaking them",
   "E.g. time-wasting, sledging"
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them."
 },
 {
  "id": "GC-U12-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why an archer might take beta blockers.",
  "mark_scheme": [
   "They lower heart rate and reduce shaking",
   "Giving steadier hands and a more accurate shot"
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them."
 },
 {
  "id": "GC-U12-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 2,
  "question_type": "short",
  "question": "Give two side effects of anabolic steroids.",
  "mark_scheme": [
   "Liver damage",
   "Aggression",
   "Heart disease",
   "Acne",
   "Infertility"
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them."
 },
 {
  "id": "GC-U12-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "ethics-and-drugs",
  "marks": 2,
  "question_type": "short",
  "question": "Give two strategies used to reduce hooliganism.",
  "mark_scheme": [
   "Segregation",
   "All-seater stadiums",
   "Alcohol bans",
   "Early kick-offs",
   "CCTV",
   "Banning orders",
   "Police presence"
  ],
  "examiner_tip": "For a PED question, check whether it asks how the drug helps performance or what harm it does. Do not swap them."
 },
 {
  "id": "GC-U13-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "health-and-wellbeing",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is an emotional benefit of exercise?",
  "mark_scheme": [
   "Reducing stress is an emotional benefit; making friends is social."
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score.",
  "options": [
   "Stronger bones",
   "Lower blood pressure",
   "Reduced stress",
   "Making friends"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U13-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "health-and-wellbeing",
  "marks": 1,
  "question_type": "mcq",
  "question": "A lifestyle with little or no physical activity is called:",
  "mark_scheme": [
   "Sedentary means mostly sitting, with little activity."
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score.",
  "options": [
   "Sedentary",
   "Active",
   "Aerobic",
   "Balanced"
  ],
  "answer": "A"
 },
 {
  "id": "GC-U13-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "health-and-wellbeing",
  "marks": 1,
  "question_type": "mcq",
  "question": "Osteoporosis affects the:",
  "mark_scheme": [
   "Osteoporosis makes bones weak and brittle; weight-bearing exercise helps prevent it."
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score.",
  "options": [
   "Heart",
   "Lungs",
   "Bones",
   "Muscles"
  ],
  "answer": "C"
 },
 {
  "id": "GC-U13-M4",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 2"
  },
  "topic": "health-and-wellbeing",
  "marks": 1,
  "question_type": "mcq",
  "question": "A muscular performer with wide shoulders and narrow hips is a:",
  "mark_scheme": [
   "Mesomorphs are muscular, suiting power sports such as sprinting."
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score.",
  "options": [
   "Endomorph",
   "Mesomorph",
   "Ectomorph",
   "Introvert"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U13-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "health-and-wellbeing",
  "marks": 2,
  "question_type": "short",
  "question": "State two physical consequences of a sedentary lifestyle.",
  "mark_scheme": [
   "Obesity",
   "CHD",
   "High blood pressure",
   "Type 2 diabetes",
   "Osteoporosis",
   "Poor posture"
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score."
 },
 {
  "id": "GC-U13-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "health-and-wellbeing",
  "marks": 2,
  "question_type": "short",
  "question": "Explain one emotional benefit of regular exercise.",
  "mark_scheme": [
   "E.g. releases serotonin",
   "Which improves mood and reduces stress"
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score."
 },
 {
  "id": "GC-U13-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "health-and-wellbeing",
  "marks": 1,
  "question_type": "short",
  "question": "Give one social benefit of joining a sports club.",
  "mark_scheme": [
   "E.g. make friends; sense of belonging; teamwork; reduces loneliness."
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score."
 },
 {
  "id": "GC-U13-Q4",
  "board": "aqa",
  "paper": {
   "aqa": "Paper 2"
  },
  "topic": "health-and-wellbeing",
  "marks": 2,
  "question_type": "short",
  "question": "Which somatotype suits a marathon runner? Explain why.",
  "mark_scheme": [
   "Ectomorph",
   ": light and thin with little fat to carry over long distances"
  ],
  "examiner_tip": "Check whether the question asks for a physical, emotional or social benefit. A social benefit in a physical question will not score."
 },
 {
  "id": "GC-U14-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "diet-and-nutrition",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which nutrient is the main source of energy for exercise?",
  "mark_scheme": [
   "Carbohydrates are the main energy source for both aerobic and anaerobic activity."
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it.",
  "options": [
   "Protein",
   "Carbohydrate",
   "Fibre",
   "Vitamins"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U14-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "diet-and-nutrition",
  "marks": 1,
  "question_type": "mcq",
  "question": "Iron is important because it helps:",
  "mark_scheme": [
   "Iron is needed for haemoglobin in red blood cells, which carries oxygen."
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it.",
  "options": [
   "Build bones",
   "Form red blood cells",
   "Digestion",
   "Muscle repair"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U14-M3",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 2"
  },
  "topic": "diet-and-nutrition",
  "marks": 1,
  "question_type": "mcq",
  "question": "Carbohydrate loading is most useful for:",
  "mark_scheme": [
   "It maximises glycogen stores for long endurance events."
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it.",
  "options": [
   "A shot putter",
   "A marathon runner",
   "An archer",
   "A gymnast"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U14-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "diet-and-nutrition",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which is an effect of dehydration?",
  "mark_scheme": [
   "Losing water reduces blood volume and thickens the blood, so the heart works harder."
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it.",
  "options": [
   "Lower heart rate",
   "Thicker blood",
   "Faster reactions",
   "Lower body temperature"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U14-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "diet-and-nutrition",
  "marks": 1,
  "question_type": "short",
  "question": "State the main function of protein.",
  "mark_scheme": [
   "Growth and repair of muscle (body tissue)."
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it."
 },
 {
  "id": "GC-U14-Q2",
  "board": "edexcel",
  "paper": {
   "edexcel": "Component 2"
  },
  "topic": "diet-and-nutrition",
  "marks": 2,
  "question_type": "short",
  "question": "Explain why a marathon runner might use carbohydrate loading.",
  "mark_scheme": [
   "To increase glycogen stores",
   "So they have more energy and can delay fatigue in a long race"
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it."
 },
 {
  "id": "GC-U14-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "diet-and-nutrition",
  "marks": 2,
  "question_type": "short",
  "question": "Give two effects of dehydration on performance.",
  "mark_scheme": [
   "Increased heart rate (blood thickens)",
   "Overheating",
   "Fatigue",
   "Slower reactions",
   "Cramp",
   "Poor decisions"
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it."
 },
 {
  "id": "GC-U14-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 2",
   "edexcel": "Component 2",
   "ocr": "Component 02"
  },
  "topic": "diet-and-nutrition",
  "marks": 2,
  "question_type": "short",
  "question": "Name two factors that affect optimum weight.",
  "mark_scheme": [
   "Height",
   "Sex",
   "Bone structure",
   "Muscle girth"
  ],
  "examiner_tip": "State the nutrient, what it does and why the named performer needs it."
 },
 {
  "id": "GC-U15-M1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 1,
  "question_type": "mcq",
  "question": "The median of 4, 7, 9, 12, 15 is:",
  "mark_scheme": [
   "The median is the middle value when the data is in order: 9."
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what.",
  "options": [
   "7",
   "9",
   "9.4",
   "11"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U15-M2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which method mainly collects qualitative data?",
  "mark_scheme": [
   "Interviews collect opinions and feelings."
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what.",
  "options": [
   "30 m sprint",
   "Interview",
   "Heart rate monitor",
   "Handgrip dynamometer"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U15-M3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 1,
  "question_type": "mcq",
  "question": "The range of 12, 18, 9, 22, 15 is:",
  "mark_scheme": [
   "22 − 9 = 13."
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what.",
  "options": [
   "9",
   "13",
   "15.2",
   "22"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U15-M4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 1,
  "question_type": "mcq",
  "question": "Which chart best compares the scores of five players?",
  "mark_scheme": [
   "Bar charts compare separate categories."
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what.",
  "options": [
   "Line graph",
   "Bar chart",
   "Pie chart",
   "Scatter graph"
  ],
  "answer": "B"
 },
 {
  "id": "GC-U15-Q1",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 1,
  "question_type": "short",
  "question": "Is \"my legs felt heavy\" quantitative or qualitative data?",
  "mark_scheme": [
   "Qualitative."
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what."
 },
 {
  "id": "GC-U15-Q2",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 2,
  "question_type": "short",
  "question": "Calculate the mean of these press-up scores: 18, 22, 25, 31.",
  "mark_scheme": [
   "18 + 22 + 25 + 31 = 96",
   "96 ÷ 4 = 24"
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what."
 },
 {
  "id": "GC-U15-Q3",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 1,
  "question_type": "short",
  "question": "Which type of graph best shows how heart rate changes during a run?",
  "mark_scheme": [
   "Line graph."
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what."
 },
 {
  "id": "GC-U15-Q4",
  "board": "all",
  "paper": {
   "aqa": "Paper 1",
   "edexcel": "Component 1",
   "ocr": "Component 01"
  },
  "topic": "use-of-data",
  "marks": 1,
  "question_type": "short",
  "question": "Give one advantage of quantitative data.",
  "mark_scheme": [
   "E.g. easy to compare / analyse; objective; can be shown on graphs."
  ],
  "examiner_tip": "Use figures with units from the graph or table. \"It went up\" is not enough: say from what to what."
 }
];
window.GCSE = {syllabus: window.GCSE_SYLLABUS, questions: window.GCSE_QUESTIONS};
