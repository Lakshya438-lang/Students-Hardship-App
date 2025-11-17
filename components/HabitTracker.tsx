
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Zap } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Habit } from '../types';

const defaultHabits: Habit[] = [
    { id: '1', name: 'Sleep 8 hours', emoji: '😴', streak: 0, lastCompleted: null },
    { id: '2', name: 'Exercise', emoji: '💪', streak: 0, lastCompleted: null },
    { id: '3', name: 'Revise', emoji: '📚', streak: 0, lastCompleted: null },
    { id: '4', name: 'Read a book', emoji: '📖', streak: 0, lastCompleted: null },
];

const HabitTracker: React.FC = () => {
    const [habits, setHabits] = useLocalStorage<Habit[]>('habits', defaultHabits);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    // Reset streaks if a day is missed
    useEffect(() => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        const updatedHabits = habits.map(habit => {
            if (habit.lastCompleted && habit.lastCompleted < yesterdayStr) {
                return { ...habit, streak: 0 };
            }
            return habit;
        });
        setHabits(updatedHabits);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleToggleHabit = (id: string) => {
        setHabits(habits.map(habit => {
            if (habit.id === id) {
                const isCompletedToday = habit.lastCompleted === today;
                if (isCompletedToday) {
                    // Un-completing
                    const yesterday = new Date();
                    yesterday.setDate(yesterday.getDate() - 1);
                    return { ...habit, streak: Math.max(0, habit.streak - 1), lastCompleted: null };
                } else {
                    // Completing
                    return { ...habit, streak: habit.streak + 1, lastCompleted: today };
                }
            }
            return habit;
        }));
    };
    
    const handleAddHabit = (name: string, emoji: string) => {
        const newHabit: Habit = {
            id: Date.now().toString(),
            name,
            emoji,
            streak: 0,
            lastCompleted: null
        };
        setHabits([...habits, newHabit]);
        setIsModalOpen(false);
    };
    
    const handleDeleteHabit = (id: string) => {
        setHabits(habits.filter(h => h.id !== id));
    };

    return (
        <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Habit Tracker 🔁</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-focus transition-colors shadow-md"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    New
                </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {habits.map(habit => (
                    <div key={habit.id} className="relative bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md text-center animate-slide-in-up">
                        <button onClick={() => handleDeleteHabit(habit.id)} className="absolute top-2 right-2 p-1 text-light-subtext dark:text-dark-subtext hover:text-red-500">
                           <Trash2 size={16} />
                        </button>
                        <div
                            onClick={() => handleToggleHabit(habit.id)}
                            className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center text-4xl cursor-pointer transition-all duration-300 ${habit.lastCompleted === today ? 'bg-green-100 dark:bg-green-900 scale-110' : 'bg-gray-100 dark:bg-gray-700'}`}
                        >
                            {habit.emoji}
                        </div>
                        <p className="font-semibold mt-3">{habit.name}</p>
                        <div className="flex items-center justify-center mt-1 text-yellow-500">
                            <Zap className="w-4 h-4" />
                            <span className="ml-1 font-bold">{habit.streak}</span>
                        </div>
                    </div>
                ))}
            </div>
            {isModalOpen && <AddHabitModal onAdd={handleAddHabit} onClose={() => setIsModalOpen(false)} />}
        </div>
    );
};

const AddHabitModal = ({ onAdd, onClose }: { onAdd: (name: string, emoji: string) => void, onClose: () => void }) => {
    const [name, setName] = useState('');
    const [emoji, setEmoji] = useState('💡');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onAdd(name, emoji);
        }
    };

    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fade-in">
            <div className="bg-light-card dark:bg-dark-card p-6 rounded-lg shadow-xl w-11/12 max-w-md">
                <h3 className="text-xl font-bold mb-4">Add New Habit</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium mb-1">Emoji</label>
                        <input type="text" value={emoji} onChange={(e) => setEmoji(e.target.value)} maxLength={2} className="w-full bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 rounded-md p-2 text-2xl text-center" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Habit Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 rounded-md p-2" required />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">Cancel</button>
                        <button type="submit" className="px-4 py-2 rounded-md bg-primary text-white hover:bg-primary-focus transition-colors">Add Habit</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


export default HabitTracker;
