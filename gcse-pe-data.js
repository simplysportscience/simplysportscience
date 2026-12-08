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
   }
  },
  {
   "slug": "muscular-system",
   "title": "The muscular system",
   "summary": "Major muscles, antagonistic pairs and types of contraction.",
   "codes": {
    "aqa": "3.1.1 Musculo-skeletal system",
    "edexcel": "C1 Topic 1.1",
    "ocr": "01 1.1.b"
   }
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
   }
  },
  {
   "slug": "fitness-testing",
   "title": "Health, fitness and fitness testing",
   "summary": "The relationship between health and fitness, the components of fitness and how each is tested.",
   "codes": {
    "aqa": "3.1.3",
    "edexcel": "C1 Topics 3.1–3.2",
    "ocr": "01 1.2.a (tests) · 02 2.3 (health)"
   }
  },
  {
   "slug": "training",
   "title": "Principles and methods of training",
   "summary": "Specificity, progressive overload, reversibility, FITT and the main training methods.",
   "codes": {
    "aqa": "3.1.3",
    "edexcel": "C1 Topic 3.3",
    "ocr": "01 1.2.b"
   }
  },
  {
   "slug": "optimising-training",
   "title": "Optimising training: injury prevention, warm-ups and cool-downs",
   "summary": "Preventing injury, the phases of a warm-up and cool-down, and their benefits.",
   "codes": {
    "aqa": "3.1.3",
    "edexcel": "C1 Topics 3.5–3.6",
    "ocr": "01 1.2.c"
   }
  },
  {
   "slug": "use-of-data",
   "title": "Use of data",
   "summary": "Quantitative and qualitative data, collecting data, and reading tables and graphs.",
   "codes": {
    "aqa": "3.1.4 and 3.2.4",
    "edexcel": "Topic 4 in both components",
    "ocr": "Built into both components"
   }
  },
  {
   "slug": "skill-and-goals",
   "title": "Skill classification and goal setting",
   "summary": "Classifying skills on continua, and SMART goal setting.",
   "codes": {
    "aqa": "3.2.1",
    "edexcel": "C2 Topics 2.1–2.2",
    "ocr": "02 2.2"
   }
  },
  {
   "slug": "guidance-and-mental-prep",
   "title": "Guidance, feedback and mental preparation",
   "summary": "Types of guidance and feedback, arousal and mental preparation (AQA adds the information processing model).",
   "codes": {
    "aqa": "3.2.1",
    "edexcel": "C2 Topics 2.3–2.4",
    "ocr": "02 2.2"
   }
  },
  {
   "slug": "engagement-patterns",
   "title": "Engagement patterns in sport",
   "summary": "Factors that affect participation for different social groups.",
   "codes": {
    "aqa": "3.2.2",
    "edexcel": "C2 Topic 3.1",
    "ocr": "02 2.1.a"
   }
  },
  {
   "slug": "commercialisation",
   "title": "Commercialisation of sport",
   "summary": "Sponsorship, the media and the relationship between them.",
   "codes": {
    "aqa": "3.2.2",
    "edexcel": "C2 Topic 3.2",
    "ocr": "02 2.1.b"
   }
  },
  {
   "slug": "ethics-and-drugs",
   "title": "Ethics, drugs and violence in sport",
   "summary": "Sportsmanship, gamesmanship, deviance, performance-enhancing drugs and spectator violence.",
   "codes": {
    "aqa": "3.2.2",
    "edexcel": "C2 Topic 3.3 (drugs in C1 Topic 3.5)",
    "ocr": "02 2.1.c"
   }
  },
  {
   "slug": "health-and-wellbeing",
   "title": "Health, fitness and well-being",
   "summary": "Physical, emotional and social health, and the consequences of a sedentary lifestyle.",
   "codes": {
    "aqa": "3.2.3",
    "edexcel": "C2 Topics 1.1–1.2",
    "ocr": "02 2.3"
   }
  },
  {
   "slug": "diet-and-nutrition",
   "title": "Diet, nutrition and hydration",
   "summary": "A balanced diet, macronutrients and micronutrients, energy use and hydration.",
   "codes": {
    "aqa": "3.2.3",
    "edexcel": "C2 Topic 1.3",
    "ocr": "02 2.3"
   }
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
 }
];
window.GCSE = {syllabus: window.GCSE_SYLLABUS, questions: window.GCSE_QUESTIONS};
