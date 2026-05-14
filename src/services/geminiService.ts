import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function getSpeakingSuggestion(task: 'intro' | 'task1' | 'task2' | 'task3', prompt: string, options?: string[]) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const taskPrompts: Record<string, string> = {
    intro: `Provide a complete, professional sample for a self-introduction based on this script: ${prompt}. Fill in placeholders with realistic student info.`,
    task1: `Analyze these 5 sentences for an English Speaking exam: ${prompt}. For each sentence: 
            1. Mark Rising (↗) or Falling (↘) intonation at the end.
            2. Bold the words that should be stressed.
            3. Explain why (e.g., Yes/No question, Statement, Wh-question).`,
    task2: `Situation: ${prompt}. Given options: ${options?.join(', ')}. Provide a clear choice and explain why with at least 2 strong arguments.`,
    task3: `Topic Discussion: "${prompt}". Provide a full speech structured with Introduction, Development (2-3 points), and Conclusion using linking words.`
  };

  const systemPrompt = `You are a professional IELTS and EN23 Speaking Coach.
  Provide a model answer in Vietnamese and English.
  Format your response clearly using Markdown:
  1. **Bài mẫu / Phân tích (English)**
  2. **Dịch nghĩa / Giải thích (Vietnamese)**
  3. **Vocabulary & Tips**: 3-5 key takeaways.`;

  try {
    const result = await model.generateContent([systemPrompt, taskPrompts[task]]);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Lỗi khi lấy gợi ý. Vui lòng thử lại sau.";
  }
}
