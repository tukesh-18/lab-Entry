import { useEffect, useState } from "react";
import { Clock, LogOut, AlertCircle } from 'lucide-react';


const LabInterface = ({ timeLeft, onExit, isTimeExpired }) => {
    // Current time state for display
    const [currentTime, setCurrentTime] = useState(new Date());

    // Update current time every second
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Determine timer color based on remaining time
    const getTimeColor = () => {
        const minutes = Math.floor(timeLeft / 60000);
        if (minutes <= 1) return 'text-red-400';   // Critical: <= 1 minute
        if (minutes <= 3) return 'text-yellow-400'; // Warning: <= 3 minutes
        return 'text-green-400';                    // Normal: > 3 minutes
    };

    const formatTime = (milliseconds) => {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
            <div className="max-w-4xl mx-auto">

                {/* Header with timer and exit button */}
                <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 mb-6 border border-slate-700">
                    <div className="flex items-center justify-between">
                        {/* Lab title and current time */}
                        <div>
                            <h1 className="text-2xl font-bold text-white mb-1">Laboratory Control Panel</h1>
                            <p className="text-slate-400">Session Active • {currentTime.toLocaleTimeString()}</p>
                        </div>

                        {/* Timer display and exit button */}
                        <div className="flex items-center gap-6">
                            {/* Countdown timer */}
                            <div className="text-center">
                                <div className={`text-3xl font-mono font-bold ${getTimeColor()}`}>
                                    {formatTime(timeLeft)}
                                </div>
                                <div className="text-xs text-slate-400 flex items-center gap-1 justify-center mt-1">
                                    <Clock className="w-3 h-3" />
                                    Time Remaining
                                </div>
                            </div>

                            {/* Exit button */}
                            <button
                                onClick={onExit}
                                className="px-6 py-3 bg-red-600/80 hover:bg-red-600 text-white font-medium rounded-lg transition-all duration-200 flex items-center gap-2"
                            >
                                <LogOut className="w-4 h-4" />
                                Exit Lab
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* System Status Panel */}
                    <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700">
                        <h3 className="text-xl font-semibold text-white mb-4">System Status</h3>
                        <div className="space-y-4">
                            {/* Status items */}
                            <div className="flex items-center justify-between py-2 border-b border-slate-700">
                                <span className="text-slate-300">Lab Environment</span>
                                <span className="text-green-400 font-medium">Optimal</span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-slate-700">
                                <span className="text-slate-300">Safety Systems</span>
                                <span className="text-green-400 font-medium">Active</span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-slate-700">
                                <span className="text-slate-300">Equipment Status</span>
                                <span className="text-blue-400 font-medium">Ready</span>
                            </div>
                            <div className="flex items-center justify-between py-2">
                                <span className="text-slate-300">Session Time</span>
                                <span className={`font-medium ${getTimeColor()}`}>
                                    {Math.ceil(timeLeft / 60000)} min left
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Activity Log Panel */}
                    <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700">
                        <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
                        <div className="space-y-3">
                            {/* Activity entries */}
                            <div className="p-3 bg-slate-700/50 rounded-lg">
                                <div className="text-sm text-slate-300">Lab access granted</div>
                                <div className="text-xs text-slate-500 mt-1">{currentTime.toLocaleString()}</div>
                            </div>
                            <div className="p-3 bg-slate-700/50 rounded-lg">
                                <div className="text-sm text-slate-300">Safety protocols initialized</div>
                                <div className="text-xs text-slate-500 mt-1">System startup</div>
                            </div>
                            <div className="p-3 bg-slate-700/50 rounded-lg">
                                <div className="text-sm text-slate-300">Environmental controls active</div>
                                <div className="text-xs text-slate-500 mt-1">All systems nominal</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Low time warning */}
                {timeLeft <= 60000 && !isTimeExpired && (
                    <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                            <div>
                                <h4 className="text-red-400 font-semibold">Warning: Session Ending Soon</h4>
                                <p className="text-red-300 text-sm mt-1">
                                    Your lab session will end in less than 1 minute. Please save your work and prepare to exit.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


export default LabInterface;