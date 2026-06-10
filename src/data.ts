import { BlogArticle, FAQItem, PatientReview } from './types';

export const CLINIC_INFO = {
  name: "Dr. V.B. Srivastava Clinic",
  doctorName: "Dr. V.B. Srivastava",
  degree: "M.D. (Medicine)",
  specialty: "Diabetes, Blood Pressure & General Medicine Specialist",
  experience: "35+ Years of Dedicated Clinical Practice",
  regNo: "MCI-10294",
  address: "#834, Near LIC Office, K Block, Kidwai Nagar, Kanpur, Uttar Uttar Pradesh – 208011",
  mapCoordinateLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114300.93922849842!2d80.25055000216675!3d26.43345719912067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c47071fdedf03%3A0xcfab1bcdc4082255!2sKidwai%20Nagar%2C%20Kanpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1717900000000!5m2!1sen!2sin",
  phones: ["+91 9415130214", "+91 8115510214"],
  whatsapp: "+919415130214",
  email: "dr.vbsrivastava.clinic@gmail.com",
  timings: {
    morning: "10:00 AM - 01:30 PM",
    evening: "05:30 PM - 08:30 PM",
    days: "Monday - Saturday (Sunday Closed)"
  },
  emergency: {
    text: "For emergency, call:",
    phone: "+91 9415130214"
  }
};

export const CLINIC_SERVICES = [
  {
    id: "diabetes",
    title: "Diabetes Management",
    description: "Comprehensive care for Type 1, Type 2, and Gestational Diabetes. Includes continuous glucose monitoring instructions, specialized diet charts, diabetic neuropathy prevention, and regular HbA1c reviews to ensure target control.",
    iconName: "Activity",
    symptoms: ["Increased thirst", "Frequent urination", "Unexplained weight loss", "Fatigue"],
    tips: "Check your blood sugar fasting and post-prandial regularly. Restrict simple sugars and aim for 30 minutes of daily physical activity."
  },
  {
    id: "bp-heart",
    title: "Blood Pressure & Hypertension",
    description: "Personalized management of primary and secondary hypertension. In-clinic BP monitoring, custom cardiovascular risk profile checks, lifestyle modification counseling, and medication adjustments to protect renal and cardiac health.",
    iconName: "Heart",
    symptoms: ["Severe headache", "Dizziness", "Shortness of breath", "Chest discomfort"],
    tips: "Reduce sodium (salt) intake to less than 1 teaspoon daily (DASH diet). Monitor salt hidden in pickles, papad, and packaged items."
  },
  {
    id: "general-medicine",
    title: "General Medicine & Diagnosis",
    description: "Expert diagnostic services for a wide spectrum of acute and chronic internal medical disorders. Focused on clinical examination, systematic medical evaluation, and structured medicine optimization.",
    iconName: "Stethoscope",
    symptoms: ["Body aches", "Fatigue", "General weakness", "Loss of appetite"],
    tips: "Schedule clinical health reviews once a year after age 35 to map and preempt latent metabolic changes."
  },
  {
    id: "fever-infectious",
    title: "Seasonal Fever Treatment",
    description: "Rapid clinical testing guidance and effective therapeutic programs for Dengue, Typhoid, Malaria, Influenza, and viral illnesses. Emphasizing hydration management and safe platelet stabilization guidance.",
    iconName: "Thermometer",
    symptoms: ["High body temperature", "Chills", "Severe joint pain", "Nausea"],
    tips: "Avoid self-medicating with heavy NSAIDs or steroids which can compromise platelet count in Dengue infections. Consult promptly."
  },
  {
    id: "health-checkup",
    title: "Preventive Health Checkups",
    description: "Structured preventive diagnostic scans mapping cardiovascular, liver, renal, and diabetic parameters. Ideal for middle-aged professionals and elderly family members.",
    iconName: "ClipboardCheck",
    symptoms: ["No symptoms (Silent conditions)"],
    tips: "Metabolic syndromes such as silent hypertension and fatty liver occur without any symptoms. Preventive screening is key."
  },
  {
    id: "lifestyle",
    title: "Lifestyle Counseling",
    description: "Evidence-based coaching covering caloric adjustment, stress reduction, sleep hygiene, and physical metrics modification to reverse early metabolic dysregulation without excessive medication.",
    iconName: "Sparkles",
    symptoms: ["Irregular sleep cycle", "Weight gain", "Chronic fatigue", "Workplace burnout"],
    tips: "Ensure 7 hours of restorative sleep and restrict gadgets 45 minutes before going to bed."
  }
];

export const PATIENT_TESTIMONIALS: PatientReview[] = [
  {
    id: "1",
    name: "Ramakant Shukla",
    rating: 5,
    date: "May 20, 2026",
    treatment: "Diabetes Management",
    comment: "Dr. V.B. Srivastava has been looking after my diabetes for the past 12 years. My HbA1c has dropped from 9.2 to 6.4 with his highly regular, minimal-medicine approach. Truly the most reliable doctor in Kidwai Nagar, Kanpur.",
    verified: true
  },
  {
    id: "2",
    name: "Suman Chaurasia",
    rating: 5,
    date: "June 02, 2026",
    treatment: "Hypertension (Blood Pressure)",
    comment: "Very professional and soft-spoken. Unlike others, Dr. Srivastava spends time explaining the root cause of the disease. My blood pressure is now perfectly under control (120/80) thanks to his lifestyle counseling.",
    verified: true
  },
  {
    id: "3",
    name: "Dr. Alok Verma",
    rating: 5,
    date: "April 15, 2026",
    treatment: "Senior Health & General Wellness",
    comment: "As a fellow medical practitioner, I refer my own family members to Dr. Srivastava when it comes to standard internal medicine. His clinical diagnosis skills are legendary and highly precise.",
    verified: true
  },
  {
    id: "4",
    name: "Govind Kapoor",
    rating: 5,
    date: "March 28, 2026",
    treatment: "Typhoid & General Medicine",
    comment: "I recovered very quickly from severe seasonal fever & dehydration. The clinic timings also worked out perfectly for working professionals like me. I highly recommend his general medicine consultation.",
    verified: true
  }
];

export const HEALTH_BLOGS: BlogArticle[] = [
  {
    id: "1",
    title: "Reversing Type 2 Diabetes: Clinical Insights & Practical Methods",
    slug: "reversing-type-2-diabetes",
    category: "Diabetes",
    excerpt: "Learn how calorie targeting, resistance activation, and insulin-sensitivity restoration can help put early-stage Type 2 diabetes into clinical remission.",
    content: `Type 2 Diabetes mellitus has traditionally been viewed as a progressive, lifelong illness. However, modern endocrinology and clinical studies (such as the DiRECT trial) have demonstrated that significant, sustained weight loss and structural dietary modifications can achieve diabetes remission, especially if initiated in the early years post-diagnosis.

### Understanding the Mechanism
When chronic excess calories are ingested, fat begins to build up in organs where it shouldn't—principally the liver and pancreas. This "ectopic fat" causes:
1. **Severe Insulin Resistance** in the Liver, triggering abnormal glucose production.
2. **Pancreatic beta-cell distress**, rendering them incapable of secreting enough insulin to manage post-meal sugar spikes.

By creating a systematic, medically supervised energy deficit, you promote rapid mobilization of this ectopic organ fat. As little as a 10%-15% reduction in body weight can restore normal hepatic response and healthy insulin secretion.

### The 3 Core Pillars of Diabetes Remission:

#### 1. Nutritional Redistribution & Low Glycemic Loading
- **Reduce Refined Carbs:** Replace Maida, white rice, white bread, and sweetened juices with low-glycemic, complex carbohydrates (oat bran, quinoa, multi-grain millets).
- **Incorporate Soluble Fiber:** Consuming a bowl of raw vegetable salad or cooked green veggies *before* your primary carbohydrate source slows down glucose absorption.
- **Portion Deficit:** Control plate layout using the "Half Plate rule" (50% water-rich green vegetables, 25% lean protein, 25% complex slow carbs).

#### 2. Muscle Mass Activation
Skeletal muscle is your body's largest glucose dumping ground. Even without insulin, active muscles can directly extract glucose from your bloodstream during exercise.
- **Strength Drills:** Indulge in bodyweight squats, resistance bands, or light dumbbells twice a week.
- **Post-Meal Walks:** Walking for 10-15 minutes immediately after lunch and dinner is clinically shown to blunt the post-prandial glycemic curve by up to 30%.

#### 3. Regular Diagnostic Mapping
Never stop or alter prescribed diabetic medications without professional expert clinical consultation. You must track:
- **Daily Fasting sugar:** Target (< 110 mg/dL).
- **Post-Prandial sugar:** Target (< 140 mg/dL).
- **HbA1c tests:** Conducted every 3 months. When HbA1c remains below 6.5% for 6 consecutive months without glucose-lowering active medications, clinical remission is declared.`,
    readTime: "5 min read",
    date: "June 08, 2026",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop",
    author: "Dr. V.B. Srivastava"
  },
  {
    id: "2",
    title: "Understanding High Blood Pressure: The Silent Arterial Stiffening",
    slug: "understanding-silent-arterial-stiffening",
    category: "Blood Pressure",
    excerpt: "Hypertension affects nearly 1 in 3 adults. Discover why maintaining low vascular pressure protects your heart, brain, and kidneys from silent damage.",
    content: `Blood pressure measurement is more than just general numbers. It is a critical metric of the friction and constant biomechanical stress your arterial walls endure. Left unchecked, chronic high pressure steadily damages your delicate circulatory system.

### Why Hypertension is Termed the 'Silent Killer'
In more than 90% of cases, high blood pressure produces absolutely NO physical symptoms. You could feel completely energetic, active, and healthy, while your micro-vessels are undergoing structural distress.

#### How Chronic High Pressure Damages Organs:
1. **The Brain (Stroke Risk):** Delicate cerebral capillaries weaken, leading to potential hemorrhagic or ischemic micro-strokes.
2. **The Heart (Left Ventricular Hypertrophy):** The cardiac muscle has to work much harder to pump blood against stiff peripheral resistance. Over time, the heart wall thickens, predisposing individuals to congestive heart failure.
3. **The Kidneys (Chronic Kidney Disease):** Renal nephrons filter waste under pressure. High systemic pressure destroys this filter, causing proteinuria and kidney failure.

### Active Blood Pressure Control: Clinical Guide

- **The DASH Diet Formula:** Restrict Sodium to < 2000mg per day. Avoid putting extra table salt on salad, curd, or rice. Boost Potassium intake by eating bananas, coconut water, and leafy greens (if renal clearance metrics are medically verified).
- **Cardio Conditioning:** 150 minutes of moderate aerobic exercise (brisk walking at 5 km/hr) per week lowers resting systolic pressure by 5-8 mm Hg.
- **Stress & Cortisol Regulation:** High stress triggers sympathetic hyper-activation, contracting blood vessels. Ensure structured breathing pauses (like 4-7-8 breathing) throughout the workday.

Always remember that single recordings do not define hypertension. Track BP across three separate days at similar timings to establish your baseline.`,
    readTime: "4 min read",
    date: "June 03, 2026",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop",
    author: "Dr. V.B. Srivastava"
  },
  {
    id: "3",
    title: "Preventing Seasonal Viral Fevers: Dengue & Typhoid Protocols",
    slug: "preventing-seasonal-viral-fevers",
    category: "Seasonal Illness",
    excerpt: "With fluctuating seasons and monsoons in Kanpur, viral strains become highly active. Learn critical symptomatic triage and hydration guidelines.",
    content: `When seasonal changes occur, particularly after Kanpur's monsoons, clinics see a massive rise in cases of high-grade fever, severe fatigue, and body aches. Understanding structural prevention and early diagnostic triage is critical.

### Dengue Fever: Triage and Hydration
Dengue is transmitted by the female *Aedes aegypti* mosquito, which breeds in plain water.

#### Warning Signs of Dengue Severity:
- **Critical Phase (Day 3-7):** This is when the high-grade fever drops, but complications (like internal bleeding or capillary leak) may arise.
- **Symptoms to watch:** Persistent vomiting, severe abdominal pain, gum bleeding, skin rashes, or extreme weakness.
- **Platelet count monitoring:** A daily Complete Blood Count (CBC) is recommended if platelets fall below 1,500,000.

#### Standard Care:
- **NEVER Self-Medicate with NSAIDs:** Avoid Ibuprofen, Diclofenac, or Aspirin, as they heavily increase the risk of bleeding. Only use paracetamol under doctor's guidance.
- **Double Hydration:** Drink plenty of oral rehydration salts (ORS), fresh coconut water, and clear fruit soups. High hydration stabilizes circulating plasma volume, which is crucial in neutralizing the disease.

### Typhoid & Bacterial Fevers: Hygiene Rules
Typhoid is a waterborne bacterial infection caused by *Salmonella typhi*.
- Ensure water is boiled for at least 3 minutes, or always drink filtered RO water.
- Clean street-food or salads with thoroughly washed ingredients.
- Avoid eating outside cold-packaged item during active outbreak seasons.`,
    readTime: "4 min read",
    date: "May 25, 2026",
    image: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=800&auto=format&fit=crop",
    author: "Dr. V.B. Srivastava"
  },
  {
    id: "4",
    title: "5 Essential Lifestyle Habits to Prevent Metabolic Syndrome",
    slug: "essential-lifestyle-habits-prevent-metabolic-syndrome",
    category: "Lifestyle",
    excerpt: "Metabolic syndrome combines high blood sugar, visceral fat, high cholesterol, and elevated BP. Small, deliberate shifts in lifestyle can reverse this trend.",
    content: `Metabolic syndrome is a cluster of biochemical conditions that occur together, heavily elevating your risk of heart disease, stroke, and type 2 diabetes. The elements include:
- Unhealthy abdominal circumference (Visceral fat)
- Elevated fasting blood glucose (> 100 mg/dL)
- High blood pressure (> 130/85 mm Hg)
- High Triglycerides & Low HDL (Good cholesterol)

Fortunately, because metabolic syndrome is rooted in cellular energetics, it is highly receptive to immediate habit shifts.

### The 5 Compounding Habits:

1. **Circadian Synced Sleep:** Aim for 7-8 hours of uninterrupted sleep. Sleep deprivation triggers ghrelin (hunger hormone) and cortisol (stress hormone), elevating insulin resistance and sugar cravings the following morning.
2. **Neat Exercise (Non-Exercise Activity Thermogenesis):** Move every 60 minutes. Stand up, stretch, or do 10 paces. Sitting continuously for hours shuts down lipoprotein lipase, a key enzyme involved in fat metabolism.
3. **Structured Intermittent Eating Window:** Try to finish your last meal of the day by 8:00 PM. Allowing 12-14 hours of digestive rest overnight optimizes liver detox and increases cellular insulin sensitivity.
4. **Hydrate First principle:** Often, mild dehydration signals false hunger. When seeking mid-day snacks, drink a full glass of water first.
5. **Mindful Stress Tapping:** Chronic stress continuously dumps glucose into your blood. Take 5 deep breaths, step outside, or keep a personal offline journal. Your blood vessels will relax, reducing pressure.`,
    readTime: "3 min read",
    date: "May 12, 2026",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop",
    author: "Dr. V.B. Srivastava"
  }
];

export const CLINIC_FAQS: FAQItem[] = [
  {
    question: "Where is Dr. V.B. Srivastava Clinic located?",
    answer: "The clinic is located in Kidwai Nagar, Kanpur at #834, Near LIC Office, K Block. This is a highly accessible location with direct connectivity and ample street parking space.",
    category: "General"
  },
  {
    question: "What are the clinic timings?",
    answer: "The clinic operates in two shifts: Morning: 10:00 AM - 01:30 PM, Evening: 05:30 PM - 08:30 PM, Monday to Saturday. The clinic is closed on Sundays.",
    category: "Clinic Timings"
  },
  {
    question: "How do I book an online appointment?",
    answer: "You can book easily through our website! Simply fill out the Patient Details form, select your preferred date & shift, and submit. You will receive an instant confirmation message and a booking ID. For teleconsultations, instructions are shared on WhatsApp.",
    category: "Appointments"
  },
  {
    question: "What is a teleconsultation / video consultation, and how does it work?",
    answer: "A teleconsultation allows you to consult Dr. V.B. Srivastava securely from home via video call. Once you request a video consultation online, our staff will contact you on WhatsApp to share a secure link. Prescriptions are sent digitally as PDF.",
    category: "Consultation"
  },
  {
    question: "Can I walk into the clinic directly without booking?",
    answer: "Yes, walk-ins are welcome. However, patients with pre-scheduled online appointments enjoy priority scheduling, which minimizes wait times at the K Block clinic.",
    category: "Appointments"
  },
  {
    question: "Which specialties does Dr. V.B. Srivastava explicitly specialize in?",
    answer: "With M.D. in Medicine and over 35 years of clinical practice, Dr. Srivastava specializes in Diabetes (Sugar Management), Hypertension (High Blood Pressure control), Seasonal viral fevers, general infectious illnesses, and preventive internal medicine.",
    category: "General"
  },
  {
    question: "What should I bring for my first consultation?",
    answer: "Please bring all your past medical records, summary prescriptions, latest blood report maps (especially HbA1c, Lipids, or CBC), and a list of your current ongoing daily medications.",
    category: "Consultation"
  }
];
