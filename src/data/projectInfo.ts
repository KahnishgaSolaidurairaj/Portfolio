export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  date: string; 
  images: string[];
  tags: string[];
  github: string | null;
  demo: string | null;
  report: string | null; 
  features: string[];
  technologies: string[];
  challenges?: string;
  learnings?: string;
}

/*
{ id: "",
   title: "",
   description: "",
   fullDescription: "",
   date: "",
   images: [
     "/Portfolio/images/projects/__/__.avif",
     "/Portfolio/images/projects/__/__.avif"
   ],
   tags: ["", "", ""],
   github: null,
   demo: null,
   report: null,
   features: [
     ""
   ],
   technologies: [
     "IDE: VSCode"
   ],
   challenges: "",
   learnings: ""
 },
*/

export const projects: Project[] = [
  { id: "midWQuantum",
    title: "Quantum Error Correcter",
    description: "A machine learning-assisted quantum error correction decoder to improve the speed and accuracy of decoding the Gross code",
    fullDescription: "This project was created during the MidQWest 2026 Hackathon as part of Infleqtion's Challenge 1: ML-Assisted Quantum Error Correction. We explored ways to improve decoding performance for the [[144,12,12]] Gross quantum error-correcting code. We developed loss-aware decoding techniques that leverage hardware-detected atom loss, machine learning-based routing to selectively use more computationally expensive decoders, and GPU acceleration to improve decoding efficiency. Our experiments demonstrated up to 4.8x fewer logical errors using loss information and approximately 10x faster decoding with GPU acceleration, while maintaining comparable accuracy. This project was created alongside Sena Ozcan, Gonzalo Hartstein, Sean Guirola, Lena Rotteveel and we won 1st place in the Infleqtion track.",
    date: "November 21-22, 2026",
    images: [
      "/Portfolio/images/projects/midWQuantum/midWQuant1.avif",
      "/Portfolio/images/projects/midWQuantum/midWQuant2.avif",
      "/Portfolio/images/projects/midWQuantum/midWQuant3.avif",
      "/Portfolio/images/projects/midWQuantum/midWQuant4.avif"
    ],
    tags: ["Quantum Computing", "Machine Learning", "Python", "Hackathon"],
    github: "https://github.com/Gonzahart/MidQWest_2026",
    demo: null,
    report: "https://drive.google.com/file/d/133ELVbpIsWwH0RW3ikG6ayWugpCC6gUU/view?usp=sharing",
    features: [
      "Loss-aware decoding: Integrated hardware-detected atom loss flags into decoder probability priors, reducing logical errors by up to 4.8x",
      "Machine learning-based routing: Developed a gradient-boosted model to identify difficult decoding cases and selectively escalate them to a more accurate decoder",
      "Truth-table router: Created a lightweight six-bit lookup table with 64 possible decisions to determine when additional decoding is necessary",
      "GPU acceleration: Implemented GPU-based relay-BP-5 decoding using NVIDIA CUDA-Q QEC on an RTX 3060, achieving approximately 10x faster decoding",
      "Performance benchmarking: Compared decoder accuracy, logical error rates, and execution times across multiple physical error rates and atom-loss conditions"
    ],
    technologies: [
      "Python", 
      "scikit-learn", 
      "IDE: VSCode",
      "Quantum Simulation: Stim",
      "GPU Computing: NVIDIA CUDA-Q QEC",
      "GPU: NVIDIA RTX 3060",
      "Decoder: relay-BP and BP-OSD"
    ],
    challenges: "One of the biggest challenges was balancing decoding accuracy with computational efficiency. More accurate decoders required significantly more processing time, making it important to identify which decoding cases actually needed additional computation. We also had to ensure our machine learning approach generalized to previously unseen data. To address this, we conducted controlled experiments using fresh datasets, fixed our routing rules before testing, and compared our results against random selection and simpler baseline approaches.",
    learnings: "This project strengthened my understanding of quantum error correction, machine learning, and performance optimization. I gained experience working with quantum simulation tools, developing machine learning-based decision systems, and leveraging GPU acceleration. I also learned the importance of designing controlled experiments, evaluating models on unseen data, and making engineering trade-offs between accuracy, speed, and computational resources."
  },
  { id: "cs479FinalProj",
    title: "Muscle Pain and Recovery Tracker",
    description: "Dual-joint wearable rehabilitation system tracking muscle force, joint angle, movement pace, pain taps, and heart rate over BLE",
    fullDescription: "Wearable rehabilitation system designed with knee and elbow prototypes using FireBeetle 328P (BLE 4.1) boards, three FSRs (two for muscle pressure and one for pain reporting), a flex sensor, an MPU-6050 IMU, a SparkFun PPG heart-rate sensor, and a four-LED pain bar graph. Data streams at 20 Hz over BLE to a desktop dashboard featuring a live limb model, pain-angle markers, rep and pace tracking, muscle force graphs, heart rate monitoring, and set summaries. This project was built for BME/CS 479 alongside Harini Solaidurairaj, Sajal Gupta, and Ihor Bychynskyi.",
    date: "November 2026",
    images: [
      "/Portfolio/images/projects/cs479/finalPic1.avif",
      "/Portfolio/images/projects/cs479/finalPic2.avif",
      "/Portfolio/images/projects/cs479/finalPic3.avif",
      "/Portfolio/images/projects/cs479/finalPic4.avif",
      "/Portfolio/images/projects/cs479/finalPic5.avif"
    ],
    tags: ["Wearables", "BLE", "Rehabilitation"],
    github: null, /*https://github.com/KahnishgaSolaidurairaj/BME-CS479-Team8-FinalProject*/
    demo: "https://youtu.be/BmZ6er4fIPk",
    report: "https://drive.google.com/file/d/1ckdb4cD1NkXt3cPDzAHZszGUclwes43X/view?usp=sharing",
    features: [
      "Real-time desktop dashboard ('Rehab aide') supporting seated knee extensions and elbow bicep curls",
      "Pain-tap FSR that pairs squeeze intensity with the exact joint angle and highlights it on the UI and 4-LED bar graph",
      "Automated rep counting, 3 to 5 second rep pace coaching, muscle force tracking, and live PPG heart-rate display",
      "3 second median baseline calibration with outlier, acceleration, and PPG confidence filtering"
    ],
    technologies: [
      "IDE: Arduino and Processing",
      "FireBeetle 328P (BLE 4.1)",
      "FSRs & Flex Sensor",
      "MPU-6050 IMU",
      "SparkFun PPG Sensor",
      "I2C & BLE Serial"
    ],
    challenges: "Some challenges this project presented was that whole-limb tilt affected accelerometer angle estimates, flex bending range differed sharply between knee and elbow, PPG signals dropped during movement, and sensor noise or calibration twitches risked false triggers.",
    learnings: "This project taught me that using median calibration over the mean resists baseline shifts from brief twitches, dedicated joint scaling prevents under-estimated angles, and testing with simulated serial streams helps validate dashboard logic before full hardware wear."
  },
  { id: "cs479Lab4",
    title: "Motion and Gait Analysis",
    description: "Smart shoe insole and ankle-mounted sensor unit for foot pressure mapping, step counting, and gait classification",
    fullDescription: "Smart insole and wearable sensor system built with four FSRs in a custom-traced cardboard insole, four LEDs, an MPU-6050 accelerometer, a protoboard, a rechargeable battery, and two FireBeetle boards communicating over Bluetooth. A desktop dashboard displays individual FSR pressure graphs, a left-foot pressure heatmap, movement status, and classification across five gait profiles. This project was built for BME/CS 479 alongside Harini Solaidurairaj, Sajal Gupta, and Ihor Bychynskyi. ",
    date: "November 2026",
    images: [
      "/Portfolio/images/projects/cs479/lab4pic1.avif",
      "/Portfolio/images/projects/cs479/lab4pic2.avif",
      "/Portfolio/images/projects/cs479/lab4pic3.avif"
    ],
    tags: ["Smart Insole", "Gait Analysis", "BLE"],
    github: null, /*https://github.com/KahnishgaSolaidurairaj/BME-CS479-Team8-Lab4*/
    demo: "https://youtu.be/eFwCncpXwsU",
    report: "https://drive.google.com/file/d/1V-IF7PxqksNDajmIzikmNRhfjuAJtoG4/view?usp=sharing",
    features: [
      "Custom shoe insole with four FSR pressure sensors and four corresponding LEDs paired with a 3D-printed ankle enclosure",
      "Real-time dashboard with per-FSR time series graphs, left-foot pressure heatmap, step count, and activity duration",
      "Gait analysis across five walking profiles: normal gait, in-toeing, out-toeing, tiptoeing, and heel-walking",
      "Step detection across all four FSRs and movement/stillness detection using a 0.5 s accelerometer magnitude window"
    ],
    technologies: [
      "IDE: Arduino and Processing",
      "FireBeetle Boards & BLE",
      "4x FSRs (3.3 kΩ Dividers)",
      "MPU-6050 Accelerometer",
      "4x LEDs & Protoboard",
      "3D-Printed Enclosure"
    ],
    challenges: "This projects challenges included wiring all FSRs, resistors, LEDs, and board connections cleanly while maintaining dependable Bluetooth communication and fitting the insole inside a shoe with an ankle-mounted enclosure.",
    learnings: "This project taught us about discarding out-of-range readings and establishing a 3 second baseline supports consistent step thresholds, while future iterations can improve comfort and gait resolution using flexible insole materials, more sensors, and more compact hardware."
  },
  { id: "cs479Lab3",
    title: "Smart Capacitive Tattoo",
    description: "A wearable capacitive touch piano tattoo on the forearm paired with a flex-sensor sustain control and interactive musical interface",
    fullDescription: "Built for BME/CS 479 alongside Harini Solaidurairaj, Sajal Gupta, and Ihor Bychynskyi, this wearable musical interface uses vinyl and copper tape shaped into a numbered robot-cat layout on the forearm. An MPR121 capacitive touch sensor communicates with a FireBeetle microcontroller over I²C to trigger notes, while a flex sensor acts as a sustain pedal and a companion interface displays matching controls, scales, and tunes.",
    date: "October 2026",
    images: [
      "/Portfolio/images/projects/cs479/cs479lab3Pic1.avif",
      "/Portfolio/images/projects/cs479/cs479lab3Pic2.avif",
      "/Portfolio/images/projects/cs479/cs479lab3Pic3.avif",
      "/Portfolio/images/projects/cs479/cs479lab3Pic4.avif",
      "/Portfolio/images/projects/cs479/cs479lab3Pic5.avif"
    ],
    tags: ["Wearable Technology", "Capacitive Touch", "Hardware"],
    github: null, /*https://github.com/KahnishgaSolaidurairaj/BME-CS479-Team8-Lab3*/
    demo: "https://youtu.be/FUsbhYM_NaU",
    report: "https://drive.google.com/file/d/106ARnR2RcF3OBF5VI4wfgi8TY8PILmQa/view?usp=sharing",
    features: [
      "Robot-Cat Capacitive Touch Pads: Numbered copper-tape touch electrodes insulated with vinyl on the forearm that map to musical notes.",
      "Flex-Sensor Sustain Control: Bending the flex sensor controls a piano sustain-pedal effect.",
      "Scale & Tune Modes: Defaults to C major with support for switching to G major and following guided tunes.",
      "Matching Visual & Piano-Key UI: Mirrors the physical layout with on-screen controls and an AI-enhanced piano-key display."
    ],
    technologies: [
      "FireBeetle Microcontroller",
      "MPR121 Capacitive Touch",
      "Flex Sensor",
      "I²C / Serial", 
      "IDE: Processing and Arduino"
    ],
    challenges: "Some challenges we faced was minimizing accidental touches and calibration drift, handling flex-sensor variability across bends and placements, and keeping wiring and the 3D-printed enclosure comfortable on the wrist. Addionally we had to experiment using more vinyl as needed so that we physically don't trigger the connections.",
    learnings: "This project taught me about isolating touch electrodes and calibrating sensors reduced false triggers, and giving clear AI prompts helped add a piano-key visual view while preserving core behavior."
  },
  { id: "cs479Lab2",
    title: "ECG and Respiration Monitor",
    description: "A wearable chest-strap biosignal monitor that tracks ECG, heart rate, and breathing with multi-mode feedback and live graphs",
    fullDescription: "Developed for BME/CS 479 alongside Harini Solaidurairaj, Sajal Gupta, and Ihor Bychynskyi, this chest-strap wearable pairs a SparkFun AD8232 ECG monitor and three snap-on electrodes with a force-sensitive resistor (FSR) voltage divider to measure heart activity and respiration. A FireBeetle 328P board preprocesses signals and streams data to a multi-graph interface supporting Fitness, Stress, Meditation, and Lie Detector modes after a 30-second baseline.",
    date: "October 2026",
    images: [
      "/Portfolio/images/projects/cs479/cs479lab2Pic1.avif",
      "/Portfolio/images/projects/cs479/cs479lab2Pic2.avif",
      "/Portfolio/images/projects/cs479/cs479lab2Pic3.avif",
      "/Portfolio/images/projects/cs479/cs479lab2Pic4.avif",
      "/Portfolio/images/projects/cs479/cs479lab2Pic5.avif"
    ],
    tags: ["Wearable Technology", "Biosignals", "ECG & Respiration"],
    github: null, /*https://github.com/KahnishgaSolaidurairaj/BME-CS479-Team8-Lab2 */
    demo: "https://youtu.be/xHOjHxFlmZ4",
    report: "https://drive.google.com/file/d/1FWPzWn0CIrHz7wMabzTPI4_aKAb_WivD/view?usp=sharing",
    features: [
      "Dual ECG & Breathing Sensing: Combines an AD8232 ECG circuit and three-electrode placement with a chest-mounted FSR breathing sensor.",
      "Multi-Mode Monitoring: Switch via keyboard between Fitness, Stress Monitoring, Meditation, and Lie Detector modes with a 30-second baseline.",
      "Breathing Ratio Feedback: Tracks inhalation and exhalation durations and flags missed breathing-ratio targets in Meditation mode.",
      "Three-Graph & Stat Dashboard: Displays live ECG, cardio-zone heart rate, and respiration curves alongside key session metrics."
    ],
    technologies: [
      "FireBeetle Board-328P",
      "SparkFun AD8232",
      "Force-Sensitive Resistor (FSR)",
      "IDE: Processing and Arduino"
    ],
    challenges: "A challenge we faced was fixing connection issues from messy soldering, managing signal noise from movement and electrode contact, and prompting AI carefully so UI improvements did not drop required features.",
    learnings: "Something I learned was the importance of clean circuit connections and moving-average smoothing helped stabilize noisy analog readings, while specific prompts kept AI visual upgrades aligned with functional requirements."
  },
  { id: "cs479Lab1",
    title: "Photoplethysmography Fitness Wristband",
    description: "A wearable PPG monitor that tracks heart rate, blood oxygen, and cardio zones during exercise with signal filtering and live feedback",
    fullDescription: "Created for BME/CS 479 alongside Harini Solaidurairaj, Sajal Gupta, and Ihor Bychynskyi, this wearable uses a FireBeetle Board-328P with BLE 4.1, a SparkFun Pulse Oximeter and Heart Rate Monitor (MAX30101 and MAX32664), and a buzzer across iterative wristband and upper-arm prototypes. Readings are filtered for finger placement and confidence, smoothed with a moving average, and displayed in a real-time cardio-zone interface.",
    date: "September 2026",
    images: [
      "/Portfolio/images/projects/cs479/cs479lab1Pic1.avif",
      "/Portfolio/images/projects/cs479/cs479lab1Pic2.avif",
      "/Portfolio/images/projects/cs479/cs479lab1Pic3.avif",
      "/Portfolio/images/projects/cs479/cs479lab1Pic4.avif"
    ],
    tags: ["Wearable Technology", "PPG Sensing", "Fitness"],
    github: null,
    demo: "https://youtu.be/Kl1u6NNkttA",
    report: "https://drive.google.com/file/d/1FGPcUdHjT4_XQZbfANH7jjYKkUzQGbUs/view?usp=sharing",
    features: [
      "Continuous HR & SpO2 Tracking: Measures heart rate, blood oxygen, confidence, average heart rate, activity duration, and status.",
      "Cardio Zone Visualization: Plots heart rate over time on a scrolling graph with color-coded cardio zones and time-in-zone summaries.",
      "Signal Quality Filtering: Filters out low-confidence or poor-contact readings and applies an eight-sample (~2-second) moving average.",
      "Iterative Wearable Form Factors: Explored both a wrist-mounted housing with a finger clasp and a compact upper-arm band with a 3D-printed sensor holder."
    ],
    technologies: [
      "FireBeetle Board-328P (BLE 4.1)",
      "SparkFun Pulse Oximeter (MAX30101 / MAX32664)",
      "Piezo Buzzer",
      "3D Printing", 
      "IDE: Processing and Arduino"
    ],
    challenges: "Some challenges we faced was reducing motion artifacts from sensor-to-skin movement. Since this wearable was worn mainly under the users shirt it had to be durable and securely connected. We also saw how confidence filtering could drop data and moving averages could slightly lag sudden heart-rate shifts.",
    learnings: "This project taught me that testing enclosure placements improved comfort and contact stability, and moving-average smoothing improved readability while highlighting the value of adaptive filtering for faster response."
  },
  { id: "hackForAccessibility",
    title: "Comfort Menu",
    description: "An accessible web app that translates, filters, and adapts restaurant menus into personalized formats such as audio, large print, or quiet visual cards. Intentionally created for diners with neurodivergent, sensory, or dietary needs.",
    fullDescription: "This application was built at Hack for Accessibility 2026 in collaboration with Zona Noman, Nour Alsramah, Aye Kyawt Zin, Kali Lacy, and Atulya Prasad. Addiontally with guidance from the NeuroDivergent Social Club, Comfort Menu transforms restaurant menus into accessible formats tailored to individual sensory, dietary, and budget preferences. Users can scan physical menus via Google Gemini, filter dishes by allergens, textures, tastes, and smells, and present their final order to restaurant staff using a clear, bilingual audio-or-visual crew card.",
    date: "June 2026 - present",
    images: [
      "/Portfolio/images/projects/comfortMenu/comfortMenu1.avif",
      "/Portfolio/images/projects/comfortMenu/comfortMenu2.avif",
      "/Portfolio/images/projects/comfortMenu/comfortMenu3.avif",
      "/Portfolio/images/projects/comfortMenu/comfortMenu4.avif"
    ],
    tags: ["Gemini API", "Accesibility", "Web"],
    github: "https://github.com/Zona-n/comfort-menu",
    demo: "https://zona-n.github.io/comfort-menu/",
    report: "https://drive.google.com/file/d/14GqqLHawrh12ozgMwYeQAzSTk78ojb4d/view?usp=sharing",
    features: [
      "Four Adaptive Formats: Switch seamlessly between Listen (text-to-speech with live captions), Large Print, Pictures (step-by-step), and Quiet (silent visual order cards).",
      "Sensory & Dietary Filtering: Filter menus once by allergens, diet, budget, and specific textures, tastes, or smells to avoid, with plain-English explanations for why dishes do or do not fit.",
      "AI Menu Scanning & Translation: Photograph any physical menu to extract, translate, and break down each dish's texture, taste, smell, color, and temperature via the Google Gemini API.",
      "Natural-Language Menu Search: Ask open questions like \"What is soft and under $15?\" to instantly narrow down options without scrolling.",
      "Two-Way Crew Order Card: Present finished orders in large print or audio in the menu's original language, complete with quick-reply buttons and a text box for staff responses.",
      "WCAG-Minded Accessibility: Full keyboard navigation, screen-reader semantics, 4.5:1+ contrast ratios, Atkinson Hyperlegible typography, and zero unexpected motion."
    ],
    technologies: [
      "HTML/CSS/JavaScript",
      "Python (Flask)",
      "Google Gemini API",
      "Web Speech API"
    ],
    challenges: "Designing an interface that accommodates diverse sensory, cognitive, and low-vision needs simultaneously without visual clutter, while safely bridging a static frontend with a local AI scanning backend.",
    learnings: "Co-designing directly with neurodivergent community members underscored the importance of sensory metadata (texture, smell, temperature) and non-color-reliant explanations, while building a standalone static fallback ensured core accessibility worked even without a live server."
  },
  { id: "continuum",
    title: "Continuum",
    description: "A gamified SwiftUI iOS speech therapy app that helps kids practice all 44 English phonemes at home while giving parents clear progress tracking.",
    fullDescription: "Continuum turns at-home speech therapy into an engaging, kid-friendly routine guided by Broca the Bear. Built with SwiftUI for iPhone and iPad and published on the App Store, the app pairs four interactive pronunciation activities with on-device speech scoring and a dedicated parent dashboard. Developed through Apple and Everyone Can Code's iOS App Startup Accelerator, Continuum keeps children motivated with streaks and daily goals while letting parents and therapists pin priority sounds and monitor accuracy trends locally via SwiftData. This app was created alongside Arjun Prabhakaran and Nyleah Jones.", 
    date: "June 2026 - present",
    images: [
      "/Portfolio/images/projects/continuum/continuum1.avif",
      "/Portfolio/images/projects/continuum/continuum2.avif",
      "/Portfolio/images/projects/continuum/continuum3.avif",
      "/Portfolio/images/projects/continuum/continuum4.avif"
    ],
    tags: ["iOS", "Speech Therapy", "Swift", "App"],
    github: "https://github.com/KahnishgaSolaidurairaj/Continuum",
    demo: "https://continuum-website-ecc.vercel.app",
    report: null,
    features: [
      "44-Phoneme Practice Hub: Four structured activities per sound: Sandbox (finger tracing), Flash (audio flashcards), Try (video demos), and Test (live pronunciation scoring).",
      "On-Device Speech Scoring: Real-time pronunciation evaluation using Apple's SpeechAnalyzer to score target phoneme words without requiring network connectivity.",
      "Home & Habit Loop: Daily warm-ups, streak tracking, and clear goal prompts designed to keep kids engaged between therapy sessions.",
      "Parent & Therapist Controls: Ability to pin Priority Sounds at the top of the practice hub and view weekly summaries, accuracy trends, practice calendars, and mood logs.",
      "First-Launch Onboarding Tour: An interactive, skippable walkthrough that separates kid-friendly practice flows from parent-facing analytics."
    ],
    technologies: [
      "IDE: XCode",
      "Swift",
      "SwiftUI",
      "SwiftData",
      "iOS Simulator",
      "Apple Speech Analyzer"
    ],
    challenges: "Building reliable phoneme-level audio scoring proved difficult with custom CoreML classifiers and cosine-similarity audio vectors due to variations in speaker pitch, pacing, volume, and accent. Early user testing with children also revealed UI clutter and navigation confusion.",
    learnings: "Pivoted to Apple's SpeechAnalyzer confidence scores paired with phoneme-targeted vocabulary for accurate on-device feedback, and redesigned the UX with an interactive onboarding tour, separated parent/kid menus, and streamlined screens. We ultimately launched Continuum on the App Store and pitching to Apple representatives and industry leaders."
  },
  { id: "mm",
    title: "Mind Matters",
    description: "A SwiftUI iOS wellness app that helps students build daily habits across mental health, academics, finances, and social life through a growing virtual garden.",
    fullDescription: "Mind Matters transforms student self-care into a gentle, visual daily routine. Built in SwiftUI, the app encourages consistency across mental wellness, academics, finances, and social connections. As users complete personalized daily tasks and maintain streaks, their virtual garden evolves—growing weekly plants, reflecting category priorities, and upgrading from a starter shed into a flourishing greenhouse alongside social co-op features and UIC campus support resources. This app was created alongside Amaani Ziauddin, Lavanya Vats, Sneha Sharma, and Ian Aguilar. In the Health Access Lab at UIC Innovation center our team lead was Kimberlee Wilkens.",
    date: "February - August 2026",
    images: [
      "/Portfolio/images/projects/mindMatters/mm1.avif",
      "/Portfolio/images/projects/mindMatters/mm2.avif", 
      "/Portfolio/images/projects/mindMatters/mm3.avif", 
      "/Portfolio/images/projects/mindMatters/mm4.avif", 
      "/Portfolio/images/projects/mindMatters/mm5.avif"
    ],
    tags: ["iOS", "Swift", "SwiftUI", "Mental Health"],
    github: "https://github.com/KahnishgaSolaidurairaj/MindMatters",
    demo: "https://youtu.be/myVv8sg0lPE",
    report: "https://drive.google.com/file/d/1tVICZEasMimDJ0vq9N6LTlQ4AN2x9jiA/view?usp=sharing",
    features: [
      "Personalized Daily Tasks: Three daily activities spanning social, academic, financial, and wellness categories.",
      "Plant of the Week: Weekly plants that advance a growth stage for every consecutive day all tasks are completed.",
      "Priority Garden: Four core plants (Academic, Financial, Social, Physical) that visually track where users focus their habits.",
      "Dynamic Greenhouse View: An evolving scene that upgrades from a starter shed to a full greenhouse based on streak milestones and category balance.",
      "Connections & Co-Op: Relationship check-ins and shared greenhouses for building habits with peers.",
      "UIC Campus Resources: A centralized hub connecting students to formal support services and on-campus workshops."
    ],
    technologies: [
      "IDE: XCode",
      "Swift",
      "Swift UI",
      "iOS Simulator"
    ],
    challenges: "While developing this apps design we faced challenges translating multi-category habit tracking and streak logic into responsive, real-time visual garden states while keeping state synchronized across multiple views.",
    learnings: "Developing this App helped me practice implementing a clean MVVM architecture using a centralized AppState and SwiftUI's @EnvironmentObject to manage reactive UI updates, navigation, and habit-tracking logic across a collaborative team."
  },
  { id: "uefnBridge",
    title: "The Bridge",
    description: "A narrative adventure game built in Unreal Editor for Fortnite during the UIC Unreal Fest Game Jam. Won 2nd Place for Gameplay",
    fullDescription: "The Bridge, a single-player narrative adventure game inspired by one of my favorite series, Avatar: The Last Airbender. In this game, the Spirit and Human Realms have collided, and the player must restore balance between them. Along the way, we had a lot of fun adding easter eggs, including spirit vines and, of course... cabbages! 🥬 This project was awarded 2nd Place for Gameplay and later showcased at Unreal Fest 2026 during the Student Showcase. It was created in just 15 hours!",
    date: "June 13-14, 2026",
    images: [
      "/Portfolio/images/projects/uefnBridge/bridge1.avif",
      "/Portfolio/images/projects/uefnBridge/bridge2.avif",
      "/Portfolio/images/projects/uefnBridge/bridge3.avif",
      "/Portfolio/images/projects/uefnBridge/bridge4.avif",
      "/Portfolio/images/projects/uefnBridge/bridge5.avif"
    ],
    tags: ["UEFN", "Epic Games", "Unreal", "Fortnite"],
    github: null,
    demo: "https://youtu.be/QP4zbWr7f10",
    report: null,
    features: [
      "Designed a narrative-driven single-player adventure inspired by Avatar: The Last Airbender.",
      "Created an immersive world featuring Spirit and Human Realm environments with interactive storytelling.",
      "Built gameplay mechanics, quests, and environmental details using Unreal Editor for Fortnite (UEFN).",
      "Included themed easter eggs, such as spirit vines and the iconic cabbage merchant references.",
      "Awarded 2nd Place for Gameplay and showcased at Unreal Fest 2026."
    ],
    technologies: [
      "UEFN: Unreal Editor for Fortnite", 
      "Unreal Engine", 
      "Fortnite Creative", 
      "Epic Games Creator Tools"
    ],
    challenges: "I had no prior experience with Unreal Engine or UEFN before the Game Jam. Learning an entirely new game engine, understanding UEFN workflows, and building a polished game within a single weekend required rapid prototyping, continuous debugging, and quick decision-making under tight deadlines.",
    learnings: "This project taught me how quickly new technologies can be learned through hands-on experience. I gained experience with Unreal Engine, UEFN, and Verse while improving my skills in game design, rapid prototyping, collaborative development, playtesting, and delivering a complete project within a 15-hour development sprint."
  },
  { id: "priority",
    title: "Priority Check",
    description: "What matters when life gets full",
    fullDescription: "Priority Check is a web-based interactive decision-making game developed for the Health Access Lab at UIC. Created by Kahnishga alongside Amaani Ziauddin, Ian Aguilar, Sneha Sharma, Lavanya Vats, and team lead Kimberlee Wilkens, the project was originally designed as an in-person workshop experience and later adapted into a digital version. The game helps students explore how they prioritize decisions when navigating complex pathways to mental health and counseling services, including registration, information access, and appointment scheduling. The digital version allows users who could not attend the workshop to experience the activity online, while also generating a downloadable or shareable game summary ('receipt') at the end of gameplay.",
    date: "May 2026 - June 2026",
    images: [
      "/Portfolio/images/projects/priority/priority1.avif",
      "/Portfolio/images/projects/priority/priority2.avif",
      "/Portfolio/images/projects/priority/priority3.avif",
      "/Portfolio/images/projects/priority/priority4.avif"
    ],
    tags: ["React", "JavaScript", "Github Pages", "Health Access Lab"],
    github: "https://github.com/KahnishgaSolaidurairaj/Priority-Check",
    demo: "https://kahnishgasolaidurairaj.github.io/Priority-Check/",
    report: "https://drive.google.com/file/d/1jphKjtetKQQYLTU8MkCNaqS0KFBIdijM/view?usp=sharing",
    features: [
      "Interactive priority-based decision-making gameplay simulating real student pathways",
      "Scenario-driven cards that reflect steps in accessing counseling and mental health services",
      "End-of-game downloadable or shareable summary receipt",
      "Digital adaptation of an in-person workshop experience",
      "Privacy-focused design with no user data stored or tracked",
      "Responsive card-based UI built for web interaction"
    ],
    technologies: [ 
      "VSCode (development environment)",
      "Canva (game board and card design)",
      "GitHub Pages (deployment)"
    ],
    challenges: "One of the main challenges was translating an in-person workshop experience into an interactive digital format while preserving its intent and emotional impact. Designing a system that meaningfully represented student decision-making pathways required careful structuring of card logic and state management. Another challenge was ensuring user privacy by building a system that does not store or transmit gameplay data while still allowing users to generate a meaningful end-of-game summary.",
    learnings:  "This project strengthened skills in React-based state management, interactive UI design, and translating human-centered workshop experiences into digital products. It also reinforced the importance of accessibility, ethical design, and privacy-first development when working on tools related to mental health and student well-being. Additionally, the project deepened understanding of collaborative design processes and user experience research within an academic workshop setting."
  },
  { id: "caidf",
    title: "From Notes to Knowledge: Unlocking Clinical Intelligence in the NICU",
    description: "Developed an AI-powered clinical intelligence dashboard during the CAIDF 2026 Hackathon",
    fullDescription: "Built a clinical intelligence platform focused on improving how multidisciplinary NICU data is summarized, explored, and visualized. The application combines semantic search, cohort analysis, patient timelines, NLP-powered note extraction, and predictive analytics into a unified dashboard. Clinicians and researchers can query large collections of structured and unstructured patient records, identify similar patient cohorts, visualize treatment trajectories, and uncover risk factors that may impact outcomes. By transforming fragmented clinical notes into actionable insights, the platform helps healthcare teams better understand patient progress and make more informed care decisions. For this project. My team included Hiba Awais, Vyshnavi Paka, Kamruz Zaman Rana, James McClay. ",
    date: "May 29/30, 2026",
    images: [
      "/Portfolio/images/projects/caidf/caidf1.avif",
      "/Portfolio/images/projects/caidf/caidf2.avif",
      "/Portfolio/images/projects/caidf/caidf3.avif",
      "/Portfolio/images/projects/caidf/caidf4.avif",
      "/Portfolio/images/projects/caidf/caidf5.avif"
    ],
    tags: ["Python", "Streamlit", "Healthcare", "SQL", "DuckDB", "Plotloy", "NLP"],
    github: null,
    demo: "https://youtu.be/IS89JsbMm2E?si=12H14onQkACoyDLG",
    report: "https://drive.google.com/file/d/1Lxb2IY_w7Ah2aYpFywbGoaOWwH_iYQb7/view?usp=sharing",
    features: [
      "Built a cohort explorer that summarizes NICU populations through diagnosis, treatment, and length-of-stay visualizations",
      "Developed interactive patient timelines to visualize clinical events and weight trajectories over time",
      "Implemented semantic search across clinical notes using hybrid FAISS vector search and BM25 retrieval",
      "Created NLP-powered note analysis that extracts and highlights key clinical insights from unstructured documentation",
      "Designed phenotype and cohort discovery tools to identify patients with similar characteristics and care patterns",
      "Integrated risk prediction visualizations that explain factors contributing to prolonged NICU stays"
    ],
    technologies: [
      "IDE: VSCode",
      "Python Streamlit with interactive timeline and cohort explorer panels",
      "Search: Retrieval pipeline with FAISS vector index + BM25 hybrid retrieval",
      "Database: DuckDB with full-text fallback",
      "Visulization: Streamlit and plotloy",
      "Data privacy: all processing on-premise, de-identified NICU dataset, no PHI transmitted externally"
    ],
    challenges: "Clinical data existed across hundreds of unstructured NICU notes, making it difficult to extract meaningful insights and identify patient trends. We needed to design a system that could efficiently search, summarize, and visualize large volumes of multidisciplinary healthcare data while maintaining privacy and usability for clinical teams.",
    learnings: "Through this hackathon, I gained experience applying AI and NLP techniques to healthcare datasets, building semantic search systems with vector databases, and designing data visualizations that communicate complex clinical information. I also learned how multidisciplinary healthcare teams interact with data and how thoughtful interfaces can transform raw documentation into actionable insights."
  },
  { id: "Villain",
   title: "Villain in Disguise",
   description: "A single-player 3D fantasy action-adventure game built in Unity where the player takes on the role of an exiled villain searching for a rare magical resource hidden inside a dragon’s lair. ",
   fullDescription: "Game Idea: Villain in Disguise is a single-player 3D action-adventure game where the player takes on the role of an exiled villain searching for a rare magical resource hidden in a dragon’s lair. To achieve this, the player must secretly protect a town and gain the trust of its NPCs while hiding their true identity. The game focuses on exploration, decision making, and a unique trust system where NPCs judge the player based on actions rather than intentions. Players must balance helping others with avoiding forbidden actions like using dark magic in public, as these choices directly impact progression and access to the final objective. This project was developed alongside Harini Solaidurairaj and Omar Khan.",
   date: "March - May 2026",
   images: [
     "/Portfolio/images/projects/villain/villain1.avif",
     "/Portfolio/images/projects/villain/villain2.avif", 
     "/Portfolio/images/projects/villain/villain3.avif",
     "/Portfolio/images/projects/villain/villain4.avif", 
     "/Portfolio/images/projects/villain/villain5.avif",
     "/Portfolio/images/projects/villain/villain6.avif", 
     "/Portfolio/images/projects/villain/villain7.avif"
   ],
   tags: ["Unity 3D", "Exploration", "Game Development", "Fantasy"],
   github: "https://github.com/HariniSolai/Villain_In_Disguise",
   demo: "https://youtu.be/6SjiqEVcNWI?si=mjjESlSRjk3rp4C7",
   report: "https://docs.google.com/document/d/1UZyKfvCR8ChglB-dWXSN9jfr_Jb2PhL5B4sGZ5Qj9Ck/edit?usp=sharing",
   features: [
     "Trust-based gameplay system where NPC reactions and progression depend on player actions",
     "Explorable fantasy environments including forests, villages, caves, and wilderness regions",
     "Interactive NPC system using NavMesh pathfinding and Finite State Machine behaviors",
     "Dragon boss fight with real-time combat, health systems, and player attack mechanics",
     "Potion crafting and dark magic system tied directly to gameplay progression",
     "Teleportation shortcuts between major map areas for improved navigation",
     "Dynamic area-based sound system with environmental and interaction-based audio",
     "Particle systems, shaders, lighting effects, and Mecanim animations for immersion",
     "Win and lose conditions based on trust level and player progression",
     "Interactive UI system including instruction screens, gameplay prompts, and restart screens"
   ],
   technologies: [
     "Unity",
      "C#",
      "IDE: VSCode",
      "AI: Finite State Machines (FSM) & Bayesian Network",
      "Navigation: Unity NavMesh",
      "Animation: Unity Mecanim",
      "Shaders & Particle Systems",
      "3D Assets: Unity Asset Store",
      "Audio Assets: Unity Asset Store & Pixabay"
   ],
   challenges: "One of the biggest challenges was designing gameplay systems that felt interconnected and meaningful. Implementing the trust system required balancing NPC interactions, player actions, and progression logic so that choices had visible consequences throughout the game. Another major challenge was redesigning the dragon encounter after playtesters felt the original fight lacked interaction. We rebuilt the encounter into a health-based combat system with attack mechanics, animations, and UI health bars to create a more engaging climax. Managing a large open-world environment also introduced technical challenges such as preventing players from leaving the map, fixing collision issues, and improving navigation clarity. Additionally, integrating multiple systems including AI pathfinding, shaders, particle effects, animations, sound triggers, and UI interactions required extensive debugging and team coordination.",
   learnings: "Through this project, I gained significant experience designing large-scale interactive systems in Unity and learned how gameplay mechanics, AI, sound, and visual effects work together to shape player experience. I strengthened my understanding of NavMesh pathfinding, Finite State Machines, Bayesian Networks, Mecanim animations, shaders, particle systems, and UI design. I also learned the importance of early playtesting and iterative design, as player feedback directly influenced many of our improvements including combat redesigns, clearer instructions, and interaction systems. Beyond technical skills, this project improved my teamwork, communication, and project management abilities while collaborating around busy university schedules to create a fully functional and immersive game."
  },
  { id: "maze",
    title: "Maze.exe: Inside the Computer",
    description: "A multiplayer educational Unity game where players navigate a maze inside a computer while answering computer architecture questions to survive",
    fullDescription: "Maze.exe: Inside the Computer is a cooperative multiplayer maze game built in Unity that teaches fundamental computer architecture concepts through gameplay. Players explore a dark maze representing the interior of a computer system and must answer questions about components such as input devices, memory, the ALU, CPU, and output devices in order to progress. Players begin with three hearts and must navigate through the maze without losing them all. Incorrect answers reduce a player's hearts, while collecting hidden hearts in the maze can restore their health. The game incorporates physics-based mechanics such as collision detection for collectible items and force-based movement using a jump platform that propels players upward to preview the maze layout. The environment design emphasizes immersion through night-mode lighting, spotlights, and ambient maze lights that guide the player toward the final objective. At the end of the maze, players encounter a final challenge billboard that tests their understanding of all previously introduced concepts, celebrating success with a confetti-themed finish. The game also demonstrates a networked gameplay mechanic where the client is responsible for answering questions while both the client and host can view the shared game environment, encouraging cooperative interaction.",
    date: "March 2026",
    images: [
      "/Portfolio/images/projects/maze/maze1.avif",
      "/Portfolio/images/projects/maze/maze2.avif",
      "/Portfolio/images/projects/maze/maze3.avif",
      "/Portfolio/images/projects/maze/maze4.avif",
      "/Portfolio/images/projects/maze/maze5.avif",
      "/Portfolio/images/projects/maze/maze6.avif",
      "/Portfolio/images/projects/maze/maze7.avif",
      "/Portfolio/images/projects/maze/maze8.avif",
      "/Portfolio/images/projects/maze/maze9.avif"
    ],
    tags: ["Unity 3D", "Multiplayer", "Game Development", "Computer Architecture", "Educational"],
    github: "https://github.com/KahnishgaSolaidurairaj/Maze.exe",
    demo: null,
    report: "https://drive.google.com/file/d/1qNl-Djtrz3hFJQFaidGrUGMNRqy4wyJ4/view?usp=sharing",
    features: [
      "Multiplayer cooperative gameplay with host and client interaction",
      "Maze exploration environment representing the inside of a computer",
      "Question-based billboards that teach computer architecture concepts",
      "Physics-based mechanics including collision detection and force-based jump platforms",
      "Heart-based health system with collectible item in maze",
      "Sunset/dark maze environment with custom lighting and spotlights",
      "Final challenge question with celebratory end-of-game visual effects"
    ],
    technologies: [
      "Unity",
      "C#",
      "IDE: VSCode",
      "Networking: Unity Multiplayer Framework",
      "3D Assets: Unity Asset Store"
    ],
    challenges: "One of the main challenges was coordinating multiplayer interactions while maintaining a shared game state between the host and client. Implementing question billboards that were visible to both players while restricting answer input to only the client required careful control of UI logic and network synchronization. Additionally, designing the maze environment with effective lighting was important to maintain visibility without removing the night-mode atmosphere.",
    learnings: "Through this project I gained experience designing interactive educational games in Unity, implementing physics-based mechanics using rigidbodies and forces, and experimenting with multiplayer interaction patterns. I also improved my understanding of environmental lighting in game design and learned how gameplay mechanics can reinforce educational objectives such as learning computer architecture concepts."
  },
  { id: "Sparkhacks2026",
   title: "Survive If You Can",
   description: "Survive if you can is an interactive, narrative-driven horror game. The player navigates a haunted house, making choices that affect the story and determine the ending. ",
   fullDescription: "The game follows a choose-your-own-adventure structure, where suspense, moral decisions, and atmosphere are central to the experience. Game Context: You and your friends enter a haunted house. They panic and run ahead, leaving you behind. Instead of escaping, you decide to search for them knowing every decision could lead you deeper into danger. Will you abandon your friend to survive . . . or risk everything to find them? This project was created during Sparkhacks 2026 alongside Harini Solaidurairaj, Aleena Mehmood, and Dana Fakhreddine.",
   date: "February 2026",
   images: [
     "/Portfolio/images/projects/sparkhacks2026/horror1.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror2.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror3.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror4.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror5.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror6.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror7.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror8.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror9.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror10.avif",
     "/Portfolio/images/projects/sparkhacks2026/horror11.avif",
     "/Portfolio/images/projects/sparkhacks2026/groupPic.avif"
   ],
   tags: ["React", "Aedify.Ai", "Git", "Horror"],
   github: "https://github.com/KahnishgaSolaidurairaj/SurviveIfYouCan",
   demo: "https://surviveifyoucan-b816ef68.aedify.ai/",
   report: "https://devpost.com/software/survive-if-you-can",
   features: [
    "Choose-your-own-adventure gameplay where every decision impacts the storyline and ending",
    "Multiple branching paths that create unique story outcomes",
    "Immersive horror atmosphere with integrated background videos and suspenseful audio",
    "Interactive dialogue and moral decision-making that shapes the player’s survival",
    "Responsive React-based interface for smooth, real-time scene transitions",
    "Deployed live for instant web access and seamless user experience"
   ],
   technologies: [
     "IDE: VSCode",
     "React & Vite",
     "Github for team collaboration", 
     "Aedify.Ai for deployment",
     "Pixabay for video's and audio"
   ],
   challenges: "Our tight schedule, combined with our ambition to deliver a polished experience, pushed us to work efficiently under pressure. A major challenge was managing GitHub merge conflicts, but we worked through them as a team to keep everyone aligned and the codebase consistent. Another obstacle was integrating audio and video elements into the game. While these were essential for immersion, implementation proved more difficult than expected. After researching solutions, we discovered Pixabay, which provided high-quality videos and audio that helped elevate the atmosphere and overall experience.",
   learnings: "Overall this experiance remined me the joy of coding as just creating the storyline and little details was filled with laughter. My team and I also couldn't stop scaring ourselves trying to find the perfect jumpscare and audios. All in all this project allowed me to try new things like incorporating videos as our background and deployment with a new technology."
  },
  { id: "pastry-pop",
    title: "Pastry Pop",
    description: "A fun Unity 3D arcade-style game where players throw frisbee's to hit desserts and score points",
    fullDescription: "Pastry Pop is a lighthearted 3D arcade game built in Unity where players explore a vibrant outdoor environment and throw purple frisbees to hit pastry targets. Using WASD movement controls, players navigate the scene and aim carefully to hit all desserts placed throughout the map.The objective is simple yet engaging: locate and successfully hit all five pastries scattered across the environment to win the game. Each successful hit contributes to the player’s score, encouraging accuracy and exploration.As my first Unity project, Pastry Pop focuses on core game development fundamentals. The game incorporates physics-based interactions using rigid bodies and colliders, allowing for realistic projectile motion and collision detection between frisbees and pastry objects.The environment is designed using a variety of free Unity assets, including trees, plants, mountains, and stylized dessert models, creating a playful and colorful atmosphere. Lighting elements such as point lights enhance the visual experience and highlight key objects in the scene.This project served as an introduction to Unity’s workflow, including scene setup, asset integration, scripting player controls, and debugging gameplay mechanics",
    date: "February 2026",
    images: [
      "/Portfolio/images/projects/pastryPop/pastry1.avif",
      "/Portfolio/images/projects/pastryPop/pastry2.avif",
      "/Portfolio/images/projects/pastryPop/pastry3.avif",
      "/Portfolio/images/projects/pastryPop/pastry4.avif",
      "/Portfolio/images/projects/pastryPop/pastry5.avif",
      "/Portfolio/images/projects/pastryPop/pastry6.avif"
    ],
    tags: ["Unity 3D", "Game Development", "Physics", "Arcade"],
    github: "https://github.com/KahnishgaSolaidurairaj/Pastry-Pop",
    demo: "https://play.unity.com/en/games/6b4740d3-95f5-481a-a4c2-9337ac43a141/pastry-pop",
    report: null,
    features: [
      "Player-controlled movement using WASD controls",
      "Projectile-based gameplay with throwable frisbees",
      "Collision detection between projectiles and pastry targets",
      "Score-based objective system (hit all 5 pastries to win)",
      "Interactive 3D environment with decorative assets",
      "Basic lighting using point lights to enhance visuals"
    ],
    technologies: [
      "Unity 3D",
      "C#",
      "VSCode",
      "Physics: Unity Rigidbody & Collider System",
      "Assets: Unity Asset Store (Trees, Plants, Dessert Models, Mountains)"
    ],
    challenges: "As my first Unity project, one of the main challenges was understanding how different components such as rigidbodies, colliders, and scripts work together to create interactive gameplay. Implementing accurate projectile physics for the frisbee throws and ensuring reliable collision detection with pastry targets required experimentation and debugging. Additionally, learning how to properly import and organize external assets into the scene was a new experience",
    learnings: "Through building this game, I developed a strong foundation in Unity and game development concepts. I learned how to implement player movement, work with physics systems like rigidbodies and colliders, and design simple gameplay loops. This project also helped me become more comfortable navigating the Unity editor, integrating assets, and troubleshooting issues laying the groundwork for more advanced projects"
  },
  { id: "toDoApp",
    title: "ToDo App",
    description: "A multi-tab task manager built to learn Flutter fundamentals, state management, and persistent local storage",
    fullDescription: "I Built my first Flutter mobile application to understand cross-platform UI development and stateful widgets. This project includes a multi-tab ToDo system where users can create categorized task lists (General or Academic), mark items as complete, swipe to delete, and store everything locally using Hive. I also implemented a simple water-tracker tab as a hydration reminder increases the water icon opacity as progress increases. This project helped me learn Flutter’s widget tree, navigation patterns, and persistent data storage.",
    date: "January 2026",
    images: [
      "/Portfolio/images/projects/toDoApp/app1.avif",
      "/Portfolio/images/projects/toDoApp/app2.avif",
      "/Portfolio/images/projects/toDoApp/app3.avif"
    ],
    tags: ["Flutter", "Dart", "Hive"],
    github: "https://github.com/KahnishgaSolaidurairaj/ToDo-App",
    demo: "https://youtube.com/shorts/t9Te6fLuvxo",
    report: null,
    features: [
      "Add, edit, and delete tasks",
      "Swipe-to-delete interaction",
      "Task completion checkboxes",
      "Organized task with category tabs (General, Academic, Water Tracker)",
      "Local storage using Hive",
      "Responsive layouts for iOS simulator"
    ],
    technologies: [
      "IDE: VSCode",
      "Flutter",
      "Dart",
      "Local storage via Hive"
    ],
    challenges: "This was my very first Flutter application, so understanding the widget tree and how state is passed between widgets took time. Setting up local storage with Hive required learning how adapters work and how to structure a persistent data model. I also had to debug iOS simulator build issues since since inbetween test I needed to reset local data. ",
    learnings: "I learned how Flutter composes UIs using widgets, how to manage state, and how to persist user data on-device. I gained experience with ListView.builder and PageView for tabs. This project taught me the fundamentals needed for larger Flutter apps and gave me confidence working with cross-platform development."
  },
  { id: "winter25",
    title: "Digital Journal",
    description: "A Digital Scrapbook of my experiances through winter break highlighting the small sweet moments through the weeks",
    fullDescription: "Created a responsive, animated digital scrapbook showcasing food, movis, places and my thoughts through winter-break. Implemented scroll-based animations and interactive galleries using React and Framer Motion for the first time to create an immersive storytelling experiance",
    date: "January 2026",
    images: [
      "/Portfolio/images/projects/winter25/journal2.avif",
      "/Portfolio/images/projects/winter25/journal1.avif", 
      "/Portfolio/images/projects/winter25/journal3.avif",
      "/Portfolio/images/projects/winter25/journal4.avif"
    ],
    tags: ["React", "Framer Motion", "Vercel"],
    github: "https://github.com/KahnishgaSolaidurairaj/Digital-Journal", 
    demo: "https://winter25-journal.vercel.app", 
    report: null,
    features: [
      "Scroll-based animations",
      "Photo grids --> full-screen modal views",
      "Light mode theme",
      "Pictures and commentary"
    ], technologies: [
      "IDE: VSCode",
      "React",
      "Framer Motion",
      "Deployed on Vercel"
    ],
    challenges: "I decided to use this project to learn new skills. I started with React and Framer Motion and it was my first time using inline CSS and that had a learning curve but I was able pick up the basics. I also intially created my repository in Github out of habit and since I decided to deploy it on VErcel I had to search up how to specifially deploy it witout creating a new repository.",
    learnings: "I originally through that adding animations would be diffcult but Framer motion makes it easy to understand and very simple to get the basics down. I kept the design of this website minimalistic and that correlated with what this journal represents as a way of reflecting on my winter-break and experiances."
  },
  { id: "fitch2025", 
    title: "Driving Sustainability using AI", 
    description: "Developed machine learning models that estimate Scope 1 and Scope 2 greenhouse gas emissions for non-reporting companies using ESG-related financial and operational data provided by Sustainable Fitch", 
    fullDescription: "This project was developed as part of the Sustainable Fitch Codeathon to address ESG data gaps caused by incomplete emissions reporting. Our team built data-driven pipelines that clean, analyze, and model company-level features such as revenue, region, industry, and ESG indicators to predict Scope 1 and Scope 2 emissions. The project includes extensive exploratory data analysis, feature engineering, and regression modeling, supported by visualizations such as histograms, scatter plots, and correlation heatmaps. Full details and methodology are available on our Devpost submission: https://devpost.com/software/team-3-ku6tey. Lastly this project was created in colaboration with Harini Solaidurairaj, Shreya Patel, and Krisha Patel.", 
    date: "November 2025", 
    images: [
      "/Portfolio/images/projects/fitch2025/sustainableFitch1.avif", 
      "/Portfolio/images/projects/fitch2025/sustainableFitch2.avif", 
      "/Portfolio/images/projects/fitch2025/sustainableFitch3.avif", 
      "/Portfolio/images/projects/fitch2025/sustainableFitch4.avif", 
      "/Portfolio/images/projects/fitch2025/sustainableFitch5.avif", 
      "/Portfolio/images/projects/fitch2025/sustainableFitch6.avif"
    ], 
    tags: ["Machine Learning", "Data Science", "Sustainability", "ESG", "Regression Models", "Codeathon"], 
    github: "https://github.com/HariniSolai/fitch-codeathon2025Team3", 
    demo: "https://youtu.be/86zQFLk3P3Y?si=5KesWubooC2hPSKT", 
    report: null, 
    features: [
      "Scope 1 and Scope 2 emissions prediction for non-reporting companies", 
      "Random Forest regression pipelines for emissions estimation", 
      "Log-transformed and engineered financial features to handle skewed data",
      "Exploratory data analysis with histograms, scatter plots, and correlation heatmaps",
      "End-to-end data cleaning, feature selection, and model evaluation workflow"
    ], technologies: [
      "IDE: VSCode", 
      "Python",
      "Jupyter Notebooks",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Git"
    ], 
    challenges: "One of the main challenges was handling heavily skewed revenue distributions and missing data across multiple features, which required careful preprocessing and feature engineering. We also experimented with more complex models such as XGBoost, but encountered stability and tuning challenges within the project timeline. Selecting the most informative variables and aligning model predictions with real-world emissions trends required extensive debugging and iteration.", 
    learnings: "This project strengthened our understanding of real-world data challenges in ESG analytics, particularly the importance of feature engineering and data visualization when working with noisy, incomplete datasets. We gained hands-on experience building and evaluating regression pipelines, interpreting model outputs, and connecting technical performance to business and sustainability impact."
  }, 
  { id: "sweetT", 
    title: "Sweet-T", 
    description: "A full-stack e-commerce website for SweetT Bakery with customizable product ordering, checkout flow, and live order tracking for customers", 
    fullDescription: "Sweet-T is a full-stack e-commerce platform developed for SweetT Bakery to streamline custom dessert ordering and order management. Customers can build personalized orders by selecting sizes, flavors, fillings, and decorations, while bakery staff can manage products and track orders through a secure admin portal. The project was developed collaboratively as part of a WiCS @ UIC Dev Project Fall 2025, emphasizing scalable architecture, clear API design, and real-world workflow simulation.", 
    date: "September - December 2025", 
    images: [
      "/Portfolio/images/projects/sweetT/sweet1.avif",
      "/Portfolio/images/projects/sweetT/sweet2.avif",
      "/Portfolio/images/projects/sweetT/sweet3.avif",
      "/Portfolio/images/projects/sweetT/sweet4.avif",
      "/Portfolio/images/projects/sweetT/sweet5.avif",
      "/Portfolio/images/projects/sweetT/sweet6.avif",
      "/Portfolio/images/projects/sweetT/sweet7.avif",
      "/Portfolio/images/projects/sweetT/sweet8.avif",
      "/Portfolio/images/projects/sweetT/sweet9.avif",
      "/Portfolio/images/projects/sweetT/finalGroupPic.avif"
    ], 
    tags: ["MongoDb", "Express", "Node.js", "Astro", "JavaScript", "HTML", "TailwindCSS", "Git Version Control"], 
    github: "https://github.com/wics-uic/Sweet-T", 
    demo: "https://wics-uic.github.io/Sweet-T/", 
    report: null, 
    features: [
      "Implemented a Node.js + Express REST API with MongoDB to manage products, customers, and orders, including a multi-stage order status pipeline", 
      "Designed and built a custom product order builder allowing users to select size, flavors, fillings, and decorations",
      "Developed a secure admin portal with authentication and authorization for managing products and updating order statuses",
      "Created responsive front-end pages using Astro and TailwindCSS for consistent styling across devices",
      "Enabled live order tracking so customers can monitor the progress of their orders",
      "Collaborated with a team of 15 students using Git version control, pull requests, and code reviews"
    ], technologies: [
      "IDE: VSCode", 
      "Node.js & Express",
      "MongoDB",
      "Astro",
      "TailwindCSS",
      "Git Version Control & Github for team collaboration"
    ], 
    challenges: "This was my first time working with Astro, which introduced a learning curve in understanding its component structure, routing, and data flow. Coordinating development across a large team also required clear communication, consistent coding standards, and careful version control to avoid merge conflicts. I also struggled with app reactivity since although I was able to make all the content shrink and grow based on the page size I had to add additional code for specific pieces to make sure it looked cohesive.", 
    learnings: "By working mainly on the front end of this project, I strengthened my skills in building responsive and user-friendly interfaces using Astro and TailwindCSS. I gained experience translating product requirements into interactive UI components, implementing custom ordering workflows, and ensuring consistent styling across pages. This project also improved my understanding of how front-end applications integrate with backend APIs, as well as how to collaborate effectively within a large team while focusing on a defined role."
  },
  { id: "rescueRover", 
    title: "Rescue Rover", 
    description: "An autonomous Arduino-based rover designed to simulate search-and-rescue operations through obstacle avoidance, boundary detection, and color-based target identification", 
    fullDescription: "The Rescue Rover is an autonomous search-and-rescue simulation developed for my CS 362 (Computer Design) course at UIC. The rover patrols a predefined area, avoids obstacles, detects boundary limits, and identifies target objects using infrared, ultrasonic, and RGB sensors. When a goal object of a specified color is detected, the rover halts, activates visual and audio alerts, and resumes patrol once the object is removed. The system is powered by four Arduino Uno boards communicating via I2C, separating sensing, control logic, motion, and output responsibilities to improve reliability and modularity. Built alongside Alexa Jimenez-Munoz, Darshan Zaware, and Mihaela Harizanova.", 
    date: "October - December 2025", 
    images: [
      "/Portfolio/images/projects/rescueRover/rover1.avif",
      "/Portfolio/images/projects/rescueRover/rover2.avif",
      "/Portfolio/images/projects/rescueRover/rover3.avif"
    ], 
    tags: ["Arduino", "Robotics", "Autonomous Systems", "I2C Communication", "Hardware-Software Integration", "Embedded Systems"], 
    github: "https://github.com/KahnishgaSolaidurairaj/Rescue-Rover", 
    demo: "https://youtu.be/FQ8M7CXJ4NI", 
    report: "https://drive.google.com/file/d/1bd8bFb-hFHKfF51Ub0sd9Ql9N-ADaz1b/view?usp=sharing", 
    features: [
      "Autonomous navigation with obstacle avoidance and boundary detection",
      "Color-based goal object identification using an RGB sensor",
      "Multi-Arduino architecture with I2C master-slave communication",
      "Real-time feedback via LEDs, LCD display, and buzzer alerts",
      "Fully autonomous operation controlled by a single on/off input"
    ], technologies: [
      "IDE: Arduino IDE",
      "Arduino Uno R3", 
      "C / C++ (Embedded)",
      "I2C Communication (Wire.h)",
      "Ultrasonic Sensor",
      "RGB Color Sensor (TCS3200)",
      "Infrared Sensor",
      "DC Motors & L293D Motor Drivers",
      "LCD Display",
      "LEDs & Piezo Buzzer"
    ], 
    challenges: "One of the biggest challenges was coordinating communication between four Arduino boards using I2C while maintaining reliable timing and state synchronization. Sensor placement and calibration required extensive testing, particularly aligning the ultrasonic and RGB sensors so that object detection and color recognition did not interfere with each other. Power inefficiency was another challenge, as the rover required multiple 9V batteries and frequent replacements during testing. Debugging motor behavior, turn logic, and I2C data transmission also required multiple design iterations. Another issue faced was transporting the rover safely since it was big and I was tasked with taking it home and bringing it back to campus for team meeting. Thus there were a lot of pieces we decided to hot-glue onto the rovers build near the end.", 
    learnings: "This project provided hands-on experience with embedded systems design, multi-microcontroller communication, and real-world hardware debugging. We learned how to architect modular systems by separating sensing, decision-making, and actuation across multiple controllers, and gained a deeper understanding of sensor calibration, power management, and timing constraints in autonomous robotics."
  },
  { id: "poker",
    title: "3 Card Poker",
    description: "A multiplayer, networked 3-Card Poker game built with Java, featuring a client–server architecture, real-time gameplay, and a JavaFX-based graphical interface.",
    fullDescription: "This project implements a fully networked version of the casino game 3-Card Poker using Java Sockets and JavaFX. I have split this project into two Maven projects: a multithreaded server and a graphical client. The server manages all game logic, card dealing, bet validation, and payout calculations, while each client connects independently to play their own game session against the dealer. Any number of clients can connect simultaneously, each running on its own thread and interacting with the server through serialized objects. The client provides an intuitive, multi-scene JavaFX interface that allows users to place bets, view cards, make play-or-fold decisions, and see detailed results after each hand. The server includes its own GUI to monitor connected clients, track bets, display game outcomes, and manage server state.",
    date: "November 2025", 
    images: [
      "/Portfolio/images/projects/poker/poker1.avif",
      "/Portfolio/images/projects/poker/poker2.avif",
      "/Portfolio/images/projects/poker/poker3.avif", 
      "/Portfolio/images/projects/poker/poker4.avif", 
      "/Portfolio/images/projects/poker/poker5.avif",
      "/Portfolio/images/projects/poker/poker6.avif", 
      "/Portfolio/images/projects/poker/poker7.avif",
      "/Portfolio/images/projects/poker/poker8.avif"
    ],
    tags: ["Client-Server", "Java Sockets", "Maven", "HTML", "CSS"],
    github: null,
    demo: null,
    report: null,
    features: [
      "Client-server architecture using Java Sockets",
      "Multithreaded server supporting multiple concurrent clients", 
      "Separate game instances and decks per client", 
      "Complete implementation of 3-Card Poker rules and payouts",
      "Ante, Pair Plus, and Play wagers with server-side validation", 
      "Multiple client scenes: welcome screen, gameplay screen, and win/lose screen", 
      "Server dashboard showing connected clients, bets, wins/losses, and game activity", 
      "Theme options including classic mode, pastel, and a christmas special"
    ],technologies: [
      "IDE: IntelliJ",
      "Java - core language for game logic, networking, and threading", 
      "Java Sockets - client/server communication",
      "JavaFX - GUI development for both client and server",
      "FXML & CSS - UI layout and styling",
      "JUnit 5 - Unit testing for server/core game logic",
      "Maven - project management and build automation"
    ],
    challenges: "A major challenge was building reliable client-server communication using Java Sockets while ensuring that all game logic ran only on the server. Supporting multiple clients at once required careful use of multithreading so that each game session remained independent. Another challenge was keeping the JavaFX interface responsive while handling network communication on background threads, especially when switching between different scenes during gameplay.",
    learnings: "This project strengthened my understanding of client-server architecture, networking, and multithreading in Java. I learned how to separate game logic, networking, and user interface code to build a more maintainable application. Additionally, working with JavaFX, FXML, and unit tests improved my ability to design responsive, testable, and event-driven applications."
  }, 
  {
    id: "coffeeShop",
    title: "Coffee Shop",
    description: "A customizable coffee ordering system using the Decorator design pattern.",
    fullDescription: "The Coffee Shop project is a JavaFX application that demonstrates the use of the Decorator design pattern to dynamically build coffee orders. Each order begins with a basic black coffee and allows users to add or remove various add-ons such as cream, sugar, extra shots, vanilla and cinnamon. The application uses FXML and CSS to separate UI layout and styling from application logic, and follows a clean MVC-style structure with controller classes handling user interaction. The final order displays a detailed cost breakdown for each add-on along with the total price, and users can reset and build multiple orders within a single session.",
    date: "November 2025",
    images: [
      "/Portfolio/images/projects/coffeeShop/coffee1.avif",
      "/Portfolio/images/projects/coffeeShop/coffee2.avif",
      "/Portfolio/images/projects/coffeeShop/coffee3.avif",
      "/Portfolio/images/projects/coffeeShop/coffee4.avif"
    ],
    tags: ["Decorator Design Pattern", "Object-Oriented Design", "JavaFX"],
    github: null,
    demo: "https://youtu.be/CF57x7YXX74",
    report: null,
    features: [
      "Build coffee orders dynamically using the Decorator design pattern",
      "JavaFX GUI with FXML layout and custom CSS styling",
      "Ability to add and remove coffee add-ons and view a full price breakdown",
      "Support for creating and resetting multiple orders in one session",
      "Unit-tested core logic using Maven and JUnit"
    ],
    technologies: [
      "IDE: VS Code",
      "Java",
      "JavaFX",
      "FXML",
      "CSS",
      "Maven",
      "JUnit"
    ],
    challenges: "One of the main challenges was managing the dynamic addition and removal of decorators while maintaining accurate pricing and order descriptions. Ensuring that the GUI stayed synchronized with the underlying decorated coffee object required careful controller logic. Integrating JavaFX with Maven and properly structuring FXML, CSS, and controller classes was also challenging, especially while keeping the design pattern implementation clean and testable.",
    learnings: "This project strengthened my understanding of the Decorator design pattern and how it can be applied to real-world scenarios. I gained hands-on experience building JavaFX applications using FXML and CSS, reinforcing the importance of separating UI, logic, and styling. Additionally, working with Maven and unit tests improved my confidence in creating maintainable, well-tested object-oriented applications."
  },
  {id: "keno", 
    title: "Lottery Game - Keno", 
    description: "A JavaFX-based simulation of the Keno lottery game featuring interactive gameplay, animations, and results", 
    fullDescription: "This project simulates the casino and state lottery game Keno using Java and JavaFX. Players select how many numbers to play, choose their picks manually or automatically, and decide how many drawings to participate in. During each drawing, numbers are revealed one at a time with pauses to simulate real gameplay. The application uses multiple JavaFX scenes to guide the user from a welcome screen to gameplay while providing clear prompts and feedback throughout the experience. All game logic is separated from the UI and thoroughly tested using unit tests, ensuring correctness and maintainability.",
    date: "October 2025", 
    images: [
      "/Portfolio/images/projects/keno/keno1.avif",
      "/Portfolio/images/projects/keno/keno2.avif",
      "/Portfolio/images/projects/keno/keno3.avif", 
      "/Portfolio/images/projects/keno/keno4.avif",
      "/Portfolio/images/projects/keno/keno5.avif",
      "/Portfolio/images/projects/keno/keno6.avif",
      "/Portfolio/images/projects/keno/keno7.avif"
    ],
    tags: ["JavaFX", "Java"], 
    github: null, 
    demo: "https://youtu.be/uWwUfOvOF9I", 
    report: "https://drive.google.com/file/d/1UzveTSlzfD2PiqgR8-pEBYF03L8Kdb_e/view?usp=sharing", 
    features: [
      "Interactive number selection using a grid-based bet card", 
      "Multiple game modes (1, 4, 8, or 10 number spots)", 
      "Automatic number selection option", 
      "Animated number drawings with pause transitions", 
      "Multiple JavaFX scenes and menu options", 
      "Light/Dark blue theme options", 
      "JUnit-tested game logic", 
      "Logic/calculations based on North Carolina state lottery winning and odds --> https://nclottery.com/KenoHow"
    ], technologies: [
      "IDE: IntelliJ",
      "Java", 
      "JavaFX", 
      "Maven", 
      "JUnit 5"
    ], 
    challenges: "A major challenge was designing an intuitive and responsive JavaFX interface without using FXML or CSS. Managing user input validation—such as preventing illegal number selections—required careful event-driven logic. Coordinating game flow across multiple drawings while maintaining clear feedback for the user also required thoughtful state management.", 
    learnings: "This project improved my skills in event-driven programming and JavaFX GUI development. I learned how to manage complex user interactions, control application flow, and provide real-time feedback to users. Additionally, writing extensive unit tests for the game logic reinforced best practices for separating UI from core functionality."
  }, 
  { id: "dataStrucLib", 
    title: "Custom Data Structure Library", 
    description: "A custom Java data structure library implementing a generic Queue and HashMap with full iterator support", 
    fullDescription: "This project involved building a reusable data structure library in Java by implementing a generic Queue and HashMap from scratch, without using Java’s built-in collection classes. The Queue was implemented as a singly linked list following FIFO behavior, while the HashMap used an array of queues to handle collisions through chaining. The library was designed to be generic, allowing it to store different data types, and implemented the iterator design pattern to support forward and reverse traversal. Extensive JUnit tests were written to validate correctness, edge cases, and iterator behavior, ensuring the library could be reliably used by other programs.", 
    date: "September 2025", 
    images: [
      "/Portfolio/images/projects/dataStrucLib/lib1.avif",
      "/Portfolio/images/projects/dataStrucLib/lib2.avif"
    ], 
    tags: ["Iterator", "Java", "Maven", "JUnit 5"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [
      "Generic singly linked list founcdation", 
      "FIFO Queue implementation", 
      "Custom HashMap with collision handling via chaining", 
      "Forward and reverse iterators", 
      "Support for for-each iteration", 
      "Fully implemented iterator design pattern", 
      "Comprehensive JUnit test coverage"
    ], technologies: [
      "IDE: IntelliJ",
      "Java", 
      "Maven", 
      "JUnit 5"
    ], 
    challenges: "One challenge was implementing core data structures from scratch without relying on Java’s built-in collections. Designing a generic singly linked list that could support both a queue and a hash map required careful handling of nodes, pointers, and edge cases such as empty lists. Implementing multiple iterators, including reverse iteration, added complexity and required a strong understanding of traversal logic.", 
    learnings: "This project strengthened my understanding of how fundamental data structures work internally. I gained experience with generics, inheritance, and the iterator design pattern, as well as collision handling in hash maps using linked lists. Writing unit tests for each method reinforced the importance of correctness and defensive programming when building reusable libraries."
  },
  { id: "gpip", 
    title: "Detecting Emotions in LLM's - Ollama", 
    description: "Research internship exploring emotional detection and hardware-level correlations in LLM behavior", 
    fullDescription: "During this research internship, I conducted a structured research study to determine whether large language models specifically Ollama's Llama2 wxhibit measurable emotional patterns when exposed to anxiety-inducing and relaxation-based prompts. By replicating methodology from Ben-Zion's study on GPT-4, I implemented modified experiment scripts, collected STAI anxiety scores, and compared behavioral responses with prior published results. I also investigated whether emotional responses correlate with hardware-level spurious interrupts, experimenting with macOS tracing tools and custom interrupt logging pipelines. This project combined empirical testing, Pyhton-based ecperimentation, LLM prompting, and system-level monitoring. ", 
    date: "June-August 2025", 
    images: [
      "/Portfolio/images/projects/gpip/gpip1.avif",
      "/Portfolio/images/projects/gpip/gpip2.avif"
    ], 
    tags: ["LLMs", "Emotion Detection", "Research", "Python", "Ollama"], 
    github: null, 
    demo: null, 
    report: "https://drive.google.com/file/d/1eImdrL86N3Pgf7zNizwJH6GrW2FIriN1/view?usp=sharing", 
    features: [
      "Replicated STAI emotion-scoring methodology using Ollama’s Llama2 model",
      "Modified experiment code to handle anxiety-only, anxiety+relaxation, and baseline conditions",
      "Collected and analyzed over 50 trials of STAI scores across different emotional prompts",
      "Compared emotional response patterns to published GPT-4 results from Ben-Zion’s study",
      "Attempted system-level interrupt correlation using fs_usage, logger scripts, and custom monitoring",
      "Investigated feasibility of detecting spurious interrupts as potential signatures of emotional variance"
    ], technologies: [
      "IDE: VSCode", 
      "Ollama", 
      "Python 3.11", 
      "macOS Terminal + System Tools"
    ], 
    challenges: "The largest challenge was gathering and interpreting hardware-level interrupt data. macOS security restrictions prevented full DTrace access, forcing alternative methods such as filesystem-activity logging and a custom interrupt logger. Additionally, Llama2’s responses had higher baseline STAI scores than GPT-4, requiring careful trial balancing and repeated testing to obtain stable averages.",
    learnings: "I gained experience with empirical research design, experiment replication, and LLM behavioral analysis. I strengthened my skills in Python scripting, prompt engineering, and using system-level tracing tools. The project taught me how to critically evaluate AI emotional outputs, validate findings against academic literature, and manage complex datasets. I also improved communication and teamwork by collaborating through Slack, email updates, and shared code repositories."
  }, 
  { id: "typingShowdown",
    title: "Typing Showdown",
    description: "An interactive typing speed test that tracks accuracy and speed in real time, featuring visual feedback, detailed statistics, and customizable themes.",
    fullDescription: "This project is a fun typing speed test built using HTML, CSS, and JavaScript. It challenges users to type a given text within a timed session while measuring typing speed (WPM) and accuracy through real-time string comparison. The interface provides instant visual feedback by highlighting mistyped characters and displaying progress through a dynamic progress bar. After each attempt, curated statistics are generated to help users track performance and improvement over time. To enhance usability and personalization, the application includes multiple theme options (light, dark, and pastel) allowing users to customize the look and feel of the game.",
    date: "May 2025",
    images: [
      "/Portfolio/images/projects/typingShowdown/typing1.avif",
      "/Portfolio/images/projects/typingShowdown/typing2.avif",
      "/Portfolio/images/projects/typingShowdown/typing3.avif"
    ],
    tags: ["JavaScript", "CSS", "HTML"],
    github: "https://github.com/KahnishgaSolaidurairaj/Typing-Showdown",
    demo: "https://youtu.be/IIoVs027G4E",
    report: null,
    features: [
      "Real-time typing speed (WPM) and accuracy calculation",
      "Visual progress bar to indicate status",
      "Highligting of incorrectly typed characters or words", 
      "Statisics after each run", 
      "Multiple UI themes --> light, dark, and pastel"
    ],technologies: [
      "IDE: VSCode",
      "HTML - structure and layout",
      "CSS - styling and themes", 
      "JavaScript - timers, string comparison, user unput handling, and statistics logic"
    ],
    challenges: "A challenge I faced was synchronizing timers with user input events.",
    learnings: "I learned about implementing timers and performance tracking in JavaScript and handling string comparison efficiently for real-time feedback."
  },
  { id: "openStMaps", 
    title: "OpenStreetMaps", 
    description: "Built a directed, weighted graph from OpenStreetMaps JSON data using an adjacency list representation for routing and pathfinding", 
    fullDescription: "This project focused on parsing real OpenStreetMaps JSON data and converting it into a fully functional graph structure used for routing computations. The implementation required extracting nodes and ways from structured geographic data, storing them as vertices and edges, calculating distances, and building an efficient adjacency list graph. This foundation supports shortest-path algorithms such as Dijkstra's for navigation applications.", 
    date: "May 2025", 
    images: [
      "/Portfolio/images/projects/openStreetMap/map1.avif",
      "/Portfolio/images/projects/openStreetMap/map2.avif"
    ], 
    tags: ["Graphs", "C++", "Parsing", "OpenStreetMaps"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [ 
      "Parsed OSM JSON data using nlohmann::json to extract locations and road segments",
      "Built a directed, weighted graph using adjacency lists",
      "Stored geospatial coordinates and computed edge weights using geographic distance formulas",
      "Added support for vertex and edge creation, lookup, and direct neighbor traversal",
      "Validated graph integrity and ensured correct one-way and two-way road handling",
      "Set up a structure ready for shortest-path algorithms like Dijkstra’s"
    ], technologies: [
      "IDE: VSCode", 
      "C++",
      "JSON Parsing"
    ], 
    challenges: "The most difficult aspect was converting OSM data into a clean graph representation. Handling one-way roads, assigning correct edge weights, and ensuring that all node references were mapped properly required a lot of debuggin. Additionally, dealing with real-world imperfect data introduced cases that needed error checking.", 
    learnings: "This project strengthened my understanding of graph structures and adjacency lists. I learned how to parse real-world datasets, create reliabe graph abstractions, and prepare data structures for routing algorithms used in navagation systems. "
  },
  { id: "hash", 
    title: "HashMap", 
    description: "Implemented a templated chaining-based hash table supporting dynamic resizing, insertion, lookup, deletion, and iteration", 
    fullDescription: "This project involved building a fully functional hash map using separate chaining with a custom singly linked list structure. The design required managing dynamic memory, implementing a custom iterator, handling resizing and rehashing, and ensuring average-case constant-time performance for lookups and updates. The implementation focused on correctness, efficiency, and robust handling of hash collisions.", 
    date: "April 2025", 
    images: [
      "/Portfolio/images/projects/hash/hash1.avif"
    ], 
    tags: ["Data Structures", "C++", "Hash Tables"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [
      "Implemented a templated chaining hash map using singly linked lists",
      "Supported insertion, deletion, lookup, updating, and iteration over key-value pairs",
      "Designed a dynamic resizing mechanism with rehashing to maintain performance",
      "Created a custom iterator supporting begin(), end(), and operator++",
      "Ensured efficient handling of hash collisions using separate chaining",
      "Implemented load factor monitoring and automatic table expansion"
    ], technologies: [
      "IDE: VSCode", 
      "C++"
    ], 
    challenges: "The most challenging part was implementing rehashing correctly while maintaining stable iteration behavior and avoiding memory leaks. Designing the iterator to traverse buckets and linked lists seamlessly required careful control of pointer movement and edge-case handling.",
    learnings: "Through this project, I deepened my understanding of hashing, collision resolution, and average-case vs. worst-case performance. I gained practical experience with dynamic memory management, iterators, templating, and designing data structures that balance efficiency and correctness." 
  }, 
  { id: "bst", 
    title: "Binary Search Tree", 
    description: "Implemented a generic binary search tree with full support for insertion, deletion, lookup, and traversal", 
    fullDescription: "This project involved designing and implementing a binary search tree that maintains strict ordering properties while supporting efficient data operations. The implementation required careful handling of recursion, pointer-based memory management, and edge cases to ensure correctness and robustness across all operations.", 
    date: "March 2025", 
    images: [
      "/Portfolio/images/projects/bst/bst1.avif",
      "/Portfolio/images/projects/bst/bst2.avif"
    ], 
    tags: ["Data Structures", "C++", "Memory Safety"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [
      "Implemented a generic binary search tree with key-value storage",
      "Preserved BST ordering invariants across insertion, lookup, and deletion",
      "Handled all deletion cases, including nodes with two children",
      "Provided recursive traversal for efficient and sorted data access",
      "Ensured memory safety through proper allocation, destruction, and testing"
    ], technologies: [
      "IDE: VSCode", 
      "C++"
    ], 
    challenges: "The most challenging part was implementing node deletion correctly, particularly handling nodes with two children while maintaining tree structure. Debugging pointer-related issues and ensuring proper memory cleanup required close attention to detail.",
    learnings: "Through this project, I developed a strong understanding of tree-based data structures, recursion, and dynamic memory management. I learned how to design clean abstractions, manage complex edge cases, and write reliable low-level code—experience that directly translates to systems programming and backend development."
  },
  { id: "lists", 
    title: "Lists", 
    description: "A C++ data structures project implementing and rigorously testing a singly linked list and a circular vector", 
    fullDescription: "The Lists project is a comprehensive C++ data structures assignment focused on implementing a templated singly linked list and a circular vector from scratch. In addition to implementing core functionality, the project emphasizes writing thorough GoogleTest test suites designed to catch buggy implementations. Both data structures support common operations such as insertion, deletion, indexing, copying, and string conversion, while ensuring memory safety through proper pointer management and AddressSanitizer validation. The project follows a milestone-based development process that integrates testing and implementation at every stage.", 
    date: "March 2025", 
    images: [
      "/Portfolio/images/projects/lists/list1.avif",
      "/Portfolio/images/projects/lists/list2.avif"
    ], 
    tags: ["Data Structures", "C++", "Testing"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [
      "Templated singly linked list implementation",
      "Circular vector with O(1) push and pop at both ends",
      "Comprehensive GoogleTest test suites for all operations",
      "Copy constructor and assignment operator support",
      "Memory-safe implementations validated with AddressSanitizer"
    ], technologies: [
      "IDE: VSCode", 
      "C++", 
      "GoogleTest", 
      "AdressSanitizer", 
      "Makefile"
    ], 
    challenges: "One of the main challenges was debugging pointer-related issues while maintaining strict memory safety guarantees. Writing tests that reliably exposed buggy implementations required careful thought about edge cases and undefined behavior. Implementing the circular vector was particularly challenging due to index wrapping and resizing logic.", 
    learnings: "This project significantly improved my understanding of low-level data structure implementation and memory management in C++. I gained hands-on experience writing high-quality tests that validate both correctness and robustness. The emphasis on AddressSanitizer reinforced best practices for avoiding memory leaks and undefined behavior."
  },
  { id: "sparkhacks2024", 
    title: "Sustain the Way", 
    description: "Our goal is to reduce food waste and support communities by connecting them with food pantries. Our platform bridges the gap between farmers and pantries ensuring better allocation of resources.", 
    fullDescription: "Our mission for Sustain the Way is to prevent food waste and food insecurity. This project was inspired by the ongoing issue of food waste and hunger. Food hunger is a problem as almost 47 million Americans face hunger, 1 in 5 are children. People struggle to find meals throught the world and farmers often discard surplus food due to distribution challenges. By creating a platform that connects farmers with food pantries in need we can reduce the waste. Our aim is to create a sustainable and food-secure future for all. This projected was created alongside Harini Solaidurairaj, Zona Noman, Asha Makwana, and Nguyet Pham. Check out our devpost submission --> https://devpost.com/software/sustaintheway", 
    date: "February 2025", 
    images: [
      "/Portfolio/images/projects/sustainTheWay/sustainTheWay1.avif", 
      "/Portfolio/images/projects/sustainTheWay/sustainTheWay2.avif", 
      "/Portfolio/images/projects/sustainTheWay/sustainTheWay3.avif", 
      "/Portfolio/images/projects/sustainTheWay/sustainTheWay4.avif", 
      "/Portfolio/images/projects/sustainTheWay/sustainTheWay5.avif", 
      "/Portfolio/images/projects/sustainTheWay/sustainTheWay6.avif"
    ], 
    tags: ["OpenAI", "CSS", "HTML", "JavaScript", "Node.js", "Git", "Python"], 
    github: "https://github.com/HariniSolai/SustainTheWay", 
    demo: "https://youtu.be/YYrFuMtBCTU?si=qqj_Rj2B1r0Y0pCV", 
    report: "https://drive.google.com/file/d/1F_0qHVYASFzxZsEKkzUvYjBtT7a6o7S_/view?usp=sharing", 
    features: [
      "Find Pantries - Connects users to local food pantires to prevent food waste and food insercurity", 
      "Learn - Join the mission! Read about STW's goals for the future!", 
      "AI Powered Search - Ask any question in our search function to get solutions to your problems and answers to your questions!"
    ], technologies: [
      "IDE: VSCode", 
      "Git Version Control", 
      "openai API", 
      "JavaScript, HTML, CSS", 
      "Node.js", 
      "Python"
    ], 
    challenges: "Setting up the Python 3 environment was initially challenging, but after a few searches we figured out the correct terminal commands needed to configure it properly. Once that was resolved, we used VS Code’s Live Server to continue development, which worked really well for instantly seeing changes as we coded. The biggest challenge by far was using Git and GitHub for version control. With a five person team working on different computers, certain packages were being overwritten, causing issues on some machines but not others. This made the problem difficult to identify at first. Afterward, we became much more careful about which files we pushed to GitHub and how we managed changes.", 
    learnings: "This project was created for SparkHacks 2024, a campus wide event run by WiCS at UIC. It was my first time collaborating with a five others under a strict 24-hour time constraint. Even though the experience was short, I learned a lot about troubleshooting, debugging, and working efficiently under pressure. I also gained experience using online resources for HTML page layouts and learning specific CSS lines to customize the site to match our theme."
  }, 
  { id: "search", 
    title: "Search", 
    description: "Exploration of search algorithms with an emphasis on efficiency, correctness, and real-world performance trade-offs", 
    fullDescription: "This project focused on implementing and comparing different search strategies to locate data efficiently. The work involved analyzing algorithm behavior, handling edge cases, and validating results through structured testing. By experimenting with multiple approaches, the project emphasized understanding how algorithmic design choices affect performance and scalability.", 
    date: "February 2025", 
    images: [
      "/Portfolio/images/projects/search/search1.avif",
      "/Portfolio/images/projects/search/search2.avif"
    ], 
    tags: ["Algorithms", "Problem Solving", "Performance Analysis"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [
      "Normalized and extracted unique tokens from text for accurate indexing",
      "Built an inverted index mapping words to the pages in which they appear",
      "Implemented Boolean-style search queries using union, intersection, and exclusion",
      "Processed structured data files and handled missing query terms gracefully",
      "Integrated and validated the system through an interactive search interface with extensive testing"
    ], technologies: [
      "IDE: VSCode", 
      "C++"
    ], 
    challenges: "A key challenge was debugging incorrect search results caused by subtle off-by-one and boundary errors. Ensuring correctness across all edge cases required systematic testing and careful reasoning about control flow.", 
    learnings: "This project strengthened my understanding of algorithmic thinking and time complexity. I learned how to evaluate trade-offs between different approaches, write precise conditional logic, and validate correctness using structured tests—skills essential for building reliable and efficient software."
  },
  { id: "ciphers", 
    title: "Ciphers", 
    description: "A C++ command-line application for encrypting and decrypting text using classical cryptographic ciphers", 
    fullDescription: "Implements multiple classical encryption and decryption techniques, including Caesar and substitution ciphers. This project supports both encryption and decryption workflows, with Caesar cipher decryption implemented using brute-force techniques combined with dictionary-based validation. For substitution cipher decryption, a hill-climbing algorithm guided by quadgram frequency scoring is used to evaluate the 'English-likeness' of candidate decryptions. The program is structured using helper functions and careful function decomposition, and all functionality is validated through an extensive milestone-based test suite.", 
    date: "February 2025", 
    images: [
      "/Portfolio/images/projects/ciphers/cip1.avif",
      "/Portfolio/images/projects/ciphers/cip2.avif",
      "/Portfolio/images/projects/ciphers/cip3.avif",
      "/Portfolio/images/projects/ciphers/cip4.avif"
    ], 
    tags: ["C++", "Algotithms", "Cryptography"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [
      "Caesar cipher encryption and brute-force decryption",
      "Substitution cipher encryption and decryption using hill climbing",
      "Dictionary-based validation for Caesar decryption",
      "Quadgram-based scoring to evaluate English text likelihood",
      "File-based and console-based decryption support"
    ], technologies: [
      "IDE: VSCode", 
      "C++", 
      "string, vector, streams",
      "Makefile"
    ], 
    challenges: "The most challenging aspect of this project was designing efficient and correct decryption logic, especially for the substitution cipher. Implementing the hill-climbing algorithm required careful tuning to balance performance and accuracy. Another challenge was adhering to the project constraints, such as avoiding additional libraries and global variables, while still maintaining readable and modular code.", 
    learnings: "This project strengthened my understanding of algorithmic problem-solving and cryptanalysis techniques. I gained experience working with brute-force approaches, probabilistic scoring using quadgrams, and performance-aware C++ programming. It also reinforced the importance of clean function decomposition and systematic testing when working with complex logic."
  },
  {id: "fitch2024", 
    title: "UCAN Fleet Management Portal", 
    description: "A simple, intuitive way to submit and organize Vehicle Requests and Returns. Allows for seamless communication between Staff and Managers. Contributes to an organized space, and easy record keeping.", 
    fullDescription: "We were inspired by Break Through Tech Chicago's message of innovation and pioneering in the tech field. Before the Codeathon, none of us knew how to use any of the tools or softwares, but we took it as a challenge to learn and deliver a useful product to UCAN. Our website allows UCAN staff to access Vehicle management forms in an easy-to-access and intuitive website. When a staff member submits a Vehicle Request Form, an automated flow sends notifications and approval requests to their manager for seamless communication. Managers can find links to the requests in the emails sent through automation and can easily approve or reject requests without having to write out a full email. Information about the request, like status or if a vehicle has been allocated is also updated as approvals are given in the original form. Thus, all the information is linked together and managers do not need to go digging into paperwork for more information on the details of a request. We used Microsoft Automate to create workflows and automate email responses and next steps. SharePoint was used to organize and save request form information, vehicle return form submissions and vehicle status information. This application was created for the Chicago Fitch 2024 codeathon alongside Harini Solaidurairaj, Ariel Wong, Asha Makwana, Carissa Lau, and Rida Siddiqui. Check out our devpost submission --> https://devpost.com/software/ucan-fleet-portal-group-3", 
    date: "Dec 2024", 
    images: [
      "/Portfolio/images/projects/fitch2024/ucan1.avif", 
      "/Portfolio/images/projects/fitch2024/ucan2.avif",
      "/Portfolio/images/projects/fitch2024/ucan3.avif", 
      "/Portfolio/images/projects/fitch2024/ucan4.avif", 
      "/Portfolio/images/projects/fitch2024/ucan5.avif", 
      "/Portfolio/images/projects/fitch2024/ucan6.avif", 
      "/Portfolio/images/projects/fitch2024/ucan7.avif"
    ], 
    tags: ["SharePoint", "Microsoft Power Automate", "Workflow Automation", "Codeathon"], 
    github: null, 
    demo: "https://youtu.be/uaeWwkiH64c?si=VZ17FtztFrCyECy0", 
    report: "https://drive.google.com/drive/folders/1kf_TxkOja62NWQ-zXNKy0nRTMBARU8Th?usp=share_link", 
    features: [
      "Digital vehicle request and return forms built with SharePoint",
      "Automated multi-step approval workflows using Microsoft Power Automate",
      "Email-based approval and rejection with comments for clear communication",
      "Real-time request status and vehicle availability tracking",
      "Linked calendar view to visualize vehicle usage schedules"
    ], technologies: [
      "SharePoint", 
      "Microsoft Power Automate",
      "Microsoft Forms", 
      "Outlook Email Integration"
    ], 
    challenges: "A huge challenge for all of us was unfamiliarity with the softwares. Before this Codeathon, none of us had used SharePoint, created flows or even knew what a flow was. We had to overcome a huge learning curve in order to get anything working. If we had more time, we would have liked to polish the website's user interface. ", 
    learnings: "This project taught us how to quickly learn and apply low-code tools to build real-world business solutions under tight time constraints. We gained hands-on experience designing automated workflows, managing structured data in SharePoint, and thinking critically about user roles, approval logic, and process efficiency. Most importantly, we learned how technology can be leveraged to streamline operations and create meaningful impact for UCAN Chicago a non-profit organization."
  },
  { id: "pointerMaze", 
    title: "Grid Pointer Maze", 
    description: "Explored pointer-based data structures and memory debugging by navigating a dynamically linked maze in C++", 
    fullDescription: "This project focused on building and exploring a pointer-based maze implemented using dynamic memory allocation in C++. I first implemented a templated two-dimensional Grid abstraction backed by heap-allocated arrays and proper constructors and destructors. This grid abstraction was then used to represent a labyrinth of interconnected rooms, where each room was linked via directional pointers. Using GDB, I manually traced memory addresses to map out the maze, identify walls, and locate key items. The maze is considered solved only when a valid path collects the Spellbook, Potion, and Wand. Changing the maze key regenerates the pointer layout. Additionally if the virtual environment is reset the memory adress may change but the maze has the same shape.", 
    date: "November 2024", 
    images: [
      "/Portfolio/images/projects/pointerMaze/maze1.avif",
      "/Portfolio/images/projects/pointerMaze/maze2.avif"
    ], 
    tags: ["GDB", "C++", "Pointers", "Memory Management", "Debugging"], 
    github: null, 
    demo: null, 
    report: null, 
    features: [
      "Created a digital maze game with C++, This project involves the user to debug the created maze utilizing GDB to find a path which collects the Wand, Spellbook and Potion",
      "Created the mazes to be unique with a string the user can change, when tested in GDB the addresses are going to be different than the previous version allowing the user to trace through the maze again to find their path out of the maze",
      "Developed a grid.h and maze.h which I utilized throughout the project as it was the backbone for my regular maze and twisty maze",
      "Utilized if-else statements to make sure the user is inputting only valid moves based on the maze"
    ], technologies: [
      "IDE: zyBooks", 
      "C++",
      "Debugger: GDB",
      "Pointers & Dynamic Memory",
      "Memory Adress"
    ], 
    challenges: "This was my first experience working extensively with GDB and low-level pointer debugging. Tracing memory addresses, understanding segmentation faults, and mapping pointer relationships required patience and careful reasoning.",
    learnings: "This project gave me a strong understanding of pointer-based data structures, dynamic memory management, and debugging at the memory level. I learned how constructors and destructors control object lifecycles, how pointer errors lead to segmentation faults, and how powerful debugging tools like GDB are for diagnosing complex systems-level issues."
  },
  { id: "greenEnv", 
    title: "Save the Environment", 
    description: "An informational website created to raise awareness about environmental protection and encourage people to take action to care for the Earth", 
    fullDescription: "This project was created in collaboration with Harini Solaidurairaj as part of the 2020 Developer Program Cohort Final Project Showcase (https://stemleague.github.io/login/final-showcase.html). We were inspired by our passion to help the world and prevent further environmental damage. Our goal was to spread awareness about the importance of protecting the Earth and encourage people to make more environmentally conscious choices for the sake of future generations.", 
    date: "Summer 2020", 
    images: [
      "/Portfolio/images/projects/saveEnv/env1.avif",
      "/Portfolio/images/projects/saveEnv/env2.avif",
      "/Portfolio/images/projects/saveEnv/env3.avif",
      "/Portfolio/images/projects/saveEnv/env4.avif",
      "/Portfolio/images/projects/saveEnv/env5.avif",
      "/Portfolio/images/projects/saveEnv/env6.avif"
    ], 
    tags: ["HTML", "CSS", "JavaScript", "Replit", "Web Development"], 
    github: "https://replit.com/@Harini05/final-project-for-real", 
    demo: "https://youtu.be/zMxfrsZWKQM", 
    report: null,
    features: [
      "Educational content focused on environmental awareness",
      "Simple and clean webpage layout using HTML and CSS",
      "Interactive elements implemented with basic JavaScript"
    ], technologies: [
      "IDE: Replit", 
      "HTML", 
      "CSS", 
      "JavaScript"
    ], 
    challenges: "As one of our first web development projects, understanding how to structure a website and connect HTML, CSS, and JavaScript together was challenging. We also had to learn how to design pages that were both informative and visually engaging while working within our beginner-level skill set.", 
    learnings: "Through this project, we learned the fundamentals of web development, including structuring content with HTML, styling with CSS, and adding basic interactivity using JavaScript. More importantly, we learned how technology can be used as a tool to spread awareness and create positive social impact."
  }
];

export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id);
}