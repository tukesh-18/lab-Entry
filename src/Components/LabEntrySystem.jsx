import { useCallback, useEffect, useState } from "react";
import LoginForm from "./LoginForm.jsx";
import UnlockAnimation from "./UnlockAnimation.jsx";
import TimeExpiredMessage from "./TimeExpiredMessage.jsx";
import LabInterface from "./LabInterface.jsx";
const CONFIG = {
  // Login credentials (hardcoded for demo)
  CREDENTIALS: { username: 'admin', password: 'lab123' },
  
  // Time allocation in milliseconds (10 minutes)
  ALLOCATED_TIME: 10 * 60 * 1000,
  
  // Animation duration for unlock sequence
  ANIMATION_DURATION: 2000,
};

const useTimer = (initialTime, onTimeout) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isActive, setIsActive] = useState(false);

  // Timer effect - runs every second when active
  useEffect(() => {
    let interval = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          const newTime = prevTime - 1000;
          if (newTime <= 0) {
            setIsActive(false);
            onTimeout(); // Trigger timeout callback
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }

    // Cleanup interval on unmount or when dependencies change
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, onTimeout]);

  // Timer control functions
  const startTimer = useCallback(() => setIsActive(true), []);
  const pauseTimer = useCallback(() => setIsActive(false), []);
  const resetTimer = useCallback(() => {
    setTimeLeft(initialTime);
    setIsActive(false);
  }, [initialTime]);

  return { timeLeft, isActive, startTimer, pauseTimer, resetTimer };
};

const LabEntrySystem = () => {
  // Global application state
  const [state, setState] = useState({
    screen: 'login',        // Current screen: 'login', 'unlocking', 'lab', 'expired'
    isAuthenticated: false, // Authentication status
    error: null,           // Error message for display
    isLoading: false,      // Loading state for async operations
    hasStartedSession: false, // Whether user has started their session
  });

  // Timeout handler - called when timer reaches zero
  const handleTimeout = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'expired' }));
  }, []);

  // Initialize timer hook with configuration
  const { timeLeft, isActive, startTimer, pauseTimer, resetTimer } = useTimer(
    CONFIG.ALLOCATED_TIME,
    handleTimeout
  );

  // Handle login form submission
  const handleLogin = useCallback(async (credentials) => {
    // Set loading state and clear errors
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    // Simulate network delay for authentication
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Validate credentials against configuration
    if (credentials.username === CONFIG.CREDENTIALS.username && 
        credentials.password === CONFIG.CREDENTIALS.password) {
      // Success: proceed to unlock animation
      setState(prev => ({ 
        ...prev, 
        isAuthenticated: true, 
        isLoading: false, 
        screen: 'unlocking' 
      }));
    } else {
      // Failure: show error message
      setState(prev => ({ 
        ...prev, 
        error: 'Invalid username or password', 
        isLoading: false 
      }));
    }
  }, []);

  // Handle completion of unlock animation
  const handleUnlockComplete = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'lab', hasStartedSession: true }));
    
    // Start timer if not already active
    if (!isActive) {
      startTimer();
    }
  }, [isActive, startTimer]);

  // Handle exit from lab (preserves time)
  const handleExit = useCallback(() => {
    pauseTimer(); // Pause timer to preserve remaining time
    setState(prev => ({ ...prev, screen: 'login' }));
  }, [pauseTimer]);

  // Handle system reset (after timeout)
  const handleReset = useCallback(() => {
    resetTimer(); // Reset timer to initial value
    // Reset all state to initial values
    setState({
      screen: 'login',
      isAuthenticated: false,
      error: null,
      isLoading: false,
      hasStartedSession: false,
    });
  }, [resetTimer]);

  // Render appropriate screen based on current state
  switch (state.screen) {
    case 'login':
      return (
        <LoginForm
          onLogin={handleLogin}
          error={state.error}
          isLoading={state.isLoading}
        />
      );
    
    case 'unlocking':
      return <UnlockAnimation onComplete={handleUnlockComplete} />;
    
    case 'lab':
      return (
        <LabInterface
          timeLeft={timeLeft}
          onExit={handleExit}
          isTimeExpired={timeLeft <= 0}
        />
      );
    
    case 'expired':
      return <TimeExpiredMessage onReset={handleReset} />;
    
    default:
      return null;
  }
};

// Export the main component as default
export default LabEntrySystem;
