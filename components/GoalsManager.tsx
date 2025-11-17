
import React, { useState } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Goal } from '../types';

const GoalsManager: React.FC = () => {
    const [goals, setGoals] = useLocalStorage<Goal[]>('goals', []);
    const [newGoalText, setNewGoalText] = useState('');
    const [goalType, setGoalType] = useState<'short-term' | 'long-term'>('short-term');
    const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

    const handleAddGoal = () => {
        if (newGoalText.trim() === '') return;
        
        if (editingGoal) {
            setGoals(goals.map(g => g.id === editingGoal.id ? { ...g, text: newGoalText, type: goalType } : g));
            setEditingGoal(null);
        } else {
            const newGoal: Goal = {
                id: Date.now().toString(),
                text: newGoalText,
                type: goalType,
                completed: false,
            };
            setGoals([...goals, newGoal]);
        }
        setNewGoalText('');
    };

    const handleEdit = (goal: Goal) => {
      setNewGoalText(goal.text);
      setGoalType(goal.type);
      setEditingGoal(goal);
    }
    
    const handleDeleteGoal = (id: string) => {
        setGoals(goals.filter(goal => goal.id !== id));
    };

    const toggleGoalCompletion = (id: string) => {
        setGoals(
            goals.map(goal =>
                goal.id === id ? { ...goal, completed: !goal.completed } : goal
            )
        );
    };
    
    const shortTermGoals = goals.filter(g => g.type === 'short-term');
    const longTermGoals = goals.filter(g => g.type === 'long-term');

    const GoalItem = ({ goal }: { goal: Goal }) => (
         <div className="flex items-center bg-light-card dark:bg-dark-card p-3 rounded-lg shadow-sm animate-slide-in-up">
            <input
                type="checkbox"
                checked={goal.completed}
                onChange={() => toggleGoalCompletion(goal.id)}
                className="h-5 w-5 rounded text-primary border-gray-300 focus:ring-primary"
            />
            <span className={`ml-3 flex-grow ${goal.completed ? 'line-through text-light-subtext dark:text-dark-subtext' : ''}`}>
                {goal.text}
            </span>
            <button onClick={() => handleEdit(goal)} className="p-1 text-light-subtext hover:text-blue-500"><Edit size={16} /></button>
            <button onClick={() => handleDeleteGoal(goal.id)} className="p-1 text-light-subtext hover:text-red-500"><Trash2 size={16} /></button>
        </div>
    );

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-4">Your Goals 🎯</h2>
            <div className="bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md mb-6">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={newGoalText}
                        onChange={e => setNewGoalText(e.target.value)}
                        placeholder="e.g., Finish math chapter"
                        className="w-full bg-light-bg dark:bg-dark-bg p-2 rounded-md border-gray-300 dark:border-gray-600"
                    />
                    <button onClick={handleAddGoal} className="bg-primary text-white p-2 rounded-md hover:bg-primary-focus transition-colors">
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
                 <div className="flex gap-2 mt-2">
                    <button onClick={() => setGoalType('short-term')} className={`px-3 py-1 text-sm rounded-full ${goalType === 'short-term' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Short-term</button>
                    <button onClick={() => setGoalType('long-term')} className={`px-3 py-1 text-sm rounded-full ${goalType === 'long-term' ? 'bg-secondary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Long-term</button>
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold mb-3 text-primary">Short-Term Goals</h3>
                    <div className="space-y-2">
                        {shortTermGoals.length > 0 ? shortTermGoals.map(goal => <GoalItem key={goal.id} goal={goal} />) : <p className="text-light-subtext dark:text-dark-subtext">No short-term goals yet.</p>}
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-3 text-secondary">Long-Term Goals</h3>
                    <div className="space-y-2">
                        {longTermGoals.length > 0 ? longTermGoals.map(goal => <GoalItem key={goal.id} goal={goal} />) : <p className="text-light-subtext dark:text-dark-subtext">No long-term goals yet.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GoalsManager;
