
import React, { useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { generateStudySchedule } from '../services/geminiService';
import type { StudyScheduleItem } from '../types';

const Loader: React.FC = () => (
    <div className="flex flex-col items-center justify-center space-y-2">
        <Bot className="w-10 h-10 text-primary animate-bounce" />
        <p className="text-light-subtext dark:text-dark-subtext">AI is crafting your perfect schedule...</p>
    </div>
);

const StudyScheduler: React.FC = () => {
    const [formData, setFormData] = useState({
        subjects: 'Math, Physics, English',
        weakTopics: 'Calculus, Thermodynamics',
        examDate: '',
        studyHours: '3 hours on weekdays, 5 hours on weekends'
    });
    const [schedule, setSchedule] = useState<StudyScheduleItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setSchedule([]);
        try {
            const result = await generateStudySchedule(
                formData.subjects,
                formData.weakTopics,
                formData.examDate,
                formData.studyHours
            );
            setSchedule(result);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const DaySchedule = ({ day, items }: { day: string, items: StudyScheduleItem[] }) => (
        <div className="mb-4">
            <h4 className="text-lg font-bold text-primary mb-2">{day}</h4>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <div key={index} className="bg-light-card dark:bg-dark-card p-3 rounded-lg shadow-sm">
                        <p className="font-semibold">{item.subject}: <span className="font-normal">{item.topic}</span></p>
                        <p className="text-sm text-light-subtext dark:text-dark-subtext">{item.timeSlot}</p>
                        <p className="text-sm mt-1">📝 {item.notes}</p>
                    </div>
                ))}
            </div>
        </div>
    );

    const groupedSchedule = schedule.reduce((acc, item) => {
        (acc[item.day] = acc[item.day] || []).push(item);
        return acc;
    }, {} as Record<string, StudyScheduleItem[]>);

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-4">AI Study Planner 🤖</h2>
            <form onSubmit={handleSubmit} className="space-y-4 bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md mb-6">
                <div>
                    <label className="block text-sm font-medium mb-1">Subjects</label>
                    <input type="text" name="subjects" value={formData.subjects} onChange={handleChange} className="w-full bg-light-bg dark:bg-dark-bg border-gray-300 dark:border-gray-600 rounded-md p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Weak Topics (focus areas)</label>
                    <input type="text" name="weakTopics" value={formData.weakTopics} onChange={handleChange} className="w-full bg-light-bg dark:bg-dark-bg border-gray-300 dark:border-gray-600 rounded-md p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Upcoming Exam Date</label>
                    <input type="date" name="examDate" value={formData.examDate} onChange={handleChange} className="w-full bg-light-bg dark:bg-dark-bg border-gray-300 dark:border-gray-600 rounded-md p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Available Study Hours</label>
                    <textarea name="studyHours" value={formData.studyHours} onChange={handleChange} rows={2} className="w-full bg-light-bg dark:bg-dark-bg border-gray-300 dark:border-gray-600 rounded-md p-2" />
                </div>
                <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-focus transition-colors disabled:bg-opacity-50">
                    <Sparkles className="w-5 h-5 mr-2" />
                    {isLoading ? 'Generating...' : 'Generate Plan'}
                </button>
            </form>

            {isLoading && <Loader />}
            {error && <p className="text-red-500 text-center">{error}</p>}
            
            {schedule.length > 0 && (
                <div className="animate-fade-in">
                    <h3 className="text-xl font-bold mb-4">Your 7-Day AI-Powered Schedule</h3>
                    {Object.entries(groupedSchedule).map(([day, items]) => (
                        <DaySchedule key={day} day={day} items={items} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default StudyScheduler;
