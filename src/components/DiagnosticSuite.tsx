import React, { useState } from 'react';
import { Activity, Heart, ShieldAlert, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DiagnosticSuite() {
  const [activeTab, setActiveTab] = useState<'diabetes' | 'bp'>('diabetes');

  // Diabetes States
  const [diabetesAge, setDiabetesAge] = useState<string>('35-50');
  const [diabetesFamily, setDiabetesFamily] = useState<boolean>(false);
  const [diabetesBmi, setDiabetesBmi] = useState<string>('normal');
  const [diabetesActivity, setDiabetesActivity] = useState<string>('moderate');
  const [diabetesSymptoms, setDiabetesSymptoms] = useState<string[]>([]);
  const [diabetesResult, setDiabetesResult] = useState<{ risk: 'Low' | 'Moderate' | 'High'; score: number; advice: string } | null>(null);

  // BP States
  const [systolic, setSystolic] = useState<number>(120);
  const [diastolic, setDiastolic] = useState<number>(80);
  const [bpResult, setBpResult] = useState<{ stage: string; color: string; advice: string; warning?: boolean } | null>(null);

  const symptomList = [
    { key: 'thirst', label: 'Polydipsia (Increased, unquenchable thirst)' },
    { key: 'urination', label: 'Polyuria (Frequent urination, especially at night)' },
    { key: 'fatigue', label: 'Chronic unexplained fatigue or exhaustion' },
    { key: 'vision', label: 'Blurred vision or sudden focus shifts' },
    { key: 'healing', label: 'Slow wound healing or persistent skin infections' }
  ];

  const handleSymptomToggle = (key: string) => {
    if (diabetesSymptoms.includes(key)) {
      setDiabetesSymptoms(diabetesSymptoms.filter(s => s !== key));
    } else {
      setDiabetesSymptoms([...diabetesSymptoms, key]);
    }
  };

  const calculateDiabetesRisk = () => {
    let score = 0;

    // Age points
    if (diabetesAge === 'under35') score += 1;
    else if (diabetesAge === '35-50') score += 3;
    else score += 5;

    // Family points
    if (diabetesFamily) score += 4;

    // BMI points
    if (diabetesBmi === 'overweight') score += 3;
    else if (diabetesBmi === 'obese') score += 6;

    // Activity points
    if (diabetesActivity === 'sedentary') score += 3;
    else if (diabetesActivity === 'moderate') score += 1;

    // Symptoms points
    score += diabetesSymptoms.length * 2;

    let risk: 'Low' | 'Moderate' | 'High' = 'Low';
    let advice = '';

    if (score <= 5) {
      risk = 'Low';
      advice = "Your metabolic markers appear stable. Dr. Srivastava recommends maintaining a daily 30-minute metabolic walk and reducing intake of white flours (Maida). Review fasting sugars and HbA1c annually as a standard preventive health routine.";
    } else if (score <= 11) {
      risk = 'Moderate';
      advice = "You have moderate risk factors for metabolic syndrome. We recommend booking a local preventive fasting blood sugar test and an HbA1c check. Focus on increasing daily steps to 8,000, reducing bakery/carbonated beverages, and scheduling an in-clinic counseling session with Dr. Srivastava.";
    } else {
      risk = 'High';
      advice = "Your score indicates a higher risk profile or clinical symptoms of hyperglycemia. We recommend immediately scheduling an M.D. consultation (In-Clinic or Video Teleconsultation) with Dr. V.B. Srivastava. Please conduct a fasting sugar and HbA1c profile as soon as possible, and do not self-medicate.";
    }

    setDiabetesResult({ risk, score, advice });
  };

  const calculateBPStage = () => {
    let stage = '';
    let color = '';
    let advice = '';
    let warning = false;

    if (systolic < 90 || diastolic < 60) {
      stage = "Hypotension (Low Blood Pressure)";
      color = "text-sky-600 bg-sky-50 dark:bg-sky-950/20";
      advice = "Your blood pressure is lower than the standard range. Ensure adequate oral hydration (ORS/fluids) and consult Dr. Srivastava to check for underlying electrolyte imbalances, dietary gaps, or cardiorespiratory states.";
    } else if (systolic < 120 && diastolic < 80) {
      stage = "Normal Blood Pressure";
      color = "text-emerald-605 bg-emerald-50 dark:bg-emerald-950/20";
      advice = "Excellent! Your BP is within the healthy range (< 120/80 mmHg). Continue with your current balanced low-sodium diet and daily aerobic activities.";
    } else if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
      stage = "Elevated Blood Pressure";
      color = "text-amber-600 bg-amber-50 dark:bg-amber-950/20";
      advice = "Your systolic readings are slightly elevated. This is an early warning sign of arterial stiffness. Consider strictly lowering table salt (sodium) intake to under 1.5g per day, increasing potassium-rich foods, and repeating measurements twice a week.";
    } else if ((systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89)) {
      stage = "Stage 1 Hypertension";
      color = "text-orange-605 bg-orange-50 dark:bg-orange-950/20";
      advice = "You are in Stage 1 Hypertension. It increases cardiovascular stress. Dr. Srivastava recommends a formal clinical evaluation. Focus on lifestyle modifications, weight checks, regular cardiovascular exercises, and scheduling a diagnostic appointment.";
    } else if ((systolic >= 140 && systolic < 180) || (diastolic >= 90 && diastolic < 120)) {
      stage = "Stage 2 Hypertension";
      color = "text-rose-600 bg-rose-50 dark:bg-rose-950/20";
      advice = "Your readings fall in Stage 2 Hypertension. Over time, this level of pressure damages kidneys and blood vessels. A prompt medical consultation with Dr. Srivastava is highly recommended to assess whether pharmacological intervention is appropriate alongside DASH dietary protocols.";
      warning = true;
    } else {
      // Systolic >= 180 or Diastolic >= 120
      stage = "Hypertensive Crisis (EMERGENCY)";
      color = "text-red-700 bg-red-100 dark:bg-red-950/40 animate-pulse";
      advice = "CRITICAL WARNING: These metrics represent a Hypertensive Crisis. Re-test after 5 minutes of quiet rest. If readings remain above 180/120, contact our emergency number (+91 9415130214) or visit the nearest emergency room immediately.";
      warning = true;
    }

    setBpResult({ stage, color, advice, warning });
  };

  return (
    <div id="diagnostic-suite" className="py-16 bg-white dark:bg-slate-900 duration-200 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-300 bg-teal-55 dark:bg-teal-950/40 rounded-full uppercase">
            Interactive Health Center
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-955 dark:text-white font-display">
            Self-Assessment Diagnostics
          </h2>
          <p className="mt-2 text-md text-slate-500 dark:text-slate-400">
            Secure, anonymous medical calculators helping you map metabolic risks and choose diagnostic next steps.
          </p>
        </motion.div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-205/60 dark:border-slate-700/50">
            <button
              id="tab-diabetes-calc"
              onClick={() => setActiveTab('diabetes')}
              className={`relative flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold transition-colors duration-250 ${
                activeTab === 'diabetes'
                  ? 'text-white'
                  : 'text-slate-650 dark:text-slate-300 hover:text-slate-955 dark:hover:text-white'
              }`}
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Activity className="h-4 w-4 shrink-0" />
                <span>Diabetes Risk Assessor</span>
              </span>
              {activeTab === 'diabetes' && (
                <motion.div
                  layoutId="diagnostic-tab-pill"
                  className="absolute inset-0 bg-teal-600 rounded-xl"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            
            <button
              id="tab-bp-calc"
              onClick={() => setActiveTab('bp')}
              className={`relative flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold transition-colors duration-250 ${
                activeTab === 'bp'
                  ? 'text-white'
                  : 'text-slate-655 dark:text-slate-300 hover:text-slate-955 dark:hover:text-white'
              }`}
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Heart className="h-4 w-4 shrink-0" />
                <span>BP Category Analyzer</span>
              </span>
              {activeTab === 'bp' && (
                <motion.div
                  layoutId="diagnostic-tab-pill"
                  className="absolute inset-0 bg-teal-600 rounded-xl"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          </div>
        </div>

        {/* Diagnostic Wrapper */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700/60 p-6 md:p-8 shadow-sm">
          
          <AnimatePresence mode="wait">
            {/* DIABETES CALCULATOR */}
            {activeTab === 'diabetes' && (
              <motion.div 
                key="diabetes"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                id="diabetes-risk-wrapper"
              >
                <h3 className="text-xl font-bold text-slate-955 dark:text-white font-display mb-6 flex items-center space-x-2 border-b border-slate-200/80 dark:border-slate-700 pb-3">
                  <span className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400"><Activity className="h-5 w-5" /></span>
                  <span>Type 2 Diabetes Risk Index</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Form Fields */}
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-705 dark:text-slate-200 mb-2">Patient's Age Range</label>
                      <select
                        id="diabetes-age-select"
                        value={diabetesAge}
                        onChange={(e) => setDiabetesAge(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 py-3 px-3.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="under35">Under 35 Years</option>
                        <option value="35-50">35 to 50 Years</option>
                        <option value="above50">Above 50 Years</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-705 dark:text-slate-200 mb-2">Family History of Diabetes?</label>
                      <div className="flex space-x-4">
                        <label className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                          <input
                            type="radio"
                            name="familyHistory"
                            checked={diabetesFamily === true}
                            onChange={() => setDiabetesFamily(true)}
                            className="h-4 w-4 text-teal-600 focus:ring-teal-500"
                          />
                          <span>Yes (Parents / Siblings)</span>
                        </label>
                        <label className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                          <input
                            type="radio"
                            name="familyHistory"
                            checked={diabetesFamily === false}
                            onChange={() => setDiabetesFamily(false)}
                            className="h-4 w-4 text-teal-600 focus:ring-teal-500"
                          />
                          <span>No history</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-705 dark:text-slate-200 mb-2">Weight / Physical Frame Status</label>
                      <select
                        id="diabetes-bmi-select"
                        value={diabetesBmi}
                        onChange={(e) => setDiabetesBmi(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 py-3 px-3.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="normal">Healthy Weight</option>
                        <option value="overweight">Overweight (Mild abdominal fat)</option>
                        <option value="obese">Obese / High BMI</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-705 dark:text-slate-200 mb-2">Physical Activity Profile</label>
                      <select
                        id="diabetes-activity-select"
                        value={diabetesActivity}
                        onChange={(e) => setDiabetesActivity(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 py-3 px-3.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="active">Active (Routine walking / daily exercises)</option>
                        <option value="moderate">Moderate (Desk job, limited light motion)</option>
                        <option value="sedentary">Sedentary (Practically no intentional movement)</option>
                      </select>
                    </div>
                  </div>

                  {/* Symptoms Multi-Select & Action */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <label className="block text-sm font-semibold text-slate-705 dark:text-slate-200 mb-3">Check all Symptoms currently experienced:</label>
                      <div className="space-y-2">
                        {symptomList.map((symptom) => (
                          <motion.label 
                            key={symptom.key} 
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className="flex items-start space-x-2.5 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-700/60 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={diabetesSymptoms.includes(symptom.key)}
                              onChange={() => handleSymptomToggle(symptom.key)}
                              className="mt-1 h-4 w-4 rounded text-teal-605 focus:ring-teal-500 cursor-pointer"
                            />
                            <span className="text-xs text-slate-700 dark:text-slate-300 font-semibold leading-tight">{symptom.label}</span>
                          </motion.label>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      id="btn-calculate-diabetes"
                      onClick={calculateDiabetesRisk}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="mt-6 w-full bg-teal-605 bg-teal-600 hover:bg-teal-700 text-white py-3.5 px-4 rounded-xl font-bold transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Analyze Metabolic Risk Profile</span>
                    </motion.button>
                  </div>
                </div>

                {/* Assessment Result Box */}
                <AnimatePresence>
                  {diabetesResult && (
                    <motion.div 
                      key="diabetes-res"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      id="diabetes-result-box" 
                      className="mt-8 border-t border-slate-200/80 dark:border-slate-700 pt-6"
                    >
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
                          <div>
                            <span className="text-xs uppercase font-extrabold text-slate-400">Assessed Risk Status</span>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className={`text-sm font-black px-3.5 py-1.5 rounded-full ${
                                diabetesResult.risk === 'Low' ? 'bg-emerald-100/70 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300' :
                                diabetesResult.risk === 'Moderate' ? 'bg-amber-100/70 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300' :
                                'bg-red-100/70 dark:bg-red-950/40 text-rose-700 dark:text-rose-300'
                              }`}>
                                {diabetesResult.risk} Risk Profile
                              </span>
                            </div>
                          </div>
                          <div>
                            <span className="text-xs uppercase font-extrabold text-slate-400">Risk Severity Score</span>
                            <p className="text-xl font-black text-slate-855 dark:text-slate-200">{diabetesResult.score} / 20 points</p>
                          </div>
                        </div>
                        
                        <div className="text-sm leading-relaxed text-slate-655 dark:text-slate-300 space-y-2">
                          <strong className="text-slate-850 dark:text-white font-extrabold block mb-1">Clinical Insight from Dr. V.B. Srivastava:</strong>
                          <p>{diabetesResult.advice}</p>
                        </div>
                        
                        {diabetesResult.risk !== 'Low' && (
                          <div className="mt-4 flex items-center space-x-2 text-xs text-teal-600 dark:text-teal-400 font-bold">
                            <CheckCircle className="h-4 w-4" />
                            <span>Pre-consultation metrics can reduce medical waiting times.</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* BLOOD PRESSURE ANALYZER */}
            {activeTab === 'bp' && (
              <motion.div 
                key="bp"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                id="bp-analyzer-wrapper"
              >
                <h3 className="text-xl font-bold text-slate-955 dark:text-white font-display mb-6 flex items-center space-x-2 border-b border-slate-200/80 dark:border-slate-700 pb-3">
                  <span className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-605 dark:text-teal-400"><Heart className="h-5 w-5" /></span>
                  <span>Hypertension Stage Calculator</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Inputs & Ranges */}
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="text-sm font-semibold text-slate-755 dark:text-slate-200">Systolic (Top Value - mmHg)</label>
                        <span className="text-sm font-mono font-black text-teal-605 dark:text-teal-405">{systolic} mmHg</span>
                      </div>
                      <input
                        id="input-systolic"
                        type="range"
                        min="75"
                        max="220"
                        value={systolic}
                        onChange={(e) => setSystolic(parseInt(e.target.value))}
                        className="w-full accent-teal-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 px-1 mt-1 font-semibold">
                        <span>Low (90)</span>
                        <span>Healthy (120)</span>
                        <span>Elevated (130)</span>
                        <span>Stage 2 (140)</span>
                        <span>Crisis (&gt;180)</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="text-sm font-semibold text-slate-755 dark:text-slate-200">Diastolic (Bottom Value - mmHg)</label>
                        <span className="text-sm font-mono font-black text-teal-655 dark:text-teal-405">{diastolic} mmHg</span>
                      </div>
                      <input
                        id="input-diastolic"
                        type="range"
                        min="40"
                        max="140"
                        value={diastolic}
                        onChange={(e) => setDiastolic(parseInt(e.target.value))}
                        className="w-full accent-teal-605 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 px-1 mt-1 font-semibold">
                        <span>Low (60)</span>
                        <span>Ideal (80)</span>
                        <span>Stage 1 (85)</span>
                        <span>Stage 2 (90)</span>
                        <span>Crisis (&gt;120)</span>
                      </div>
                    </div>

                    <motion.button
                      id="btn-calculate-bp"
                      onClick={calculateBPStage}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full bg-teal-606 bg-teal-600 hover:bg-teal-700 text-white py-3.5 px-4 rounded-xl font-bold transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Analyze Vascular Stage</span>
                    </motion.button>
                  </div>

                  {/* Educational Info Screen */}
                  <div className="flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-700 rounded-2xl p-5 shadow-inner">
                    <div className="space-y-3.5">
                      <h4 className="text-xs font-extrabold text-slate-805 dark:text-slate-250 flex items-center space-x-2">
                        <Info className="h-4.5 w-4.5 text-slate-500 shrink-0" />
                        <span>Understanding Your Blood Pressure Ranges</span>
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                        Systolic pressure measures the pressure when the heart pumps. Diastolic measures resting arterial pressure. Healthy benchmarks lie strictly under <strong>120/80 mmHg</strong>. 
                      </p>
                      <div className="space-y-1 text-xs font-semibold">
                        <div className="flex justify-between p-2 border-b border-slate-100 dark:border-slate-800">
                          <span className="text-slate-600 dark:text-slate-400">Normal</span>
                          <span className="font-bold text-emerald-600">&lt; 120 and &lt; 80</span>
                        </div>
                        <div className="flex justify-between p-2 border-b border-slate-100 dark:border-slate-800">
                          <span className="text-slate-600 dark:text-slate-400">Elevated</span>
                          <span className="font-bold text-amber-600">120-129 and &lt; 80</span>
                        </div>
                        <div className="flex justify-between p-2 border-b border-slate-100 dark:border-slate-800">
                          <span className="text-slate-600 dark:text-slate-400">Stage 1</span>
                          <span className="font-bold text-orange-600">130-139 or 80-89</span>
                        </div>
                        <div className="flex justify-between p-2">
                          <span className="text-slate-600 dark:text-slate-400">Stage 2</span>
                          <span className="font-bold text-rose-600">&ge; 140 or &ge; 90</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-400 italic text-center mt-4">
                      Assessor built adhering to American Heart Association standards.
                    </div>
                  </div>
                </div>

                {/* BP Assessment Output */}
                <AnimatePresence>
                  {bpResult && (
                    <motion.div 
                      key="bp-res"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      id="bp-result-box" 
                      className="mt-8 border-t border-slate-200/80 dark:border-slate-700 pt-6"
                    >
                      <div className="p-5 rounded-2xl border border-slate-205 dark:border-slate-700 bg-white dark:bg-slate-900">
                        <div className="flex items-center space-x-2.5 mb-3">
                          {bpResult.warning ? (
                            <ShieldAlert className="h-5.5 w-5.5 text-rose-500 animate-bounce" />
                          ) : (
                            <CheckCircle className="h-5.5 w-5.5 text-emerald-500" />
                          )}
                          <div>
                            <span className="text-xs uppercase font-extrabold text-slate-400">Vascular Classification Stage</span>
                            <h4 className={`text-md font-black ${bpResult.warning ? 'text-rose-605 text-rose-600' : 'text-emerald-700 dark:text-emerald-400'}`}>
                              {bpResult.stage}
                            </h4>
                          </div>
                        </div>

                        <div className="text-sm leading-relaxed text-slate-655 dark:text-slate-300">
                          <strong className="text-slate-850 dark:text-white font-extrabold block mb-1">Diet & Lifestyle Guidelines:</strong>
                          <p>{bpResult.advice}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
