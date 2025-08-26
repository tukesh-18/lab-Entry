import { useEffect, useState } from "react";
import { Lock, CheckCircle } from 'lucide-react';


const UnlockAnimation = ({ onComplete }) => {
    // Animation stage state
    const [stage, setStage] = useState('initial');

    // Animation sequence effect
    useEffect(() => {
        // Stage 1: Initial state (500ms delay)
        const timer1 = setTimeout(() => setStage('unlocking'), 500);

        // Stage 2: Unlocking state (1500ms total)
        const timer2 = setTimeout(() => setStage('opening'), 1500);

        // Stage 3: Complete animation and trigger callback
        const timer3 = setTimeout(() => onComplete(), CONFIG.ANIMATION_DURATION);

        // Cleanup timers on unmount
        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, [onComplete]);

    const CONFIG = {
        // Login credentials (hardcoded for demo)
        CREDENTIALS: { username: 'admin', password: 'lab123' },

        // Time allocation in milliseconds (10 minutes)
        ALLOCATED_TIME: 10 * 60 * 1000,

        // Animation duration for unlock sequence
        ANIMATION_DURATION: 2000,
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 flex items-center justify-center">
            <div className="text-center">
                {/* Animated center circle */}
                <div className="relative">
                    <div className={`w-32 h-32 mx-auto mb-8 rounded-full border-4 transition-all duration-1000 ${stage === 'initial' ? 'border-yellow-500 bg-yellow-500/20' :
                            stage === 'unlocking' ? 'border-green-500 bg-green-500/20 scale-110' :
                                'border-green-400 bg-green-400/30 scale-125'
                        }`}>
                        {/* Icon based on animation stage */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            {stage === 'initial' && <Lock className="w-12 h-12 text-yellow-400" />}
                            {stage === 'unlocking' && (
                                <div className="w-8 h-8 border-3 border-green-400/30 border-t-green-400 rounded-full animate-spin" />
                            )}
                            {stage === 'opening' && <CheckCircle className="w-12 h-12 text-green-400" />}
                        </div>
                    </div>
                </div>

                {/* Status text and progress bar */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">
                        {stage === 'initial' && 'Verifying Access...'}
                        {stage === 'unlocking' && 'Access Granted'}
                        {stage === 'opening' && 'Welcome to the Lab'}
                    </h2>

                    {/* Animated progress bar */}
                    <div className="flex justify-center">
                        <div className={`h-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-full transition-all duration-1000 ${stage === 'initial' ? 'w-16' :
                                stage === 'unlocking' ? 'w-32' :
                                    'w-48'
                            }`} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UnlockAnimation;