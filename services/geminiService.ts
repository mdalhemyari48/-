import { GoogleGenAI } from "@google/genai";
import { Task, Department } from '../types';

if (!process.env.API_KEY) {
    console.error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const generateContent = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "عذرًا، حدث خطأ أثناء الاتصال بمساعد الذكاء الاصطناعي. يرجى المحاولة مرة أخرى لاحقًا.";
    }
};

export const getDailyBriefing = async (tasks: Task[]): Promise<string> => {
    const today = new Date().toISOString().split('T')[0];
    const todaysTasks = tasks.filter(t => t.dueDate === today && t.status !== 'مكتملة');

    if (todaysTasks.length === 0) {
        return "لا توجد مهام مستحقة اليوم. يوم رائع للمهام الاستراتيجية!";
    }

    const taskList = todaysTasks.map(t => `- "${t.title}" (القسم: ${t.department}, الأولوية: ${t.priority})`).join('\n');

    const prompt = `
      أنت مساعد تنفيذي ذكي. قم بإعداد ملخص صباحي للمدير التنفيذي بناءً على المهام المستحقة اليوم.
      ركز على أهم 3 مهام واشرح لماذا هي حاسمة. كن موجزًا ومهنيًا.
      
      مهام اليوم:
      ${taskList}
    `;
    return generateContent(prompt);
};

export const getDelegationSuggestion = async (taskTitle: string, taskDescription: string, departments: Department[]): Promise<string> => {
    const prompt = `
      كمدير تنفيذي، أحتاج إلى تفويض مهمة جديدة. بناءً على عنوان المهمة ووصفها، أي قسم هو الأنسب لها؟
      اشرح المنطق وراء توصيتك.
      
      عنوان المهمة: "${taskTitle}"
      وصف المهمة: "${taskDescription}"
      
      الأقسام المتاحة: ${departments.join(', ')}
    `;
    return generateContent(prompt);
};

export const getPrioritizationSuggestion = async (tasks: Task[]): Promise<string> => {
    const pendingTasks = tasks.filter(t => t.status !== 'مكتملة');
    if (pendingTasks.length < 2) {
        return "لا توجد مهام كافية لتحديد الأولويات. ركز على المهمة الحالية!";
    }

    const taskList = pendingTasks.map(t => `- "${t.title}" (القسم: ${t.department}, الأولوية الحالية: ${t.priority}, تاريخ الاستحقاق: ${t.dueDate})`).join('\n');
    
    const prompt = `
      كمستشار استراتيجي، قم بتحليل قائمة المهام التالية للمدير التنفيذي.
      اقترح ترتيبًا جديدًا للأولويات لمواءمة أفضل مع الأهداف الاستراتيجية.
      قدم أهم 3 أولويات مع تبرير واضح ومقنع لكل منها.
      
      قائمة المهام:
      ${taskList}
    `;
    return generateContent(prompt);
};