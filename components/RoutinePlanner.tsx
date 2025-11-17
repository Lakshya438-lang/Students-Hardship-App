
import React, { useState } from 'react';
import { Plus, Edit, Trash2, Clock } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';
import type { TimeBlock } from '../types';

const categoryStyles = {
    'School': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'Tuition': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'Homework': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'Self-Study': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'Family Time': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    'Break': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
    'Other': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
};

const RoutinePlanner: React.FC = () => {
    const [schedule, setSchedule] = useLocalStorage<TimeBlock[]>('schedule', []);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState<TimeBlock | null>(null);

    const sortedSchedule = [...schedule].sort((a, b) => a.startTime.localeCompare(b.startTime));

    const handleAdd = () => {
        setCurrentItem(null);
        setIsModalOpen(true);
    };

    const handleEdit = (item: TimeBlock) => {
        setCurrentItem(item);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        setSchedule(prev => prev.filter(item => item.id !== id));
    };

    const handleSave = (item: Omit<TimeBlock, 'id'> & { id?: string }) => {
        if (item.id) {
            setSchedule(prev => prev.map(i => (i.id === item.id ? { ...i, ...item } : i)));
        } else {
            setSchedule(prev => [...prev, { ...item, id: Date.now().toString() }]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Daily Routine 🗓️</h2>
                <button
                    onClick={handleAdd}
                    className="flex items-center bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-focus transition-colors shadow-md"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add
                </button>
            </div>

            <div className="space-y-4">
                {sortedSchedule.length > 0 ? (
                    sortedSchedule.map(item => (
                        <div key={item.id} className="bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md animate-slide-in-up">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${categoryStyles[item.category]}`}>{item.category}</p>
                                    <h3 className="text-lg font-semibold mt-2">{item.title}</h3>
                                    <p className="text-sm text-light-subtext dark:text-dark-subtext flex items-center mt-1">
                                        <Clock className="w-4 h-4 mr-2" />
                                        {item.startTime} - {item.endTime}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button onClick={() => handleEdit(item)} className="p-2 text-light-subtext dark:text-dark-subtext hover:text-primary dark:hover:text-primary transition-colors"><Edit className="w-5 h-5" /></button>
                                    <button onClick={() => handleDelete(item.id)} className="p-2 text-light-subtext dark:text-dark-subtext hover:text-red-500 dark:hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-lg">Your schedule is empty.</p>
                        <p className="text-light-subtext dark:text-dark-subtext">Tap 'Add' to plan your day!</p>
                    </div>
                )}
            </div>

            {isModalOpen && <RoutineModal item={currentItem} onSave={handleSave} onClose={() => setIsModalOpen(false)} />}
        </div>
    );
};

const RoutineModal = ({ item, onSave, onClose }: { item: TimeBlock | null, onSave: (item: any) => void, onClose: () => void }) => {
    const [formData, setFormData] = useState({
        id: item?.id || undefined,
        title: item?.title || '',
        category: item?.category || 'Homework',
        startTime: item?.startTime || '09:00',
        endTime: item?.endTime || '10:00',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fade-in">
            <div className="bg-light-card dark:bg-dark-card p-6 rounded-lg shadow-xl w-11/12 max-w-md">
                <h3 className="text-xl font-bold mb-4">{item ? 'Edit Block' : 'Add Block'}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 rounded-md p-2" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Category</label>
                        <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 rounded-md p-2">
                            {Object.keys(categoryStyles).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium mb-1">Start Time</label>
                            <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} className="w-full bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 rounded-md p-2" required />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium mb-1">End Time</label>
                            <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} className="w-full bg-light-bg dark:bg-dark-bg border border-gray-300 dark:border-gray-600 rounded-md p-2" required />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">Cancel</button>
                        <button type="submit" className="px-4 py-2 rounded-md bg-primary text-white hover:bg-primary-focus transition-colors">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


export default RoutinePlanner;
