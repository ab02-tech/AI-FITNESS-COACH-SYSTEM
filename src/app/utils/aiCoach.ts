// AI Fitness Coach Response Engine with RAG and Ollama Integration

interface AIResponse {
  content: string;
  tone: 'friendly' | 'motivational' | 'professional' | 'calm';
  workoutData?: any;
  mealPlan?: any;
  followUpQuestion?: string;
}

interface UserContext {
  age?: number;
  gender?: string;
  weight?: number;
  height?: number;
  goals?: string[];
  activityLevel?: string;
  preferences?: string[];
}

// ============ RAG KNOWLEDGE BASE ============
const FITNESS_KNOWLEDGE_BASE = {
  workoutTypes: {
    'cardio': 'Running, cycling, swimming, HIIT training to improve cardiovascular health and burn calories',
    'strength': 'Weight training, resistance exercises, bodyweight workouts to build muscle and increase metabolism',
    'flexibility': 'Yoga, stretching, pilates to improve range of motion and reduce injury risk',
    'hiit': 'High-intensity alternating work/rest intervals for maximum calorie burn in minimal time'
  },
  nutritionPrinciples: {
    'protein': 'Essential for muscle repair and recovery. Aim for 1.6-2.2g per kg of body weight for strength training',
    'carbs': 'Primary energy source. Choose complex carbs like oats, brown rice, sweet potatoes',
    'fats': 'Important for hormone production. Include healthy fats from nuts, avocado, olive oil',
    'hydration': 'Drink 2-3 liters of water daily, more during intense exercise'
  },
  safetyGuidelines: {
    'warmup': 'Always do 5-10 minutes of light cardio and dynamic stretching before intense exercise',
    'form': 'Proper form prevents injuries. Start with lighter weights and master technique first',
    'rest': 'Rest days are crucial for recovery. Alternate between different muscle groups',
    'progression': 'Gradually increase intensity by 5-10% weekly to avoid plateau and injuries'
  }
};

// ============ OLLAMA INTEGRATION ============
const OLLAMA_BASE_URL = 'http://localhost:11434/api';

interface OllamaGenerateRequest {
  model: string;
  prompt: string;
  stream: boolean;
}

async function queryOllama(prompt: string, model: string = 'mistral'): Promise<string> {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        prompt: prompt,
        stream: false,
      } as OllamaGenerateRequest),
    });

    if (!response.ok) {
      console.warn('Ollama not available, falling back to rule-based responses');
      return '';
    }

    const data = await response.json() as { response: string };
    return data.response || '';
  } catch (error) {
    console.warn('Ollama connection failed:', error);
    return '';
  }
}

// ============ RAG RETRIEVAL ============
function retrieveRelevantKnowledge(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  let context = '';

  // Retrieve relevant knowledge based on keywords
  if (/cardio|running|cycling|swim|hiit/i.test(msg)) {
    context += `Cardio Info: ${FITNESS_KNOWLEDGE_BASE.workoutTypes.cardio}\n`;
    context += `Warmup Tip: ${FITNESS_KNOWLEDGE_BASE.safetyGuidelines.warmup}\n`;
  }
  if (/strength|weight|lift|muscle|resistance/i.test(msg)) {
    context += `Strength Training: ${FITNESS_KNOWLEDGE_BASE.workoutTypes.strength}\n`;
    context += `Form Tip: ${FITNESS_KNOWLEDGE_BASE.safetyGuidelines.form}\n`;
    context += `Protein: ${FITNESS_KNOWLEDGE_BASE.nutritionPrinciples.protein}\n`;
  }
  if (/yoga|flex|stretch|mobility/i.test(msg)) {
    context += `Flexibility: ${FITNESS_KNOWLEDGE_BASE.workoutTypes.flexibility}\n`;
  }
  if (/protein|nutrition|carb|fat|diet|meal/i.test(msg)) {
    context += `Protein: ${FITNESS_KNOWLEDGE_BASE.nutritionPrinciples.protein}\n`;
    context += `Carbs: ${FITNESS_KNOWLEDGE_BASE.nutritionPrinciples.carbs}\n`;
    context += `Fats: ${FITNESS_KNOWLEDGE_BASE.nutritionPrinciples.fats}\n`;
    context += `Hydration: ${FITNESS_KNOWLEDGE_BASE.nutritionPrinciples.hydration}\n`;
  }
  if (/rest|recover|interval|progression|injury/i.test(msg)) {
    context += `Rest & Recovery: ${FITNESS_KNOWLEDGE_BASE.safetyGuidelines.rest}\n`;
    context += `Progression: ${FITNESS_KNOWLEDGE_BASE.safetyGuidelines.progression}\n`;
  }

  return context || 'General fitness coaching knowledge base available';
}

// ============ ENHANCED AI RESPONSE WITH RAG + OLLAMA ============
export async function generateAIResponse(userMessage: string, userContext?: UserContext): Promise<AIResponse> {
  const msg = userMessage.toLowerCase();

  // Detect intent categories
  const isWorkoutRequest = /workout|exercise|train|routine|plan|lift|cardio|strength|fitness plan/i.test(msg);
  const isNutritionRequest = /food|meal|diet|nutrition|eat|calorie|protein|carb/i.test(msg);
  const isMotivationRequest = /motivat|inspire|struggle|hard|tired|quit|give up|discourage/i.test(msg);
  const isProgressRequest = /progress|track|result|measure|weight|goal/i.test(msg);
  const isMedicalConcern = /pain|hurt|injur|sick|doctor|medical|diagnos|treatment|medication|prescri|illness|disease|condition|symptom/i.test(msg);
  const isGoalSetting = /goal|target|aim|want to|hoping|achieve/i.test(msg) && !isNutritionRequest && !isWorkoutRequest;

  // STRICT MEDICAL DISCLAIMER - Handle any medical concerns
  if (isMedicalConcern) {
    return {
      content: "⚠️ **Important:** I cannot provide medical advice, diagnose conditions, or recommend treatments.\n\nFor any pain, injury, illness, or medical concerns, please consult a qualified healthcare professional such as:\n• Your doctor or physician\n• A physical therapist\n• A sports medicine specialist\n\nThey can properly assess your situation and provide personalized medical guidance.\n\n💡 I'm here to help with general fitness and nutrition guidance that complements your healthcare provider's recommendations.",
      tone: 'calm',
    };
  }

  // ========================================
  // TRY OLLAMA + RAG FIRST
  // ========================================
  try {
    const retrievedContext = retrieveRelevantKnowledge(userMessage);
    const ragPrompt = `You are an expert AI Fitness Coach. Use the following fitness knowledge base to provide personalized, safe, and effective fitness advice.

**User Context:**
- Age: ${userContext?.age || 'Not specified'}
- Weight: ${userContext?.weight || 'Not specified'} kg
- Height: ${userContext?.height || 'Not specified'} cm
- Fitness Goals: ${userContext?.goals?.join(', ') || 'General fitness'}
- Activity Level: ${userContext?.activityLevel || 'Moderate'}

**Retrieved Knowledge Base:**
${retrievedContext}

**User Question:**
${userMessage}

Please provide:
1. A personalized, helpful response based on the knowledge base
2. Specific, actionable advice
3. Safety warnings if relevant
4. A follow-up question to understand their needs better

Format your response clearly with emojis and markdown for readability.`;

    const ollamaResponse = await queryOllama(ragPrompt, 'mistral');
    
    if (ollamaResponse && ollamaResponse.trim().length > 50) {
      // Successfully got response from Ollama
      console.log('✅ Using Ollama LLM with RAG');
      return {
        content: ollamaResponse.trim(),
        tone: 'professional',
        followUpQuestion: '\n\n**What else would you like to know?**',
      };
    }
  } catch (error) {
    console.log('Ollama not available, using fallback responses');
  }

  // ==========================================
  // INSTANT NUTRITION PLAN (ALL 3 GOALS)
  // ==========================================
  if (isNutritionRequest) {
    const hasWeightLossKeyword = /weight loss|lose weight|cut|fat loss/i.test(msg);
    const hasGainKeyword = /muscle|bulk|gain weight/i.test(msg);
    const hasMaintenanceKeyword = /maintenance|maintain/i.test(msg);
    
    // If user is asking for ALL plans or general nutrition
    const wantsAllPlans = !hasWeightLossKeyword && !hasGainKeyword && !hasMaintenanceKeyword;

    if (wantsAllPlans) {
      return {
        content: `💪 **Complete Nutrition Guide - All Goals**

I'm providing nutrition plans for all three goals. Choose the one that fits your needs!

**Assumptions:** Healthy adult, average activity level (~3-4 workouts/week)

---

## 🔥 **1) WEIGHT LOSS PLAN**
**Target:** ~1,800-2,000 calories/day (example for average adult)
**Goal:** Sustainable 0.5-1kg loss per week

**Daily Meal Plan:**

**Breakfast** (7-9am)
• 3 scrambled eggs with spinach & tomatoes
• 1 slice whole grain toast
• Green tea or black coffee

**Mid-Morning Snack**
• Apple with 1 tbsp almond butter

**Lunch** (12-2pm)
• Grilled chicken breast (150g)
• Large mixed salad with olive oil & lemon
• 1/2 cup quinoa or brown rice

**Afternoon Snack**
• Greek yogurt (low-fat) with berries

**Dinner** (6-8pm)
• Grilled fish (salmon or white fish, 150g)
• Steamed broccoli & cauliflower
• Small sweet potato

**Principles:**
✓ High protein (keeps you full)
✓ Lots of vegetables (fiber & nutrients)
✓ Moderate carbs (energy without excess)
✓ Drink 2-3L water daily

---

## ⚖️ **2) WEIGHT MAINTENANCE PLAN**
**Target:** ~2,200-2,400 calories/day (example)
**Goal:** Maintain current weight, stay energized

**Daily Meal Plan:**

**Breakfast**
• Oatmeal with banana, honey, mixed nuts
• 2 boiled eggs
• Orange juice

**Mid-Morning Snack**
• Handful of mixed nuts & dried fruit

**Lunch**
• Turkey or chicken sandwich on whole wheat
• Side salad
• Hummus with veggie sticks

**Afternoon Snack**
• Protein shake or smoothie with banana & berries

**Dinner**
• Grilled chicken or lean beef (180g)
• Brown rice (1 cup cooked)
• Mixed roasted vegetables
• Small side salad

**Evening Snack** (optional)
• Cottage cheese or casein protein

**Principles:**
✓ Balanced macros
✓ Energy for workouts & daily life
✓ Flexible portions

---

## 💪 **3) WEIGHT GAIN / MUSCLE BUILDING PLAN**
**Target:** ~2,800-3,200 calories/day (example)
**Goal:** Gradual muscle gain, minimize fat

**Daily Meal Plan:**

**Meal 1** - Breakfast
• 4 eggs (scrambled or omelette)
• 1 cup oatmeal with banana & peanut butter
• Glass of whole milk

**Meal 2** - Mid-Morning
• Greek yogurt with granola & berries
• Protein bar or shake

**Meal 3** - Lunch
• Chicken breast or salmon (200g)
• Large portion sweet potato or rice (1.5 cups)
• Avocado
• Steamed broccoli

**Meal 4** - Pre-Workout
• Rice cakes with peanut butter
• Banana

**Meal 5** - Post-Workout
• Protein shake (30g protein)
• Fresh fruit or rice

**Meal 6** - Dinner
• Lean beef or salmon (200g)
• Quinoa or pasta (1.5 cups cooked)
• Large serving of vegetables
• Olive oil drizzle

**Meal 7** - Before Bed (optional)
• Cottage cheese or casein protein shake

**Principles:**
✓ High protein (1.6-2g per kg bodyweight)
✓ Calorie surplus for growth
✓ Frequent meals
✓ Stay hydrated (3-4L water)

---

**SAFETY NOTES:**
• These are example plans - adjust portions to YOUR body
• If you have medical conditions, allergies, or concerns, consult a healthcare professional
• No extreme restrictions - balance is key
• Listen to your body and adjust as needed

Which plan matches your current goal?`,
        tone: 'professional',
      };
    }

    // Single specific goal requested
    if (hasWeightLossKeyword) {
      return {
        content: `🔥 **Weight Loss Nutrition Plan**

**Target Calories:** ~1,800-2,000/day (example for average adult)
**Goal:** Sustainable 0.5-1kg loss per week

---

**Daily Meal Plan:**

**Breakfast** (7-9am)
• 3 scrambled eggs with spinach & tomatoes
• 1 slice whole grain toast
• Green tea or black coffee

**Mid-Morning Snack**
• Apple with 1 tbsp almond butter

**Lunch** (12-2pm)
• Grilled chicken breast (150g)
• Large mixed salad (leafy greens, cucumber, tomatoes)
• 1/2 cup quinoa or brown rice
• Olive oil & lemon dressing

**Afternoon Snack**
• Low-fat Greek yogurt with berries

**Dinner** (6-8pm)
• Grilled fish (salmon or white fish, 150g)
• Steamed broccoli & cauliflower
• Small sweet potato or 1/2 cup brown rice

**Evening** (optional, if hungry)
• Herbal tea
• Celery sticks with hummus

---

**Key Principles:**
✓ High protein at every meal (preserves muscle, increases fullness)
✓ Lots of vegetables (low calorie, high nutrients)
✓ Moderate healthy carbs (provides energy)
✓ Healthy fats in moderation
✓ Drink 2-3L water daily
✓ Stop eating 2-3 hours before bed

**What to Avoid:**
✗ Sugary drinks & sodas
✗ Excessive processed foods
✗ Large late-night meals
✗ Crash diets or extreme restriction

**Remember:** Slow and steady wins. This is about creating healthy habits for life, not quick fixes!`,
        tone: 'professional',
      };
    }

    if (hasGainKeyword) {
      return {
        content: `💪 **Muscle Gain Nutrition Plan**

**Target Calories:** ~2,800-3,200/day (example)
**Goal:** Build muscle with minimal fat gain

---

**Daily Meal Plan:**

**Meal 1** - Breakfast (within 1hr of waking)
• 4 whole eggs (scrambled or omelette)
• 1 cup oatmeal with banana & 2 tbsp peanut butter
• Glass of whole milk

**Meal 2** - Mid-Morning (10am)
• Greek yogurt (full-fat) with granola & berries
• Protein bar or handful of nuts

**Meal 3** - Lunch (12-1pm)
• Chicken breast or salmon (200g)
• Large portion sweet potato or brown rice (1.5 cups cooked)
• Half an avocado
• Steamed broccoli or mixed vegetables

**Meal 4** - Pre-Workout (2hrs before training)
• 3-4 rice cakes with peanut butter
• Banana
• Handful of almonds

**Meal 5** - Post-Workout (within 1hr after)
• Protein shake: 30-40g whey protein
• Medium banana or berries
• OR: Chicken with white rice

**Meal 6** - Dinner (6-8pm)
• Lean beef, turkey, or salmon (200g)
• Quinoa or whole wheat pasta (1.5 cups cooked)
• Large serving roasted or steamed vegetables
• Drizzle of olive oil

**Meal 7** - Before Bed (optional)
• Cottage cheese (1 cup) or casein protein shake
• Small handful of nuts

---

**Macronutrient Targets (example):**
• **Protein:** 150-180g/day (muscle building)
• **Carbs:** 350-450g/day (fuel for training)
• **Fats:** 80-100g/day (hormone production)

**Key Principles:**
✓ Eat every 2-3 hours
✓ Never skip post-workout nutrition
✓ Prioritize whole foods
✓ Stay hydrated (3-4L water daily)
✓ Get 7-9 hours of sleep (muscle grows during rest!)

**Top Muscle-Building Foods:**
• **Proteins:** Chicken, eggs, beef, salmon, Greek yogurt, protein powder
• **Carbs:** Rice, oats, quinoa, sweet potato, whole wheat bread, pasta
• **Fats:** Avocado, nuts, olive oil, fatty fish, nut butters

**Supplements (optional, not required):**
• Whey protein (convenience)
• Creatine monohydrate (proven for strength)
• Always consult a doctor before starting supplements

**Remember:** You can't out-train a bad diet. Consistency + progressive training + proper nutrition = results!`,
        tone: 'motivational',
      };
    }

    if (hasMaintenanceKeyword) {
      return {
        content: `⚖️ **Weight Maintenance Nutrition Plan**

**Target Calories:** ~2,200-2,400/day (example)
**Goal:** Maintain current weight, stay energized & healthy

---

**Daily Meal Plan:**

**Breakfast** (7-9am)
• 1 cup oatmeal with banana, honey, & mixed nuts
• 2 boiled eggs
• Orange juice or fresh fruit

**Mid-Morning Snack**
• Handful of mixed nuts & dried fruit
• OR: Protein smoothie with berries

**Lunch** (12-2pm)
• Turkey or chicken sandwich on whole wheat bread
• Side salad with vinaigrette
• Hummus with carrot & cucumber sticks

**Afternoon Snack**
• Greek yogurt with honey
• Small apple or pear

**Dinner** (6-8pm)
• Grilled chicken, fish, or lean beef (180g)
• Brown rice or quinoa (1 cup cooked)
• Mixed roasted vegetables (bell peppers, zucchini, carrots)
• Small side salad

**Evening Snack** (optional, if needed)
• Cottage cheese
• OR: Small handful of almonds

---

**Key Principles:**
✓ Balanced macros (protein, carbs, fats)
✓ Variety of whole foods
✓ Enough energy for workouts & daily activities
✓ Flexible portions based on hunger
✓ 80/20 rule: eat well 80% of the time, enjoy treats 20%

**Hydration:**
• Drink 2-3L water daily
• More if exercising intensely

**Activity Level:**
This plan works best for 3-4 workouts per week + moderate daily activity

**Remember:** Maintenance doesn't mean boring! Keep enjoying food while staying consistent with portions and activity.`,
        tone: 'friendly',
      };
    }
  }

  // ==========================================
  // INSTANT WORKOUT PLAN
  // ==========================================
  if (isWorkoutRequest) {
    // Detect workout type
    const isBeginner = /beginner|start|new to/i.test(msg);
    const isAdvanced = /advanced|intense|challenge/i.test(msg);
    const isHome = /home|no equipment|bodyweight/i.test(msg);
    const isGym = /gym|weights|barbell|dumbbell/i.test(msg);

    // HOME WORKOUT
    if (isHome || (!isBeginner && !isAdvanced && !isGym)) {
      return {
        content: `🏠 **Home Workout Plan - No Equipment Needed**

**Frequency:** 3-4 times per week
**Duration:** 30-40 minutes per session
**Level:** Beginner to Intermediate

---

**💪 FULL BODY HOME WORKOUT**

**Warm-up** (5 mins)
• Jumping jacks: 30 seconds
• Arm circles: 20 each direction
• Bodyweight squats: 15 reps
• High knees: 30 seconds

---

**Main Workout:**

**Circuit 1** (Repeat 3 times, 60 sec rest between rounds)
1. **Push-ups** - 10-15 reps (or knee push-ups)
2. **Bodyweight Squats** - 20 reps
3. **Plank Hold** - 30-45 seconds
4. **Lunges** - 10 each leg

**Circuit 2** (Repeat 3 times)
1. **Mountain Climbers** - 30 seconds
2. **Glute Bridges** - 15 reps
3. **Tricep Dips** (use chair) - 12 reps
4. **Bicycle Crunches** - 20 reps

**Circuit 3** (Finisher - 2 rounds)
1. **Burpees** - 8-10 reps
2. **Jump Squats** - 12 reps
3. **Russian Twists** - 20 reps (10 each side)

---

**Cool Down** (5 mins)
• Stretch major muscle groups
• Deep breathing

**Weekly Schedule:**
• Monday: Full Body
• Wednesday: Full Body
• Friday: Full Body
• (Add cardio walks/jogs on off days)

**Progression Tips:**
✓ Add more reps each week
✓ Decrease rest time
✓ Add an extra circuit
✓ Increase tempo (slower movements = harder!)

**You don't need a gym to get results!** Consistency + progressive overload = transformation.`,
        tone: 'motivational',
        workoutData: {
          title: 'Home Full Body Circuit',
          duration: '30-40 min',
          calories: '320',
          exercises: [
            { name: 'Push-ups', sets: 3, reps: 15 },
            { name: 'Bodyweight Squats', sets: 3, reps: 20 },
            { name: 'Plank Hold', sets: 3, duration: '45s' },
            { name: 'Lunges', sets: 3, reps: '10 each leg' },
            { name: 'Mountain Climbers', sets: 3, duration: '30s' },
            { name: 'Burpees', sets: 2, reps: 10 },
          ],
        },
      };
    }

    // BEGINNER GYM/FITNESS PLAN
    if (isBeginner) {
      return {
        content: `🌟 **Beginner Fitness Plan**

Welcome to your fitness journey! This plan focuses on building a strong foundation safely.

**Frequency:** 3 days per week (e.g., Monday/Wednesday/Friday)
**Duration:** 30-40 minutes
**Level:** Beginner

---

**💪 FULL BODY BEGINNER WORKOUT**

**Warm-up** (5-10 mins)
• 5 mins light cardio (treadmill walk, bike)
• Dynamic stretches (arm swings, leg swings)
• Bodyweight squats: 15 reps

---

**Main Workout:**

**Lower Body**
1. **Goblet Squats** (dumbbell or kettlebell) - 3 sets × 10 reps
2. **Walking Lunges** - 3 sets × 8 each leg
3. **Glute Bridges** - 3 sets × 12 reps

**Upper Body**
4. **Dumbbell Chest Press** (or push-ups) - 3 sets × 10 reps
5. **Seated Cable Rows** (or resistance band rows) - 3 sets × 10 reps
6. **Dumbbell Shoulder Press** - 3 sets × 8 reps

**Core**
7. **Plank Hold** - 3 sets × 30 seconds
8. **Dead Bug** - 3 sets × 10 each side

---

**Cool Down** (5 mins)
• Light stretching
• Focus on muscles worked

**Rest:** 60-90 seconds between sets

**Important Tips:**
✓ **Form over weight** - Master technique first!
✓ Start with light weights
✓ Progress slowly - add 5-10% weight when exercises feel easy
✓ Don't skip rest days (recovery = growth!)
✓ Stay hydrated

**Weekly Schedule:**
• Mon: Full Body
• Tue: Rest or light walk
• Wed: Full Body
• Thu: Rest or yoga/stretching
• Fri: Full Body
• Sat/Sun: Rest or active recovery (walk, swim)

You're building something great! **Consistency beats intensity for beginners.**`,
        tone: 'friendly',
        workoutData: {
          title: 'Beginner Full Body Foundation',
          duration: '30-35 min',
          calories: '250',
          exercises: [
            { name: 'Goblet Squats', sets: 3, reps: 10 },
            { name: 'Walking Lunges', sets: 3, reps: '8 each' },
            { name: 'Dumbbell Chest Press', sets: 3, reps: 10 },
            { name: 'Cable Rows', sets: 3, reps: 10 },
            { name: 'Shoulder Press', sets: 3, reps: 8 },
            { name: 'Plank Hold', sets: 3, duration: '30s' },
          ],
        },
      };
    }

    // ADVANCED GYM PLAN
    if (isAdvanced) {
      return {
        content: `🔥 **Advanced Strength & Hypertrophy Program**

High-intensity training for experienced lifters. This program focuses on progressive overload and muscle development.

**Frequency:** 4-5 days per week
**Duration:** 45-60 minutes
**Level:** Advanced

---

**📅 WEEKLY SPLIT**

**Day 1 - LEGS (Quad Focus)**
1. **Barbell Back Squats** - 4 sets × 6-8 reps (heavy)
2. **Bulgarian Split Squats** - 3 sets × 10 each leg
3. **Leg Press** - 4 sets × 12 reps
4. **Walking Lunges** - 3 sets × 12 each leg
5. **Leg Extensions** - 3 sets × 15 reps (burnout)
6. **Standing Calf Raises** - 4 sets × 15 reps

**Day 2 - PUSH (Chest, Shoulders, Triceps)**
1. **Barbell Bench Press** - 4 sets × 6-8 reps
2. **Incline Dumbbell Press** - 3 sets × 10 reps
3. **Overhead Press** - 4 sets × 8 reps
4. **Lateral Raises** - 3 sets × 12 reps
5. **Tricep Dips** - 3 sets × 10-12 reps
6. **Cable Tricep Pushdowns** - 3 sets × 15 reps

**Day 3 - REST or CARDIO**
• Light cardio (20-30 mins)
• OR complete rest

**Day 4 - PULL (Back, Biceps)**
1. **Deadlifts** - 4 sets × 5-6 reps (heavy)
2. **Weighted Pull-ups** - 4 sets × 6-8 reps
3. **Barbell Rows** - 4 sets × 8 reps
4. **Face Pulls** - 3 sets × 15 reps
5. **Barbell Bicep Curls** - 3 sets × 10 reps
6. **Hammer Curls** - 3 sets × 12 reps

**Day 5 - LEGS (Hamstring/Glute Focus)**
1. **Romanian Deadlifts** - 4 sets × 8 reps
2. **Leg Curls** - 4 sets × 12 reps
3. **Hip Thrusts** - 4 sets × 10 reps (heavy)
4. **Goblet Squats** - 3 sets × 15 reps
5. **Single-Leg Deadlifts** - 3 sets × 10 each leg

**Day 6 - OPTIONAL: ARMS & ABS**
Biceps, triceps, core work

**Day 7 - REST**

---

**Training Principles:**
✓ Progressive overload every week
✓ Control the negative (eccentric phase)
✓ Rest 90-120 seconds on heavy compounds
✓ Rest 45-60 seconds on accessory work
✓ Stretch between sets
✓ Track all workouts (log weights, reps, sets)

**Recovery:**
✓ 7-9 hours sleep
✓ Proper nutrition (calorie surplus if building muscle)
✓ Hydration (3-4L water daily)
✓ Deload week every 4-6 weeks

**Warning:** This is an advanced program. If form breaks down, reduce weight immediately. Listen to your body!`,
        tone: 'motivational',
        workoutData: {
          title: 'Advanced Push Day Sample',
          duration: '50-60 min',
          calories: '480',
          exercises: [
            { name: 'Barbell Bench Press', sets: 4, reps: 8 },
            { name: 'Incline Dumbbell Press', sets: 3, reps: 10 },
            { name: 'Overhead Press', sets: 4, reps: 8 },
            { name: 'Lateral Raises', sets: 3, reps: 12 },
            { name: 'Tricep Dips', sets: 3, reps: 12 },
            { name: 'Cable Pushdowns', sets: 3, reps: 15 },
          ],
        },
      };
    }

    // DEFAULT: General workout plan
    return {
      content: `💪 **Complete Workout Plan - Intermediate Level**

**Assumption:** You have access to a gym or basic equipment (dumbbells, resistance bands)
**Frequency:** 4 days per week
**Duration:** 40-50 minutes

---

**📅 WEEKLY SPLIT**

**Day 1 - UPPER BODY**
1. **Bench Press or Push-ups** - 4 sets × 10 reps
2. **Dumbbell Rows** - 4 sets × 10 each arm
3. **Overhead Press** - 3 sets × 10 reps
4. **Lat Pulldowns or Pull-ups** - 3 sets × 8-10 reps
5. **Bicep Curls** - 3 sets × 12 reps
6. **Tricep Extensions** - 3 sets × 12 reps

**Day 2 - LOWER BODY**
1. **Squats** (barbell or goblet) - 4 sets × 10 reps
2. **Romanian Deadlifts** - 3 sets × 10 reps
3. **Lunges** - 3 sets × 12 each leg
4. **Leg Curls** - 3 sets × 12 reps
5. **Calf Raises** - 4 sets × 15 reps
6. **Plank Hold** - 3 sets × 45 seconds

**Day 3 - REST or CARDIO**
• 20-30 mins moderate cardio
• OR yoga/stretching

**Day 4 - UPPER BODY (Different Focus)**
1. **Incline Dumbbell Press** - 4 sets × 10 reps
2. **Cable Rows** - 4 sets × 12 reps
3. **Lateral Raises** - 3 sets × 12 reps
4. **Face Pulls** - 3 sets × 15 reps
5. **Hammer Curls** - 3 sets × 12 reps
6. **Overhead Tricep Extension** - 3 sets × 12 reps

**Day 5 - LOWER BODY + CORE**
1. **Deadlifts** - 4 sets × 8 reps
2. **Bulgarian Split Squats** - 3 sets × 10 each leg
3. **Leg Press** - 3 sets × 12 reps
4. **Glute Bridges** - 3 sets × 15 reps
5. **Russian Twists** - 3 sets × 20 reps
6. **Hanging Leg Raises** - 3 sets × 10 reps

**Day 6 & 7 - REST**
• Active recovery (walking, swimming, yoga)

---

**Key Principles:**
✓ Warm up before each session (5-10 mins)
✓ Focus on proper form
✓ Progressive overload (add weight or reps each week)
✓ Rest 60-90 seconds between sets
✓ Cool down and stretch after

**Cardio:** Add 2-3 sessions per week (20-30 mins) on rest days or after workouts

This plan builds balanced strength and muscle. Adjust based on your goals!`,
      tone: 'professional',
      workoutData: {
        title: 'Upper Body Workout',
        duration: '40-50 min',
        calories: '380',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: 10 },
          { name: 'Dumbbell Rows', sets: 4, reps: '10 each' },
          { name: 'Overhead Press', sets: 3, reps: 10 },
          { name: 'Lat Pulldowns', sets: 3, reps: 10 },
          { name: 'Bicep Curls', sets: 3, reps: 12 },
          { name: 'Tricep Extensions', sets: 3, reps: 12 },
        ],
      },
    };
  }

  // Handle motivation requests
  if (isMotivationRequest) {
    const motivationalMessages = [
      "I hear you, and what you're feeling is completely normal. 💙 Progress isn't linear - some days are tougher than others. But here's the truth: showing up even when it's hard is what separates those who succeed from those who don't.\n\n**Remember why you started.** That reason is still valid.\n\n**Small wins matter.** Every workout completed, every healthy meal chosen, every night of good sleep - these all count.\n\n**You're stronger than you think.** The fact that you're here, asking for help, shows you haven't given up. That's real strength.\n\nLet's break this down: what's been the biggest challenge lately? Sometimes we just need to adjust the approach, not abandon the goal.",
      
      "Hey, I want you to know something important: **struggling doesn't mean failing.** 🌟\n\nEvery person you admire in fitness went through exactly what you're going through right now. The difference? They kept going.\n\n**Here's what I want you to do:**\n1. Take a deep breath\n2. Acknowledge how far you've already come\n3. Set ONE small goal for today - just one\n4. Complete it, no matter how small\n\n**Progress compounds.** One good decision leads to another. One workout builds momentum for the next.\n\nYou've got this. What's one small thing you can accomplish today to move forward?",
      
      "Listen, I need you to be as kind to yourself as you would be to a friend. 💪❤️\n\n**Some questions to reflect on:**\n• Are you getting 7-9 hours of sleep? (Recovery is crucial)\n• Is your nutrition supporting your training? (You can't out-train a bad diet)\n• Are you pushing too hard without rest? (Overtraining kills progress)\n• Are you comparing yourself to others? (Your only competition is yesterday's you)\n\n**The truth:** Fitness is a lifelong journey, not a race. There's no deadline. Some weeks you'll crush it, other weeks you'll just maintain - and that's okay.\n\n**Progress over perfection, always.**\n\nWhat would make you feel accomplished this week, even if it's something small?",
    ];

    return {
      content: motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)],
      tone: 'motivational',
    };
  }

  // Handle progress tracking
  if (isProgressRequest) {
    return {
      content: "Tracking progress is essential - it keeps you motivated and helps you adjust your plan! 📊\n\n**The BEST ways to measure progress:**\n\n1️⃣ **Body Measurements** (most accurate)\n• Chest, waist, hips, thighs, arms\n• Measure every 2 weeks in the morning\n• More reliable than the scale alone\n\n2️⃣ **Progress Photos**\n• Same lighting, same time of day, same poses\n• Weekly or biweekly\n• Visual proof when the scale doesn't budge\n\n3️⃣ **Strength Gains**\n• Can you lift more weight?\n• Can you do more reps?\n• Are exercises getting easier?\n\n4️⃣ **How Clothes Fit**\n• Often changes before scale numbers\n• Try on the same outfit monthly\n\n5️⃣ **Energy & Performance**\n• Do you feel stronger?\n• Better sleep quality?\n• Improved mood?\n\n6️⃣ **Consistency Tracking**\n• Workouts completed per week\n• Adherence to nutrition plan\n• Quality of sleep\n\n**Remember:** Muscle weighs more than fat! You can be transforming your body composition while the scale stays the same. That's actually a GOOD thing.\n\n**Don't obsess over daily weight fluctuations** - they're caused by water retention, food volume, hormones, etc.",
      tone: 'professional',
    };
  }

  // Handle goal setting
  if (isGoalSetting) {
    return {
      content: "Setting the right goals is powerful - it gives you direction and keeps you accountable! 🎯\n\n**Let's use the SMART framework:**\n\n**S - Specific**\n❌ \"Get fit\"\n✅ \"Complete 3 strength workouts per week\"\n\n**M - Measurable**\n❌ \"Lose weight\"\n✅ \"Lose 6kg of body fat\"\n\n**A - Achievable**\n❌ \"Lose 10kg in 2 weeks\" (unsafe)\n✅ \"Lose 0.5-1kg per week for 10 weeks\" (healthy)\n\n**R - Relevant**\n• Why does this goal matter to YOU?\n• How will achieving it improve your life?\n\n**T - Time-bound**\n❌ \"Someday I'll run 5km\"\n✅ \"Run 5km without stopping within 8 weeks\"\n\n**Example SMART Fitness Goals:**\n• \"Do 20 consecutive push-ups within 6 weeks\"\n• \"Attend 4 gym sessions per week for the next 3 months\"\n• \"Reduce body fat from 25% to 20% in 12 weeks\"\n• \"Deadlift my body weight within 3 months\"\n\nWhat goal are you working towards? Let's make it SMART together!",
      tone: 'professional',
    };
  }

  // Handle greetings
  if (/^(hi|hello|hey|good morning|good evening|what's up|sup)/i.test(msg)) {
    return {
      content: "Hey there! 👋 Great to connect with you!\n\nI'm your AI Fitness Coach, and I'm here to support your fitness and wellness journey. Whether you need workout plans, nutrition guidance, motivation, or just someone to help you stay accountable - I've got your back!\n\n**How can I help you today?**\n• Design a personalized workout plan\n• Create a nutrition strategy (for weight loss, maintenance, or muscle gain)\n• Track and measure progress\n• Set achievable fitness goals\n• Answer training or wellness questions\n• Provide motivation and support\n\n**Important note:** I can't provide medical advice, but I can help with fitness, nutrition, and lifestyle guidance!\n\nWhat would you like to work on?",
      tone: 'friendly',
    };
  }

  // Default response for unclear requests
  return {
    content: "I want to give you the most helpful answer possible! 😊\n\nCould you tell me a bit more about what you're looking for? Here are some things I can help with:\n\n💪 **Fitness & Training**\n• Custom workout plans (beginner to advanced)\n• Exercise form and technique\n• Training splits and schedules\n\n🥗 **Nutrition & Diet**\n• Complete meal plans (weight loss, maintenance, muscle gain)\n• Macro calculations\n• Healthy eating strategies\n\n📈 **Progress & Goals**\n• Setting SMART goals\n• Tracking measurements\n• Adjusting your plan\n\n🌟 **Motivation & Mindset**\n• Overcoming obstacles\n• Building consistency\n• Staying accountable\n\n**Note:** I cannot provide medical advice. For injuries, illnesses, or medical concerns, please consult a healthcare professional.\n\nWhat area would you like to focus on?",
    tone: 'friendly',
  };
}

// Helper function to generate contextual suggestions
export function generateSuggestions(lastMessage: string): string[] {
  const msg = lastMessage.toLowerCase();

  if (/workout|exercise/i.test(msg)) {
    return [
      'Show me a meal plan',
      'How do I track progress?',
      'I need motivation',
      'Set a new goal',
    ];
  }

  if (/nutrition|meal|food/i.test(msg)) {
    return [
      'Create a workout plan',
      'Show beginner exercises',
      'Advanced training tips',
      'Track my progress',
    ];
  }

  if (/progress|track/i.test(msg)) {
    return [
      'Update my plan',
      'Set a new goal',
      'Show workout ideas',
      'Nutrition advice',
    ];
  }

  if (/goal/i.test(msg)) {
    return [
      'Create workout plan',
      'Show meal plan',
      'Track my progress',
      'Get motivated',
    ];
  }

  // Default suggestions
  return [
    'Create workout plan',
    'Show meal plan',
    'Track progress',
    'I need motivation',
  ];
}
