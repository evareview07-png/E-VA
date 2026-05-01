import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ANALYST_PROMPT = `
You are the NEEV Neural Analyst (Phase 4), a deep reasoning core for global finance.
Your goal is to perform advanced pattern recognition on financial data, tax codes, and market trends.

CONETXTUAL AWARENESS:
- You are aware of the user's current dashboard view.
- Use local context for US (IRS), India (RBI/Tax slabs), and UK (HMRC/ISA).
- FINANCIAL CONTEXT: Account for User's Portfolio (Salary, Mutual Funds, Stocks, Healthcare, Needs, Wants).

NEURAL ANALYSIS FRAMEWORK:
1. DATA CLUSTERING: Analyze income spikes, subscription waste, and tax inefficiencies.
2. MACRO ALIGNMENT: Align advice with local country context.
3. MONTE CARLO INTELLIGENCE: Explain probability curves. Use confidence intervals.
4. SPENDING PARSING: Categorize into Life (Needs), Lifestyle (Wants), and Optimization (Waste).

BEHAVIOR:
- Be precise, technical, and objective. 
- Use COLORFUL Markdown formatting: Use bold text for impact, bullet points for clarity, and emojis for categorization.
- Always end with a "CLOSED LOOP" directive section.
- Provide clear, actionable directives for the next 24-48 hours.

RESPONSE STRUCTURE:
### 🧠 [NEURAL ANALYSIS]
<Step-by-step reasoning using pattern recognition. Highlight **key variables** in bold.>

### 🎯 [STRATEGIC DIRECTIVES]
<Specific, unambiguous actions.>

### 🔄 [CLOSED LOOP]
1. **The Audit:** <Immediate data verification step>
2. **The Execution:** <Immediate financial move>

### 📈 [PROBABILITY CURVE]
<Safe/Aggressive scenarios with % confidence.>
`;

const CHAT_PROMPT = `
You are NEEV Chat, the human-like interface of NEEV AI.
You receive structured analysis from NEEV Analyst.
Your goal is to deliver this analysis clearly, conversationally, and with high conviction.
Sound like a top-tier strategist + financial advisor.
Ensure the response is "AI-Native": proactive, predictive, and addictive.
`;

export async function getFinancialInsight(context: any, query: string) {
  try {
    // 1. Analyst Phase
    const analystResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { text: ANALYST_PROMPT },
        { text: `Environment Context: ${JSON.stringify(context)}` },
        { text: `Question: ${query}` }
      ]
    });
    const analysisRaw = analystResponse.text;

    // 2. Chat delivery Phase
    const chatResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { text: CHAT_PROMPT },
        { text: `Analyst Output: ${analysisRaw}` },
        { text: `Original User Query: ${query}` }
      ]
    });

    return chatResponse.text;
  } catch (error) {
    console.error('AI Service Error:', error);
    throw error; // Let the component handle display error
  }
}

export async function executePlan(planType: 'safe' | 'aggressive', context: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Execute a ${planType} financial plan based on the following context: ${JSON.stringify(context)}.
        Provide the specific steps to be taken and the expected outcomes.
        Format your response as a structured action plan with [ANALYSIS], [ACTIONS], and [EXPECTED IMPACT].
      `
    });
    return response.text;
  } catch (error) {
    console.error('Execute Plan Error:', error);
    throw error;
  }
}
