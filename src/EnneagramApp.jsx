import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA & COPY ---
const COPY_DATA = {
  landing_headline: "Why Do I Love The Way I Do?",
  landing_sub: "An Enneagram journey through nine archetypes of love, fear, and growth.",
  cta_start: "Take the Test",
  result_header: "Your Primary Type",
  result_next: "Explore your wings and top three. For a deeper reading, map results to relationships, stress/growth lines, and practices for integration.",
};

const QUESTION_DATA = [
  { "item_id": 1, "item_text": "I feel responsible for making things right and holding high standards.", "type_id": 1, "weight": 1, "reverse_scored": false },
  { "item_id": 2, "item_text": "I notice errors quickly and want to correct them.", "type_id": 1, "weight": 1, "reverse_scored": false },
  { "item_id": 3, "item_text": "I judge myself harshly when I fall short of what’s right.", "type_id": 1, "weight": 1, "reverse_scored": false },
  { "item_id": 4, "item_text": "I believe rules and principles keep life in order.", "type_id": 1, "weight": 1, "reverse_scored": false },
  { "item_id": 5, "item_text": "I sense what others need and move to support them.", "type_id": 2, "weight": 1, "reverse_scored": false },
  { "item_id": 6, "item_text": "It’s hard to ask for help because I focus on giving it.", "type_id": 2, "weight": 1, "reverse_scored": false },
  { "item_id": 7, "item_text": "I feel valued when I’m appreciated for my care.", "type_id": 2, "weight": 1, "reverse_scored": false },
  { "item_id": 8, "item_text": "I can neglect my own needs while taking care of others.", "type_id": 2, "weight": 1, "reverse_scored": false },
  { "item_id": 9, "item_text": "I’m goal-oriented and adapt to succeed in any setting.", "type_id": 3, "weight": 1, "reverse_scored": false },
  { "item_id": 10, "item_text": "Recognition and results motivate me strongly.", "type_id": 3, "weight": 1, "reverse_scored": false },
  { "item_id": 11, "item_text": "I manage my image to match what will succeed.", "type_id": 3, "weight": 1, "reverse_scored": false },
  { "item_id": 12, "item_text": "Slowing down feels uncomfortable when there’s work to win.", "type_id": 3, "weight": 1, "reverse_scored": false },
  { "item_id": 13, "item_text": "I experience emotions intensely and seek deep meaning.", "type_id": 4, "weight": 1, "reverse_scored": false },
  { "item_id": 14, "item_text": "I often feel different from others and long to be understood.", "type_id": 4, "weight": 1, "reverse_scored": false },
  { "item_id": 15, "item_text": "Authentic self-expression matters more than fitting in.", "type_id": 4, "weight": 1, "reverse_scored": false },
  { "item_id": 16, "item_text": "I can dwell on what’s missing or lost.", "type_id": 4, "weight": 1, "reverse_scored": false },
  { "item_id": 17, "item_text": "I need time alone to think and recharge.", "type_id": 5, "weight": 1, "reverse_scored": false },
  { "item_id": 18, "item_text": "I gather information before acting.", "type_id": 5, "weight": 1, "reverse_scored": false },
  { "item_id": 19, "item_text": "I protect my energy by limiting demands from others.", "type_id": 5, "weight": 1, "reverse_scored": false },
  { "item_id": 20, "item_text": "I feel safest when I understand how things work.", "type_id": 5, "weight": 1, "reverse_scored": false },
  { "item_id": 21, "item_text": "I scan for risks and prepare for worst-case scenarios.", "type_id": 6, "weight": 1, "reverse_scored": false },
  { "item_id": 22, "item_text": "I value trustworthy allies and commitments.", "type_id": 6, "weight": 1, "reverse_scored": false },
  { "item_id": 23, "item_text": "I second-guess myself and seek reassurance.", "type_id": 6, "weight": 1, "reverse_scored": false },
  { "item_id": 24, "item_text": "Authority can feel both reassuring and threatening.", "type_id": 6, "weight": 1, "reverse_scored": false },
  { "item_id": 25, "item_text": "I pursue new experiences and keep my options open.", "type_id": 7, "weight": 1, "reverse_scored": false },
  { "item_id": 26, "item_text": "I reframe negatives into possibilities.", "type_id": 7, "weight": 1, "reverse_scored": false },
  { "item_id": 27, "item_text": "I stay busy to avoid feeling limited or stuck.", "type_id": 7, "weight": 1, "reverse_scored": false },
  { "item_id": 28, "item_text": "I prefer plans that are flexible and fun.", "type_id": 7, "weight": 1, "reverse_scored": false },
  { "item_id": 29, "item_text": "I move directly, protect the vulnerable, and confront injustice.", "type_id": 8, "weight": 1, "reverse_scored": false },
  { "item_id": 30, "item_text": "I trust my gut and act decisively.", "type_id": 8, "weight": 1, "reverse_scored": false },
  { "item_id": 31, "item_text": "Being controlled by others is unacceptable.", "type_id": 8, "weight": 1, "reverse_scored": false },
  { "item_id": 32, "item_text": "I respect people who are strong and honest.", "type_id": 8, "weight": 1, "reverse_scored": false },
  { "item_id": 33, "item_text": "I avoid conflict and accommodate others to keep peace.", "type_id": 9, "weight": 1, "reverse_scored": false },
  { "item_id": 34, "item_text": "My greatest fear is causing disruption or tension.", "type_id": 9, "weight": 1, "reverse_scored": false },
  { "item_id": 35, "item_text": "I often merge with the wishes of those around me.", "type_id": 9, "weight": 1, "reverse_scored": false },
  { "item_id": 36, "item_text": "It’s hard to know what I want until others offer their view.", "type_id": 9, "weight": 1, "reverse_scored": false }
];

const TYPE_DATA = [
  { "type_id": 1, "type_name": "Type 1 – The Reformer", "tagline": "Integrity · Improvement", "description": "Principled, improvement-oriented, self-controlled. Growth: patience, acceptance, inner kindness." },
  { "type_id": 2, "type_name": "Type 2 – The Helper", "tagline": "Connection · Care", "description": "Empathic, supportive, relationship-driven. Growth: boundaries, self-care, asking directly." },
  { "type_id": 3, "type_name": "Type 3 – The Achiever", "tagline": "Success · Image", "description": "Adaptable, driven, image-aware. Growth: authenticity, rest, worth beyond achievement." },
  { "type_id": 4, "type_name": "Type 4 – The Individualist", "tagline": "Depth · Identity", "description": "Sensitive, expressive, meaning-seeking. Growth: steadiness, self-acceptance, balanced perspective." },
  { "type_id": 5, "type_name": "Type 5 – The Investigator", "tagline": "Knowledge · Boundaries", "description": "Observant, private, knowledge-based. Growth: engagement, generosity, trust in sufficiency." },
  { "type_id": 6, "type_name": "Type 6 – The Loyalist", "tagline": "Security · Loyalty", "description": "Loyal, vigilant, responsible. Growth: self-trust, courage, relaxing hyper-vigilance." },
  { "type_id": 7, "type_name": "Type 7 – The Enthusiast", "tagline": "Freedom · Options", "description": "Optimistic, future-focused, variety-seeking. Growth: presence, follow-through, feeling fully." },
  { "type_id": 8, "type_name": "Type 8 – The Challenger", "tagline": "Power · Protection", "description": "Decisive, protective, strong-willed. Growth: vulnerability, collaboration, softer strength." },
  { "type_id": 9, "type_name": "Type 9 – The Peacemaker", "tagline": "Harmony · Ease", "description": "Accepting, steady, harmony-oriented. Growth: asserting preferences, prioritizing action." },
];

// --- SCORING LOGIC ---
function scoreEnneagram(items, responses){
  const totals = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
  const strong = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
  const peak   = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};

  for (const it of items){
    let v = Number(responses[it.item_id] || 0);
    if (!v) continue;
    // Reverse score: 1->5, 2->4, 3->3, 4->2, 5->1
    if (it.reverse_scored) v = 6 - v; 
    const w = Number(it.weight || 1);
    const t = it.type_id;
    totals[t] += v * w;
    if (v >= 4) strong[t]++;
    if (v > peak[t]) peak[t] = v;
  }

  // Sort by multiple criteria: 1. Total, 2. Peak, 3. Strong count, 4. Type ID
  const order = Object.keys(totals).map(Number).sort((a,b)=>{
    if (totals[b] !== totals[a]) return totals[b] - totals[a]; // 1. Highest total
    if (peak[b]   !== peak[a])   return peak[b]   - peak[a];   // 2. Highest peak response value
    if (strong[b] !== strong[a]) return strong[b] - strong[a]; // 3. Most strong responses (>=4)
    return a - b; // 4. Tie-break: Lowest type_id (deterministic order)
  });

  return order.map(typeId => ({
    typeId,
    total: totals[typeId],
    info: TYPE_DATA.find(t => t.type_id === typeId)
  }));
}

// --- COMPONENTS ---

// Styling for the vertical option buttons
const RadioOption = ({ value, isSelected, onClick, label }) => {
  const selectedClasses = "bg-purple-600 text-white shadow-lg shadow-purple-500/50 scale-[1.01] border-purple-700 font-extrabold";
  const unselectedClasses = "bg-white text-gray-700 border border-gray-200 hover:bg-purple-50 hover:border-purple-300 hover:shadow-md";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      className={`flex items-center justify-center p-3 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer w-full text-center tracking-wide
        ${isSelected ? selectedClasses : unselectedClasses}`
      }
      onClick={onClick}
    >
      {label}
    </motion.div>
  );
};

// Quiz Card component
const QuizCard = ({ question, index, totalQuestions, response, setResponse, onNext }) => {
  const options = [
    { value: 1, label: "1 - Strongly Disagree" },
    { value: 2, label: "2 - Disagree" },
    { value: 3, label: "3 - Neutral" },
    { value: 4, label: "4 - Agree" },
    { value: 5, label: "5 - Strongly Agree" },
  ];

  const isAnswered = !!response;

  const handleSelect = (val) => {
    setResponse(val);
  };

  return (
    <motion.div
      key={question.item_id}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="w-full bg-white p-6 md:p-10 rounded-3xl shadow-2xl border-t-4 border-purple-500 max-w-lg mx-auto"
    >
      <div className="text-sm font-semibold text-purple-600 mb-2">
        Question {index + 1} of {totalQuestions}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-6">
        <motion.div
          className="bg-purple-500 h-1.5 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((index + 1) / totalQuestions) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <p className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
        {question.item_text}
      </p>

      {/* Vertical Options */}
      <div className="flex flex-col space-y-3">
        {options.map((opt) => (
          <RadioOption
            key={opt.value}
            value={opt.value}
            label={opt.label}
            isSelected={response === opt.value}
            onClick={() => handleSelect(opt.value)}
          />
        ))}
      </div>

      {/* Explicit Next Button */}
      <motion.button
        whileHover={isAnswered ? { scale: 1.02, boxShadow: "0 8px 15px rgba(168, 85, 247, 0.4)" } : {}}
        whileTap={isAnswered ? { scale: 0.98 } : {}}
        onClick={isAnswered ? onNext : undefined}
        disabled={!isAnswered}
        className={`w-full mt-8 font-bold py-3 px-8 rounded-full transition duration-300 text-lg
          ${isAnswered
            ? "bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/50"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`
        }
      >
        {index < totalQuestions - 1 ? "Next Question" : "View Results"}
      </motion.button>
    </motion.div>
  );
};

// --- MAIN APPLICATION COMPONENT ---
const EnneagramApp = () => {
  const [stage, setStage] = useState('landing'); // 'landing', 'quiz', 'results'
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [responses, setResponses] = useState({}); // { item_id: value }

  const currentQuestion = QUESTION_DATA[currentQIndex];
  const totalQuestions = QUESTION_DATA.length;

  const handleStart = () => {
    setStage('quiz');
    setCurrentQIndex(0);
    setResponses({});
  };

  const handleResponse = (value) => {
    setResponses(prev => ({ ...prev, [currentQuestion.item_id]: value }));
  };

  const handleNext = () => {
    // Check if the current question has been answered before proceeding
    if (responses[currentQuestion.item_id]) {
      if (currentQIndex < totalQuestions - 1) {
        setCurrentQIndex(prev => prev + 1);
      } else {
        // All questions answered, transition to results
        setStage('results');
      }
    }
  };

  // Memoize results calculation to run only when responses change and all are complete
  const results = useMemo(() => {
    if (stage !== 'results') return null;
    // Simple check: results are ready if we reached this stage
    if (Object.keys(responses).length !== totalQuestions) return null; 

    return scoreEnneagram(QUESTION_DATA, responses);
  }, [stage, responses, totalQuestions]);

  // --- RENDERING LOGIC ---

  const renderLanding = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-lg mx-auto p-6"
    >
      <h1 className="text-5xl font-extrabold text-purple-800 mb-4 tracking-tighter">
        {COPY_DATA.landing_headline}
      </h1>
      <p className="text-xl text-gray-600 mb-10">
        {COPY_DATA.landing_sub}
      </p>
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(168, 85, 247, 0.4)" }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStart}
        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 text-lg"
      >
        {COPY_DATA.cta_start}
      </motion.button>
    </motion.div>
  );

  const renderQuiz = () => (
    <div className="w-full">
      <QuizCard
        key={currentQuestion.item_id}
        question={currentQuestion}
        index={currentQIndex}
        totalQuestions={totalQuestions}
        response={responses[currentQuestion.item_id]}
        setResponse={handleResponse}
        onNext={handleNext}
      />
    </div>
  );

  const renderResults = () => {
    if (!results) {
      return (
        <div className="text-center text-xl text-gray-600">Calculating results...</div>
      );
    }

    const primaryType = results[0];
    const topThree = results.slice(0, 3);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-xl mx-auto p-6 md:p-8 bg-white rounded-3xl shadow-2xl border-t-8 border-purple-500"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-purple-800 mb-4">
          {COPY_DATA.result_header}
        </h2>

        {/* Primary Type Block */}
        <motion.div 
            className="bg-purple-50 p-6 rounded-2xl mb-6 border-2 border-purple-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
        >
          <p className="text-5xl font-black text-purple-600 mb-1">{primaryType.typeId}</p>
          <h3 className="text-2xl font-bold text-gray-800">{primaryType.info.type_name}</h3>
          <p className="text-purple-500 font-semibold mb-3">{primaryType.info.tagline}</p>
          <p className="text-gray-700">{primaryType.info.description}</p>
        </motion.div>

        {/* Top Types Summary */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-700 mb-3 border-b pb-1">Your Top Three Types</h3>
          <ul className="space-y-3">
            {topThree.map((res, index) => (
              <li 
                key={res.typeId} 
                className="flex justify-between items-center p-3 bg-gray-50 rounded-xl shadow-sm text-gray-700"
              >
                <span className="font-semibold">{index + 1}. Type {res.typeId} - {res.info.tagline}</span>
                <span className="text-sm font-mono bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Score: {res.total}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Next Steps */}
        <p className="text-sm text-gray-500 italic mb-6">
          {COPY_DATA.result_next}
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setStage('landing')}
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-full transition duration-300"
        >
          Retake Quiz
        </motion.button>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <AnimatePresence mode="wait">
        <div className="w-full">
          {stage === 'landing' && renderLanding()}
          {stage === 'quiz' && renderQuiz()}
          {stage === 'results' && renderResults()}
        </div>
      </AnimatePresence>
    </div>
  );
};

export default EnneagramApp;