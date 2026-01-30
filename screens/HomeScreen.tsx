import React, { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { StudyRecord } from '../types';
import { getHistory, resetProgress } from '../services/storageService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface HomeScreenProps {
  onStart: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  const [history, setHistory] = useState<StudyRecord[]>([]);

  useEffect(() => {
    // Load last 7 sessions
    const allRecords = getHistory();
    setHistory(allRecords.slice(-7));
  }, []);

  // Format data for Recharts
  const chartData = history.map((rec, index) => ({
    name: `第 ${index + 1} 天`,
    score: rec.score,
    passed: rec.isPassed
  }));

  return (
    <div className="flex flex-col h-full p-8 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-sage-700 mb-2">ZenVocab</h1>
        <p className="text-text-main opacity-80">每日静心，精通词汇。</p>
      </header>

      <section className="bg-white rounded-3xl p-6 shadow-sm mb-8 border border-sage-100">
        <h2 className="text-lg font-semibold text-sage-700 mb-4">学习记录</h2>
        {history.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-gray-400 italic">
            暂无学习记录
          </div>
        ) : (
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" hide />
                <YAxis hide domain={[0, 100]} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="score" radius={[4, 4, 4, 4]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.passed ? '#8DA399' : '#D88C8C'} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <div className="flex-1 flex flex-col justify-end space-y-4">
        <Button onClick={onStart} className="w-full py-4 text-lg shadow-lg shadow-sage-300/50">
          开始今日学习
        </Button>
        <p className="text-center text-xs text-gray-400">
          *测试达到60分及以上才能保存进度。
        </p>
        
        {/* Debug Button - Usually hidden in prod */}
        <button 
          onClick={() => { resetProgress(); window.location.reload(); }}
          className="text-xs text-gray-300 hover:text-red-400 mt-4"
        >
          重置数据 (调试)
        </button>
      </div>
    </div>
  );
};