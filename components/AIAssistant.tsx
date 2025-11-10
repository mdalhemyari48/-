import React, { useState } from 'react';
import { Task, Department } from '../types';
import { getDelegationSuggestion, getPrioritizationSuggestion } from '../services/geminiService';
import { AIBrainIcon } from './icons';

interface AIAssistantProps {
  tasks: Task[];
  departments: Department[];
}

type AIMode = 'prioritize' | 'delegate';

const AIAssistant: React.FC<AIAssistantProps> = ({ tasks, departments }) => {
  const [mode, setMode] = useState<AIMode>('prioritize');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');

  const handleGenerate = async () => {
    setIsLoading(true);
    setResponse('');
    let result = '';
    if (mode === 'prioritize') {
      result = await getPrioritizationSuggestion(tasks);
    } else if (mode === 'delegate' && taskTitle) {
      result = await getDelegationSuggestion(taskTitle, taskDescription, departments);
    }
    setResponse(result);
    setIsLoading(false);
  };

  const modeClasses = (currentMode: AIMode) => 
    `px-4 py-2 rounded-md transition-colors text-sm font-medium ${
      mode === currentMode
        ? 'bg-blue-600 text-white'
        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
    }`;
    
  const SkeletonLoader = () => (
    <div className="animate-pulse">
        <div className="h-5 bg-gray-700 rounded w-1/3 mb-4"></div>
        <div className="space-y-3">
            <div className="h-3 bg-gray-700 rounded w-full"></div>
            <div className="h-3 bg-gray-700 rounded w-5/6"></div>
            <div className="h-3 bg-gray-700 rounded w-full"></div>
            <div className="h-3 bg-gray-700 rounded w-3/4"></div>
        </div>
    </div>
  );

  return (
    <div className="bg-gray-800/50 rounded-lg p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <AIBrainIcon className="w-8 h-8 text-blue-400"/>
        <h2 className="text-2xl font-bold text-white">مساعد الذكاء الاصطناعي الاستراتيجي</h2>
      </div>

      <div className="flex gap-4 mb-4">
        <button onClick={() => setMode('prioritize')} className={modeClasses('prioritize')}>
          اقتراح أولويات
        </button>
        <button onClick={() => setMode('delegate')} className={modeClasses('delegate')}>
          اقتراح تفويض
        </button>
      </div>

      {mode === 'delegate' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="عنوان المهمة"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="وصف موجز للمهمة (اختياري)"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      <button
        onClick={handleGenerate}
        disabled={isLoading || (mode === 'delegate' && !taskTitle)}
        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
      >
        {isLoading ? '... جارٍ التفكير' : 'تحليل'}
      </button>

      {(isLoading || response) && (
        <div className="mt-6 bg-gray-900 rounded p-4 border border-gray-700 min-h-[120px]">
           {isLoading ? (
             <SkeletonLoader />
           ) : (
            <>
              <h3 className="font-bold text-lg mb-2 text-blue-300">توصية المساعد:</h3>
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: response.replace(/\n/g, '<br />') }}></div>
            </>
           )}
        </div>
      )}
    </div>
  );
};

export default AIAssistant;