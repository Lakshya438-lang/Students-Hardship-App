
import React, { useState, useEffect } from 'react';
import { Award, RefreshCw } from 'lucide-react';
import { getMotivationalQuote } from '../services/geminiService';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Goal, Habit } from '../types';

const badges = [
    { id: 'goals_1', name: 'Goal Starter', emoji: '🎯', description: 'Complete your first goal', condition: (g: Goal[]) => g.filter(goal => goal.completed).length >= 1 },
    { id: 'goals_5', name: 'Goal Getter', emoji: '🏆', description: 'Complete 5 goals', condition: (g: Goal[]) => g.filter(goal => goal.completed).length >= 5 },
    { id: 'streak_3', name: 'On Fire!', emoji: '🔥', description: 'Achieve a 3-day habit streak', condition: (_g: Goal[], h: Habit[]) => h.some(habit => habit.streak >= 3) },
    { id: 'streak_7', name: 'Consistency King', emoji: '👑', description: 'Achieve a 7-day habit streak', condition: (_g: Goal[], h: Habit[]) => h.some(habit => habit.streak >= 7) },
    { id: 'planner', name: 'Planner Pro', emoji: '✍️', description: 'Add 5 items to your routine', condition: (_g: Goal[], h: Habit[], s: any[]) => s.length >= 5 },
];

const MotivationHub: React.FC = () => {
    const [quote, setQuote] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [goals] = useLocalStorage<Goal[]>('goals', []);
    const [habits] = useLocalStorage<Habit[]>('habits', []);
    const [schedule] = useLocalStorage('schedule', []);
    
    const fetchQuote = async () => {
        setIsLoading(true);
        const newQuote = await getMotivationalQuote();
        setQuote(newQuote);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    const earnedBadges = badges.filter(badge => badge.condition(goals, habits, schedule));

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-4">Zen Zone 🧘</h2>
                <div className="bg-light-card dark:bg-dark-card p-6 rounded-xl shadow-md relative">
                    {isLoading ? (
                        <p className="text-center text-light-subtext dark:text-dark-subtext">Fetching inspiration...</p>
                    ) : (
                        <blockquote className="text-lg italic text-center">
                           "{quote}"
                        </blockquote>
                    )}
                     <button onClick={fetchQuote} disabled={isLoading} className="absolute top-3 right-3 p-2 text-light-subtext dark:text-dark-subtext hover:text-primary rounded-full transition-colors">
                        <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4">Your Badges 🎖️</h2>
                <div className="grid grid-cols-3 gap-4">
                    {badges.map(badge => {
                        const isEarned = earnedBadges.some(eb => eb.id === badge.id);
                        return (
                            <div key={badge.id} className={`p-4 rounded-xl text-center border-2 ${isEarned ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900/50' : 'border-dashed border-gray-300 dark:border-gray-600'}`}>
                                <div className={`text-4xl transition-transform duration-500 ${isEarned ? 'grayscale-0 scale-100' : 'grayscale scale-90'}`}>{badge.emoji}</div>
                                <p className={`font-semibold mt-2 text-sm ${isEarned ? 'text-light-text dark:text-dark-text' : 'text-light-subtext dark:text-dark-subtext'}`}>{badge.name}</p>
                                {!isEarned && <p className="text-xs text-light-subtext dark:text-dark-subtext">{badge.description}</p>}
                            </div>
                        );
                    })}
                </div>
            </div>
            
        </div>
    );
};

export default MotivationHub;
