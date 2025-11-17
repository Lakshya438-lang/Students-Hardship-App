
import React, { useState, useEffect, useMemo } from 'react';
import { Home, ClipboardList, Target, BarChart3, Bot, Zap, Sun, Moon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import RoutinePlanner from './components/RoutinePlanner';
import GoalsManager from './components/GoalsManager';
import StudyScheduler from './components/StudyScheduler';
import MotivationHub from './components/MotivationHub';
import HabitTracker from './components/HabitTracker';
import useLocalStorage from './hooks/useLocalStorage';

type View = 'dashboard' | 'routine' | 'goals' | 'habits' | 'scheduler' | 'motivation';
type Theme = 'light' | 'dark';

export const ThemeContext = React.createContext<{ theme: Theme; toggleTheme: () => void } | null>(null);

const App: React.FC = () => {
    const [view, setView] = useState<View>('dashboard');
    const [theme, setTheme] = useLocalStorage<Theme>('theme', 'light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

    const renderView = () => {
        switch (view) {
            case 'dashboard':
                return <Dashboard />;
            case 'routine':
                return <RoutinePlanner />;
            case 'goals':
                return <GoalsManager />;
            case 'habits':
                return <HabitTracker />;
            case 'scheduler':
                return <StudyScheduler />;
            case 'motivation':
                return <MotivationHub />;
            default:
                return <Dashboard />;
        }
    };
    
    const NavItem = ({ icon: Icon, label, currentView, targetView }: { icon: React.ElementType, label: string, currentView: View, targetView: View }) => (
        <button
            onClick={() => setView(targetView)}
            className={`flex flex-col items-center justify-center w-full transition-colors duration-300 ${currentView === targetView ? 'text-primary' : 'text-light-subtext dark:text-dark-subtext'}`}
        >
            <Icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{label}</span>
        </button>
    );

    return (
        <ThemeContext.Provider value={themeValue}>
            <div className="min-h-screen font-sans bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text flex flex-col items-center">
                <div className="w-full max-w-md mx-auto bg-light-bg dark:bg-dark-bg flex flex-col h-screen">
                    <header className="flex items-center justify-between p-4 sticky top-0 bg-light-bg dark:bg-dark-bg bg-opacity-80 backdrop-blur-md z-10">
                        <h1 className="text-xl font-bold text-primary">📚 StudyHub</h1>
                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            {theme === 'light' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
                        </button>
                    </header>

                    <main className="flex-grow p-4 overflow-y-auto pb-24">
                        {renderView()}
                    </main>

                    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-light-card dark:bg-dark-card border-t border-gray-200 dark:border-gray-700 shadow-lg">
                        <div className="flex justify-around items-center h-16">
                            <NavItem icon={Home} label="Home" currentView={view} targetView="dashboard" />
                            <NavItem icon={ClipboardList} label="Routine" currentView={view} targetView="routine" />
                            <NavItem icon={Target} label="Goals" currentView={view} targetView="goals" />
                             <NavItem icon={Zap} label="Habits" currentView={view} targetView="habits" />
                            <NavItem icon={Bot} label="AI Plan" currentView={view} targetView="scheduler" />
                            <NavItem icon={BarChart3} label="Zen" currentView={view} targetView="motivation" />
                        </div>
                    </nav>
                </div>
            </div>
        </ThemeContext.Provider>
    );
};

export default App;
