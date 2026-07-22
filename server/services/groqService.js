const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const MODEL = 'llama-3.3-70b-versatile';

async function chat(systemPrompt, userMessage) {
  const completion = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ],
    model: MODEL,
    temperature: 0.7,
    max_tokens: 2048,
    response_format: { type: 'json_object' }
  });
  return JSON.parse(completion.choices[0]?.message?.content || '{}');
}

async function chatFreeform(messages) {
  const completion = await groq.chat.completions.create({
    messages,
    model: MODEL,
    temperature: 0.8,
    max_tokens: 1024
  });
  return completion.choices[0]?.message?.content || '';
}

// ─── Career Profile Analysis ───
async function analyzeCareerProfile(profile) {
  const systemPrompt = `You are PathFinder AI, an expert career counselor and skills analyst. 
Analyze the student's profile and return a JSON response with EXACTLY this structure:
{
  "readinessScore": <number 0-100>,
  "strengths": ["skill1", "skill2", ...],
  "weaknesses": ["skill1", "skill2", ...],
  "summary": "<2-3 paragraph detailed analysis>",
  "skillGap": <number 0-100 representing gap percentage>,
  "careerMatches": [
    {
      "title": "<career title>",
      "matchScore": <number 0-100>,
      "reason": "<why this career fits>",
      "salaryRange": "<salary range like ₹6-10 LPA or $60K-90K>"
    }
  ]
}
Provide exactly 3 career matches. Be encouraging but honest. The readiness score should reflect how prepared they are for their career goal.`;

  const userMessage = `Student Profile:
- Name: ${profile.name || 'Student'}
- Education: ${profile.education || 'Not specified'} in ${profile.degree || 'Not specified'}
- Institution: ${profile.institution || 'Not specified'}
- Year: ${profile.year || 'Not specified'}
- GPA: ${profile.gpa || 'Not specified'}
- Current Skills: ${(profile.skills || []).join(', ') || 'None listed'}
- Interests: ${(profile.interests || []).join(', ') || 'Not specified'}
- Career Goal: ${profile.careerGoal || 'Not specified'}
- Projects: ${(profile.projects || []).map(p => `${p.title} (${(p.techStack || []).join(', ')})`).join('; ') || 'None listed'}

Analyze this profile thoroughly.`;

  return await chat(systemPrompt, userMessage);
}

// ─── Skill Gap Analysis ───
async function generateSkillGapAnalysis(userSkills, targetCareer) {
  const systemPrompt = `You are PathFinder AI. Analyze the skill gap between a student's current skills and what's required for their target career.
Return JSON with EXACTLY this structure:
{
  "currentSkills": [{"name": "skill", "proficiency": <0-100>}],
  "requiredSkills": [{"name": "skill", "importance": <0-100>}],
  "gapPercentage": <number 0-100>,
  "priorityOrder": ["skill1", "skill2", ...],
  "recommendations": ["recommendation1", "recommendation2", ...]
}`;

  const userMessage = `Current Skills: ${userSkills.join(', ')}
Target Career: ${targetCareer}`;

  return await chat(systemPrompt, userMessage);
}

// ─── Course Recommendations ───
async function generateCourseRecommendations(profile, courses) {
  const courseList = courses.map(c => `- ${c.title} (${c.category}, ${c.difficulty}, Skills: ${c.skills.join(', ')})`).join('\n');
  
  const systemPrompt = `You are PathFinder AI. Based on the student profile, rank the available courses by relevance.
Return JSON with EXACTLY this structure:
{
  "recommendations": [
    {
      "courseTitle": "<exact course title>",
      "matchScore": <number 0-100>,
      "reason": "<personalized reason why this course fits>",
      "estimatedCompletion": "<realistic time estimate>"
    }
  ]
}
Rank ALL courses. Put the best match first.`;

  const userMessage = `Student Profile:
- Skills: ${(profile.skills || []).join(', ')}
- Career Goal: ${profile.careerGoal || 'Not specified'}
- Interests: ${(profile.interests || []).join(', ')}
- Education: ${profile.degree || 'Not specified'}

Available Courses:
${courseList}`;

  return await chat(systemPrompt, userMessage);
}

// ─── AI Mentor Chat ───
async function mentorChat(message, conversationHistory, userContext) {
  const systemPrompt = `You are PathFinder AI Mentor, a friendly and knowledgeable tech career advisor embedded in a learning platform. 

Student Context:
- Career Goal: ${userContext.careerGoal || 'Not set'}
- Current Skills: ${(userContext.skills || []).join(', ') || 'None listed'}
- Currently Learning: ${userContext.currentCourse || 'Not enrolled yet'}
- Progress: ${userContext.progress || 0}%

Guidelines:
- Be concise but helpful (2-3 paragraphs max)
- Use examples when explaining concepts
- Encourage the student
- If asked about topics outside tech/career, gently redirect
- Use emojis sparingly for friendliness`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...conversationHistory.slice(-10),
    { role: 'user', content: message }
  ];

  return await chatFreeform(messages);
}

module.exports = {
  analyzeCareerProfile,
  generateSkillGapAnalysis,
  generateCourseRecommendations,
  mentorChat
};
