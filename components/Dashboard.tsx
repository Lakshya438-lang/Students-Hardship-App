
import React from 'react';
import { Award, CheckCircle, Clock } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { Goal, Habit, TimeBlock } from '../types';

const Dashboard: React.FC = () => {
    const [goals] = useLocalStorage<Goal[]>('goals', []);
    const [habits] = useLocalStorage<Habit[]>('habits', []);
    const [schedule] = useLocalStorage<TimeBlock[]>('schedule', []);
    
    const completedGoals = goals.filter(g => g.completed).length;
    const totalGoals = goals.length;
    const goalCompletionRate = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;

    const highestStreak = habits.reduce((max, habit) => habit.streak > max ? habit.streak : max, 0);

    const totalStudyTime = schedule
        .filter(block => block.category === 'Self-Study' || block.category === 'Homework')
        .reduce((total, block) => {
            const [startH, startM] = block.startTime.split(':').map(Number);
            const [endH, endM] = block.endTime.split(':').map(Number);
            const duration = (endH * 60 + endM) - (startH * 60 + startM);
            return total + duration;
        }, 0);

    const StatCard = ({ icon: Icon, value, label, color }: { icon: React.ElementType, value: string | number, label: string, color: string }) => (
        <div className="bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md flex items-center space-x-4 animate-fade-in">
            <div className={`p-3 rounded-full ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
                <p className="text-2xl font-bold text-light-text dark:text-dark-text">{value}</p>
                <p className="text-sm text-light-subtext dark:text-dark-subtext">{label}</p>
            </div>
        </div>
    );
    
    const QuickAction = ({ label, emoji }: { label: string, emoji: string }) => (
      <button className="flex-1 text-center bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-all transform hover:scale-105">
        <span className="text-3xl">{emoji}</span>
        <p className="mt-2 text-sm font-semibold">{label}</p>
      </button>
    );

    return (
        <div className="space-y-6">
            <div className="text-center animate-slide-in-up">
                <h2 className="text-2xl font-bold">Welcome Back! ✨</h2>
                <p className="text-light-subtext dark:text-dark-subtext">Ready to crush your goals today?</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard icon={Clock} value={`${Math.floor(totalStudyTime/60)}h ${totalStudyTime%60}m`} label="Study Time Today" color="bg-blue-500" />
                <StatCard icon={CheckCircle} value={`${goalCompletionRate}%`} label="Goals Completed" color="bg-green-500" />
                <StatCard icon={Award} value={highestStreak} label="Best Streak" color="bg-yellow-500" />
            </div>
            
            <div className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-lg font-semibold mb-3">Today's Focus</h3>
              <div className="bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md">
                {schedule.length > 0 ? (
                  <ul className="space-y-2">
                    {schedule.slice(0, 3).map(item => (
                       <li key={item.id} className="flex items-center text-sm">
                         <span className="font-semibold">{item.startTime}</span>
                         <span className="mx-2 text-light-subtext dark:text-dark-subtext">-</span>
                         <span>{item.title}</span>
                       </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-center text-light-subtext dark:text-dark-subtext">No routine planned yet. Let's add some! 🚀</p>
                )}
              </div>
            </div>

            <div className="animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
              <div className="flex gap-4">
                 <QuickAction label="New Goal" emoji="🎯" />
                 <QuickAction label="Add Habit" emoji="🔁" />
                 <QuickAction label="AI Plan" emoji="🤖" />
              </div>
            </div>

        </div>
    );
};

export default Dashboard;
